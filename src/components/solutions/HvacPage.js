import Link from "next/link";
import { ArrowRight } from "lucide-react";
import Footer from "../Footer";
import Faq from "../home/Faq";
import SmsDemo from "./SmsDemo";
import { Book, Staircase, Ticket, Checks, Tag, flatBlue, edge, under } from "./primitives";
import { money } from "@/lib/offers";
import { CTA, hvac as c, hvacConfig } from "@/lib/solutions";

// Loom share link or bare id → embeddable URL. Returns "" when nothing is set.
function loomEmbed(v) {
  const id = String(v || "").trim().replace(/^.*loom\.com\/(?:share|embed)\//, "").split(/[?#]/)[0];
  return /^[\w-]{10,}$/.test(id) ? `https://www.loom.com/embed/${id}` : "";
}


const who = {
  caller: "bg-deep text-ink self-start rounded-bl-md",
  you: "bg-volt-day text-white self-end rounded-br-md",
  done: "bg-flare text-on-flare self-end rounded-br-md",
};

export default function HvacPage() {
  const embed = loomEmbed(hvacConfig.loomUrl);
  const cta = CTA.hvac;
  return (
    <div className="j-night">
      {/* 1. Hero: blue field, the whole promise as a three-beat strip, the text thread beside it */}
      <header className="j-volt isolate overflow-hidden pt-10 pb-28 md:pt-16 md:pb-40" style={{ ...edge(0), ...flatBlue }}>
        <div className="j-wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-display text-[clamp(38px,6vw,76px)] font-medium leading-[0.96] tracking-[-0.04em] text-balance">{c.h1}</h1>
            <p className="mt-6 max-w-[34rem] text-[clamp(18px,1.7vw,22px)] leading-[1.5] text-ink">{c.lead}</p>
            <ol className="mt-8 flex flex-wrap items-center gap-x-3 gap-y-2 text-[15px] font-medium" aria-label="What happens">
              {c.strip.map((s, i) => (
                <li key={s} className="flex items-center gap-3">
                  <span className={i === c.strip.length - 1 ? "rounded-lg bg-flare px-4 py-1.5 text-on-flare" : "rounded-lg border border-white/40 px-4 py-1.5"}>{s}</span>
                  {i < c.strip.length - 1 && <ArrowRight size={16} aria-hidden="true" className="text-ink-muted" />}
                </li>
              ))}
            </ol>
            <div className="mt-9">
              <Book label={cta} source="hvac-hero" />
              <p className="mt-4 text-[15px] text-ink-muted">{c.audience}</p>
            </div>
          </div>
          <div className="lg:col-span-5 lg:rotate-[2deg]">
            <SmsDemo />
          </div>
        </div>
      </header>

      {/* 2. Problem: three statements stepping down the page */}
      <section style={edge(1)} className="j-night pt-24 pb-28 md:pt-36 md:pb-40" aria-labelledby="problem-title">
        <div className="j-wrap">
          <h2 id="problem-title" className="j-h2 mb-12 max-w-[26ch] md:mb-16">{c.problem.title}</h2>
          <Staircase items={c.problem.items} />
        </div>
      </section>

      {/* 3. How it works, told as the text thread it really is */}
      <section style={edge(2)} className="j-paper pt-24 pb-28 md:pt-36 md:pb-40" aria-labelledby="how-title">
        <div className="j-wrap">
          <h2 id="how-title" className="j-h2 max-w-[22ch]">Four steps. You do nothing after setup</h2>
          <ol className="mx-auto mt-12 flex max-w-[40rem] flex-col gap-4" aria-label="Steps">
            {c.steps.map((s) => (
              <li key={s.t} className={`max-w-[88%] rounded-3xl px-6 py-5 ${who[s.who]}`}>
                <p className="text-[13px] opacity-80">{s.from}</p>
                <h3 className="mt-1 font-display text-[22px] font-medium leading-tight tracking-[-0.02em]">{s.t}</h3>
                <p className="mt-2 text-[16px] leading-relaxed opacity-90">{s.d}</p>
              </li>
            ))}
          </ol>
          <p className="mx-auto mt-10 max-w-[40rem] text-[18px] font-medium text-ink">{c.stepsNote}</p>
        </div>
      </section>

      {/* 4. Demo: Loom embed, or a labelled placeholder until the URL is set */}
      <section style={edge(3)} className="j-night pt-24 pb-28 md:pt-36 md:pb-40" aria-labelledby="demo-title">
        <div className="j-wrap text-center">
          <h2 id="demo-title" className="j-h2">See it work</h2>
          <div className="mx-auto mt-10 max-w-[52rem] overflow-hidden rounded-[28px] border border-line bg-raised shadow-[0_30px_60px_-30px_rgba(0,0,0,0.8)]">
            {embed ? (
              <div className="relative aspect-video">
                <iframe src={embed} title="Demo: missed-call text-back walkthrough" loading="lazy" allowFullScreen className="absolute inset-0 h-full w-full" />
              </div>
            ) : (
              <div className="flex aspect-video flex-col items-center justify-center gap-4 p-6">
                <Tag>Demo</Tag>
                <p className="max-w-[28ch] font-display text-[clamp(20px,3vw,28px)] text-ink text-balance">A short video walkthrough is coming soon.</p>
                <p className="text-[15px] text-ink-muted">Want to see it now? Try the interactive demo, or book a call and we’ll show you live.</p>
              </div>
            )}
          </div>
          <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
            <Link href="/hvac/demo" className="j-btn j-btn-secondary !min-h-[56px] w-full !text-[16px] !font-semibold sm:w-auto sm:!px-8">
              Try the live demo <span className="j-arrow" aria-hidden="true">→</span>
            </Link>
            <Book label={cta} source="hvac-demo" />
          </div>
        </div>
      </section>

      {/* 5. Pricing poster: the price, what’s included and the pilot ticket on one amber field */}
      <section style={edge(4)} className="bg-flare pt-24 pb-28 text-on-flare md:pt-36 md:pb-40" aria-labelledby="price-title">
        <div className="j-wrap grid gap-12 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-6">
            <h2 id="price-title" className="text-[18px] font-medium">Pricing</h2>
            <p className="mt-6 text-[20px] font-medium">From</p>
            <p className="font-display text-[clamp(88px,24vw,220px)] font-medium leading-[0.82] tracking-[-0.06em] tabular-nums">{money(c.priceBlock.from)}</p>
            <p className="mt-4 text-[clamp(20px,2.4vw,26px)] font-medium leading-tight">per {c.priceBlock.per}. {c.priceBlock.line}</p>
            {c.pilot && (
              <div className="mt-8"><Ticket title={c.pilot.title} line={c.pilot.line} note={c.pilot.note} /></div>
            )}
            <div className="mt-8"><Book label={cta} source="hvac-pricing" tone="ink" /></div>
          </div>
          <div className="lg:col-span-6">
            <h3 className="font-display text-[clamp(26px,3.4vw,38px)] font-medium leading-tight tracking-[-0.03em] text-balance">Everything to catch the call and book the job</h3>
            <div className="mt-6 border-t-2 border-on-flare pt-4">
              <Checks items={c.included} tone="flare" />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Questions */}
      <div style={under}>
        <Faq items={c.faqs} title="Questions HVAC owners ask" id="faq-hvac" n="" ground="night" />
      </div>

      {/* 7. Final call to action */}
      <section className="j-volt j-section-tight" style={flatBlue} aria-labelledby="final-title">
        <div className="j-wrap max-w-[60rem]">
          <h2 id="final-title" className="font-display text-[clamp(36px,6.4vw,76px)] font-medium leading-[0.98] tracking-[-0.04em] text-balance">{c.finalTitle}</h2>
          <p className="mt-5 max-w-[34rem] text-[clamp(18px,1.7vw,22px)] leading-[1.5] text-ink">{c.finalBody}</p>
          <div className="mt-8"><Book label={cta} source="hvac-final" /></div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
