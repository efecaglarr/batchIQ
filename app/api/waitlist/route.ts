import { NextRequest, NextResponse } from "next/server";
import { getSql } from "@/lib/db";
import { sendWaitlistConfirmation } from "@/lib/email";
import { isRateLimited } from "@/lib/rate-limit";
import { waitlistSignupSchema } from "@/lib/validation";

export const runtime = "nodejs";

function clientIp(request: NextRequest): string {
  // Vercel sets x-forwarded-for; the first entry is the original client.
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

  const parsed = waitlistSignupSchema.safeParse(body);
  if (!parsed.success) {
    const message =
      parsed.error.issues[0]?.message ?? "Invalid input.";
    return NextResponse.json({ ok: false, error: message }, { status: 400 });
  }

  const { email, companyName, industry, companySize, source } = parsed.data;

  let inserted = false;
  try {
    const sql = getSql();
    // ON CONFLICT DO NOTHING: a duplicate email is treated as success so
    // the response never reveals whether an address was already signed up.
    const result = await sql`
      insert into waitlist_signups (email, company_name, industry, company_size, source)
      values (
        ${email},
        ${companyName ?? null},
        ${industry ?? null},
        ${companySize ?? null},
        ${source ?? null}
      )
      on conflict (email) do nothing
    `;
    inserted = result.count > 0;
  } catch (error) {
    console.error("waitlist insert failed:", error);
    return NextResponse.json(
      { ok: false, error: "Something went wrong on our end. Please try again." },
      { status: 500 },
    );
  }

  // Only email on a genuine new signup — a resubmit of an existing address
  // hits ON CONFLICT DO NOTHING and shouldn't re-send the confirmation.
  if (inserted) {
    await sendWaitlistConfirmation(email);
  }

  return NextResponse.json({ ok: true }, { status: 201 });
}
