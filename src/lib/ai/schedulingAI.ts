import { AIService } from "./aiService";
import { logger } from "../logger";

export interface SuggestedTimeSlot {
  date: string;
  startTime: string;
  endTime: string;
  reason: string;
}

export class SchedulingAIService extends AIService {
  /**
   * Parse conversation to detect scheduling intent and potential times
   */
  async detectSchedulingIntent(
    conversationHistory: string
  ): Promise<string | null> {
    const prompt = `
            Analyze the following conversation for scheduling intent (e.g., someone asking to meet, audition, or discuss a time).
            If there is a clear intent, extract the "Meeting Title" or "Context".
            If no intent is found, return "none".
            
            Conversation:
            ${conversationHistory}
            
            Output: Title or "none"
        `;

    try {
      const result = await this.generateText(prompt, {
        temperature: 0.1,
        maxTokens: 50,
      });
      return result.toLowerCase().includes("none") ? null : result.trim();
    } catch (error) {
      logger.error("Failed to detect scheduling intent", error, "SchedulingAI");
      return null;
    }
  }

  /**
   * Suggest optimal meeting times based on user preferences and context
   */
  async suggestTimes(
    context: string,
    existingEventsCount: number
  ): Promise<SuggestedTimeSlot[]> {
    const prompt = `
            You are a smart scheduling assistant for the Sungat casting platform.
            Context: ${context}
            User has ${existingEventsCount} events already scheduled this week.
            
            Suggest 3 professional time slots for next week. 
            Standard business hours are 9:00 AM to 6:00 PM (Karachi Time).
            Assume today is ${new Date().toLocaleDateString()}.
            
            Return ONLY a JSON array of objects:
            [
                { "date": "YYYY-MM-DD", "startTime": "HH:MM", "endTime": "HH:MM", "reason": "Short reason" }
            ]
        `;

    try {
      const result = await this.generateText(prompt, {
        temperature: 0.7,
        maxTokens: 200,
        systemPrompt: "You are an expert production coordinator.",
      });

      const parsed = this.parseJSON(result);
      if (Array.isArray(parsed)) {
        return parsed as SuggestedTimeSlot[];
      }
      return [];
    } catch (error) {
      logger.error("Failed to suggest times", error, "SchedulingAI");
      return [];
    }
  }
}

export const schedulingAI = new SchedulingAIService();
