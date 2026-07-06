import { NextRequest, NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { sendContactNotification, sendContactReceipt } from "@/lib/email";
import { isRateLimited } from "@/lib/rate-limit";
import { contactMessageSchema } from "@/lib/validation";

export const runtime = "nodejs";

function clientIp(request: NextRequest): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) return forwarded.split(",")[0].trim();
  return request.headers.get("x-real-ip") ?? "unknown";
}

export async function POST(request: NextRequest) {
  if (isRateLimited(clientIp(request))) {
    return NextResponse.json(
      { ok: false, error: "Too many requests. Please try again later." },
      { status: 429 },
    );
  }

  let body: unknown;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "Invalid request body." },
      { status: 400 },
    );
  }

  const parsed = contactMessageSchema.safeParse(body);
  if (!parsed.success) {
    const message = parsed.error.issues[0]?.message ?? "Invalid input.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }

  const { email, message } = parsed.data;

  try {
    const sql = getSql();
    await sql`
      insert into contact_messages (email, message)
      values (${email}, ${message})
    `;
  } catch (error) {
    console.error("contact insert failed:", error);
    return NextResponse.json(
      { ok: false, error: "Something went wrong on our end. Please try again." },
      { status: 500 },
    );
  }

  await Promise.all([
    sendContactReceipt(email),
    sendContactNotification(email, message),
  ]);

  return NextResponse.json({ ok: true }, { status: 201 });
}
