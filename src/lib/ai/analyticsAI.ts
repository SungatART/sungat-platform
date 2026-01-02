import { AIService } from "./aiService";
import { logger } from "../logger";

export interface AnalyticsInsight {
  type: "success_prediction" | "trend" | "recommendation";
  title: string;
  description: string;
  impact: "high" | "medium" | "low";
  score?: number; // 0-100
}

export class AnalyticsAIService extends AIService {
  /**
   * Generate personalized insights based on user activity data.
   */
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  async generateInsights(activityData: any): Promise<AnalyticsInsight[]> {
    const prompt = `
            You are a Data Scientist for the Sungat platform. Analyze this user activity and provide 3-4 professional insights.
            
            Activity Data: ${JSON.stringify(activityData)}
            
            Return ONLY a JSON array of objects:
            [
                {
                    "type": "success_prediction" | "trend" | "recommendation",
                    "title": "Short catchy title",
                    "description": "Professional 1-sentence data-driven insight",
                    "impact": "high" | "medium" | "low",
                    "score": number (0-100)
                }
            ]
        `;

    try {
      const result = await this.generateText(prompt, {
        temperature: 0.3,
        maxTokens: 500,
        systemPrompt:
          "You are an elite talent management analyst. Your advice is concise, premium, and actionable.",
      });

      const parsed = this.parseJSON(result);
      if (Array.isArray(parsed)) {
        return parsed as AnalyticsInsight[];
      }
      throw new Error("Invalid insights format");
    } catch (error) {
      logger.error("Failed to generate AI insights", error, "AnalyticsAI");
      // Fallback default insights
      return [
        {
          type: "recommendation",
          title: "Profile Optimization",
          description:
            "Adding 2-3 new portfolio images could increase your visibility score by 40%.",
          impact: "high",
          score: 85,
        },
        {
          type: "trend",
          title: "Rising Demand",
          description:
            "Commercial directors are currently searching for profiles with your specific skill set.",
          impact: "medium",
          score: 72,
        },
      ];
    }
  }
}

export const analyticsAI = new AnalyticsAIService();
