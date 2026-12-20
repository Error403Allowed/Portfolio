import { NextResponse } from "next/server";
import { buildPortfolioContext } from "@/lib/portfolioContext";
import { clientIp, rateLimit } from "@/lib/rateLimit";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const RETIRED = new Set(["meta-llama/llama-4-scout-17b-16e-instruct"]);
const RETRYABLE = new Set([408, 409, 425, 429, 500, 502, 503, 504]);
const GROQ_URL = "https://api.groq.com/openai/v1/chat/completions";
const DEFAULT_MODELS = "openai/gpt-oss-120b,openai/gpt-oss-20b";
const MAX_HISTORY = 12;
const MAX_CHARS = 2000;
const MAX_SENTENCES = 2;
const MAX_WORDS = 60;
const MAX_TOKENS = 500;

const STYLE_PROMPT = `
Response style rules:
- Sound natural and conversational, not robotic.
- Keep responses short and clear: 1 sentence preferred, 2 sentences maximum.
- Answer the user's direct question first.
- If relevant portfolio info is missing, say so plainly in one short sentence.
`.trim();

const SYSTEM_PROMPT = buildPortfolioContext();
let cursor = 0;

type Msg = { role: "user" | "assistant"; content: string };

function keyPool(): string[] {
  const keys = Object.entries(process.env)
    .filter(([k, v]) => k.startsWith("GROQ_API_KEY") && typeof v === "string" && v.trim())
    .sort(([a], [b]) => a.localeCompare(b))
    .map(([, v]) => (v as string).trim());
  return [...new Set(keys)];
}

function sanitize(messages: unknown): Msg[] {
  if (!Array.isArray(messages)) return [];
  return messages
    .filter((m): m is Msg => !!m && (m.role === "user" || m.role === "assistant") && typeof m.content === "string")
    .slice(-MAX_HISTORY)
    .map((m) => ({ role: m.role, content: m.content.trim().slice(0, MAX_CHARS) }))
    .filter((m) => m.content.length > 0);
}

function finalize(text: string): string {
  const cleaned = text.replace(/\*\*|__|`/g, "").replace(/\s+/g, " ").trim();
  let out = cleaned.split(/(?<=[.!?])\s+/).slice(0, MAX_SENTENCES).join(" ");
  const words = out.split(/\s+/);
  if (words.length > MAX_WORDS) out = `${words.slice(0, MAX_WORDS).join(" ")}...`;
  return /[.!?]$/.test(out) || !out ? out : `${out}.`;
}

async function ask(key: string, messages: Msg[], model: string) {
  try {
    const res = await fetch(GROQ_URL, {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model,
        temperature: 0.3,
        max_tokens: MAX_TOKENS,
        ...(model.includes("gpt-oss") ? { reasoning_effort: "low", include_reasoning: false } : {}),
        messages: [{ role: "system", content: SYSTEM_PROMPT }, { role: "system", content: STYLE_PROMPT }, ...messages],
      }),
    });
    const payload = await res.json().catch(() => ({}));
    const content = payload?.choices?.[0]?.message?.content;
    if (!res.ok) return { ok: false as const, status: res.status, error: payload?.error?.message ?? "Groq API request failed." };
    if (typeof content !== "string" || !content.trim()) return { ok: false as const, status: 502, error: "Groq returned an empty response." };
    return { ok: true as const, answer: finalize(content) };
  } catch {
    return { ok: false as const, status: 503, error: "Unable to reach Groq." };
  }
}

export async function POST(req: Request) {
  if (!rateLimit(`chat:${clientIp(req)}`, 20, 60_000)) {
    return NextResponse.json({ error: "Too many requests. Slow down a little." }, { status: 429 });
  }
  const keys = keyPool();
  if (keys.length === 0) {
    return NextResponse.json({ error: "No Groq API keys configured. Add GROQ_API_KEY_1 to .env.local." }, { status: 500 });
  }
  let body: { messages?: unknown };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON request body." }, { status: 400 });
  }
  const messages = sanitize(body?.messages);
  if (messages.length === 0) return NextResponse.json({ error: "A non-empty messages array is required." }, { status: 400 });

  const models = [...new Set([...(process.env.GROQ_MODEL || "").split(","), ...DEFAULT_MODELS.split(",")].map((s) => s.trim()).filter((s) => s && !RETIRED.has(s)))];
  const start = cursor % keys.length;
  cursor = (cursor + 1) % keys.length;
  const ordered = keys.slice(start).concat(keys.slice(0, start));

  let lastError = "AI service unavailable.";
  for (const key of ordered) {
    for (const model of models) {
      const r = await ask(key, messages, model);
      if (r.ok) return NextResponse.json({ answer: r.answer });
      lastError = r.error;
      const missing = r.status === 404 || /does not exist|not found|decommission|deprecat/i.test(r.error);
      if (missing) continue; // try the next model
      if (RETRYABLE.has(r.status) || r.status === 401 || r.status === 403) break; // try the next key
      return NextResponse.json({ error: r.error }, { status: r.status });
    }
  }
  return NextResponse.json({ error: lastError }, { status: 503 });
}
