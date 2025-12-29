/**
 * AI Service Configuration
 * Centralized configuration for AI providers and services
 */

export interface AIServiceConfig {
  provider: "openai" | "anthropic" | "google";
  apiKey: string;
  model: string;
  maxTokens: number;
  temperature: number;
  baseURL?: string;
}

export interface CacheConfig {
  enabled: boolean;
  ttl: number; // Time to live in seconds
  maxSize: number; // Maximum cache size in MB
}

export interface RateLimitConfig {
  maxRequests: number;
  windowMs: number; // Time window in milliseconds
}

// Default configurations
export const AI_CONFIGS = {
  openai: {
    provider: "openai" as const,
    apiKey: import.meta.env.VITE_OPENAI_API_KEY || "",
    model: "gpt-4-turbo-preview",
    maxTokens: 2000,
    temperature: 0.7,
    baseURL: "https://api.openai.com/v1",
  },
  anthropic: {
    provider: "anthropic" as const,
    apiKey: import.meta.env.VITE_ANTHROPIC_API_KEY || "",
    model: "claude-3-opus-20240229",
    maxTokens: 2000,
    temperature: 0.7,
    baseURL: "https://api.anthropic.com/v1",
  },
  google: {
    provider: "google" as const,
    apiKey: import.meta.env.VITE_GOOGLE_AI_API_KEY || "",
    model: "gemini-pro",
    maxTokens: 2000,
    temperature: 0.7,
    baseURL: "https://generativelanguage.googleapis.com/v1",
  },
} as const;

// Cache configuration
export const CACHE_CONFIG: CacheConfig = {
  enabled: true,
  ttl: 3600, // 1 hour
  maxSize: 100, // 100 MB
};

// Rate limiting configuration
export const RATE_LIMIT_CONFIG: RateLimitConfig = {
  maxRequests: 100, // 100 requests
  windowMs: 60000, // per minute
};

// Feature flags
export const AI_FEATURES = {
  resumeParsing: true,
  bioGeneration: true,
  skillSuggestions: true,
  smartReplies: true,
  contentModeration: true,
  recommendations: true,
  translation: true,
  summarization: true,
} as const;

// Prompt templates
export const PROMPTS = {
  parseResume: `You are an expert resume parser. Extract the following information from the resume text:
- Full name
- Email address
- Phone number
- Years of experience
- Skills (as an array)
- Work history (company, role, duration)
- Education
- Languages spoken

Return the data as a JSON object. If any field is not found, use null.`,

  generateBio: (
    profile: { name?: string; experience?: string; skills?: string[] },
    tone: string
  ) => `
You are a professional bio writer. Create a compelling ${tone} bio for a talent profile.

Profile Information:
- Name: ${profile.name || "Not provided"}
- Experience: ${profile.experience || "Not provided"}
- Skills: ${profile.skills?.join(", ") || "Not provided"}

Requirements:
- Write in ${tone} tone
- Keep it concise (2-3 sentences)
- Highlight key strengths
- Make it engaging and professional
- Optimize for searchability

Return only the bio text, no additional formatting.`,

  suggestSkills: (category: string, currentSkills: string[]) => `
You are a career advisor. Suggest 10 relevant skills for someone in the "${category}" category.

Current skills: ${currentSkills.join(", ") || "None"}

Requirements:
- Suggest complementary skills
- Include both technical and soft skills
- Estimate market demand (high/medium/low) based on current industry trends
- Assign a relevance score (0-100)
- Avoid duplicating current skills
- Return as a JSON array of objects with format:
  [
    { "skill": "Skill Name", "relevance": 95, "marketDemand": "high", "category": "technical" }
  ]

Return only the JSON array, no additional text.`,

  smartReply: (context: string, lastMessage: string) => `
You are a professional communication assistant. Suggest 3 quick reply options for this message.

Context: ${context}
Last message: "${lastMessage}"

Requirements:
- Keep replies professional and friendly
- Make them concise (1-2 sentences each)
- Provide variety (positive, neutral, question)
- Return as a JSON array of strings

Return only the JSON array, no additional text.`,

  moderateContent: (content: string) => `
You are a content moderation AI. Analyze this content for safety.

Content: "${content}"

Check for:
- Inappropriate language
- Spam or scams
- Harassment or threats
- Explicit content
- Misinformation

Return a JSON object with:
{
  "safe": boolean,
  "categories": string[],
  "confidence": number (0-1),
  "suggestedAction": "approve" | "review" | "reject"
}`,
} as const;

// Error messages
export const AI_ERRORS = {
  API_KEY_MISSING: "AI API key is not configured",
  RATE_LIMIT_EXCEEDED: "Rate limit exceeded. Please try again later.",
  INVALID_RESPONSE: "Invalid response from AI service",
  NETWORK_ERROR: "Network error. Please check your connection.",
  PARSING_ERROR: "Failed to parse AI response",
  UNKNOWN_ERROR: "An unexpected error occurred",
} as const;

// Validation helpers
export const validateConfig = (config: AIServiceConfig): boolean => {
  if (!config.apiKey) {
    throw new Error(AI_ERRORS.API_KEY_MISSING);
  }
  if (config.maxTokens < 1 || config.maxTokens > 4000) {
    throw new Error("maxTokens must be between 1 and 4000");
  }
  if (config.temperature < 0 || config.temperature > 2) {
    throw new Error("temperature must be between 0 and 2");
  }
  return true;
};

// Get active configuration
export const getAIConfig = (): AIServiceConfig => {
  const provider = (import.meta.env.VITE_AI_PROVIDER ||
    "openai") as keyof typeof AI_CONFIGS;
  return AI_CONFIGS[provider];
};
