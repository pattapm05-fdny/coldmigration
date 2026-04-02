export async function sendEmail(
  apiKey: string,
  options: {
    to: string;
    from: string;
    subject: string;
    text: string;
  }
): Promise<boolean> {
  if (!apiKey) {
    console.warn("RESEND_API_KEY not configured, skipping email");
    return false;
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${apiKey}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      from: options.from,
      to: [options.to],
      subject: options.subject,
      text: options.text,
    }),
  });

  return res.ok;
}
