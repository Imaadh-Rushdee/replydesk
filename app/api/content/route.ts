import Groq from "groq-sdk";
import { NextRequest, NextResponse } from "next/server";

const client = new Groq({
  apiKey: process.env.GROQ_API_KEY,
});

export async function POST(req: NextRequest) {
  try {
    const { businessName, businessType, platform, postType, details } = await req.json();

    const response = await client.chat.completions.create({
      model: "llama-3.3-70b-versatile",
      max_tokens: 1024,
      messages: [
        {
          role: "user",
          content: `You are a social media expert for a small business called "${businessName}", which is a ${businessType}.
Write a ${postType} post for ${platform}.
Topic: ${details}

Rules:
- Write only the post content, nothing else
- Include relevant emojis
- Include 5 relevant hashtags at the end
- Keep it engaging and natural
- Match the tone of ${platform}`,
        },
      ],
    });

    const post = response.choices[0]?.message?.content || "";
    return NextResponse.json({ post });
  } catch (error: any) {
    console.error("API Error:", error);
    return NextResponse.json(
      { error: error.message || "Something went wrong" },
      { status: 500 }
    );
  }
}