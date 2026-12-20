import { NextResponse } from "next/server";
import { clientIp, rateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(req: Request) {
  if (!rateLimit(`email:${clientIp(req)}`, 5, 10 * 60_000)) {
    return NextResponse.json({ error: "Too many messages. Please try again later." }, { status: 429 });
  }
  const endpoint = process.env.FORMSPREE_ENDPOINT || "https://formspree.io/f/mvzwdera";
  if (!endpoint) return NextResponse.json({ error: "Formspree endpoint not configured." }, { status: 500 });

  let data: Record<string, unknown>;
  try {
    data = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  if (typeof data.company === "string" && data.company.trim()) {
    return NextResponse.json({ success: true });
  }
  const name = typeof data.name === "string" ? data.name.trim() : "";
  const email = typeof data.email === "string" ? data.email.trim() : "";
  const message = typeof data.message === "string" ? data.message.trim() : "";
  if (!name || !email || !message) return NextResponse.json({ error: "Name, email and message are required." }, { status: 400 });
  if (!EMAIL_RE.test(email)) return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
  if (name.length > 120 || email.length > 200 || message.length > 5000) return NextResponse.json({ error: "Message is too long." }, { status: 400 });

  try {
    const res = await fetch(endpoint, {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ name, email, message }),
    });
    if (res.ok) return NextResponse.json({ success: true, message: "Email sent successfully!" });
    const err = await res.json().catch(() => ({}));
    return NextResponse.json({ error: err?.error || err?.message || "Failed to send email." }, { status: res.status });
  } catch {
    return NextResponse.json({ error: "Failed to send email. Please try again later." }, { status: 500 });
  }
}
