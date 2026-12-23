"use client";
import { useEffect, useState } from "react";
import CalendarButton from "@/components/home/CalendarButton";
import { readConsent, CONSENT_EVENT } from "@/lib/consent";
import { usePathname } from "next/navigation";
import { CTA } from "@/lib/solution-cta";

// Pages where the bar would cover a form or tool, or offer job applicants a sales call.
const HIDDEN = ["/contact", "/quote", "/evaluate", "/career", "/hvac/demo"];
// Pages with their own offer keep the same words on every button.
const LABELS = { "/hvac": CTA.hvac, "/agency-partners": CTA.agency };

// Mobile-only: keeps the primary action in reach once the hero has scrolled away.
export default function StickyCta() {
  const pathname = usePathname() || "/";
  const [show, setShow] = useState(false);
  const [decided, setDecided] = useState(false);
  // The cookie banner and this bar share the bottom edge: wait until the visitor has chosen.
  useEffect(() => {
    const check = () => setDecided(readConsent() !== null);
    const t = setTimeout(check, 1800);
    window.addEventListener(CONSENT_EVENT, check);
    return () => { clearTimeout(t); window.removeEventListener(CONSENT_EVENT, check); };
  }, []);
  useEffect(() => {
    const onScroll = () => {
      const nearBottom = window.innerHeight + window.scrollY > document.body.scrollHeight - 700;
      // On the home page the hero has its own button and proof line: wait until it has scrolled past.
      const hero = document.getElementById("hero-title")?.closest("section");
      setShow(decided && window.scrollY > (hero ? hero.offsetHeight : 640) && !nearBottom);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [decided]);
  if (HIDDEN.some((p) => pathname.startsWith(p))) return null;
  return (
    <div
      className={`md:hidden fixed inset-x-0 bottom-0 z-40 px-4 transition-transform duration-200 ${show ? "translate-y-0" : "translate-y-[140%]"}`}
      style={{ paddingBottom: "max(12px, env(safe-area-inset-bottom, 0px))" }}
      aria-hidden={!show}
      inert={!show}
    >
      <CalendarButton className="j-btn j-btn-primary w-full !rounded-full shadow-[0_12px_32px_-8px_rgba(0,0,0,0.6)]" source="sticky">
        {LABELS[pathname] || "Book a free call"} <span className="j-arrow" aria-hidden="true">→</span>
      </CalendarButton>
    </div>
  );
}
