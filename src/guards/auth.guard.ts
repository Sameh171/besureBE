import {
  Injectable,
  CanActivate,
  ExecutionContext,
  UnauthorizedException,
} from '@nestjs/common';
import { Reflector } from '@nestjs/core'; // 👈 استيراد الـ Reflector
import { Request, Response } from 'express';
import { verifyToken, generateTokens } from 'src/common/helpers/Token';
import { JwtPayload } from 'src/common/interfaces/jwt-payload.interface';

@Injectable()
export class JwtAuthGuard implements CanActivate {
  // 👈 إضافة Reflector في الـ constructor
  constructor(private reflector: Reflector) {}

  async canActivate(context: ExecutionContext): Promise<boolean> {
    // 1. تحقق مما إذا كانت الدالة تحتوي على @Public()
    const isPublic = this.reflector.getAllAndOverride<boolean>('isPublic', [
      context.getHandler(),
      context.getClass(),
    ]);

    // 2. إذا كانت عامة، اسمح بالمرور فوراً دون فحص التوكن
    if (isPublic) {
      return true;
    }

    const req = context.switchToHttp().getRequest<Request>();
    const res = context.switchToHttp().getResponse<Response>();

    const accessToken = this.extractTokenFromRequest(req, 'accessToken');
    const refreshToken = this.extractTokenFromRequest(req, 'refreshToken');

    if (accessToken) {
      const payload = verifyToken(accessToken) as JwtPayload | null;
      if (payload) {
        req.user = payload;
        return true;
      }
    }

    if (refreshToken) {
      const payload = verifyToken(refreshToken) as JwtPayload | null;
      if (payload) {
        const tokens = generateTokens(
          payload.userId,
          payload.email,
          payload.role,
        );
        res.cookie('accessToken', tokens.accessToken, {
          httpOnly: true,
          secure: process.env.NODE_ENV === 'production',
          sameSite: 'strict',
        });

        req.user = payload;
        return true;
      }
    }

    throw new UnauthorizedException('Invalid or expired tokens');
  }

  private extractTokenFromRequest(
    req: Request,
    type: 'accessToken' | 'refreshToken',
  ): string | null {
    const authHeader = req.headers['authorization'];
    if (type === 'accessToken' && typeof authHeader === 'string') {
      const [scheme, token] = authHeader.split(' ');
      if (/^Bearer$/i.test(scheme) && token) {
        return token;
      }
    }

    if (req.cookies?.[type]) {
      return req.cookies[type];
    }

    if (req.query?.[type] && typeof req.query[type] === 'string') {
      return req.query[type] as string;
    }
    return null;
  }
}
