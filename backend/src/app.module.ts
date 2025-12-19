import { Module } from '@nestjs/common';
import { FeedbackModule } from './modules/feedback/feedback.module';
import { InsightsModule } from './modules/insights/insights.module';
import { AuthModule } from './modules/auth/auth.module';

@Module({
  imports: [AuthModule, FeedbackModule, InsightsModule],
})
export class AppModule {}
