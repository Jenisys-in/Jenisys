import { Check } from "lucide-react";
import CalendarButton from "../home/CalendarButton";

// Every call to action on the solution pages opens the same Cal.com booking dialog as the rest of the site.
// tone="ink" is for amber backgrounds, where the usual amber button would disappear.
export function Book({ label, source, tone = "flare", className = "" }) {
  const look =
    tone === "ink"
      ? "bg-on-flare text-white hover:-translate-y-px hover:shadow-[0_10px_28px_-10px_rgba(10,18,48,0.7)]"
      : "j-btn-primary";
  return (
    <CalendarButton className={`j-btn ${look} !min-h-[56px] w-full !text-[16px] !font-semibold sm:w-auto sm:!px-8 ${className}`} source={source}>
      {label} <span className="j-arrow" aria-hidden="true">→</span>
    </CalendarButton>
  );
}

// Big statements that step across the page, one per idea. The stagger reads as things slipping away.
export function Staircase({ items }) {
  const shift = ["", "md:ml-[12%]", "md:ml-[24%]", "md:ml-[36%]"];
  return (
    <ol className="flex flex-col gap-10 md:gap-14">
      {items.map((it, i) => (
        <li key={it.t} className={`max-w-[44rem] ${shift[i] || ""}`}>
          <h3 className="font-display text-[clamp(32px,6.4vw,64px)] font-medium leading-[1.02] tracking-[-0.03em] text-ink text-balance">{it.t}</h3>
          <p className="mt-4 max-w-[46ch] text-[17px] leading-relaxed text-ink-muted">{it.d}</p>
        </li>
      ))}
    </ol>
  );
}

// A dashed, ticket-style offer block. Used for the pilot offer and the small paid test.
export function Ticket({ title, line, note, children, tone = "flare" }) {
  const ring = tone === "flare" ? "border-on-flare/50 text-on-flare" : "border-flare/70 text-ink";
  const sub = tone === "flare" ? "text-on-flare/80" : "text-ink-muted";
  return (
    <div className={`relative rounded-2xl border-2 border-dashed p-6 ${ring}`}>
      <p className="text-[14px] font-medium">{title}</p>
      <p className="mt-2 font-display text-[clamp(22px,3.2vw,30px)] font-medium leading-tight tracking-[-0.02em] text-balance">{line}</p>
      {note && <p className={`mt-3 text-[15px] leading-relaxed ${sub}`}>{note}</p>}
      {children}
    </div>
  );
}

// "Demo" marker: plain text in a small bordered box, sentence case.
export function Tag({ children }) {
  return <span className="inline-flex items-center rounded-md border border-line px-2.5 py-1 text-[13px] font-medium text-ink-muted">{children}</span>;
}

// Flat blue field for the .j-volt blocks (the ground's own gradient wash is dropped).
export const flatBlue = { background: "var(--color-void)" };

export function Checks({ items, tone = "night" }) {
  const mark = tone === "flare" ? "text-on-flare" : "text-signal";
  return (
    <ul className="grid gap-x-8 gap-y-1 sm:grid-cols-1">
      {items.map((it) => (
        <li key={it} className="flex gap-3 py-2.5 text-[18px] leading-snug">
          <Check size={22} strokeWidth={2.5} className={`mt-0.5 shrink-0 ${mark}`} aria-hidden="true" />
          {it}
        </li>
      ))}
    </ul>
  );
}

// Slanted bottom edge. Each block sits above the one below it (decreasing z-index) and the next block tucks under
// the cut, so the blocks lock together like torn tickets. Inline styles on purpose: the cut grows with the viewport.
const CUT = "clamp(32px, 5vw, 72px)";
export const edge = (i) => ({
  position: "relative",
  zIndex: 20 - i,
  marginTop: i === 0 ? 0 : `calc(-1 * ${CUT})`,
  clipPath: `polygon(0 0, 100% 0, 100% calc(100% - ${CUT}), 0 100%)`,
});
// For the first block after the last slanted one, which has a straight bottom edge.
export const under = { position: "relative", zIndex: 0, marginTop: `calc(-1 * ${CUT})`, paddingTop: CUT };
