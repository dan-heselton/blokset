export function mailEnabled(env) {
  return Boolean(env.RESEND_API_KEY && env.MAIL_FROM);
}

export async function sendAccountMail(env, email, link, reset = false, expires = "") {
  if (!mailEnabled(env)) return "manual";
  const subject = reset ? "Reset your Blokset password" : "Your invitation to Blokset";
  const message = reset
    ? "Choose a new password within 30 minutes. If you didn't request this, ignore this email."
    : "Choose a password to open the Blokset component library. This invitation is valid for 14 days."
      + (expires ? ` Your beta access ends on ${expires} (UTC).` : "");
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${env.RESEND_API_KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({ from: env.MAIL_FROM, to: [email], subject, text: `${subject}\n\n${message}\n\n${link}` }),
      signal: AbortSignal.timeout(8000),
    });
    if (response.ok) return "sent";
    console.warn("Resend rejected account email", response.status);
  } catch {
    console.warn("Resend unavailable");
  }
  return "failed";
}
