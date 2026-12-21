import { person } from "../../data";
const recent = new Map<string, number>();
const response = (status: number) => new Response(null, { status });
export async function POST(req: Request) {
  const origin = req.headers.get("origin");
  const host = req.headers.get("host");
  const local = host && /^(localhost|127\.0\.0\.1)(:\d+)?$/.test(host);
  if (
    !origin ||
    ![
      process.env.SITE_URL,
      local ? "http://" + host : "https://" + host,
    ].includes(origin)
  )
    return response(403);
  if (!req.headers.get("content-type")?.startsWith("application/json"))
    return response(415);
  if (!req.body || Number(req.headers.get("content-length")) > 16000)
    return response(413);
  const reader = req.body.getReader(),
    decoder = new TextDecoder();
  let size = 0,
    raw = "";
  try {
    for (;;) {
      const { value, done } = await reader.read();
      if (done) break;
      size += value.length;
      if (size > 16000) {
        await reader.cancel();
        return response(413);
      }
      raw += decoder.decode(value, { stream: true });
    }
    const { email, message, company } = JSON.parse(raw + decoder.decode());
    if (
      company ||
      typeof email !== "string" ||
      email.length > 254 ||
      !/^[-a-zA-Z0-9._+]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/.test(email) ||
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 3000
    )
      return response(400);
    const { RESEND_API_KEY, CONTACT_FROM } = process.env;
    if (!RESEND_API_KEY || !CONTACT_FROM) return response(503);
    const key = process.env.VERCEL
      ? req.headers.get("x-vercel-forwarded-for") ||
        req.headers.get("x-forwarded-for") ||
        "unknown"
      : "local";
    const now = Date.now();
    for (const [k, t] of recent) if (now - t > 60000) recent.delete(k);
    if (recent.has(key) || recent.size >= 1000) return response(429);
    recent.set(key, now);
    try {
      const result = await fetch("https://api.resend.com/emails", {
        method: "POST",
        signal: AbortSignal.timeout(8000),
        headers: {
          Authorization: "Bearer " + RESEND_API_KEY,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: CONTACT_FROM,
          to: [person.email],
          reply_to: email,
          subject: "Portfolio enquiry",
          text: email + "\n\n" + message.trim(),
        }),
      });
      return response(result.ok ? 202 : 502);
    } catch {
      return response(502);
    }
  } catch {
    return response(400);
  }
}
