import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const subscribers = new Set<string>();

export async function POST(req: Request) {
  try {
    const body = (await req.json().catch(() => ({}))) as { email?: unknown };
    const raw = typeof body.email === "string" ? body.email.trim().toLowerCase() : "";

    if (!raw) {
      return NextResponse.json(
        { error: "Please enter your email address." },
        { status: 400 }
      );
    }

    if (raw.length > 254 || !EMAIL_REGEX.test(raw)) {
      return NextResponse.json(
        { error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    if (subscribers.has(raw)) {
      return NextResponse.json({
        ok: true,
        alreadySubscribed: true,
        message: "You're already subscribed to Niara Jewels updates.",
      });
    }

    subscribers.add(raw);
    return NextResponse.json({
      ok: true,
      alreadySubscribed: false,
      message: "Thank you for subscribing. Watch your inbox for our 925 silver edits.",
    });
  } catch {
    return NextResponse.json(
      { error: "Unable to process your subscription right now. Please try again." },
      { status: 500 }
    );
  }
}
