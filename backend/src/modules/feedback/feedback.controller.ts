import {
  Controller,
  Post,
  Get,
  Delete,
  Param,
  Body,
  Headers,
  UnauthorizedException,
} from '@nestjs/common';
import { FeedbackService } from './feedback.service';
import * as jwt from 'jsonwebtoken';

@Controller('feedback')
export class FeedbackController {
  constructor(private readonly service: FeedbackService) {}

  private getPayload(authHeader?: string): any {
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedException('Invalid token');
    }

    const token = authHeader.replace('Bearer ', '');
    try {
      return jwt.verify(token, process.env.JWT_SECRET as string);
    } catch {
      throw new UnauthorizedException('Invalid token');
    }
  }

  @Post()
  create(
    @Headers('authorization') auth: string,
    @Body('message') message: string
  ) {
    const payload = this.getPayload(auth);

    if (payload.role === 'admin') {
      throw new UnauthorizedException('Admin cannot submit feedback');
    }

    return this.service.create(payload.userId, message);
  }

  @Get()
  findAll(@Headers('authorization') auth: string) {
    const payload = this.getPayload(auth);

    if (payload.role !== 'admin') {
      throw new UnauthorizedException('Only admin can view feedbacks');
    }

    return this.service.findAll();
  }

  // ✅ DELETE FEEDBACK (ADMIN ONLY)
  @Delete(':id')
  delete(
    @Headers('authorization') auth: string,
    @Param('id') id: string
  ) {
    const payload = this.getPayload(auth);

    if (payload.role !== 'admin') {
      throw new UnauthorizedException('Only admin can delete feedback');
    }

    return this.service.deleteById(Number(id));
  }
}
