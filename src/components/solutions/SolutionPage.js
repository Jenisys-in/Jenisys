import { Check } from "lucide-react";
import Footer from "../Footer";
import Faq from "../home/Faq";
import CalendarButton from "../home/CalendarButton";
import SmsDemo from "./SmsDemo";
import { money } from "@/lib/offers";
import { CTA, hvacConfig } from "@/lib/solutions";

// Loom share link or bare id → embeddable URL. Returns "" when nothing is set.
function loomEmbed(v) {
  const id = String(v || "").trim().replace(/^.*loom\.com\/(?:share|embed)\//, "").split(/[?#]/)[0];
  return /^[\w-]{10,}$/.test(id) ? `https://www.loom.com/embed/${id}` : "";
}

// Every call to action on these pages opens the same Cal.com booking dialog as the rest of the site.
function Book({ label, source, className = "" }) {
  return (
    <CalendarButton className={`j-btn j-btn-primary w-full sm:w-auto ${className}`} source={source}>
      {label} <span className="j-arrow" aria-hidden="true">→</span>
    </CalendarButton>
  );
}

// A list of short points, set as a ruled list (no card grid).
function Points({ items }) {
  return (
    <ul className="j-divided border-y border-line">
      {items.map((it) => (
        <li key={it.t} className="grid gap-1 py-6 md:grid-cols-12 md:gap-8">
          <h3 className="font-display text-xl font-semibold tracking-[-0.015em] text-ink text-balance md:col-span-5">{it.t}</h3>
          <p className="text-[17px] leading-relaxed text-ink-muted md:col-span-7">{it.d}</p>
        </li>
      ))}
    </ul>
  );
}

// Shared shell. `kind` picks the sections that belong to each page; copy and prices come from src/lib/solutions.js.
export default function SolutionPage({ kind, c }) {
  const isHvac = kind === "hvac";
  const cta = isHvac ? CTA.hvac : CTA.agency;
  const embed = isHvac ? loomEmbed(hvacConfig.loomUrl) : "";

  return (
    <div className="j-night">
      {/* Hero */}
      <header className="relative isolate overflow-hidden border-b border-line">
        <div className={`j-wrap grid items-center gap-12 pt-12 pb-14 md:pt-16 lg:pb-24 ${isHvac ? "lg:grid-cols-12" : ""}`}>
          <div className={isHvac ? "lg:col-span-7" : "max-w-[56rem]"}>
            <h1 className="j-h1 !text-[clamp(34px,5vw,64px)] text-balance">{c.h1}</h1>
            <p className="j-lead mt-6 max-w-[40rem]">{c.lead}</p>
            <p className="mt-3 text-[15px] text-ink-muted">{c.audience}</p>
            <div className="mt-8">
              <Book label={cta} source={`${c.slug}-hero`} />
            </div>
          </div>
          {isHvac && (
            <div className="lg:col-span-5">
              <SmsDemo />
            </div>
          )}
        </div>
      </header>

      {/* The problem */}
      <section className="j-paper j-section scroll-mt-20" aria-labelledby="problem-title">
        <div className="j-wrap grid gap-10 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <h2 id="problem-title" className="font-display text-[26px] font-medium leading-[1.2] tracking-[-0.02em] text-ink text-balance md:text-[32px]">{c.problem.title}</h2>
          </div>
          <div className="lg:col-span-7">
            <Points items={c.problem.items} />
          </div>
        </div>
      </section>

      {isHvac ? (
        <>
          {/* How it works */}
          <section className="j-night j-edge j-section scroll-mt-20" aria-labelledby="how-title">
            <div className="j-wrap">
              <h2 id="how-title" className="j-h2 max-w-[24ch] text-balance">Four steps. You do nothing after setup.</h2>
              <ol className="mt-12 grid gap-0 md:grid-cols-4 md:gap-8" aria-label="Steps">
                {c.steps.map((s, i) => (
                  <li key={s.t} className="relative border-l border-line py-5 pl-6 md:border-l-0 md:pl-0 md:pt-8 md:border-t">
                    <span className="font-mono text-[13px] text-signal">{String(i + 1).padStart(2, "0")}</span>
                    <h3 className="j-h3 mt-2">{s.t}</h3>
                    <p className="mt-2 text-[15px] leading-relaxed text-ink-muted">{s.d}</p>
                  </li>
                ))}
              </ol>
              <p className="mt-10 max-w-[48ch] text-[17px] text-ink">{c.stepsNote}</p>
            </div>
          </section>

          {/* Demo: Loom embed, or a labelled placeholder until the URL is set */}
          <section className="j-paper bg-deep j-section-tight scroll-mt-20" aria-labelledby="demo-title">
            <div className="j-wrap">
              <h2 id="demo-title" className="j-h2">See it work</h2>
              <div className="mt-10 overflow-hidden rounded-2xl border border-line bg-raised">
                {embed ? (
                  <div className="relative aspect-video">
                    <iframe
                      src={embed}
                      title="Demo: missed-call text-back walkthrough"
                      loading="lazy"
                      allowFullScreen
                      className="absolute inset-0 h-full w-full"
                    />
                  </div>
                ) : (
                  <div className="flex aspect-video flex-col items-center justify-center gap-4 p-6 text-center">
                    <span className="j-pill">Demo</span>
                    <p className="max-w-[32ch] font-display text-xl text-ink">A short video walkthrough is coming soon.</p>
                    <p className="text-[15px] text-ink-muted">Want to see it now? Book a demo and we’ll show you live.</p>
                  </div>
                )}
              </div>
              <div className="mt-8"><Book label={cta} source={`${c.slug}-demo`} /></div>
            </div>
          </section>

          {/* What's included */}
          <section className="j-night j-section-tight scroll-mt-20" aria-labelledby="included-title">
            <div className="j-wrap grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 id="included-title" className="j-h2">Everything to catch the call and book the job.</h2>
              </div>
              <ul className="j-divided border-y border-line lg:col-span-7">
                {c.included.map((it) => (
                  <li key={it} className="flex gap-4 py-5 text-[18px] text-ink">
                    <Check size={20} className="mt-1 shrink-0 text-signal" aria-hidden="true" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Pricing and the pilot offer (both read from src/lib/solutions.js) */}
          <section className="j-paper j-section-tight scroll-mt-20" aria-labelledby="price-title">
            <div className="j-wrap grid gap-10 lg:grid-cols-12 lg:items-center">
              <div className="lg:col-span-6">
                <h2 id="price-title" className="mb-4 font-display text-[26px] font-medium tracking-[-0.02em] text-ink">Pricing</h2>
                <p className="flex items-baseline gap-2">
                  <span className="text-lg text-ink-muted">From</span>
                  <span className="font-display text-6xl font-bold leading-none tracking-[-0.04em] text-ink tabular-nums md:text-7xl">{money(c.priceBlock.from)}</span>
                  <span className="text-lg text-ink-muted">/{c.priceBlock.per}</span>
                </p>
                <p className="mt-4 text-[18px] text-ink">{c.priceBlock.line}</p>
                <div className="mt-8"><Book label={cta} source={`${c.slug}-pricing`} /></div>
              </div>
              {c.pilot && (
                <div className="lg:col-span-6">
                  <div className="j-box p-7">
                    <p className="font-mono text-[13px] uppercase tracking-[0.08em] text-signal">{c.pilot.title}</p>
                    <p className="mt-3 font-display text-2xl font-semibold tracking-[-0.02em] text-ink">{c.pilot.line}</p>
                    <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">{c.pilot.note}</p>
                  </div>
                </div>
              )}
            </div>
          </section>
        </>
      ) : (
        <>
          {/* What we build */}
          <section className="j-night j-edge j-section scroll-mt-20" aria-labelledby="build-title">
            <div className="j-wrap">
              <h2 id="build-title" className="j-h2 max-w-[28ch] text-balance">{c.build.title}</h2>
              <div className="mt-12"><Points items={c.build.items} /></div>
            </div>
          </section>

          {/* How we work with agencies */}
          <section className="j-paper j-section scroll-mt-20" aria-labelledby="how-title">
            <div className="j-wrap grid gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <h2 id="how-title" className="j-h2">{c.how.title}</h2>
              </div>
              <ul className="j-divided border-y border-line lg:col-span-7">
                {c.how.items.map((it) => (
                  <li key={it} className="flex gap-4 py-5 text-[18px] text-ink">
                    <Check size={20} className="mt-1 shrink-0 text-signal" aria-hidden="true" />
                    {it}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          {/* Engagement options and the small paid test (prices read from src/lib/solutions.js) */}
          <section className="j-night j-section scroll-mt-20" aria-labelledby="options-title">
            <div className="j-wrap">
              <h2 id="options-title" className="j-h2">{c.options.title}</h2>
              <ul className="mt-12 grid gap-6 md:grid-cols-2">
                {c.options.items.map((o) => (
                  <li key={o.t} className="j-box flex flex-col p-7">
                    <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">{o.t}</h3>
                    <p className="mt-3 font-display text-3xl font-bold tracking-[-0.03em] text-ink">{o.price}</p>
                    <p className="mt-3 text-[16px] leading-relaxed text-ink-muted">{o.d}</p>
                  </li>
                ))}
              </ul>
              <div className="mt-6 rounded-2xl border border-signal/40 p-7">
                <h3 className="font-display text-2xl font-semibold tracking-[-0.02em] text-ink">{c.test.title}</h3>
                <p className="mt-3 max-w-[60ch] text-[17px] leading-relaxed text-ink-muted">{c.test.body}</p>
                <div className="mt-6"><Book label={cta} source={`${c.slug}-test`} /></div>
              </div>
            </div>
          </section>
        </>
      )}

      <Faq items={c.faqs} title={isHvac ? "Questions HVAC owners ask" : "Questions agency owners ask"} id={`faq-${c.slug}`} n="" ground="paper" />

      {/* Final call to action */}
      <section className="j-volt j-edge j-section-tight" aria-labelledby="final-title">
        <div className="j-wrap max-w-[56rem]">
          <h2 id="final-title" className="j-h2 text-balance">{c.finalTitle}</h2>
          <p className="j-lead mt-5 max-w-[40rem]">{c.finalBody}</p>
          <div className="mt-8"><Book label={cta} source={`${c.slug}-final`} /></div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
