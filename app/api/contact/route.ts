import { NextResponse } from "next/server";
const history = new Map<string, { count: number; until: number }>();
export async function POST(req: Request) {
  const fail = (error: string, status: number) =>
    NextResponse.json({ error }, { status });
  if (!req.headers.get("content-type")?.includes("application/json"))
    return fail("Expected JSON.", 415);
  const ip =
    req.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  const now = Date.now();
  for (const [k, v] of history) if (v.until < now) history.delete(k);
  const previous = history.get(ip);
  if (previous && previous.count >= 5)
    return fail("Too many requests. Try again later.", 429);
  history.set(ip, {
    count: (previous?.count || 0) + 1,
    until: previous?.until || now + 600000,
  });
  let data;
  try {
    const raw = await req.text();
    if (raw.length > 12000) return fail("Message is too large.", 413);
    data = JSON.parse(raw);
  } catch {
    return fail("Invalid request.", 400);
  }
  if (!data || typeof data !== "object" || data.website)
    return fail("Invalid request.", 400);
  const { name, email, message } = data;
  if (
    typeof name !== "string" ||
    typeof email !== "string" ||
    typeof message !== "string" ||
    !name.trim() ||
    name.length > 100 ||
    email.length > 200 ||
    !/^\S+@\S+\.\S+$/.test(email) ||
    !message.trim() ||
    message.length > 4000
  )
    return fail("Please check your name, email and message.", 400);
  const key = process.env.RESEND_API_KEY,
    from = process.env.CONTACT_FROM,
    to = process.env.CONTACT_TO;
  if (!key || !from || !to)
    return fail("Email delivery is not configured.", 503);
  try {
    const result = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${key}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        from,
        to: [to],
        reply_to: email,
        subject: `Portfolio enquiry from ${name.replace(/[\r\n]/g, " ")}`,
        text: `Name: ${name}\nEmail: ${email}\n\n${message}`,
      }),
      signal: AbortSignal.timeout(10000),
    });
    if (!result.ok)
      return fail("Email delivery failed. Please use the email link.", 502);
    return NextResponse.json({ sent: true });
  } catch {
    return fail("Email delivery unavailable.", 502);
  }
}
