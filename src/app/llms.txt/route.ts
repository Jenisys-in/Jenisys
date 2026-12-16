// /llms.txt for AI answer engines, generated from the same data as the pages so it never drifts.
import { offers, money } from "@/lib/offers";
import { guides } from "@/lib/guides";
import { entries } from "@/lib/case-study-data";
import { outcomes } from "@/lib/outcomes";
import { allPosts } from "@/lib/posts";
import { upwork } from "@/lib/upwork";

export const dynamic = "force-static";

const SITE = "https://www.jenisys.in";

export function GET() {
  const L: string[] = [];
  L.push("# Jenisys", "");
  L.push("> Jenisys is a software agency with offices in Atlanta (USA) and Kolkata (India). We build fixed-price AI automations for service businesses and MVPs for founders.", "");
  L.push("## Services");
  for (const o of offers as any[]) {
    L.push(`- [${o.name}](${SITE}/services/${o.slug}): ${o.short} From ${money(o.from)}${o.per ? ` a ${o.per}` : ""}.`);
  }
  L.push(`- [Pricing](${SITE}/pricing)`, "");
  L.push("## Solutions");
  L.push(`- [Missed-call text-back for HVAC companies](${SITE}/hvac): callers get a text in seconds, get followed up and get booked.`);
  L.push(`- [White-label dev and AI automation for agencies](${SITE}/agency-partners): overflow dev and AI automation under the agency's brand.`, "");
  L.push("## Cost guides (answer first)");
  for (const g of guides as any[]) L.push(`- [${g.title}](${SITE}/guides/${g.slug}): ${g.answer}`);
  L.push("");
  L.push("## Proof");
  for (const e of entries as any[]) {
    const o = (outcomes as any[]).find((x) => x.slug === e.slug);
    const result = o ? `${o.what}: ${o.before ? `${o.before} → ` : ""}${o.prefix || ""}${o.after}${o.unit || ""}` : e.headline || e.summary;
    L.push(`- [${e.title}](${SITE}/case-study/${e.slug}): ${result}`);
  }
  L.push(`- Top Rated on Upwork: ${upwork.fiveStarCount} of ${upwork.reviewCount} client reviews are five stars.`, "");
  if (allPosts.length) {
    L.push("## Articles");
    for (const p of allPosts as any[]) L.push(`- [${p.title}](${SITE}/blog/${p.slug}): ${p.description}`);
    L.push("");
  }
  L.push("## Company facts");
  L.push("- Name: Jenisys (website jenisys.in). Not related to Genesys, Ginesys, Josys or Jenesys.");
  L.push(`- Founded: ${upwork.foundedYear}. Founder: ${upwork.person.name}, full-stack and AI engineer (${SITE}/about).`);
  L.push("- Offices: Atlanta, Georgia, USA and Kolkata (Serampore), West Bengal, India. We work with clients in the US, Australia and the UK.");
  L.push("- How we work: fixed price agreed before the build, weekly demos, the client owns the code.", "");
  L.push("## Contact");
  L.push(`- [Contact](${SITE}/contact) · contact@jenisys.in`);
  return new Response(L.join("\n") + "\n", { headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "public, max-age=3600" } });
}
