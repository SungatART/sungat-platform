import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY,
  dangerouslyAllowBrowser: true // Enabling client-side usage as requested
});

export async function enhanceBio(currentBio: string, category: string, skills: string[]): Promise<string> {
  // If no key is present, fall back to basic enhancement
  if (!import.meta.env.VITE_OPENAI_API_KEY) {
    console.warn('No OpenAI API key found, using fallback.');
    return `Professional ${category} skilled in ${skills.slice(0, 3).join(', ')}. ${currentBio}`;
  }

  try {
    const prompt = `
      You are a professional talent profile editor. 
      Enhance the following bio for a ${category} who has skills in: ${skills.join(', ')}.
      
      Current Bio: "${currentBio}"
      
      Goal: Make it professional, captivating, and industry-standard. Keep it under 150 words.
      Return ONLY the enhanced bio text, nothing else.
    `;

    const completion = await openai.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "gpt-4o",
    });

    return completion.choices[0].message.content || currentBio;
  } catch (error) {
    console.error('OpenAI API Error:', error);
    // Fallback if API fails
    return currentBio;
  }
}

export async function generateCreativeIdeas(role: string): Promise<string[]> {
  if (!import.meta.env.VITE_OPENAI_API_KEY) {
    return [
      `Highlight your unique style for ${role}`,
      "Share your creative process"
    ];
  }

  try {
    const prompt = `Generate 4 short, creative, and specific portfolio content ideas for a ${role}. Return only the ideas as a JSON array of strings.`;

    const completion = await openai.chat.completions.create({
      messages: [{ role: "user", content: prompt }],
      model: "gpt-4o",
      response_format: { type: "json_object" }
    });

    const content = completion.choices[0].message.content;
    if (content) {
      const parsed = JSON.parse(content);
      return parsed.ideas || parsed.content || [];
    }
    return [];
  } catch (error) {
    console.error('OpenAI Idea Gen Error:', error);
    return [];
  }
}
