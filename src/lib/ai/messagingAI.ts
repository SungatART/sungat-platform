import { AIService } from "./aiService";
import { logger } from "../logger";

export class MessagingAIService extends AIService {
  /**
   * Suggest quick replies based on the last message received.
   */
  async suggestReplies(
    lastMessage: string,
    contextStr?: string
  ): Promise<string[]> {
    const prompt = `
        You are an AI assistant for a casting platform ("Sungat").
        The user just received this message: "${lastMessage}"
        ${contextStr ? `Context: ${contextStr}` : ""}
        
        Suggest 3 professional, short, and relevant quick replies for the user.
        Return ONLY the replies as a JSON array of strings.
        Output format: ["Reply 1", "Reply 2", "Reply 3"]
        `;

    try {
      const result = await this.generateText(prompt, {
        temperature: 0.6,
        maxTokens: 100,
        systemPrompt:
          "You are a helpful assistant suggesting professional replies for talent and producers.",
      });

      // Attempt to parse array
      const parsed = this.parseJSON(result);
      if (Array.isArray(parsed)) {
        return parsed.map(String).slice(0, 3);
      }
      logger.warn(
        "AI returned non-array for replies",
        { result },
        "MessagingAI"
      );
      return [
        "Thanks for reaching out!",
        "Available to discuss.",
        "Could you share more details?",
      ];
    } catch (error) {
      logger.error("Failed to suggest replies", error, "MessagingAI");
      return ["Thanks!", "I'm interested.", "Can we schedule a call?"];
    }
  }

  /**
   * Summarize a conversation thread.
   */
  async summarizeConversation(conversationHistory: string): Promise<string> {
    const prompt = `
        Summarize the following conversation clearly and concisely.
        Highlight any dates, times, prices, or action items.
        
        Encryption-Level: High (Do not reveal personal data if unrelated to professional context).
        
        Conversation:
        ${conversationHistory}
        `;

    try {
      return await this.generateText(prompt, {
        temperature: 0.3, // Lower temp for factual summary
        maxTokens: 250,
        systemPrompt:
          "You are an executive assistant summarizing business correspondence.",
      });
    } catch (error) {
      logger.error("Failed to summarize conversation", error, "MessagingAI");
      return "Unable to generate summary at this time.";
    }
  }

  /**
   * Analyze the sentiment and tone of a conversation snippet.
   */
  async analyzeTone(content: string): Promise<{
    tone: string;
    sentiment: "positive" | "neutral" | "urgent" | "professional";
  }> {
    const prompt = `
        Analyze the tone and sentiment of this message content.
        Content: "${content}"
        
        Return ONLY a JSON object:
        { "tone": "Short descriptive label (e.g. 'Collaborative', 'Direct', 'Enthusiastic')", "sentiment": "one of: positive, neutral, urgent, professional" }
    `;

    try {
      const result = await this.generateText(prompt, {
        temperature: 0.2,
        maxTokens: 100,
        systemPrompt: "You are an expert communication counselor.",
      });

      const parsed = this.parseJSON(result);
      if (parsed && typeof parsed === "object") {
        // eslint-disable-next-line @typescript-eslint/no-explicit-any
        const p = parsed as any;
        return {
          tone: p.tone || "Neutral",
          sentiment: p.sentiment || "neutral",
        };
      }
      return { tone: "Professional", sentiment: "professional" };
    } catch (error) {
      logger.error("Failed to analyze tone", error, "MessagingAI");
      return { tone: "Active", sentiment: "professional" };
    }
  }
}

export const messagingAI = new MessagingAIService();
