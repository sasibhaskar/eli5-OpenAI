import OpenAI from "openai";
import { NextResponse } from "next/server";

const client = new OpenAI();

export async function POST(req: Request) {
  if (!process.env.OPENAI_API_KEY) {
    return NextResponse.json(
      { error: "OPENAI_API_KEY is missing from .env.local" },
      { status: 500 }
    );
  }

  let topic: string;
  try {
    const body = await req.json();
    topic = body.topic;
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  if (!topic || typeof topic !== "string") {
    return NextResponse.json({ error: "Topic is required" }, { status: 400 });
  }

  try {
    const completion = await client.chat.completions.create({
      model: "gpt-5.4-mini",
      max_completion_tokens: 1024,
      messages: [
        {
          role: "system",
          content:
            "You are a brilliant, warm teacher who loves explaining things simply. " +
            "You explain complex topics as if talking to a curious 5-year-old. " +
            "Use short sentences, fun analogies, and relatable comparisons (like toys, food, family, animals). " +
            "Always make the person feel smart for asking. " +
            "Keep responses to 3–4 short paragraphs. No bullet points or headers — just friendly prose.",
        },
        {
          role: "user",
          content: `Please explain "${topic}" like I'm 5 years old.`,
        },
      ],
    });

    const text = completion.choices[0]?.message?.content ?? "";
    return NextResponse.json({ explanation: text });
  } catch (error: unknown) {
    const message =
      error instanceof Error ? error.message : "Unknown error occurred";
    console.error("OpenAI API error:", message);
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
