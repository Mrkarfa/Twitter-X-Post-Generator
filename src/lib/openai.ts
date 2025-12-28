import OpenAI from "openai";

// Initialize the OpenAI client
const getOpenAIClient = () => {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error("OPENAI_API_KEY environment variable is not set");
  }
  return new OpenAI({ apiKey });
};

export interface GeneratedPost {
  postText: string;
  imageBase64?: string;
  imageUrl?: string;
  newsContext?: string;
}

export interface GenerationError {
  message: string;
  code?: string;
}

/**
 * Generate a Twitter/X post from a news topic using OpenAI
 * Uses GPT-4o for text generation and DALL-E 3 for image generation
 */
export async function generatePostFromTopic(
  topic: string
): Promise<GeneratedPost> {
  const openai = getOpenAIClient();

  // Step 1: Generate post text using GPT-4o
  const textResponse = await openai.chat.completions.create({
    model: "gpt-4o-mini", // Using gpt-4o-mini for cost efficiency
    messages: [
      {
        role: "system",
        content: `You are a social media expert who creates viral Twitter/X posts. You have access to the latest news and trends. Always create engaging, factual content based on recent developments.`,
      },
      {
        role: "user",
        content: `Create a compelling Twitter/X post about the news topic: "${topic}"

Requirements:
- Must be under 280 characters
- Should be attention-grabbing and shareable
- Include relevant emojis (1-3 max)
- Can include 1-2 relevant hashtags
- Should convey the key news point clearly
- Be factual and timely
- Write in an engaging, conversational tone

Respond ONLY with a JSON object in this exact format:
{
  "postText": "your tweet text here (max 280 chars)",
  "newsHeadline": "brief summary of the news story",
  "newsSource": "general source like 'Tech News' or 'Recent Reports'"
}`,
      },
    ],
    response_format: { type: "json_object" },
    temperature: 0.8,
    max_tokens: 500,
  });

  const postResult = JSON.parse(
    textResponse.choices[0]?.message?.content || "{}"
  );

  if (!postResult.postText) {
    throw new Error("Failed to generate post text");
  }

  // Step 2: Generate an image using DALL-E 3
  let imageUrl: string | undefined;

  try {
    const imageResponse = await openai.images.generate({
      model: "dall-e-3",
      prompt: `Create a visually striking, modern social media image for a Twitter post about: "${topic}". 

The image should be:
- Eye-catching and professional
- Suitable for social media
- Clean and modern design with vibrant colors
- NO TEXT or words in the image
- High quality and visually appealing
- Abstract or symbolic representation of: ${postResult.newsHeadline || topic}

Style: Modern, minimalist, professional, social media ready`,
      n: 1,
      size: "1024x1024",
      quality: "standard",
      style: "vivid",
    });

    imageUrl = imageResponse.data?.[0]?.url;
  } catch (imageError) {
    console.error(
      "Image generation failed (continuing without image):",
      imageError
    );
    // Continue without image - post text is still valuable
  }

  return {
    postText: postResult.postText,
    imageUrl,
    newsContext: postResult.newsHeadline
      ? `${postResult.newsHeadline}${
          postResult.newsSource ? ` (${postResult.newsSource})` : ""
        }`
      : undefined,
  };
}

/**
 * Validate that a topic is suitable for news search
 */
export function validateTopic(topic: string): {
  valid: boolean;
  error?: string;
} {
  if (!topic || topic.trim().length === 0) {
    return { valid: false, error: "Please enter a news topic" };
  }

  if (topic.trim().length < 3) {
    return { valid: false, error: "Topic must be at least 3 characters" };
  }

  if (topic.trim().length > 200) {
    return { valid: false, error: "Topic must be less than 200 characters" };
  }

  return { valid: true };
}
