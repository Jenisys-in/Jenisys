import Link from "next/link";
import { RibbonStill } from "./Line";

// Hero for inner pages: Night ground, no grid, one idea. The ribbon is bent differently for each title.
// Breadcrumb is optional; an eyebrow that only repeats the current crumb is dropped.
export default function PageHero({ eyebrow = "", title, lead = "", crumbs = null, children = null, size = "h1", titleId = "page-title" }) {
  const label = eyebrow === crumbs?.at(-1)?.label ? "" : eyebrow;
  return (
    <header className="j-night relative isolate overflow-hidden border-b border-line">
      <RibbonStill lite seed={title} className="j-page-ribbon absolute inset-y-0 right-0 -z-10 hidden h-full w-[62%] md:block" />
      <div className="j-wrap pt-14 pb-14 md:pt-20 md:pb-20">
        {crumbs && (
          <nav aria-label="Breadcrumb" className="mb-5 font-mono text-[13px] text-ink-muted">
            {crumbs.map((c, i) => (
              <span key={c.label}>
                {i > 0 && <span className="mx-2" aria-hidden="true">/</span>}
                {c.href ? <Link href={c.href} className="inline-block py-3 hover:text-ink">{c.label}</Link> : <span className="text-ink">{c.label}</span>}
              </span>
            ))}
          </nav>
        )}
        {label && <p className="j-eyebrow mb-5">{label}</p>}
        <h1 id={titleId} className={`${size === "display" ? "j-display" : "j-h1"} max-w-4xl text-ink`}>{title}</h1>
        {lead && <p className="j-lead mt-6">{lead}</p>}
        {children}
      </div>
    </header>
  );
}
