"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Bell, CalendarCheck, ChevronDown, PhoneMissed, RotateCcw, Send, Signal, Wifi, BatteryFull } from "lucide-react";
import { BUSINESS, OPENING, FOLLOW_UP, CHIPS, booked, missing, scriptTurn, slotsFrom } from "@/lib/demo/script";
import { Tag } from "../primitives";

// Interactive demo of the missed-call text-back. The conversation runs on the AI route when it is
// available and on the built-in script otherwise; the visitor sees the same flow either way.
// Nothing here is a real customer, and every panel says "Demo".

const MAX_TURNS = 15;
const IDLE_MS = 20000;
const EMPTY = { issue: null, urgency: null, zip: null, name: null };
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
const clock = () => new Date().toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit" });
const typingTime = (text) => Math.min(1800, 500 + text.length * 14);

const initial = () => ({
  phase: "idle", // idle | live | booked | ended
  thread: [],
  typing: false,
  chips: [],
  slots: [],
  fields: EMPTY,
  asking: "issue",
  slot: null,
  status: null,
  log: [],
  alert: null,
  followedUp: false,
  turns: 0,
});

export default function HvacDemo() {
  const [s, setS] = useState(initial);
  // ?debug=1 shows whether each reply came from the AI or the script. Read in the browser so the page stays static.
  const [debug, setDebug] = useState(false);
  useEffect(() => setDebug(new URLSearchParams(window.location.search).get("debug") === "1"), []);
  const [draft, setDraft] = useState("");
  const run = useRef(0); // bumps on reset; stale timers check it and stop
  const idle = useRef(null);
  const busy = useRef(false);
  const stateRef = useRef(s);
  stateRef.current = s;
  const threadEnd = useRef(null);
  const dashboard = useRef(null);

  const patch = useCallback((fn) => setS((prev) => ({ ...prev, ...(typeof fn === "function" ? fn(prev) : fn) })), []);
  const note = useCallback((label) => patch((p) => ({ log: [...p.log, { at: clock(), label }] })), [patch]);

  useEffect(() => {
    const el = threadEnd.current;
    if (el && el.parentElement) el.parentElement.scrollTop = el.parentElement.scrollHeight;
  }, [s.thread.length, s.typing, s.chips.length, s.slots.length]);

  useEffect(() => () => clearTimeout(idle.current), []);

  // Shows the typing dots, then the business text.
  const say = useCallback(
    async (id, text, extra = {}, source) => {
      patch({ typing: true });
      await wait(typingTime(text));
      if (run.current !== id) return false;
      patch((p) => ({ typing: false, thread: [...p.thread, { from: "business", text, source }], ...extra }));
      return true;
    },
    [patch]
  );

  // One automatic follow-up when the customer goes quiet, to show the follow-up feature.
  const armFollowUp = useCallback(
    (id) => {
      clearTimeout(idle.current);
      idle.current = setTimeout(async () => {
        const cur = stateRef.current;
        if (run.current !== id || cur.phase !== "live" || cur.followedUp || busy.current) return;
        patch({ followedUp: true, status: "Following up" });
        if (await say(id, FOLLOW_UP, {}, "auto")) note("Automatic follow-up sent (no reply for 20s)");
      }, IDLE_MS);
    },
    [patch, say, note]
  );

  const start = useCallback(async () => {
    clearTimeout(idle.current);
    const id = ++run.current;
    busy.current = true;
    setDraft("");
    setS({ ...initial(), phase: "live", thread: [{ from: "system", text: "Missed call · just now" }], status: "New lead" });
    note("Missed call caught");
    await wait(900);
    if (run.current !== id) return;
    const ok = await say(id, OPENING, { chips: CHIPS.issue });
    if (run.current === id) busy.current = false;
    if (ok) {
      note("Instant text sent");
      armFollowUp(id);
    }
  }, [note, say, armFollowUp]);

  const reset = useCallback(() => {
    clearTimeout(idle.current);
    run.current++;
    busy.current = false;
    setDraft("");
    setS(initial());
  }, []);

  // Asks the AI route for the next reply. Any problem returns null and the script answers instead.
  async function askAi(thread, known) {
    try {
      const ctl = new AbortController();
      const timer = setTimeout(() => ctl.abort(), 11000);
      const res = await fetch("/api/demo/chat", {
        method: "POST",
        signal: ctl.signal,
        headers: { "content-type": "application/json" },
        body: JSON.stringify({
          known,
          messages: thread.filter((m) => m.from !== "system").map((m) => ({ from: m.from, text: m.text })),
        }),
      });
      clearTimeout(timer);
      if (!res.ok) return null;
      const data = await res.json();
      return data && data.source === "ai" && typeof data.reply === "string" ? data : null;
    } catch {
      return null;
    }
  }

  const send = useCallback(
    async (raw) => {
      const text = String(raw || "").trim().slice(0, 300);
      const cur = stateRef.current;
      if (!text || cur.phase !== "live" || busy.current) return;
      const id = run.current;
      busy.current = true;
      clearTimeout(idle.current);
      setDraft("");

      // Picking a time books the job. This step is always local, so the ending never depends on the network.
      if (cur.slots.includes(text)) {
        patch((p) => ({ thread: [...p.thread, { from: "customer", text }], slots: [], chips: [] }));
        const f = cur.fields;
        const ok = await say(id, booked(text), { phase: "booked", slot: text, status: "Booked" }, "script");
        if (run.current === id) busy.current = false;
        if (!ok) return;
        note(`Job booked for ${text}`);
        patch({ alert: `New booked job: ${f.issue || "Service call"}, ${text}` });
        return;
      }

      const turns = cur.turns + 1;
      const thread = [...cur.thread, { from: "customer", text }];
      patch({ thread, chips: [], turns });

      if (turns > MAX_TURNS) {
        await say(id, "Thanks for trying the demo. Book a call with us to see the rest live.", { phase: "ended" }, "script");
        if (run.current === id) busy.current = false;
        return;
      }

      const before = cur.fields;
      const local = scriptTurn(before, cur.asking, text);
      // The AI is only asked when the script could not read the message (taps, ZIPs and names never need it),
      // which keeps the free-tier API quota for the free text that needs it.
      const ai = local.understood ? null : await askAi(thread, before);
      if (run.current !== id) return;

      let reply, fields, offer, source;
      if (ai) {
        fields = { ...before };
        // Same rule as the script: a filled field changes only when it is being asked for, or is the ZIP.
        const keep = (k) => before[k] && k !== cur.asking && k !== "zip";
        for (const k of Object.keys(EMPTY)) fields[k] = (keep(k) && before[k]) || ai.fields?.[k] || local.fields[k] || null;
        offer = ai.offerSlots || !missing(fields);
        reply = offer && !ai.offerSlots ? `Thanks, ${fields.name.split(/\s+/)[0]}. Here are the next open times. Tap one that works.` : ai.reply;
        source = `ai:${ai.provider}`;
      } else {
        ({ reply, fields, offerSlots: offer } = local);
        source = "script";
      }

      const asking = missing(fields);
      patch({ fields });
      for (const k of Object.keys(EMPTY)) if (!before[k] && fields[k]) note(`Captured ${k === "zip" ? "ZIP" : k}: ${fields[k]}`);
      const slots = offer ? slotsFrom(new Date(), fields.urgency === "Urgent") : [];
      const chips = !offer && CHIPS[asking] ? CHIPS[asking] : [];
      const ok = await say(id, reply, { asking, slots, chips }, source);
      if (run.current === id) busy.current = false;
      if (ok) {
        if (offer) note("Booking times offered");
        armFollowUp(id);
      }
    },
    [patch, say, note, armFollowUp]
  );

  const live = s.phase === "live";
  const canType = live && !s.typing && s.slots.length === 0;

  return (
    <div className="j-night">
      <section className="j-wrap pt-10 pb-8 md:pt-14 md:pb-10" aria-labelledby="demo-title">
        <div className="flex flex-wrap items-center gap-3">
          <Tag>Demo</Tag>
          <a href="/hvac" className="text-[15px] text-ink-muted underline-offset-4 hover:text-ink hover:underline">Back to the HVAC page</a>
        </div>
        <h1 id="demo-title" className="mt-5 max-w-[22ch] font-display text-[clamp(32px,5vw,56px)] font-medium leading-[1.02] tracking-[-0.035em] text-balance">
          See a missed call turn into a booked job
        </h1>
        <p className="mt-4 max-w-[40rem] text-[18px] leading-relaxed text-ink-muted">
          Press the button to play a missed call, then reply as the customer. The owner&rsquo;s side updates as you go. Everything here is a demo with a made-up company. No real texts are sent and nothing you type is stored.
        </p>
        <div className="mt-7 flex flex-col gap-3 sm:flex-row">
          <button type="button" onClick={start} className="j-btn j-btn-primary !min-h-[56px] !px-8 !text-[16px] !font-semibold">
            <PhoneMissed size={20} aria-hidden="true" /> {s.phase === "idle" ? "Simulate a missed call" : "Start over with a new call"}
          </button>
          <button type="button" onClick={reset} disabled={s.phase === "idle"} className="j-btn j-btn-secondary !min-h-[56px] !px-6 !text-[16px] disabled:cursor-not-allowed disabled:opacity-40">
            <RotateCcw size={18} aria-hidden="true" /> Reset demo
          </button>
        </div>
      </section>

      <div className="j-wrap grid gap-8 pb-16 lg:grid-cols-12 lg:items-start lg:gap-10 md:pb-24">
        {/* Left: the customer's phone */}
        <section className="lg:col-span-5" aria-label="Demo: the customer's phone">
          <h2 className="mb-3 text-[15px] font-medium text-ink-muted">Customer&rsquo;s phone</h2>
          <div className="mx-auto w-full max-w-[380px] rounded-[44px] border border-line bg-[#03060f] p-3 shadow-[0_30px_60px_-30px_rgba(0,0,0,0.85)]">
            <div className="flex h-[620px] flex-col overflow-hidden rounded-[34px] bg-deep sm:h-[660px]">
              <div className="flex items-center justify-between px-6 pt-3 pb-1 text-[12px] font-medium text-ink tabular-nums" aria-hidden="true">
                <span>{s.phase === "idle" ? "9:41" : s.log[0]?.at || "9:41"}</span>
                <span className="h-5 w-24 rounded-full bg-[#03060f]" />
                <span className="flex items-center gap-1"><Signal size={13} /><Wifi size={13} /><BatteryFull size={15} /></span>
              </div>
              <div className="flex items-center gap-3 border-b border-line px-4 py-3">
                <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-raised text-[14px] font-semibold text-signal" aria-hidden="true">CA</span>
                <div className="min-w-0">
                  <p className="truncate text-[15px] font-semibold text-ink">{BUSINESS}</p>
                  <p className="text-[12px] text-ink-muted">Text message · Demo</p>
                </div>
              </div>

              <div className="flex-1 space-y-2.5 overflow-y-auto overscroll-contain px-3 py-4" role="log" aria-live="polite" aria-label="Demo text messages">
                {s.phase === "idle" && (
                  <div className="grid h-full place-items-center px-6 text-center">
                    <p className="text-[15px] leading-relaxed text-ink-muted">No messages yet. Press &ldquo;Simulate a missed call&rdquo; to start the demo.</p>
                  </div>
                )}
                {s.thread.map((m, i) =>
                  m.from === "system" ? (
                    <p key={i} className="flex items-center justify-center gap-2 py-1 text-[12px] font-medium text-alert">
                      <PhoneMissed size={14} aria-hidden="true" /> {m.text}
                    </p>
                  ) : (
                    <div key={i} className={`flex flex-col ${m.from === "customer" ? "items-end" : "items-start"}`}>
                      <p
                        className={`max-w-[82%] rounded-[20px] px-4 py-2.5 text-[15px] leading-snug j-demo-in ${
                          m.from === "customer" ? "rounded-br-md bg-volt-day text-white" : "rounded-bl-md bg-raised text-ink"
                        }`}
                      >
                        {m.text}
                      </p>
                      {debug && m.source && <span className="mt-1 font-mono text-[10px] text-ink-muted">{m.source.startsWith("ai") ? `AI (${m.source.slice(3)})` : m.source === "auto" ? "Scripted (follow-up)" : "Scripted"}</span>}
                    </div>
                  )
                )}
                {s.typing && (
                  <div className="flex" aria-label="Cool Air HVAC is typing">
                    <span className="flex gap-1 rounded-[20px] rounded-bl-md bg-raised px-4 py-3.5" aria-hidden="true">
                      <i className="j-dot" /><i className="j-dot [animation-delay:150ms]" /><i className="j-dot [animation-delay:300ms]" />
                    </span>
                  </div>
                )}
                {s.phase === "booked" && (
                  <button
                    type="button"
                    onClick={() => dashboard.current?.scrollIntoView({ behavior: "smooth", block: "start" })}
                    className="mx-auto mt-3 flex items-center gap-1.5 rounded-full border border-line px-4 py-2 text-[13px] font-medium text-ink lg:hidden"
                  >
                    See the owner&rsquo;s side <ChevronDown size={16} aria-hidden="true" />
                  </button>
                )}
                <span ref={threadEnd} />
              </div>

              {(s.chips.length > 0 || s.slots.length > 0) && !s.typing && live && (
                <div className="flex flex-wrap gap-2 border-t border-line px-3 pt-3" aria-label={s.slots.length ? "Open times" : "Quick replies"}>
                  {(s.slots.length ? s.slots : s.chips).map((c) => (
                    <button
                      key={c}
                      type="button"
                      onClick={() => send(c)}
                      className={`min-h-[40px] rounded-full border px-4 text-[14px] font-medium transition-colors ${
                        s.slots.length ? "border-flare/70 text-flare hover:bg-flare hover:text-on-flare" : "border-volt/60 text-ink hover:border-signal hover:text-signal"
                      }`}
                    >
                      {s.slots.length ? <CalendarCheck size={15} className="-mt-0.5 mr-1.5 inline" aria-hidden="true" /> : null}
                      {c}
                    </button>
                  ))}
                </div>
              )}

              <form
                className="flex items-center gap-2 p-3"
                onSubmit={(e) => {
                  e.preventDefault();
                  send(draft);
                }}
              >
                <label htmlFor="demo-input" className="sr-only">Reply as the customer</label>
                <input
                  id="demo-input"
                  value={draft}
                  onChange={(e) => setDraft(e.target.value)}
                  maxLength={300}
                  autoComplete="off"
                  disabled={!canType}
                  placeholder={s.phase === "idle" ? "Start the demo first" : s.slots.length ? "Tap a time above" : s.phase === "live" ? "Text message" : "Demo complete. Reset to play again"}
                  className="min-h-[44px] flex-1 rounded-full border border-line bg-void px-4 text-[16px] text-ink placeholder:text-ink-muted focus:border-volt focus:outline-none disabled:opacity-60"
                />
                <button
                  type="submit"
                  disabled={!canType || !draft.trim()}
                  className="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-volt-day text-white transition-opacity disabled:opacity-40"
                  aria-label="Send"
                >
                  <Send size={18} aria-hidden="true" />
                </button>
              </form>
            </div>
          </div>
        </section>

        {/* Right: the owner's dashboard */}
        <section ref={dashboard} className="scroll-mt-6 lg:col-span-7" aria-label="Demo: the owner's dashboard">
          <h2 className="mb-3 text-[15px] font-medium text-ink-muted">Owner&rsquo;s dashboard</h2>
          <div className="rounded-[28px] border border-line bg-deep p-5 sm:p-7">
            <div className="flex items-center justify-between gap-3">
              <p className="font-display text-[20px] font-medium tracking-[-0.02em] text-ink">{BUSINESS}</p>
              <Tag>Demo</Tag>
            </div>

            <div aria-live="polite">
              {s.alert ? (
                <div className="j-demo-in mt-5 flex items-start gap-3 rounded-2xl bg-flare px-4 py-3.5 text-on-flare" role="status">
                  <Bell size={20} className="mt-0.5 shrink-0" aria-hidden="true" />
                  <div>
                    <p className="text-[13px] font-medium opacity-80">Owner alert · text to your phone</p>
                    <p className="text-[16px] font-semibold leading-snug">{s.alert}</p>
                  </div>
                </div>
              ) : null}
            </div>

            <div className="mt-6 border-t border-line pt-5">
              <div className="flex items-center justify-between gap-3">
                <h3 className="text-[16px] font-semibold text-ink">New lead</h3>
                <StatusPill status={s.status} />
              </div>
              {s.phase === "idle" ? (
                <p className="mt-3 text-[15px] leading-relaxed text-ink-muted">Waiting for a call. When a call is missed, the lead appears here and fills in as the customer replies.</p>
              ) : (
                <dl className="mt-4 grid grid-cols-2 gap-x-4 gap-y-3 sm:grid-cols-3">
                  <Field label="Name" value={s.fields.name} />
                  <Field label="Issue" value={s.fields.issue} />
                  <Field label="Urgency" value={s.fields.urgency} badge />
                  <Field label="ZIP" value={s.fields.zip} mono />
                  <Field label="Booked time" value={s.slot} />
                  <Field label="Source" value="Missed call" />
                </dl>
              )}
            </div>

            <div className="mt-6 grid border-t border-line md:grid-cols-2">
              <div className="pt-5 md:pr-6">
                <h3 className="text-[16px] font-semibold text-ink">Activity</h3>
                {s.log.length === 0 ? (
                  <p className="mt-3 text-[15px] text-ink-muted">Nothing yet.</p>
                ) : (
                  <ol className="mt-3 space-y-2">
                    {s.log.map((l, i) => (
                      <li key={i} className="j-demo-in flex gap-3 text-[14px] leading-snug">
                        <span className="w-[4.5rem] shrink-0 text-ink-muted tabular-nums">{l.at}</span>
                        <span className="text-ink">{l.label}</span>
                      </li>
                    ))}
                  </ol>
                )}
              </div>

              <div className="mt-6 border-t border-line pt-5 md:mt-0 md:border-t-0 md:border-l md:pl-6">
                <div className="flex items-center justify-between gap-3">
                  <h3 className="text-[16px] font-semibold text-ink">Weekly report</h3>
                  <Tag>Sample report</Tag>
                </div>
                <dl className="mt-4 grid grid-cols-3 gap-3">
                  <Stat n="14" label="Calls caught" />
                  <Stat n="14" label="Leads followed up" />
                  <Stat n="6" label="Jobs booked" />
                </dl>
                <p className="mt-4 text-[13px] leading-relaxed text-ink-muted">Example numbers to show the format. Not real results. You get a report like this every week.</p>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

function StatusPill({ status }) {
  if (!status) return <span className="text-[13px] text-ink-muted">No lead yet</span>;
  const tone = status === "Booked" ? "bg-gain/15 text-gain border-gain/40" : status === "Following up" ? "bg-flare/10 text-flare border-flare/40" : "bg-volt/10 text-volt border-volt/40";
  return <span className={`rounded-md border px-2.5 py-1 text-[13px] font-medium ${tone}`}>{status}</span>;
}

function Field({ label, value, badge, mono }) {
  return (
    <div className="min-w-0">
      <dt className="text-[13px] text-ink-muted">{label}</dt>
      <dd className={`mt-0.5 truncate text-[15px] ${value ? "text-ink j-demo-in" : "text-ink-muted/70"} ${mono ? "tabular-nums" : ""}`}>
        {value && badge ? (
          <span className={`rounded-md px-2 py-0.5 text-[13px] font-semibold ${value === "Urgent" ? "bg-alert/15 text-alert" : "bg-gain/15 text-gain"}`}>{value}</span>
        ) : (
          value || "Waiting…"
        )}
      </dd>
    </div>
  );
}

function Stat({ n, label }) {
  return (
    <div className="flex flex-col-reverse justify-end">
      <dt className="mt-1.5 text-[13px] leading-snug text-ink-muted">{label}</dt>
      <dd className="font-display text-[30px] font-medium leading-none tracking-[-0.03em] text-ink tabular-nums">{n}</dd>
    </div>
  );
}
