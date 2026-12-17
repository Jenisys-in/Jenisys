import HvacDemo from "@/components/solutions/demo/HvacDemo";
import Footer from "@/components/Footer";
import { Book } from "@/components/solutions/primitives";
import { CTA } from "@/lib/solutions";
import { pageMeta } from "@/lib/seo";

// Live demo for sales calls and the Loom video. Kept out of search results on purpose.
export const metadata = {
  ...pageMeta({
    title: "Demo: missed-call text-back for HVAC | Jenisys",
    description: "Interactive demo: a missed call gets an instant text, the customer books a time and the owner gets the lead. Made-up company, nothing stored.",
    path: "/hvac/demo",
  }),
  robots: { index: false, follow: true },
};

export default function Page() {
  return (
    <>
      <HvacDemo />
      <section className="j-night border-t border-line" aria-labelledby="demo-cta">
        <div className="j-wrap flex flex-col gap-6 py-14 md:flex-row md:items-center md:justify-between md:py-16">
          <div>
            <h2 id="demo-cta" className="font-display text-[clamp(26px,3.4vw,38px)] font-medium leading-tight tracking-[-0.03em] text-balance">Want this on your phone line?</h2>
            <p className="mt-2 max-w-[36rem] text-[17px] leading-relaxed text-ink-muted">We set it up on your current number in about 7 days. You approve every message before it goes out.</p>
          </div>
          <Book label={CTA.hvac} source="hvac-demo-page" />
        </div>
      </section>
      <div className="j-night"><Footer /></div>
    </>
  );
}
