/**
 * Core AI Service
 * Provides unified interface for AI operations with caching and rate limiting
 */

import { logger } from "../logger";
import {
  getAIConfig,
  validateConfig,
  CACHE_CONFIG,
  RATE_LIMIT_CONFIG,
  AI_ERRORS,
} from "./config";

// Types
export interface GenerateOptions {
  temperature?: number;
  maxTokens?: number;
  systemPrompt?: string;
}

export interface AnalysisResult {
  success: boolean;
  data: unknown;
  confidence?: number;
  metadata?: Record<string, unknown>;
}

// Simple in-memory cache
class SimpleCache {
  private cache = new Map<string, { data: unknown; timestamp: number }>();
  private maxSize: number;
  private ttl: number;

  constructor(maxSize: number, ttl: number) {
    this.maxSize = maxSize;
    this.ttl = ttl;
  }

  get(key: string): unknown | null {
    const entry = this.cache.get(key);
    if (!entry) return null;

    const age = Date.now() - entry.timestamp;
    if (age > this.ttl * 1000) {
      this.cache.delete(key);
      return null;
    }

    return entry.data;
  }

  set(key: string, data: unknown): void {
    if (this.cache.size >= this.maxSize) {
      const firstKey = this.cache.keys().next().value;
      if (firstKey) this.cache.delete(firstKey);
    }

    this.cache.set(key, {
      data,
      timestamp: Date.now(),
    });
  }

  clear(): void {
    this.cache.clear();
  }
}

// Simple rate limiter
class RateLimiter {
  private requests: number[] = [];
  private maxRequests: number;
  private windowMs: number;

  constructor(maxRequests: number, windowMs: number) {
    this.maxRequests = maxRequests;
    this.windowMs = windowMs;
  }

  async checkLimit(): Promise<boolean> {
    const now = Date.now();
    this.requests = this.requests.filter((time) => now - time < this.windowMs);

    if (this.requests.length >= this.maxRequests) {
      return false;
    }

    this.requests.push(now);
    return true;
  }

  reset(): void {
    this.requests = [];
  }
}

/**
 * Base AI Service Class
 */
export class AIService {
  protected config = getAIConfig();
  protected cache: SimpleCache;
  protected rateLimiter: RateLimiter;

  constructor() {
    try {
      validateConfig(this.config);
    } catch (error) {
      logger.warn(
        "AI Service config validation failed",
        { error },
        "AIService"
      );
    }
    this.cache = new SimpleCache(CACHE_CONFIG.maxSize, CACHE_CONFIG.ttl);
    this.rateLimiter = new RateLimiter(
      RATE_LIMIT_CONFIG.maxRequests,
      RATE_LIMIT_CONFIG.windowMs
    );

    logger.info(
      "AI Service initialized",
      { provider: this.config.provider },
      "AIService"
    );
  }

  /**
   * Generate text using AI
   */
  async generateText(
    prompt: string,
    options: GenerateOptions = {}
  ): Promise<string> {
    const cacheKey = `generate:${prompt}:${JSON.stringify(options)}`;

    // Check cache
    if (CACHE_CONFIG.enabled) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        logger.debug(
          "Cache hit for text generation",
          { prompt: prompt.substring(0, 50) },
          "AIService"
        );
        return cached as string;
      }
    }

    // Check rate limit
    const allowed = await this.rateLimiter.checkLimit();
    if (!allowed) {
      throw new Error(AI_ERRORS.RATE_LIMIT_EXCEEDED);
    }

    try {
      const response = await this.callAI(prompt, options);

      // Cache the result
      if (CACHE_CONFIG.enabled) {
        this.cache.set(cacheKey, response);
      }

      logger.info(
        "Text generated successfully",
        {
          promptLength: prompt.length,
          responseLength: response.length,
        },
        "AIService"
      );

      return response;
    } catch (error) {
      logger.error("Text generation failed", { error }, "AIService");
      throw error;
    }
  }

  /**
   * Analyze text using AI
   */
  async analyzeText(text: string, task: string): Promise<AnalysisResult> {
    const cacheKey = `analyze:${task}:${text}`;

    // Check cache
    if (CACHE_CONFIG.enabled) {
      const cached = this.cache.get(cacheKey);
      if (cached) {
        return cached as AnalysisResult;
      }
    }

    // Check rate limit
    const allowed = await this.rateLimiter.checkLimit();
    if (!allowed) {
      throw new Error(AI_ERRORS.RATE_LIMIT_EXCEEDED);
    }

    try {
      const prompt = `Analyze the following text for: ${task}\n\nText: ${text}`;
      const response = await this.callAI(prompt);

      const result: AnalysisResult = {
        success: true,
        data: this.parseJSON(response),
      };

      // Cache the result
      if (CACHE_CONFIG.enabled) {
        this.cache.set(cacheKey, result);
      }

      return result;
    } catch (error) {
      logger.error("Text analysis failed", { error, task }, "AIService");
      return {
        success: false,
        data: null,
      };
    }
  }

  /**
   * Parse JSON response from AI
   */
  protected parseJSON(response: string): unknown {
    try {
      // Try to extract JSON from markdown code blocks
      const jsonMatch = response.match(
        /```(?:json)?\s*(\{[\s\S]*\}|\[[\s\S]*\])\s*```/
      );
      if (jsonMatch) {
        return JSON.parse(jsonMatch[1]);
      }

      // Try to parse directly
      return JSON.parse(response);
    } catch {
      logger.warn(
        "Failed to parse JSON response",
        { response: response.substring(0, 100) },
        "AIService"
      );
      return response;
    }
  }

  /**
   * Call AI API (to be implemented by provider-specific services)
   */
  protected async callAI(
    prompt: string,
    options: GenerateOptions = {}
  ): Promise<string> {
    // This is a placeholder - actual implementation depends on the provider
    // For now, we'll use a simple fetch to OpenAI API

    if (!this.config.apiKey) {
      throw new Error(AI_ERRORS.API_KEY_MISSING);
    }

    try {
      const response = await fetch(`${this.config.baseURL}/chat/completions`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${this.config.apiKey}`,
        },
        body: JSON.stringify({
          model: this.config.model,
          messages: [
            ...(options.systemPrompt
              ? [{ role: "system", content: options.systemPrompt }]
              : []),
            { role: "user", content: prompt },
          ],
          temperature: options.temperature ?? this.config.temperature,
          max_tokens: options.maxTokens ?? this.config.maxTokens,
        }),
      });

      if (!response.ok) {
        const error = await response.text();
        throw new Error(`AI API error: ${response.status} - ${error}`);
      }

      const data = await response.json();
      return data.choices[0]?.message?.content || "";
    } catch (error) {
      if (error instanceof Error) {
        if (error.message.includes("fetch")) {
          throw new Error(AI_ERRORS.NETWORK_ERROR);
        }
      }
      throw error;
    }
  }

  /**
   * Clear cache
   */
  clearCache(): void {
    this.cache.clear();
    logger.info("AI cache cleared", {}, "AIService");
  }

  /**
   * Reset rate limiter
   */
  resetRateLimit(): void {
    this.rateLimiter.reset();
    logger.info("Rate limiter reset", {}, "AIService");
  }
}

// Export singleton instance
export const aiService = new AIService();
