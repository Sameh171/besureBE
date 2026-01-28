import { Injectable, CanActivate, ExecutionContext } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { Request } from 'express';
import { ROLES_KEY, UserRole } from 'src/common/decorators/roles.decorator';
import { JwtPayload } from 'src/common/interfaces/jwt-payload.interface';

@Injectable()
export class RolesGuard implements CanActivate {
  constructor(private reflector: Reflector) { }

  canActivate(context: ExecutionContext): boolean {
    // 1. Get required roles metadata from the route handler
    const requiredRoles = this.reflector.getAllAndOverride<UserRole[]>(ROLES_KEY, [
      context.getHandler(), // Check method level
      context.getClass(),   // Check class (controller) level
    ]);

    // If no roles are defined (route is public), grant access.
    if (!requiredRoles) {
      return true;
    }

    // 2. Get the user object attached by the JwtAuthGuard
    // NOTE: The 'user' property must be added by JwtAuthGuard *before* RolesGuard runs.
    const request = context.switchToHttp().getRequest<Request & { user: JwtPayload }>();
    const user = request.user;

    // Check if user exists and has a role
    if (!user || !user.role) {
      return false;
    }

    // 3. Check if the user's role is included in the required roles list
    return requiredRoles.includes(user.role as UserRole);
  }
}