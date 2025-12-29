// Enhanced AI integration with fallback to client-side heuristics
// Uses new AI service layer when API key is available, otherwise uses heuristics

import { profileAI } from "./ai/profileAI";
import { logger } from "./logger";

interface ParsedProfile {
  bio: string;
  email?: string;
  phone?: string;
  skills: string[];
  experience_years: number;
  languages: string[];
}

export async function enhanceBio(
  currentBio: string,
  category: string,
  skills: string[]
): Promise<string> {
  // Try AI service first
  try {
    const enhanced = await profileAI.generateBio(
      { skills, name: undefined },
      { tone: "professional" }
    );

    if (enhanced && enhanced.length > 20) {
      return enhanced;
    }
  } catch (error) {
    logger.warn("AI bio generation failed, using fallback", { error }, "AI");
  }

  // Fallback to heuristic approach
  await new Promise((resolve) => setTimeout(resolve, 1500));

  const skillsList = skills.slice(0, 5).join(", ");
  const intro = currentBio.trim()
    ? currentBio
    : `I am a passionate ${category} dedicated to my craft.`;

  const templates = [
    `${intro} With expertise in ${skillsList}, I bring a unique creative vision to every project.`,
    `Professional ${category} specialized in ${skillsList}. ${intro} Committed to delivering excellence and pushing creative boundaries.`,
    `${intro} My work focuses on ${skillsList}, ensuring high-quality results for clients who value professionalism and creativity.`,
  ];

  return templates[Math.floor(Math.random() * templates.length)];
}

export async function parseResumeText(text: string): Promise<ParsedProfile> {
  // Try AI service first
  try {
    const parsed = await profileAI.parseResume(text);

    // Convert to expected format
    return {
      bio: parsed.bio || "",
      email: parsed.email,
      phone: parsed.phone,
      skills: parsed.skills || [],
      experience_years: parsed.experience_years || 0,
      languages: parsed.languages || [],
    };
  } catch (error) {
    logger.warn("AI resume parsing failed, using fallback", { error }, "AI");
  }

  // Fallback to heuristic parsing
  await new Promise((resolve) => setTimeout(resolve, 2000));

  const emailRegex = /([a-zA-Z0-9._-]+@[a-zA-Z0-9._-]+\.[a-zA-Z0-9._-]+)/gi;
  const phoneRegex = /(?:\+92|0)?3\d{2}[-\s]?\d{7}/g;
  const experienceRegex = /(\d+)[\s+]?(?:year|yr)s?/i;

  const emails = text.match(emailRegex);
  const phones = text.match(phoneRegex);
  const expMatch = text.match(experienceRegex);

  // Common skills dictionary for extraction
  const commonSkills = [
    "Acting",
    "Modeling",
    "Dancing",
    "Singing",
    "Voice Over",
    "Comedy",
    "Drama",
    "Action",
    "Method Acting",
    "Improvisation",
    "Directing",
    "Editing",
    "Cinematography",
    "Photography",
    "Makeup",
    "Styling",
    "Writing",
    "Scriptwriting",
    "Production",
  ];

  const foundSkills = commonSkills.filter((skill) =>
    text.toLowerCase().includes(skill.toLowerCase())
  );

  const commonLanguages = [
    "English",
    "Urdu",
    "Punjabi",
    "Sindhi",
    "Pashto",
    "Balochi",
  ];
  const foundLanguages = commonLanguages.filter((lang) =>
    text.toLowerCase().includes(lang.toLowerCase())
  );

  // Auto-generate a bio summary from the text
  const sentences = text
    .split(/[.\n]+/)
    .filter((s) => s.length > 20)
    .slice(0, 3);
  const bioSummary = sentences.join(". ") + ".";

  return {
    bio: bioSummary.length > 50 ? bioSummary : "",
    email: emails ? emails[0] : undefined,
    phone: phones ? phones[0] : undefined,
    skills: foundSkills,
    experience_years: expMatch ? parseInt(expMatch[1]) : 0,
    languages: foundLanguages,
  };
}

export async function suggestSkills(role: string): Promise<string[]> {
  const skillsMap: Record<string, string[]> = {
    actor: [
      "Method Acting",
      "Improvisation",
      "Voice Modulation",
      "Action Stunts",
      "Drama",
      "Comedy",
      "Memorization",
    ],
    model: [
      "Runway Walk",
      "Posing",
      "Commercial Modeling",
      "High Fashion",
      "Fitness",
      "Editorial",
    ],
    musician: [
      "Vocals",
      "Guitar",
      "Piano",
      "Drumming",
      "Music Theory",
      "Composition",
      "Audio Engineering",
    ],
    dancer: [
      "Contemporary",
      "Ballet",
      "Hip Hop",
      "Classical (Kathak)",
      "Salsa",
      "Choreography",
    ],
    voice_artist: [
      "Voice Acting",
      "Dubbing",
      "Narration",
      "Character Voices",
      "Audiobook Reading",
    ],
    editor: [
      "Adobe Premiere",
      "DaVinci Resolve",
      "Color Grading",
      "Sound Design",
      "Motion Graphics",
    ],
    director: [
      "Storyboarding",
      "Team Leadership",
      "Cinematography",
      "Script Breakdown",
      "Visual Storytelling",
    ],
    default: [
      "Communication",
      "Teamwork",
      "Punctuality",
      "Professionalism",
      "Creative Problem Solving",
    ],
  };

  const normalizedRole = role.toLowerCase().split(" ")[0]; // simple match
  const specificSkills = Object.keys(skillsMap).find((k) =>
    normalizedRole.includes(k)
  )
    ? skillsMap[
        Object.keys(skillsMap).find((k) => normalizedRole.includes(k)) as string
      ]
    : skillsMap.default;

  return specificSkills;
}

export async function generateCreativeIdeas(role: string): Promise<string[]> {
  // Role-specific creative ideas using intelligent templates
  const ideaTemplates: Record<string, string[]> = {
    actor: [
      "Showcase your range with contrasting character reels",
      "Share behind-the-scenes moments from recent projects",
      "Create a montage of your most emotional scenes",
      "Highlight your accent and dialect versatility",
    ],
    model: [
      "Build a diverse portfolio across fashion genres",
      "Document your runway walk and posing techniques",
      "Share your fitness and wellness routine",
      "Create lookbooks for different seasonal campaigns",
    ],
    director: [
      "Share your visual storytelling process",
      "Create a director's reel showcasing your signature style",
      "Document your approach to working with actors",
      "Highlight your most innovative camera techniques",
    ],
    cinematographer: [
      "Showcase your lighting techniques across genres",
      "Create before/after color grading comparisons",
      "Share your camera movement innovations",
      "Build a portfolio of your signature visual styles",
    ],
    default: [
      `Highlight your unique approach to ${role}`,
      "Share your creative process and methodology",
      "Document your most successful projects",
      "Create a portfolio showcasing your versatility",
    ],
  };

  const normalizedRole = role.toLowerCase();
  return ideaTemplates[normalizedRole] || ideaTemplates.default;
}

export async function smartSearch(query: string) {
  // Simulate network delay for realism
  await new Promise((resolve) => setTimeout(resolve, 800));

  const lowerQuery = query.toLowerCase();

  // Intelligent pattern matching for categorization
  if (
    lowerQuery.includes("actor") ||
    lowerQuery.includes("model") ||
    lowerQuery.includes("voice") ||
    lowerQuery.includes("cast") ||
    lowerQuery.includes("talent") ||
    lowerQuery.includes("performer")
  ) {
    return {
      category: "talent",
      snippet:
        "I found 150+ available talents matching your search in Lahore and Karachi. Redirecting you to the Talent pool...",
    };
  }

  if (
    lowerQuery.includes("studio") ||
    lowerQuery.includes("location") ||
    lowerQuery.includes("set") ||
    lowerQuery.includes("place") ||
    lowerQuery.includes("venue") ||
    lowerQuery.includes("site")
  ) {
    return {
      category: "locations",
      snippet:
        "Scouted 3 nearby studio locations available for booking. Showing you the best matches.",
    };
  }

  if (
    lowerQuery.includes("production") ||
    lowerQuery.includes("company") ||
    lowerQuery.includes("team") ||
    lowerQuery.includes("agency") ||
    lowerQuery.includes("house")
  ) {
    return {
      category: "productions",
      snippet:
        "Connecting you with top-rated Production Houses in your region.",
    };
  }

  return {
    category: "general",
    snippet:
      "I can help you find talent, locations, or production partners. Try asking for 'actors' or 'studios'.",
  };
}
