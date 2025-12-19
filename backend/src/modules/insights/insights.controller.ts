import { Controller, Get, Headers, UnauthorizedException } from '@nestjs/common';
import * as jwt from 'jsonwebtoken';
import { InsightsService } from './insights.service';

@Controller('insights')
export class InsightsController {
  constructor(private readonly service: InsightsService) {}

  private getPayload(authHeader?: string) {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Invalid token');
    }

    try {
      return jwt.verify(
        authHeader.replace('Bearer ', ''),
        process.env.JWT_SECRET as string
      );
    } catch {
      throw new UnauthorizedException('Invalid token');
    }
  }

  @Get()
  async getInsights(@Headers('authorization') auth: string) {
    const payload: any = this.getPayload(auth);

    if (payload.role !== 'admin') {
      throw new UnauthorizedException('Only admin can view insights');
    }

    return this.service.generateInsights();
  }
}
