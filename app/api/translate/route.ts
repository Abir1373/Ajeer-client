import { NextResponse } from "next/server";
import { translate } from "@vitalets/google-translate-api";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      text?: string;
      target?: string;
    };
    const text = body.text?.trim();
    const target = body.target;

    if (!text || text.length > 5000 || !["ar", "en"].includes(target ?? "")) {
      return NextResponse.json(
        { error: "Invalid translation request." },
        { status: 400 },
      );
    }

    const result = await translate(text, {
      from: "auto",
      to: target as "ar" | "en",
    });

    return NextResponse.json({ text: result.text });
  } catch (error) {
    // Include the actual message so upstream failures aren't hidden as a generic Error.
    console.error(
      "Translation request failed:",
      error instanceof Error ? error.message : error,
    );
    return NextResponse.json(
      { error: "Translation failed. Try again later." },
      { status: 502 },
    );
  }
}
