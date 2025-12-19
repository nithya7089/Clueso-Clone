import { PrismaService } from '../../common/prisma.service';

export class FeedbackService {
  private prisma = new PrismaService();

  create(userId: number, message: string) {
    return this.prisma.feedback.create({
      data: {
        message,
        userId,
      },
    });
  }

  findByUser(userId: number) {
    return this.prisma.feedback.findMany({
      where: { userId },
    });
  }

  findAll() {
    return this.prisma.feedback.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  // ✅ ADMIN ONLY
  deleteById(id: number) {
    return this.prisma.feedback.delete({
      where: { id },
    });
  }
}
