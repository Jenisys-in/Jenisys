import { Tag } from "./primitives";

// Demo of the missed-call text, drawn in plain HTML. Everything here is example wording, and it says so.
export default function SmsDemo() {
  return (
    <figure className="mx-auto w-full max-w-[22rem]" aria-label="Demo: an example text conversation">
      <div className="rounded-[28px] border border-line bg-raised p-4 shadow-[0_24px_48px_-24px_rgba(0,0,0,0.7)]">
        <div className="mb-4 flex items-center justify-between">
          <Tag>Demo</Tag>
          <span className="font-mono text-[12px] text-ink-muted">Example messages</span>
        </div>
        <p className="mb-3 text-center font-mono text-[12px] text-ink-muted">Missed call · 4:12 PM</p>
        <ul className="flex flex-col gap-2.5 text-[15px] leading-snug">
          <li className="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-deep px-4 py-3 text-ink">
            Hi, this is [Your company]. Sorry we missed your call. Is this about a repair, a tune-up, or something else?
          </li>
          <li className="max-w-[70%] self-end rounded-2xl rounded-br-md bg-volt-day px-4 py-3 text-white">
            My AC stopped cooling.
          </li>
          <li className="max-w-[85%] self-start rounded-2xl rounded-bl-md bg-deep px-4 py-3 text-ink">
            Got it. Pick a time that works and we’ll be there.
          </li>
        </ul>
      </div>
      <figcaption className="mt-3 text-center text-[13px] text-ink-muted">Demo only. You approve the real wording.</figcaption>
    </figure>
  );
}
