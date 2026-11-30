import Link from "next/link";
import Footer from "../Footer";
import PageHero from "../ui-brand/PageHero";
import Faq from "../home/Faq";
import CallBanner from "../home/CallBanner";
import Cta from "../ui-brand/Cta";
import { pricing, offerBySlug, money } from "@/lib/offers";
import { AUTHOR, guides } from "@/lib/guides";

const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });
const toId = (q) => q.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function PriceTable({ offer }) {
  const tiers = pricing.find((p) => p.offer === offer)?.tiers || [];
  return (
    <div className="my-6 overflow-x-auto rounded-2xl border border-line">
      <table className="w-full min-w-[520px] text-left text-[15px]">
        <thead className="bg-deep font-mono text-[12px] uppercase tracking-[0.06em] text-ink-muted">
          <tr>
            <th scope="col" className="px-4 py-3">Package</th>
            <th scope="col" className="px-4 py-3">Price (USD)</th>
            <th scope="col" className="px-4 py-3">What you get</th>
          </tr>
        </thead>
        <tbody>
          {tiers.map((t) => (
            <tr key={t.name} className="border-t border-line align-top">
              <th scope="row" className="px-4 py-4 font-semibold text-ink">
                {t.name}
                <span className="mt-1 block text-[13px] font-normal text-ink-muted">{t.note}</span>
              </th>
              <td className="px-4 py-4 font-display text-lg font-semibold text-ink tabular-nums">
                {t.per ? "" : "from "}{money(t.price)}{t.per ? `/${t.per}` : ""}
              </td>
              <td className="px-4 py-4 text-ink-muted">
                <ul className="list-disc space-y-1 pl-5">
                  {t.features.map((f) => <li key={f}>{f}</li>)}
                </ul>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

// Answer-first guide: the short answer is the first thing on the page (for readers and answer engines),
// then each question as its own heading, then FAQs, then the next step.
export default function GuidePage({ guide }) {
  const service = offerBySlug[guide.service];
  const others = guides.filter((g) => g.slug !== guide.slug);
  return (
    <div className="j-night">
      <PageHero
        eyebrow={guide.eyebrow}
        title={guide.title}
        crumbs={[{ label: "Home", href: "/" }, { label: "Guides", href: "/guides" }, { label: guide.title }]}
      >
        <p className="mt-6 font-mono text-[13px] text-ink-muted">
          By <Link href={AUTHOR.url} className="text-ink underline underline-offset-2 hover:text-signal">{AUTHOR.name}</Link> · Updated <time dateTime={guide.published}>{fmtDate(guide.published)}</time>
        </p>
      </PageHero>

      <div className="j-paper">
        <article className="j-wrap max-w-3xl py-12 md:py-16">
          <section aria-labelledby="short-answer" className="j-panel j-light-edge p-6 md:p-8">
            <h2 id="short-answer" className="j-eyebrow mb-3">The short answer</h2>
            <p className="text-[18px] leading-[1.65] text-ink md:text-[19px]">{guide.answer}</p>
          </section>

          {guide.sections.map((s) => {
            const id = toId(s.q);
            return (
              <section key={s.q} id={id} aria-labelledby={`${id}-h`} className="scroll-mt-28 border-t border-line py-9 first-of-type:border-t-0">
                <h2 id={`${id}-h`} className="j-h3 mb-4 text-ink">{s.q}</h2>
                {s.tableOffer && <PriceTable offer={s.tableOffer} />}
                {(s.body || []).map((p, i) => (
                  <p key={i} className="mt-3 max-w-[68ch] text-[16px] leading-[1.75] text-ink-muted md:text-[17px]">{p}</p>
                ))}
                {s.list && (
                  <ul className="mt-3 list-disc space-y-2 pl-5 text-[16px] leading-[1.7] text-ink-muted md:text-[17px]">
                    {s.list.map((x) => <li key={x}>{x}</li>)}
                  </ul>
                )}
              </section>
            );
          })}

          <section className="mt-6 rounded-2xl border border-line p-6 md:p-8" aria-labelledby="next-step">
            <h2 id="next-step" className="j-h3 text-ink">Get a fixed quote for your project</h2>
            <p className="mt-3 text-ink-muted">
              In a free 30-minute call we look at what you want to build or automate and give you an honest price range.
              More detail: <Link href={`/services/${service.slug}`} className="j-link">{service.name}</Link> · <Link href="/pricing" className="j-link">All pricing</Link>.
            </p>
            <Cta className="mt-6" note={false} source={`guide-${guide.slug}`} />
          </section>

          {others.length > 0 && (
            <nav aria-label="More cost guides" className="mt-10">
              <p className="j-eyebrow mb-3">More cost guides</p>
              <ul className="space-y-2">
                {others.map((g) => (
                  <li key={g.slug}><Link href={`/guides/${g.slug}`} className="j-link">{g.title}</Link></li>
                ))}
              </ul>
            </nav>
          )}
        </article>
      </div>

      <Faq items={guide.faqs} title="Quick answers" id="guide-faq" n="" ground="night" />
      <CallBanner />
      <Footer />
    </div>
  );
}
