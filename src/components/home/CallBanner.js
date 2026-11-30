import Link from "next/link";
import { Check } from "lucide-react";
import Cta from "../ui-brand/Cta";

// Closing chapter: the Line runs straight to the action. Copy carried over from the previous banner.
export default function CallBanner({ n = "" }) {
  return (
    <section id="contact" className="j-night j-edge relative isolate overflow-hidden j-section" aria-labelledby="call-title">
      <div
        aria-hidden="true"
        className="absolute -z-10 left-1/2 top-full h-[640px] w-[1100px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl opacity-60"
        style={{ background: "radial-gradient(closest-side, rgba(20,226,249,.2), rgba(27,42,160,.35) 50%, transparent)" }}
      />
      <div className="j-wrap">
        {n ? <p className="j-chapter mb-5"><b>{n}</b> Next step</p> : <p className="j-eyebrow mb-5">Next step</p>}
        <div className="grid items-start gap-10 md:grid-cols-12 md:gap-12">
          <div className="md:col-span-7">
            <h2 id="call-title" className="j-h2 max-w-3xl">Book a free 30-minute call</h2>
            <p className="j-lead mt-5">Tell us what you want to build or automate. You’ll leave with a clear next step and a price range, even if we’re not the right fit.</p>
            <Cta className="mt-8" note={false} source="closing" />
            <p className="mt-6 flex flex-wrap items-center gap-x-3 font-mono text-[13px] text-ink-muted">
              <span>Prefer to write? <Link href="/contact" className="j-link inline-block py-3">Send a brief</Link></span> <span aria-hidden="true">·</span> <span>Offices in Atlanta and Kolkata</span>
            </p>
          </div>
          <ul className="grid gap-4 border-t border-line pt-6 md:col-span-5 md:border-l md:border-t-0 md:pl-10 md:pt-0">
            {["A clear next step", "A price range", "An honest answer, even if we’re not the right fit"].map((t) => (
              <li key={t} className="flex items-start gap-3 text-[17px] leading-snug text-ink">
                <Check size={18} className="mt-0.5 shrink-0 text-signal" aria-hidden="true" />
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
