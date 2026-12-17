import { NextResponse } from "next/server";
import { getSupabase } from "@/lib/supabase-server";
import { aiTurn } from "@/lib/demo/ai";

// Chat endpoint for the /hvac/demo page. It never errors to the visitor: whenever the AI is not allowed
// or not available it answers { source: "script" } and the browser runs its scripted turn.
// Nothing is stored except short-lived, hashed rate-limit counters (see demo_hit in Supabase).
export const dynamic = "force-dynamic";

const MAX_CHARS = 300;
const MAX_TURNS = 15; // customer messages per demo session
const VISITOR_LIMIT = 20; // messages per visitor per 10 minutes
const ALLOWED_HOSTS = /^(www\.jenisys\.in|jenisys\.in|localhost(:\d+)?|127\.0\.0\.1(:\d+)?|[\w-]+\.09tuhindas\.workers\.dev)$/;

const script = (reason) =>
  NextResponse.json({ source: "script", reason }, { headers: { "cache-control": "no-store" } });

async function sha256(text) {
  const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(text));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("").slice(0, 32);
}

// Counts this message against the visitor's 10-minute window and the global daily cap.
// Any failure (no database, no key) means "not allowed": the demo then stays scripted.
async function allowed(req) {
  try {
    const ip = (req.headers.get("cf-connecting-ip") || req.headers.get("x-forwarded-for") || "unknown").split(",")[0].trim();
    const day = new Date().toISOString().slice(0, 10);
    const window = Math.floor(Date.now() / 600000);
    const visitor = `v:${await sha256(`${day}|${ip}`)}:${window}`;
    const cap = Math.max(0, Number.parseInt(process.env.DEMO_DAILY_CAP || "500", 10) || 500);
    const { data, error } = await getSupabase().rpc("demo_hit", {
      p_visitor: visitor,
      p_day: `d:${day}`,
      p_visitor_limit: VISITOR_LIMIT,
      p_day_limit: cap,
    });
    if (error || !data) return "limit-check-failed";
    if (!data.visitor_ok) return "visitor-limit";
    if (!data.day_ok) return "daily-cap";
    return "ok";
  } catch {
    return "limit-check-failed";
  }
}

export async function POST(req) {
  // Only this site's own pages may use the endpoint.
  const origin = req.headers.get("origin");
  let host = "";
  try {
    host = origin ? new URL(origin).host : "";
  } catch {}
  if (!ALLOWED_HOSTS.test(host)) return NextResponse.json({ error: "Forbidden" }, { status: 403 });

  if (Number(req.headers.get("content-length") || 0) > 16000) return script("too-large");
  const body = await req.json().catch(() => null);
  const list = Array.isArray(body?.messages) ? body.messages : null;
  if (!list || list.length === 0 || list.length > 40) return script("bad-input");

  const messages = [];
  for (const m of list) {
    if (!m || (m.from !== "customer" && m.from !== "business") || typeof m.text !== "string") return script("bad-input");
    const text = m.text.trim().slice(0, MAX_CHARS);
    if (!text) return script("bad-input");
    messages.push({ from: m.from, text });
  }
  if (messages[messages.length - 1].from !== "customer") return script("bad-input");
  if (messages.filter((m) => m.from === "customer").length > MAX_TURNS) return script("turn-limit");

  const k = body.known && typeof body.known === "object" ? body.known : {};
  const pick = (v, max) => (typeof v === "string" && v.trim() ? v.trim().slice(0, max) : null);
  const known = { name: pick(k.name, 40), issue: pick(k.issue, 60), zip: pick(k.zip, 5), urgency: pick(k.urgency, 10) };

  if (!process.env.GEMINI_API_KEY && !process.env.GROQ_API_KEY) return script("no-keys");

  // Same known fields + same customer message = same answer, so a saved answer is reused (no API call,
  // no rate-limit hit). Cloudflare's edge cache, free; absent locally, where this is skipped.
  const cache = globalThis.caches?.default;
  const last = messages[messages.length - 1].text.toLowerCase().replace(/\s+/g, " ").replace(/[.!?]+$/, "");
  const cacheKey = new Request(`https://www.jenisys.in/__demo-cache/${await sha256(JSON.stringify(["v1", known, last]))}`);
  const hit = cache && (await cache.match(cacheKey).catch(() => null));
  if (hit) return NextResponse.json(await hit.json(), { headers: { "cache-control": "no-store", "server-timing": 'cache;desc="hit"' } });

  const t0 = Date.now();
  const gate = await allowed(req);
  if (gate !== "ok") return script(gate);
  const limitMs = Date.now() - t0;

  const { attempts, ...out } = await aiTurn(messages.slice(-16), known);
  const timing = [`limit;dur=${limitMs}`, ...attempts.map((a) => `${a.provider};dur=${a.ms};desc="${a.result}"`)].join(", ");
  if (!out.reply) {
    console.warn("demo chat: providers failed", JSON.stringify({ limitMs, attempts }));
    return NextResponse.json({ source: "script", reason: "providers-failed" }, { headers: { "cache-control": "no-store", "server-timing": timing } });
  }
  const result = { source: "ai", ...out };
  if (cache) await cache.put(cacheKey, Response.json(result, { headers: { "cache-control": "public, max-age=2592000" } })).catch(() => {});
  return NextResponse.json(result, { headers: { "cache-control": "no-store", "server-timing": timing } });
}
