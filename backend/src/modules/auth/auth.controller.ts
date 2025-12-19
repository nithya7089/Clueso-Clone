import { Controller, Post, Body, UnauthorizedException, InternalServerErrorException } from '@nestjs/common';
import { AuthService } from './auth.service';

@Controller('auth')
export class AuthController {
  constructor(private readonly authService: AuthService) {}

  @Post('signup')
  async signup(@Body() body: any) {
    try {
      return await this.authService.signup(body.email, body.password);
    } catch (e: any) {
      // Prisma unique error handled in service, return 400
      throw new InternalServerErrorException(e.message || 'Signup failed');
    }
  }

  @Post('login')
  async login(@Body() body: any) {
    try {
      const { email, password, role, adminCode } = body || {};
      const result = await this.authService.login(email, password, role, adminCode);
      return result;
    } catch (e: any) {
      // Convert known errors into 401 Unauthorized for the client
      const msg = e?.message || 'Login failed';
      if (msg === 'Invalid credentials' || msg === 'Invalid admin credentials') {
        throw new UnauthorizedException(msg);
      }
      throw new InternalServerErrorException(msg);
    }
  }
}
