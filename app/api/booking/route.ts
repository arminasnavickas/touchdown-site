import { NextResponse } from "next/server";

type BookingPayload = {
  name?: unknown;
  startDate?: unknown;
  plan?: unknown;
  telegram?: unknown;
  email?: unknown;
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function readRequiredString(value: unknown): string {
  return typeof value === "string" ? value.trim() : "";
}

export async function POST(request: Request) {
  let body: BookingPayload;
  try {
    body = (await request.json()) as BookingPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request body." }, { status: 400 });
  }

  const name = readRequiredString(body.name);
  const startDate = readRequiredString(body.startDate);
  const plan = readRequiredString(body.plan);
  const telegram = readRequiredString(body.telegram);
  const email = readRequiredString(body.email);

  if (!name || !startDate || !plan || !telegram || !EMAIL_PATTERN.test(email)) {
    return NextResponse.json(
      { error: "Please complete all required booking fields." },
      { status: 400 }
    );
  }

  const webhookUrl = process.env.BOOKING_WEBHOOK_URL?.trim();
  if (!webhookUrl) {
    console.error("BOOKING_WEBHOOK_URL is not configured.");
    return NextResponse.json(
      { error: "Booking logging is not configured." },
      { status: 500 }
    );
  }

  try {
    const upstream = await fetch(webhookUrl, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, startDate, plan, telegram, email }),
      redirect: "follow",
      signal: AbortSignal.timeout(10_000),
    });

    const text = await upstream.text();
    let parsed: { ok?: boolean } | null = null;
    try {
      parsed = JSON.parse(text) as { ok?: boolean };
    } catch {
      parsed = null;
    }

    if (!upstream.ok || !parsed?.ok) {
      console.error("Booking webhook failed", {
        status: upstream.status,
        bodyPreview: text.slice(0, 300),
      });
      return NextResponse.json(
        { error: "Could not save your booking right now. Please try again." },
        { status: 502 }
      );
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Booking webhook request error:", error);
    return NextResponse.json(
      { error: "Could not reach booking log service. Please try again." },
      { status: 502 }
    );
  }
}
