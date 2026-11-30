// A plain, labelled workflow for the "two ways in" section. Content comes from the published offers,
// so it shows what happens in the buyer's own terms instead of decorative product art.
export default function ProcessFlow({ heading, steps, note }) {
  return (
    <figure>
      <figcaption className="font-mono text-[13px] uppercase tracking-[0.08em] text-ink-muted">{heading}</figcaption>
      <ol className="mt-6 flex flex-col">
        {steps.map((s, i) => (
          <li key={s.label} className="relative flex gap-4 pb-6 last:pb-0">
            {i < steps.length - 1 && <span aria-hidden="true" className="absolute left-[13px] top-8 h-[calc(100%-2rem)] w-px bg-line" />}
            <span aria-hidden="true" className="mt-0.5 flex h-7 w-7 shrink-0 items-center justify-center rounded-full border border-signal/50 font-mono text-[12px] text-signal">{i + 1}</span>
            <div>
              <p className="font-display text-lg font-semibold leading-snug text-ink">{s.label}</p>
              <p className="mt-1 text-[15px] leading-snug text-ink-muted">{s.note}</p>
            </div>
          </li>
        ))}
      </ol>
      {note && <p className="mt-6 border-t border-line pt-4 text-[14px] leading-snug text-ink-muted">{note}</p>}
    </figure>
  );
}
