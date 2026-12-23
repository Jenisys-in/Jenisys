import React from "react";
import Link from "next/link";
import Image from "next/image";
import NewsletterForm from "./NewsletterForm";
import CookieSettingsButton from "./CookieSettingsButton";
import CalendarButton from "./home/CalendarButton";

const columns = [
  {
    title: "Services",
    links: [
      { name: "All services", href: "/services" },
      { name: "HVAC missed-call text-back", href: "/hvac" },
      { name: "White-label for agencies", href: "/agency-partners" },
      { name: "Pricing", href: "/pricing" },
      { name: "Cost guides", href: "/guides" },
      { name: "Technical Fit Evaluation", href: "/evaluate" },
    ],
  },
  {
    title: "Company",
    links: [
      { name: "Work", href: "/case-study" },
      { name: "About", href: "/about" },
      { name: "Blog", href: "/blog" },
      { name: "Careers", href: "/career" },
      { name: "Contact", href: "/contact" },
    ],
  },
];

const socials = [
  { name: "Instagram", href: "https://www.instagram.com/jenisys.in/" },
  { name: "LinkedIn", href: "https://www.linkedin.com/company/jenisys" },
];

const heading = "j-eyebrow mb-5";

const Footer = () => {
  return (
    <footer className="j-night relative overflow-hidden border-t border-line">
      <div className="j-wrap pt-20 pb-12">
        <div className="grid grid-cols-2 gap-x-6 gap-y-12 lg:grid-cols-12">
          <div className="col-span-2 lg:col-span-4">
            <Link href="/" className="inline-flex items-center gap-2.5" aria-label="Jenisys home">
              <Image src="/brand/jenisys-mark-128.png" alt="" width={40} height={40} />
              <span className="font-display text-2xl font-semibold tracking-[-0.02em]">JENISYS</span>
            </Link>
            <p className="mt-5 max-w-[16ch] font-display text-2xl leading-tight tracking-[-0.02em] text-ink">Technology, turned into advantage.</p>
            <p className="mt-3 max-w-sm text-[15px] leading-relaxed text-ink-muted">
              Fixed-price AI automation and MVP development, with offices in Atlanta and Kolkata.
            </p>
            <CalendarButton className="j-btn j-btn-primary mt-7" source="footer">
              Book a free call <span className="j-arrow" aria-hidden="true">→</span>
            </CalendarButton>
          </div>

          {columns.map((c, i) => (
            <nav key={c.title} aria-label={c.title} className={i === 0 ? "lg:col-span-3" : "lg:col-span-2"}>
              <h2 className={heading}>{c.title}</h2>
              <ul className="flex flex-col gap-0.5">
                {c.links.map((l) => (
                  <li key={l.name}>
                    <Link href={l.href} className="inline-block py-2.5 leading-snug text-ink-muted transition-colors duration-150 hover:text-ink">
                      {l.name}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="col-span-2 lg:col-span-3">
            <h2 className={heading}>Contact</h2>
            <address className="flex flex-col text-[15px] not-italic text-ink-muted">
              <p className="mb-3 leading-relaxed">
                Raja Ram Mohon Roy Sarani
                <br />
                Serampore, West Bengal 712203
                <br />
                India
              </p>
              <a href="tel:+918240384648" className="self-start py-2.5 font-mono text-ink transition-colors duration-150 hover:text-signal">
                +91 8240 384 648
              </a>
              <a href="mailto:contact@jenisys.in" className="self-start py-2.5 font-mono text-ink transition-colors duration-150 hover:text-signal">
                contact@jenisys.in
              </a>
            </address>
            <ul className="mt-2 flex flex-wrap gap-x-5">
              {socials.map((s) => (
                <li key={s.name}>
                  <a href={s.href} target="_blank" rel="noopener noreferrer" className="j-link inline-block py-2.5 text-[15px]">
                    {s.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-14 grid gap-5 border-t border-line pt-10 lg:grid-cols-12 lg:items-start lg:gap-x-6">
          <p className="font-display text-xl tracking-[-0.02em] text-ink lg:col-span-4 lg:pt-2">New articles, by email.</p>
          <div className="lg:col-span-8"><NewsletterForm /></div>
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t border-line pt-6 text-sm text-ink-muted sm:flex-row sm:items-center sm:justify-between">
          <p>© {new Date().getFullYear()} Jenisys. All rights reserved.</p>
          <span className="flex gap-6">
            <CookieSettingsButton className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-ink" />
            <Link href="/privacy-policy" className="inline-flex min-h-[44px] items-center transition-colors duration-150 hover:text-ink">
              Privacy Policy
            </Link>
          </span>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
