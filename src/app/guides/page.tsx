import Link from "next/link";
import Footer from "@/components/Footer";
import PageHero from "@/components/ui-brand/PageHero";
import CallBanner from "@/components/home/CallBanner";
import { guides } from "@/lib/guides";
import { pageMeta, SITE } from "@/lib/seo";

export const metadata = pageMeta({
  title: "Cost Guides: MVP, AI Automation, Maintenance | Jenisys",
  description: "Straight answers on what software costs: MVP development, AI automation and website maintenance, with fixed prices, timelines and what is included.",
  path: "/guides",
});

const ld = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Cost guides",
  url: `${SITE}/guides`,
  publisher: { "@id": `${SITE}#organization` },
  hasPart: guides.map((g) => ({ "@type": "Article", headline: g.title, url: `${SITE}/guides/${g.slug}` })),
};

export default function Guides() {
  return (
    <div className="j-night">
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <PageHero
        eyebrow="Guides"
        title="What software costs, answered plainly"
        lead="Our real prices, timelines and what is included, so you can budget before you talk to anyone."
        crumbs={[{ label: "Home", href: "/" }, { label: "Guides" }] as any}
      />
      <div className="j-paper">
        <ul className="j-wrap grid gap-6 py-12 md:grid-cols-3 md:py-16">
          {guides.map((g) => (
            <li key={g.slug}>
              <Link href={`/guides/${g.slug}`} className="group flex h-full flex-col rounded-2xl border border-line p-6 transition-colors hover:bg-deep focus:outline-none focus-visible:ring-2 focus-visible:ring-signal">
                <span className="j-eyebrow">{g.eyebrow.replace("Cost guide · ", "")}</span>
                <span className="j-h3 mt-3 text-ink group-hover:text-signal">{g.title}</span>
                <span className="mt-3 text-[15px] leading-relaxed text-ink-muted">{g.answer.split(". ")[0]}.</span>
                <span className="mt-auto pt-5 font-mono text-signal" aria-hidden="true">Read →</span>
              </Link>
            </li>
          ))}
        </ul>
      </div>
      <CallBanner />
      <Footer />
    </div>
  );
}
