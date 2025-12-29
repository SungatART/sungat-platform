/**
 * Profile AI Service
 * Specialized AI service for profile-related operations
 */

import { AIService } from "./aiService";
import { PROMPTS } from "./config";
import { logger } from "../logger";

export interface ParsedProfile {
  name?: string;
  email?: string;
  phone?: string;
  experience_years?: number;
  skills: string[];
  work_history?: WorkHistory[];
  education?: Education[];
  languages?: string[];
  bio?: string;
}

export interface WorkHistory {
  company: string;
  role: string;
  duration: string;
  description?: string;
}

export interface Education {
  institution: string;
  degree: string;
  year?: string;
}

export interface BioOptions {
  tone: "professional" | "creative" | "casual";
  length?: "short" | "medium" | "long";
  includeSkills?: boolean;
  seoOptimized?: boolean;
}

export interface SkillSuggestion {
  skill: string;
  relevance: number;
  marketDemand: "high" | "medium" | "low";
  category: string;
}

/**
 * Profile AI Service
 */
class ProfileAIService extends AIService {
  /**
   * Parse resume text and extract structured data
   */
  async parseResume(text: string): Promise<ParsedProfile> {
    try {
      logger.info("Parsing resume", { textLength: text.length }, "ProfileAI");

      const response = await this.generateText(
        `${PROMPTS.parseResume}\n\nResume Text:\n${text}`,
        {
          temperature: 0.3, // Lower temperature for more consistent parsing
          systemPrompt:
            "You are an expert resume parser. Always return valid JSON.",
        }
      );

      const parsed = this.parseJSON(response) as ParsedProfile;

      // Ensure skills is always an array
      if (!Array.isArray(parsed.skills)) {
        parsed.skills = [];
      }

      logger.info(
        "Resume parsed successfully",
        {
          skillsFound: parsed.skills.length,
          hasEmail: !!parsed.email,
        },
        "ProfileAI"
      );

      return parsed;
    } catch (error) {
      logger.error("Resume parsing failed", { error }, "ProfileAI");

      // Return minimal valid profile
      return {
        skills: [],
      };
    }
  }

  /**
   * Generate professional bio
   */
  async generateBio(
    profile: Partial<ParsedProfile>,
    options: BioOptions = { tone: "professional" }
  ): Promise<string> {
    try {
      logger.info("Generating bio", { tone: options.tone }, "ProfileAI");

      const profileData = {
        name: profile.name,
        experience: profile.experience_years
          ? `${profile.experience_years} years of experience`
          : undefined,
        skills: profile.skills,
      };

      const prompt = PROMPTS.generateBio(profileData, options.tone);
      const bio = await this.generateText(prompt, {
        temperature: 0.8, // Higher temperature for more creative output
        maxTokens:
          options.length === "long"
            ? 500
            : options.length === "short"
            ? 150
            : 300,
      });

      logger.info(
        "Bio generated successfully",
        {
          length: bio.length,
          tone: options.tone,
        },
        "ProfileAI"
      );

      return bio.trim();
    } catch (error) {
      logger.error("Bio generation failed", { error }, "ProfileAI");

      // Return fallback bio
      return this.generateFallbackBio(profile);
    }
  }

  /**
   * Suggest relevant skills
   */
  async suggestSkills(
    category: string,
    currentSkills: string[] = []
  ): Promise<SkillSuggestion[]> {
    try {
      logger.info(
        "Suggesting skills",
        { category, currentCount: currentSkills.length },
        "ProfileAI"
      );

      const prompt = PROMPTS.suggestSkills(category, currentSkills);
      const response = await this.generateText(prompt, {
        temperature: 0.5,
        systemPrompt:
          "You are a career advisor. Always return a valid JSON array of skill objects.",
      });

      const suggestions = this.parseJSON(response) as SkillSuggestion[];

      if (!Array.isArray(suggestions)) {
        throw new Error("Invalid suggestions format");
      }

      // Filter out current skills
      const uniqueSuggestions = suggestions
        .filter(
          (item) =>
            !currentSkills.some(
              (curr) => curr.toLowerCase() === item.skill.toLowerCase()
            )
        )
        .slice(0, 10);

      logger.info(
        "Skills suggested successfully",
        {
          count: uniqueSuggestions.length,
        },
        "ProfileAI"
      );

      return uniqueSuggestions;
    } catch (error) {
      logger.error("Skill suggestion failed", { error }, "ProfileAI");

      // Return category-specific fallback skills mapped to objects
      return this.getFallbackSkills(category).map((skill) => ({
        skill,
        relevance: 80,
        marketDemand: "medium",
        category: "General",
      }));
    }
  }

  /**
   * Optimize bio for SEO
   */
  async optimizeBioForSEO(bio: string, keywords: string[]): Promise<string> {
    try {
      const prompt = `Optimize this bio for search engines while maintaining natural language.
      
Bio: ${bio}

Keywords to include naturally: ${keywords.join(", ")}

Requirements:
- Keep the same tone and style
- Naturally incorporate keywords
- Maintain readability
- Keep similar length
- Return only the optimized bio`;

      const optimized = await this.generateText(prompt, {
        temperature: 0.6,
      });

      return optimized.trim();
    } catch (error) {
      logger.error("SEO optimization failed", { error }, "ProfileAI");
      return bio; // Return original if optimization fails
    }
  }

  /**
   * Generate fallback bio when AI fails
   */
  private generateFallbackBio(profile: Partial<ParsedProfile>): string {
    const parts: string[] = [];

    if (profile.name) {
      parts.push(`I'm ${profile.name}`);
    }

    if (profile.experience_years) {
      parts.push(`with ${profile.experience_years} years of experience`);
    }

    if (profile.skills && profile.skills.length > 0) {
      const topSkills = profile.skills.slice(0, 3).join(", ");
      parts.push(`specializing in ${topSkills}`);
    }

    return parts.length > 0
      ? parts.join(" ") + "."
      : "Experienced professional looking for new opportunities.";
  }

  /**
   * Get fallback skills by category
   */
  private getFallbackSkills(category: string): string[] {
    const fallbackSkills: Record<string, string[]> = {
      Actor: [
        "Method Acting",
        "Voice Modulation",
        "Improvisation",
        "Stage Combat",
        "Character Development",
      ],
      Model: [
        "Runway Walking",
        "Posing",
        "Fashion Styling",
        "Photo Shoots",
        "Commercial Modeling",
      ],
      Musician: [
        "Music Theory",
        "Live Performance",
        "Recording",
        "Composition",
        "Collaboration",
      ],
      Dancer: [
        "Choreography",
        "Flexibility",
        "Rhythm",
        "Performance",
        "Multiple Dance Styles",
      ],
      "Voice Artist": [
        "Voice Acting",
        "Dubbing",
        "Narration",
        "Character Voices",
        "Audio Recording",
      ],
      Director: [
        "Storytelling",
        "Team Leadership",
        "Vision",
        "Cinematography",
        "Post-Production",
      ],
      Editor: [
        "Video Editing",
        "Color Grading",
        "Sound Design",
        "Pacing",
        "Software Proficiency",
      ],
    };

    return (
      fallbackSkills[category] || [
        "Communication",
        "Teamwork",
        "Creativity",
        "Professionalism",
        "Time Management",
      ]
    );
  }

  /**
   * Parse a natural language search query into structured filters.
   */
  async parseSearchQuery(query: string): Promise<{
    keywords: string[];
    location?: string;
    role?: string;
    budget?: number;
  }> {
    const prompt = `
    You are a search query parser for a casting platform.
    Extract distinct filters from this query: "${query}"

    Extract:
    - Keywords (skills, descriptors, genre)
    - Location (city, country)
    - Role (Specific job title like Actor, Model, etc.)
    - Budget (if mentioned, normalized to number)

    Return JSON:
    {
      "keywords": ["..."],
      "location": "...",
      "role": "...",
      "budget": 1000
    }
    `;

    try {
      const response = await this.generateText(prompt, {
        temperature: 0.1, // High precision
        systemPrompt: "You are a precise search parser.",
      });

      return this.parseJSON(response) as {
        keywords: string[];
        location?: string;
        role?: string;
        budget?: number;
      };
    } catch (error) {
      logger.error("Search query parsing failed", error, "ProfileAI");
      return { keywords: [query] };
    }
  }
}

// Export singleton instance
export const profileAI = new ProfileAIService();
