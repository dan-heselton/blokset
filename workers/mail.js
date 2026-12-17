export function mailEnabled(env) {
  return Boolean(env.RESEND_API_KEY && env.MAIL_FROM);
}

function emailHtml({ subject, headline, body, ctaLabel, ctaUrl, footer }) {
  return `<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="color-scheme" content="light">
<title>${subject}</title>
</head>
<body style="margin:0;padding:0;background:#fbfaf7;font-family:Inter,system-ui,sans-serif;font-size:16px;line-height:1.5;color:#141414;-webkit-font-smoothing:antialiased;">
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#fbfaf7;padding:40px 20px;">
    <tr>
      <td align="center">
        <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;">

          <!-- Logo -->
          <tr>
            <td style="padding-bottom:32px;">
              <table role="presentation" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="background:#141414;width:26px;height:26px;border-radius:7px;vertical-align:middle;" align="center">
                    <div style="width:10px;height:10px;background:#ff5b2e;border-radius:2px;margin:auto;"></div>
                  </td>
                  <td style="padding-left:10px;font-family:'Inter Tight',Inter,system-ui,sans-serif;font-size:17px;font-weight:700;letter-spacing:-0.02em;color:#141414;vertical-align:middle;">
                    Blokset
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Card -->
          <tr>
            <td style="background:#ffffff;border-radius:16px;border:1px solid #e7e3da;padding:40px 40px 36px;">

              <h1 style="margin:0 0 12px;font-family:'Inter Tight',Inter,system-ui,sans-serif;font-size:26px;font-weight:600;letter-spacing:-0.03em;line-height:1.15;color:#141414;">
                ${headline}
              </h1>

              <p style="margin:0 0 32px;color:#5c5a54;font-size:15px;line-height:1.6;">
                ${body}
              </p>

              <a href="${ctaUrl}"
                 style="display:inline-block;background:#141414;color:#ffffff;text-decoration:none;font-size:15px;font-weight:600;padding:14px 28px;border-radius:10px;letter-spacing:-0.01em;">
                ${ctaLabel}
              </a>

              <p style="margin:28px 0 0;font-size:13px;color:#5c5a54;word-break:break-all;">
                Or copy this link: <a href="${ctaUrl}" style="color:#141414;">${ctaUrl}</a>
              </p>

            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="padding-top:24px;font-size:13px;color:#5c5a54;line-height:1.5;">
              ${footer}
            </td>
          </tr>

        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

export async function sendAccountMail(env, email, link, reset = false, expires = "") {
  if (!mailEnabled(env)) return "manual";

  const expiryNote = expires ? ` Your beta access ends on ${expires} (UTC).` : "";

  const subject = reset ? "Reset your Blokset password" : "Your invitation to Blokset";

  const html = reset
    ? emailHtml({
        subject,
        headline: "Reset your password",
        body: "We received a request to reset your Blokset password. Click the button below to choose a new one. This link expires in 30 minutes.",
        ctaLabel: "Reset password",
        ctaUrl: link,
        footer: "If you didn't request a password reset, you can safely ignore this email — your account is unchanged.",
      })
    : emailHtml({
        subject,
        headline: "You're invited to Blokset",
        body: `You've been invited to the Blokset component library. Click the button below to choose a password and get started. This invitation link is valid for 14 days.${expiryNote}`,
        ctaLabel: "Accept invitation",
        ctaUrl: link,
        footer: "If you weren't expecting this invitation, you can safely ignore it.",
      });

  const text = reset
    ? `Reset your Blokset password\n\nChoose a new password within 30 minutes. If you didn't request this, ignore this email.\n\n${link}`
    : `Your invitation to Blokset\n\nChoose a password to open the Blokset component library. This invitation is valid for 14 days.${expiryNote}\n\n${link}`;

  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.MAIL_FROM, to: [email], subject, html, text }),
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return "sent";
    console.warn("Resend rejected account email", response.status);
  } catch {
    console.warn("Resend unavailable");
  }
  return "failed";
}
