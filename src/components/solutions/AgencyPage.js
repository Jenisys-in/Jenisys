import { Check } from "lucide-react";
import Footer from "../Footer";
import Faq from "../home/Faq";
import { Book, Staircase, Ticket, flatBlue, edge, under } from "./primitives";
import { CTA, agency as c } from "@/lib/solutions";


// Diagram of the white-label idea: the client sees your agency; Jenisys sits behind the label.
function LabelStack() {
  return (
    <figure role="img" aria-label="Diagram: your client sees your agency in front. Jenisys works behind it, out of sight." className="mx-auto w-full max-w-[26rem]">
      <p className="mb-3 text-center text-[14px] text-ink-muted">{c.stack.seen} ↓</p>
      <div className="relative h-[19rem]">
        <div className="absolute inset-x-0 bottom-0 top-[3.5rem] rounded-3xl border-2 border-dashed border-ink-muted/60 p-6 pt-[7.75rem]">
          <p className="font-display text-[22px] font-medium text-ink-muted">{c.stack.back.t}</p>
          <p className="mt-1 text-[15px] text-ink-muted">{c.stack.back.d}</p>
        </div>
        <div className="absolute inset-x-4 top-0 h-[9rem] rotate-[-2deg] rounded-3xl bg-flare p-6 text-on-flare shadow-[0_24px_48px_-20px_rgba(0,0,0,0.7)]">
          <p className="font-display text-[clamp(26px,3.4vw,34px)] font-medium leading-none tracking-[-0.03em]">{c.stack.front.t}</p>
          <p className="mt-3 text-[16px] font-medium leading-snug">{c.stack.front.d}</p>
        </div>
      </div>
    </figure>
  );
}

export default function AgencyPage() {
  const cta = CTA.agency;
  return (
    <div className="j-night">
      {/* 1. Hero */}
      <header className="j-night isolate overflow-hidden pt-10 pb-28 md:pt-16 md:pb-40" style={edge(0)}>
        <div className="j-wrap grid items-center gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <h1 className="font-display text-[clamp(36px,5vw,62px)] font-medium leading-[0.98] tracking-[-0.04em] text-balance">{c.h1}</h1>
            <p className="mt-6 max-w-[34rem] text-[clamp(18px,1.7vw,22px)] leading-[1.5] text-ink">{c.lead}</p>
            <div className="mt-9">
              <Book label={cta} source="agency-hero" />
              <p className="mt-4 text-[15px] text-ink-muted">{c.audience}</p>
            </div>
          </div>
          <div className="lg:col-span-5"><LabelStack /></div>
        </div>
      </header>

      {/* 2. Problem */}
      <section style={{ ...edge(1), ...flatBlue }} className="j-volt pt-24 pb-28 md:pt-36 md:pb-40" aria-labelledby="problem-title">
        <div className="j-wrap">
          <h2 id="problem-title" className="font-display text-[clamp(30px,4.4vw,52px)] font-medium leading-[1.02] tracking-[-0.035em] mb-12 max-w-[24ch] text-balance md:mb-16">{c.problem.title}</h2>
          <Staircase items={c.problem.items} />
        </div>
      </section>

      {/* 3. What we build: a typographic menu */}
      <section style={edge(2)} className="j-paper pt-24 pb-28 md:pt-36 md:pb-40" aria-labelledby="build-title">
        <div className="j-wrap">
          <h2 id="build-title" className="j-h2 max-w-[26ch]">{c.build.title}</h2>
          <ul className="mt-10 md:mt-14">
            {c.build.items.map((it) => (
              <li key={it.t} className="flex flex-col gap-1 border-b-2 border-ink py-5 md:flex-row md:items-baseline md:justify-between md:gap-10 md:py-7">
                <h3 className="font-display text-[clamp(34px,7.4vw,88px)] font-medium leading-[0.95] tracking-[-0.045em] text-ink">{it.t}</h3>
                <p className="max-w-[30ch] text-[17px] leading-snug text-ink-muted md:text-right">{it.d}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. How we work: the working agreement, drawn as the document it is */}
      <section style={edge(3)} className="j-night pt-24 pb-28 md:pt-36 md:pb-40" aria-labelledby="how-title">
        <div className="j-wrap grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <h2 id="how-title" className="j-h2">{c.how.title}</h2>
            <p className="j-lead mt-5">Simple rules. Written down before we start.</p>
          </div>
          <div className="j-paper lg:col-span-7 rounded-2xl border border-line p-6 shadow-[0_30px_70px_-30px_rgba(0,0,0,0.8)] md:p-9">
            <p className="border-b-2 border-dashed border-ink pb-4 text-[15px] font-medium text-ink">Working agreement</p>
            <ul>
              {c.how.items.map((it) => (
                <li key={it} className="flex items-start gap-4 border-b border-line py-4 text-[19px] leading-snug text-ink last:border-b-0">
                  <span className="mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-md border-2 border-ink">
                    <Check size={16} strokeWidth={3} aria-hidden="true" />
                  </span>
                  {it}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* 5. Engagement options and the small paid test */}
      <section style={edge(4)} className="bg-flare pt-24 pb-28 text-on-flare md:pt-36 md:pb-40" aria-labelledby="options-title">
        <div className="j-wrap">
          <h2 id="options-title" className="font-display text-[clamp(32px,5vw,60px)] font-medium leading-[1] tracking-[-0.04em] text-balance">{c.options.title}</h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2">
            {c.options.items.map((o) => (
              <li key={o.t} className="rounded-3xl bg-on-flare p-7 text-white md:p-9">
                <h3 className="font-display text-[26px] font-medium tracking-[-0.02em]">{o.t}</h3>
                <p className="mt-3 font-display text-[clamp(30px,4vw,44px)] font-medium leading-none tracking-[-0.04em] text-flare">{o.price}</p>
                <p className="mt-4 text-[17px] leading-relaxed text-white/80">{o.d}</p>
              </li>
            ))}
          </ul>
          <div className="mt-6">
            <Ticket title="Not sure yet?" line={c.test.title} note={c.test.body}>
              <div className="mt-6"><Book label={cta} source="agency-test" tone="ink" /></div>
            </Ticket>
          </div>
        </div>
      </section>

      {/* 6. Questions */}
      <div style={under}>
        <Faq items={c.faqs} title="Questions agency owners ask" id="faq-agency-partners" n="" ground="night" />
      </div>

      {/* 7. Final call to action */}
      <section className="j-volt j-section-tight" style={flatBlue} aria-labelledby="final-title">
        <div className="j-wrap max-w-[60rem]">
          <h2 id="final-title" className="font-display text-[clamp(36px,6.4vw,76px)] font-medium leading-[0.98] tracking-[-0.04em] text-balance">{c.finalTitle}</h2>
          <p className="mt-5 max-w-[34rem] text-[clamp(18px,1.7vw,22px)] leading-[1.5] text-ink">{c.finalBody}</p>
          <div className="mt-8"><Book label={cta} source="agency-final" /></div>
        </div>
      </section>
      <Footer />
    </div>
  );
}
