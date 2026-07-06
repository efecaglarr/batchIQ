import { emailLayout } from "./layout";

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

export function contactNotifyEmail(email: string, message: string): string {
  return emailLayout(`
    <h1 style="margin:0 0 16px;font-size:20px;color:#1C2321;">New contact message</h1>
    <p style="margin:0 0 8px;font-size:14px;color:#4A544F;">
      <strong style="color:#1C2321;">From:</strong> ${escapeHtml(email)}
    </p>
    <p style="margin:0;font-size:14px;line-height:1.6;color:#4A544F;white-space:pre-wrap;">${escapeHtml(message)}</p>
  `);
}
