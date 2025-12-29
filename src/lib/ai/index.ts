/**
 * AI Module Index
 * Centralized exports for all AI services
 */

// Core services
export { AIService, aiService } from "./aiService";
export type { GenerateOptions, AnalysisResult } from "./aiService";

// Specialized services
export { profileAI } from "./profileAI";
export type {
  ParsedProfile,
  WorkHistory,
  Education,
  BioOptions,
  SkillSuggestion,
} from "./profileAI";

// Configuration
export {
  getAIConfig,
  validateConfig,
  AI_CONFIGS,
  CACHE_CONFIG,
  RATE_LIMIT_CONFIG,
  AI_FEATURES,
  PROMPTS,
  AI_ERRORS,
} from "./config";
export type { AIServiceConfig, CacheConfig, RateLimitConfig } from "./config";
