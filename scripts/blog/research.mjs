#!/usr/bin/env node
// Free keyword research for the blog autopilot: Bing search volume + Google autocomplete. No paid credits.
//
//   node scripts/blog/research.mjs "workato vs zapier" "real estate lead follow up"
//   node scripts/blog/research.mjs --country in "ai automation agency"      (us is the default)
//
// Needs BING_WEBMASTER_API_KEY for volume. Without it, or when Bing fails, volume is "unmeasured" and the rest still runs.
// Bing publishes nothing for low-volume phrases, so an empty answer is "unmeasured" too, never "no demand".

import fs from "node:fs";
import { pathToFileURL } from "node:url";

const BING = "https://ssl.bing.com/webmaster/api.svc/json";
const STOP = new Set(["with", "from", "what", "best", "your", "that", "this", "does", "near", "small", "business", "company", "services"]);

const words = (s) => s.toLowerCase().match(/[a-z0-9]+/g) || [];
const norm = (s) => words(s).join(" ");

// Bing matches loosely ("zapier" returns "zappos"), so keep only phrases sharing more than half the seed's real words.
export function relevant(seed, phrase) {
  const want = [...new Set(words(seed).filter((w) => w.length > 2 && !STOP.has(w)))];
  const has = new Set(words(phrase));
  return want.length > 0 && want.filter((w) => has.has(w)).length > want.length / 2;
}

// Rows are weekly, and weeks without data are missing: use calendar time, not the last four rows.
export function last28Days(rows, now = Date.now()) {
  const recent = rows.filter((r) => now - Number(r.Date.match(/\d+/)[0]) <= 28 * 864e5);
  return recent.length ? recent.reduce((n, r) => n + r.Impressions, 0) : null;
}

async function getJson(url) {
  const res = await fetch(url, { signal: AbortSignal.timeout(20000) });
  if (!res.ok) throw new Error(`http ${res.status}`);
  return res.json();
}

async function bing(method, params) {
  const key = process.env.BING_WEBMASTER_API_KEY;
  if (!key) throw new Error("BING_WEBMASTER_API_KEY is not set");
  return (await getJson(`${BING}/${method}?${new URLSearchParams({ ...params, apikey: key })}`)).d || [];
}

async function research(q, country) {
  const errors = [];
  // Only the message is kept: the request URL contains the key.
  const attempt = (name, p) => p.catch((e) => (errors.push(`${name}: ${e.message}`), []));
  const day = (ago) => new Date(Date.now() - ago * 864e5).toISOString().slice(0, 10);
  const market = { q, country, language: `en-${country.toUpperCase()}` };
  const [stats, related, suggest] = await Promise.all([
    attempt("bing volume", bing("GetKeywordStats", market)),
    attempt("bing related", bing("GetRelatedKeywords", { ...market, startDate: day(90), endDate: day(1) })),
    attempt("autocomplete", getJson(`https://suggestqueries.google.com/complete/search?${new URLSearchParams({ client: "firefox", hl: "en", gl: country, q })}`)),
  ]);
  const suggestions = suggest[1] || [];
  return {
    keyword: q,
    country,
    bingLast4Weeks: last28Days(stats) ?? "unmeasured",
    inGoogleAutocomplete: suggestions.some((s) => norm(s) === norm(q)),
    autocomplete: suggestions,
    bingRelated90Days: related
      .filter((r) => relevant(q, r.Query))
      .sort((a, b) => b.Impressions - a.Impressions)
      .slice(0, 15)
      .map((r) => `${r.Query} (${r.Impressions})`),
    ...(errors.length && { errors }),
  };
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const args = process.argv.slice(2);
  const i = args.indexOf("--country");
  const country = i >= 0 ? args.splice(i, 2)[1] : "us";
  if (!args.length || !/^[a-z]{2}$/.test(country || "")) {
    console.error('Usage: node scripts/blog/research.mjs [--country us] "keyword" ["keyword" …]');
    process.exit(1);
  }
  const registry = JSON.parse(fs.readFileSync(new URL("../../content/blog/registry.json", import.meta.url), "utf8"));
  const taken = new Map(Object.entries(registry.reservedKeywords).map(([k, url]) => [norm(k), url]));
  const out = [];
  for (const q of args) out.push({ ...(await research(q, country)), alreadyTargetedBy: taken.get(norm(q)) || null });
  console.log(JSON.stringify(out, null, 2));
}
