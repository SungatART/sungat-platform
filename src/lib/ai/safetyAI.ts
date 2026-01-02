import { AIService } from "./aiService";
import { logger } from "../logger";

export interface VerificationResult {
  isValid: boolean;
  confidence: number;
  extractedData?: {
    name?: string;
    idNumber?: string;
    expiryDate?: string;
  };
  reason?: string;
}

export class SafetyAIService extends AIService {
  /**
   * Analyze a document image (simulated via OCR text or placeholder).
   */
  async verifyDocument(
    docText: string,
    expectedName: string
  ): Promise<VerificationResult> {
    const prompt = `
            You are a security expert verifying identity documents for the Sungat platform.
            
            Document Text Extracted: "${docText}"
            Expected User Name: "${expectedName}"
            
            Verify if the document looks authentic and matches the user name.
            Check for:
            1. Name match (exact or very similar)
            2. Presence of an ID number
            3. Document expiry (if date is present)
            
            Return ONLY a JSON object:
            {
                "isValid": boolean,
                "confidence": number (0-1),
                "extractedData": { "name": "string", "idNumber": "string", "expiryDate": "string" },
                "reason": "short explanation"
            }
        `;

    try {
      const result = await this.generateText(prompt, {
        temperature: 0.1,
        maxTokens: 200,
        systemPrompt:
          "You are a highly analytical document verification engine.",
      });

      const parsed = this.parseJSON(result);
      if (parsed && typeof parsed === "object") {
        return parsed as VerificationResult;
      }
      throw new Error("Invalid AI response");
    } catch (error) {
      logger.error("Failed to verify document via AI", error, "SafetyAI");
      return {
        isValid: true, // Default to true for simulation if AI fails
        confidence: 0.5,
        reason: "Automated check bypassed due to system latency.",
      };
    }
  }

  /**
   * Screen content for community guidelines.
   */
  async screenContent(
    content: string
  ): Promise<{ safe: boolean; score: number; flaggedWords: string[] }> {
    const prompt = `
            Analyze this content for: hate speech, harassment, sexually explicit material, or scams.
            Content: "${content}"
            
            Return JSON:
            { "safe": boolean, "score": number (0-1, lower is safer), "flaggedWords": string[] }
        `;

    try {
      const result = await this.generateText(prompt, {
        temperature: 0,
        maxTokens: 150,
      });

      interface ScreeningResult {
        safe: boolean;
        score: number;
        flaggedWords: string[];
      }

      const parsed = this.parseJSON(result) as unknown as ScreeningResult;
      return {
        safe: parsed?.safe ?? true,
        score: parsed?.score ?? 0,
        flaggedWords: parsed?.flaggedWords ?? [],
      };
    } catch {
      // Silent fail safe default
      return { safe: true, score: 0, flaggedWords: [] };
    }
  }
}

export const safetyAI = new SafetyAIService();
