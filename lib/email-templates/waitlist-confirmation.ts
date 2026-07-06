import { emailLayout } from "./layout";

export function waitlistConfirmationEmail(): string {
  return emailLayout(`
    <h1 style="margin:0 0 16px;font-size:20px;color:#1C2321;">You're on the list</h1>
    <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#4A544F;">
      Thanks for signing up for early access to BatchIQ. We're building a tool
      that reads the batch/quality Excel files you already keep and flags
      risky batches before they get rejected — no ERP, no IT project.
    </p>
    <p style="margin:0;font-size:14px;line-height:1.6;color:#4A544F;">
      We'll email you as soon as it's ready to try. No spam in the meantime.
    </p>
  `);
}
