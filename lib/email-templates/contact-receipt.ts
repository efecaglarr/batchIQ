import { emailLayout } from "./layout";

export function contactReceiptEmail(): string {
  return emailLayout(`
    <h1 style="margin:0 0 16px;font-size:20px;color:#1C2321;">Message received</h1>
    <p style="margin:0;font-size:14px;line-height:1.6;color:#4A544F;">
      Thanks for reaching out. We read every message and reply by email,
      usually within a couple of business days.
    </p>
  `);
}
