// Shared HTML shell for transactional emails. Inline styles only — most
// email clients strip <style> blocks and ignore Tailwind entirely. Colors
// match tailwind.config.ts (paper/ink/signal) so emails feel on-brand.
export function emailLayout(bodyHtml: string): string {
  return `<!doctype html>
<html>
  <body style="margin:0;padding:0;background-color:#F7F6F2;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,sans-serif;">
    <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color:#F7F6F2;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="480" cellpadding="0" cellspacing="0" style="background-color:#FFFFFF;border:1px solid #D9D7CF;max-width:480px;width:100%;">
            <tr>
              <td style="padding:32px;">
                <p style="margin:0 0 24px;font-size:13px;font-weight:700;letter-spacing:0.05em;text-transform:uppercase;color:#C2410C;">BatchIQ</p>
                ${bodyHtml}
                <p style="margin:32px 0 0;font-size:12px;color:#79847E;border-top:1px solid #D9D7CF;padding-top:16px;">
                  BatchIQ — plain-language quality risk reports for batch manufacturers.
                </p>
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;
}
