import { NextRequest, NextResponse } from "next/server";
import { generatePostFromTopic, validateTopic } from "@/lib/openai";

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { topic } = body;

    // Validate the topic
    const validation = validateTopic(topic);
    if (!validation.valid) {
      return NextResponse.json({ error: validation.error }, { status: 400 });
    }

    // Generate the post using OpenAI
    const result = await generatePostFromTopic(topic.trim());

    return NextResponse.json({
      success: true,
      data: {
        postText: result.postText,
        imageUrl: result.imageUrl,
        newsContext: result.newsContext,
      },
    });
  } catch (error) {
    console.error("Generation error:", error);

    const errorMessage =
      error instanceof Error ? error.message : "Failed to generate post";

    // Check for specific error types and provide user-friendly messages
    if (errorMessage.includes("OPENAI_API_KEY")) {
      return NextResponse.json(
        {
          error:
            "API key not configured. Please set OPENAI_API_KEY in your environment.",
        },
        { status: 500 }
      );
    }

    // Rate limit / quota errors
    if (
      errorMessage.toLowerCase().includes("quota") ||
      errorMessage.toLowerCase().includes("rate") ||
      errorMessage.includes("429") ||
      errorMessage.toLowerCase().includes("insufficient_quota")
    ) {
      return NextResponse.json(
        {
          error:
            "API rate limit or quota exceeded. Please check your OpenAI billing or wait a moment and try again.",
          isRateLimit: true,
        },
        { status: 429 }
      );
    }

    // Generic server error
    return NextResponse.json(
      {
        error: `Generation failed: ${errorMessage.slice(0, 200)}`,
      },
      { status: 500 }
    );
  }
}

export async function GET() {
  return NextResponse.json({
    message: "Twitter Post Generator API",
    status: "healthy",
    provider: "OpenAI",
    models: {
      text: "gpt-4o-mini",
      image: "dall-e-3",
    },
    endpoints: {
      "POST /api/generate": {
        description: "Generate a Twitter post from a news topic",
        body: { topic: "string" },
        response: {
          success: "boolean",
          data: {
            postText: "string",
            imageUrl: "string (optional)",
            newsContext: "string (optional)",
          },
        },
      },
    },
  });
}
