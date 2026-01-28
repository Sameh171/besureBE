import { Controller, Post, Body, Req, UseGuards } from '@nestjs/common';
import { AuthService } from '../auth.service';
import { CreateUserDto } from '../../users/dto/create-user-dto';
import { LoginUserDto } from '../dto/login-user.dto';
import { JwtAuthGuard } from 'src/guards/auth.guard';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) { }

  // Register new user
  @Post('signup')
  async signup(@Body() createUserDto: CreateUserDto): Promise<any> {

    return this.authService.signup(createUserDto);
  }

  // Login with email/password
  @Post('login')
  async login(@Body() loginUserDto: LoginUserDto): Promise<any> {
    return this.authService.login(loginUserDto);
  }

  // Google OAuth login
  // @Post("google")
  // async googleLogin(@Body("token") googleToken: string): Promise<any> {
  //     return this.authService.googleLogin(googleToken);
  // }

  // Forgot password (send reset link to email)
  @Post('forgot-password')
  async forgotPassword(@Body('email') email: string): Promise<any> {
    return this.authService.forgotPassword(email);
  }

  // Reset password (after user clicks link / enters OTP)
  @Post('reset-password')
  async resetPassword(
    @Body('token') resetToken: string,
    @Body('newPassword') newPassword: string,
  ): Promise<any> {
    return this.authService.resetPassword(resetToken, newPassword);
  }

  // Refresh token (get new access token using refresh token)
  @Post('refresh-token')
  async refreshToken(@Body('refreshToken') refreshToken: string): Promise<any> {
    return this.authService.refreshToken(refreshToken);
  }

  // Logout (optional, to invalidate refresh token)

  @Post('logout')
  @UseGuards(JwtAuthGuard)
  async logout(@Body('refreshToken') refreshToken: string): Promise<any> {
    return this.authService.logout(refreshToken);
  }
}
