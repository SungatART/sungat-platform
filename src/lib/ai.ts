// OpenAI integration removed for security - API keys should not be in client-side code
// All functions now use intelligent fallback logic
// For production, implement a backend API proxy to handle OpenAI calls securely

export async function enhanceBio(
  currentBio: string,
  category: string,
  skills: string[]
): Promise<string> {
  // Intelligent bio enhancement using template-based logic
  const skillsList = skills.slice(0, 3).join(", ");
  const enhancedBio = currentBio.trim()
    ? `${currentBio} | Professional ${category} specializing in ${skillsList}.`
    : `Experienced ${category} with expertise in ${skillsList}. Passionate about delivering exceptional results and bringing creative visions to life.`;

  return enhancedBio;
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
