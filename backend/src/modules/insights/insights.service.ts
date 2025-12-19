import { PrismaService } from '../../common/prisma.service';
import { GoogleGenerativeAI } from '@google/generative-ai';

export class InsightsService {
  private prisma = new PrismaService();
  private geminiKey = process.env.GEMINI_API_KEY;

  async generateInsights() {
    const feedbacks = await this.prisma.feedback.findMany();

    if (feedbacks.length === 0) {
      return {
        summary: 'No feedback available to generate insights.',
        source: 'system',
      };
    }

    const feedbackText = feedbacks
      .map(f => `- ${f.message}`)
      .join('\n');

    // ✅ REAL GEMINI (if key exists)
    if (this.geminiKey) {
      try {
        const genAI = new GoogleGenerativeAI(this.geminiKey);
        const model = genAI.getGenerativeModel({ model: 'gemini-2.5-flash' });

        const prompt = `
You are a product analyst.
Summarize the following user feedback into 2–3 clear insights:

${feedbackText}
        `;

        const result = await model.generateContent(prompt);
        const text = result.response.text();

        return {
          summary: text,
          source: 'gemini',
          totalFeedbacks: feedbacks.length,
        };
      } catch {
        // fallback to mock
      }
    }

    // ✅ MOCK AI (fallback)
    return {
      summary:
        'Users provided mixed feedback. Some mentioned usability concerns while others appreciated the product functionality.',
      source: 'mock',
      totalFeedbacks: feedbacks.length,
    };
  }
}
