#!/usr/bin/env node
// Compiles content/blog/*.md into src/content/posts.generated.json and enforces the publishing rules.
// Runs before every build (package.json "prebuild"), so a post that breaks a rule cannot reach production.
//
//   node scripts/blog/build-posts.mjs            build + validate (exit 1 on any error)
//   node scripts/blog/build-posts.mjs --check    validate only
//
// No dependencies: a small Markdown subset (headings, paragraphs, lists, quotes, tables, fenced code,
// **bold**, *italic*, `code`, [links](url)) is parsed into a JSON tree and rendered by React, never as raw HTML.

import fs from "node:fs";
import path from "node:path";

const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), "../..");
const POSTS_DIR = path.join(ROOT, "content/blog");
const OUT = path.join(ROOT, "src/content/posts.generated.json");
const REGISTRY = path.join(POSTS_DIR, "registry.json");
const checkOnly = process.argv.includes("--check");

const read = (p) => fs.readFileSync(path.join(ROOT, p), "utf8");
const slugsIn = (file) => [...read(file).matchAll(/slug:\s*"([a-z0-9-]+)"/g)].map((m) => m[1]);

// ── Routes a post may link to ────────────────────────────────────────────────
const STATIC_ROUTES = ["/", "/services", "/pricing", "/case-study", "/blog", "/guides", "/about", "/contact", "/career", "/evaluate", "/privacy-policy", "/hvac", "/agency-partners"];
function knownRoutes(postSlugs) {
  return new Set([
    ...STATIC_ROUTES,
    ...slugsIn("src/lib/offers.js").map((s) => `/services/${s}`),
    ...slugsIn("src/lib/case-study-data.js").map((s) => `/case-study/${s}`),
    ...slugsIn("src/lib/guides.js").map((s) => `/guides/${s}`),
    ...slugsIn("src/lib/blogData.js").map((s) => `/blog/${s}`),
    ...postSlugs.map((s) => `/blog/${s}`),
  ]);
}
const redirectSources = () => [...read("next.config.mjs").matchAll(/to\("([^"]+)"/g)].map((m) => m[1].toLowerCase());

// ── Front matter (key: value lines between --- fences) ─────────────────────
function frontMatter(src, file) {
  const m = /^---\n([\s\S]*?)\n---\n/.exec(src);
  if (!m) throw new Error(`${file}: missing front matter`);
  const data = {};
  for (const line of m[1].split("\n")) {
    if (!line.trim() || line.trim().startsWith("#")) continue;
    const i = line.indexOf(":");
    if (i < 0) throw new Error(`${file}: bad front matter line "${line}"`);
    const key = line.slice(0, i).trim();
    let val = line.slice(i + 1).trim();
    if (/^".*"$/.test(val)) val = val.slice(1, -1);
    data[key] = val;
  }
  return { data, body: src.slice(m[0].length) };
}

// ── Inline Markdown → tokens ──────────────────────────────────────────────
function inline(text) {
  const out = [];
  const re = /(\*\*([^*]+)\*\*)|(\*([^*]+)\*)|(`([^`]+)`)|(\[([^\]]+)\]\(([^)\s]+)\))/g;
  let last = 0;
  let m;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push({ t: "text", v: text.slice(last, m.index) });
    if (m[1]) out.push({ t: "strong", v: m[2] });
    else if (m[3]) out.push({ t: "em", v: m[4] });
    else if (m[5]) out.push({ t: "code", v: m[6] });
    else out.push({ t: "link", v: m[8], href: m[9] });
    last = re.lastIndex;
  }
  if (last < text.length) out.push({ t: "text", v: text.slice(last) });
  return out;
}
const plain = (tokens) => tokens.map((x) => x.v).join("");
const idFor = (s) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);

// ── Block Markdown → tree ─────────────────────────────────────────────────
function blocks(md) {
  const lines = md.replace(/\r/g, "").split("\n");
  const out = [];
  let i = 0;
  const isBlockStart = (l) => /^(#{2,4} |[-*] |\d+\. |> |\||```)/.test(l);
  while (i < lines.length) {
    const l = lines[i];
    if (!l.trim()) { i++; continue; }
    if (l.startsWith("```")) {
      const code = [];
      i++;
      while (i < lines.length && !lines[i].startsWith("```")) code.push(lines[i++]);
      i++;
      out.push({ type: "code", text: code.join("\n") });
      continue;
    }
    const h = /^(#{2,4}) (.+)$/.exec(l);
    if (h) {
      const level = h[1].length;
      out.push({ type: `h${level}`, id: idFor(h[2]), inline: inline(h[2].trim()) });
      i++;
      continue;
    }
    if (/^[-*] /.test(l) || /^\d+\. /.test(l)) {
      const ordered = /^\d+\. /.test(l);
      const items = [];
      while (i < lines.length && (ordered ? /^\d+\. /.test(lines[i]) : /^[-*] /.test(lines[i]))) {
        items.push(inline(lines[i].replace(/^([-*]|\d+\.) /, "").trim()));
        i++;
      }
      out.push({ type: ordered ? "ol" : "ul", items });
      continue;
    }
    if (l.startsWith("> ")) {
      const q = [];
      while (i < lines.length && lines[i].startsWith("> ")) q.push(lines[i++].slice(2));
      out.push({ type: "quote", inline: inline(q.join(" ").trim()) });
      continue;
    }
    if (l.startsWith("|")) {
      const rows = [];
      while (i < lines.length && lines[i].startsWith("|")) rows.push(lines[i++]);
      const cells = (r) => r.replace(/^\||\|$/g, "").split("|").map((c) => inline(c.trim()));
      const body = rows.filter((r, idx) => !(idx === 1 && /^\|[\s:|-]+\|$/.test(r)));
      out.push({ type: "table", head: cells(body[0]), rows: body.slice(1).map(cells) });
      continue;
    }
    const para = [];
    while (i < lines.length && lines[i].trim() && !isBlockStart(lines[i])) para.push(lines[i++].trim());
    out.push({ type: "p", inline: inline(para.join(" ")) });
  }
  return out;
}

// FAQ section: "## Frequently asked questions" followed by "### Question" + answer paragraphs.
function extractFaqs(tree) {
  const start = tree.findIndex((b) => b.type === "h2" && /frequently asked questions|^faq/i.test(plain(b.inline)));
  if (start < 0) return [];
  const faqs = [];
  for (let i = start + 1; i < tree.length && tree[i].type !== "h2"; i++) {
    if (tree[i].type === "h3") faqs.push({ q: plain(tree[i].inline), a: "" });
    else if (faqs.length && tree[i].type === "p") faqs[faqs.length - 1].a = (faqs[faqs.length - 1].a + " " + plain(tree[i].inline)).trim();
  }
  return faqs.filter((f) => f.q && f.a);
}

// ── Rules ─────────────────────────────────────────────────────────────────
const REQUIRED = ["title", "seoTitle", "description", "date", "category", "cluster", "targetKeyword"];
const BANNED = [/\bTODO\b/, /\[insert/i, /lorem ipsum/i, /\bTBD\b/, /Tuhin:\s/, /\{\{/, /as an ai (language )?model/i];
const CLAIM = /(\d+(\.\d+)?\s?%|\b(study|studies|survey|surveys|research|report|data)\b\s+(shows?|found|finds|suggests?|says)|according to)/i;

function wordsOf(tree) {
  return tree.map((b) => (b.inline ? plain(b.inline) : b.items ? b.items.map(plain).join(" ") : b.rows ? b.rows.flat().map(plain).join(" ") : "")).join(" ").split(/\s+/).filter(Boolean).length;
}
function linksOf(tree) {
  const all = [];
  const walk = (tokens) => tokens.forEach((t) => t.t === "link" && all.push(t.href));
  for (const b of tree) {
    if (b.inline) walk(b.inline);
    if (b.items) b.items.forEach(walk);
    if (b.rows) [b.head, ...b.rows].forEach((r) => r.forEach(walk));
  }
  return all;
}

function validate(post, ctx) {
  const e = [];
  const f = post.file;
  for (const k of REQUIRED) if (!post[k]) e.push(`${f}: front matter "${k}" is required`);
  if (!/^[a-z0-9]+(-[a-z0-9]+)*$/.test(post.slug)) e.push(`${f}: slug must be lowercase words joined by hyphens`);
  if (post.seoTitle && post.seoTitle.length > 60) e.push(`${f}: seoTitle is ${post.seoTitle.length} characters (max 60)`);
  if (post.description && (post.description.length < 120 || post.description.length > 160)) e.push(`${f}: description is ${post.description.length} characters (120–160)`);
  for (const d of ["date", "updated"]) if (post[d] && !/^\d{4}-\d{2}-\d{2}$/.test(post[d])) e.push(`${f}: ${d} must be YYYY-MM-DD`);
  if (post.date && Date.parse(post.date) > Date.now() + 86400000) e.push(`${f}: date is in the future`);
  const first = post.tree[0];
  if (!first || first.type !== "p") e.push(`${f}: the post must open with a short answer paragraph`);
  else {
    const n = plain(first.inline).split(/\s+/).length;
    if (n > 70) e.push(`${f}: opening answer is ${n} words (max 70)`);
  }
  if (post.words < 700) e.push(`${f}: only ${post.words} words (min 700)`);
  if (post.tree.filter((b) => b.type === "h2").length < 3) e.push(`${f}: needs at least 3 question headings (##)`);
  if (post.faqs.length < 2) e.push(`${f}: needs a "## Frequently asked questions" section with at least 2 "### questions"`);
  const raw = post.raw;
  for (const b of BANNED) if (b.test(raw)) e.push(`${f}: contains banned text ${b}`);
  // Links: internal ones must exist; external ones must be https.
  const links = linksOf(post.tree);
  const internal = links.filter((h) => h.startsWith("/"));
  for (const h of links) {
    if (h.startsWith("/")) {
      const route = h.split(/[?#]/)[0].replace(/\/$/, "") || "/";
      if (!ctx.routes.has(route)) e.push(`${f}: internal link ${h} does not exist`);
    } else if (!/^https:\/\//.test(h)) e.push(`${f}: link ${h} must be https or a site path`);
  }
  if (new Set(internal.map((h) => h.split(/[?#]/)[0])).size < 2) e.push(`${f}: needs at least 2 different internal links`);
  // Claims: a statistic or "research shows" needs a source link in the same block.
  for (const b of post.tree) {
    const units = b.inline ? [b.inline] : b.items ? b.items : b.rows ? b.rows.flat() : [];
    for (const u of units) {
      const text = plain(u);
      // Accepted sources: an https link, or one of our own case studies (the figures there are our project results).
      if (CLAIM.test(text) && !u.some((t) => t.t === "link" && (/^https:\/\//.test(t.href) || t.href.startsWith("/case-study/")))) {
        e.push(`${f}: claim without a source link: "${text.slice(0, 90)}…"`);
      }
    }
  }
  if (ctx.redirects.includes(`/blog/${post.slug}`)) e.push(`${f}: /blog/${post.slug} is a redirect source`);
  return e;
}

// ── Main ──────────────────────────────────────────────────────────────────
const registry = JSON.parse(fs.readFileSync(REGISTRY, "utf8"));
const files = fs.existsSync(POSTS_DIR) ? fs.readdirSync(POSTS_DIR).filter((x) => x.endsWith(".md")).sort() : [];
const posts = files.map((file) => {
  const raw = fs.readFileSync(path.join(POSTS_DIR, file), "utf8");
  const { data, body } = frontMatter(raw, file);
  const tree = blocks(body);
  return {
    file,
    slug: file.replace(/\.md$/, ""),
    ...data,
    updated: data.updated || data.date,
    tree,
    faqs: extractFaqs(tree),
    words: wordsOf(tree),
    raw: body,
  };
});

const ctx = { routes: knownRoutes(posts.map((p) => p.slug)), redirects: redirectSources() };
const errors = [];
const componentSlugs = slugsIn("src/lib/blogData.js");
for (const p of posts) {
  errors.push(...validate(p, ctx));
  if (componentSlugs.includes(p.slug)) errors.push(`${p.file}: slug already used by an existing article`);
}
// One URL per target keyword (no two pages competing for the same search).
const owners = { ...(registry.reservedKeywords || {}) };
for (const p of posts) {
  const k = (p.targetKeyword || "").toLowerCase().trim();
  if (!k) continue;
  if (owners[k] && owners[k] !== `/blog/${p.slug}`) errors.push(`${p.file}: target keyword "${k}" already belongs to ${owners[k]}`);
  owners[k] = `/blog/${p.slug}`;
}

if (errors.length) {
  console.error(`Blog check failed (${errors.length}):\n- ` + errors.join("\n- "));
  process.exit(1);
}

const out = posts
  .map(({ raw, file, ...p }) => ({ ...p, readingTime: `${Math.max(1, Math.round(p.words / 220))} min read` }))
  .sort((a, b) => b.date.localeCompare(a.date));
if (!checkOnly) {
  fs.mkdirSync(path.dirname(OUT), { recursive: true });
  fs.writeFileSync(OUT, JSON.stringify(out, null, 1) + "\n");
}
console.log(`Blog check passed: ${posts.length} post${posts.length === 1 ? "" : "s"}${checkOnly ? "" : ` → ${path.relative(ROOT, OUT)}`}`);
