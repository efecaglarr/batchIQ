import { Resend } from "resend";
import { waitlistConfirmationEmail } from "./email-templates/waitlist-confirmation";
import { contactReceiptEmail } from "./email-templates/contact-receipt";
import { contactNotifyEmail } from "./email-templates/contact-notify";

let client: Resend | undefined;

function getResend(): Resend | null {
  const apiKey = process.env.RESEND_API_KEY;
  if (!apiKey) return null;
  if (!client) client = new Resend(apiKey);
  return client;
}

// EMAIL_FROM must be on a domain verified in Resend. Falls back to Resend's
// shared test domain so local/dev sends don't hard-fail without setup.
const FROM = process.env.EMAIL_FROM ?? "BatchIQ <onboarding@resend.dev>";

// Every send is wrapped so a Resend/network failure never fails the
// caller's DB write — the signup/message is already saved either way.
async function safeSend(payload: {
  to: string;
  subject: string;
  html: string;
}): Promise<void> {
  const resend = getResend();
  if (!resend) {
    console.warn("RESEND_API_KEY not set — skipping email send.");
    return;
  }
  try {
    await resend.emails.send({ from: FROM, ...payload });
  } catch (error) {
    console.error("email send failed:", error);
  }
}

export async function sendWaitlistConfirmation(email: string): Promise<void> {
  await safeSend({
    to: email,
    subject: "You're on the BatchIQ waitlist",
    html: waitlistConfirmationEmail(),
  });
}

export async function sendContactReceipt(email: string): Promise<void> {
  await safeSend({
    to: email,
    subject: "We got your message — BatchIQ",
    html: contactReceiptEmail(),
  });
}

export async function sendContactNotification(
  email: string,
  message: string,
): Promise<void> {
  const notifyTo = process.env.CONTACT_NOTIFY_EMAIL;
  if (!notifyTo) return;
  await safeSend({
    to: notifyTo,
    subject: `New contact message from ${email}`,
    html: contactNotifyEmail(email, message),
  });
}
