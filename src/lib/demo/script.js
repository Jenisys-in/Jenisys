// Scripted conversation for the /hvac/demo page. Runs in the browser, needs no network, and is the
// fallback whenever the AI route is unavailable. Pure functions, so it can be tested with node.

export const BUSINESS = "Cool Air HVAC (demo)";
export const FIELDS = ["issue", "urgency", "zip", "name"];

export const OPENING =
  "Hi, this is Cool Air HVAC. Sorry we missed your call! Is this about a repair, a tune-up, or something else?";
export const FOLLOW_UP =
  "Just checking in from Cool Air HVAC. Still need a hand? Reply with what's going on and we'll get you on the schedule.";

const ASK = {
  issue: "No problem. In a few words, what's going on? For example: AC not cooling, no heat, or a leak.",
  urgency: "Got it. Is anyone without heat or AC right now?",
  zip: "Thanks. What's the ZIP code for the service address?",
  name: "And what name should we put the booking under?",
};
const REPHRASE = {
  issue: "Sorry, I didn't quite get that. Is it a repair, a tune-up, or something like a leak or a strange noise?",
  urgency: "Just so we can prioritize: is this urgent today, or can it wait a day or two?",
  zip: "Could you send the 5-digit ZIP code for the address?",
  name: "Sorry, I didn't catch that. What name should we use?",
};

// The urgency question names the system that failed, so a heating call is not asked about AC.
const ask = (field, issue) =>
  field !== "urgency" ? ASK[field] : issue === "No heat" ? "Got it. Is anyone without heat right now?" : issue === "AC not cooling" ? "Got it. Is anyone without AC right now?" : ASK.urgency;

export const CHIPS = {
  issue: ["Repair", "Tune-up", "Something else"],
  urgency: ["Yes, right now", "No, it can wait"],
};

const ISSUES = [
  // "heat" between the negation and "cold" means a heating problem ("no heat, it's cold").
  [/\b(not|isn'?t|won'?t|stopped|no)\b(?:(?!heat).){0,20}\b(cool|cooling|cold)\b|\bac\b.{0,20}\b(broke|out|down|warm|hot)\b|\bblowing (warm|hot)\b/i, "AC not cooling"],
  [/\bno heat\b|\b(not|isn'?t|won'?t|stopped)\b.{0,20}\b(heat|heating|warm)\b|\bfurnace\b|\bheater\b/i, "No heat"],
  [/\bleak|leaking|water\b|\bdrip/i, "Leak"],
  [/\bnois|loud|rattl|bang|squeal|buzz/i, "Strange noise"],
  [/\btune[\s-]?up|maintenance|service check|check[\s-]?up|inspection/i, "Tune-up"],
  [/\binstall|replace|new (unit|system|ac)|quote|estimate\b/i, "New system or replacement"],
  [/\bthermostat\b/i, "Thermostat problem"],
  [/\brepair|broken|fix\b/i, "Repair"],
];

// Pulls whatever fields a message contains. `asking` is the field the business just asked for,
// because short answers ("yes", "Maria") only mean something in that context.
export function extract(text, asking) {
  const t = String(text || "").trim();
  const out = {};
  for (const [re, label] of ISSUES) {
    if (re.test(t)) {
      out.issue = label;
      break;
    }
  }
  const zip = [...t.matchAll(/(?:^|\D)(\d{5})(?!\d)/g)].at(-1); // last one: a house number often comes first
  if (zip) out.zip = zip[1];
  // "Not today" and "nothing urgent" are checked before the urgent words they contain.
  if (/\b(can wait|(not|isn'?t|no|nothing)( an?| very| really| that)? (urgent|emergency|today|right now)|no rush|whenever|next week|fine for now)\b/i.test(t) || (asking === "urgency" && /^\s*(no|nope|nah|n)\b/i.test(t))) {
    out.urgency = "Standard";
  } else if (/\b(urgent|asap|emergency|today|tonight|right now|freezing|boiling)\b/i.test(t) || (asking === "urgency" && /^\s*(yes|yeah|yep|y)\b/i.test(t))) {
    out.urgency = "Urgent";
  }
  if (asking === "name") {
    const name = t
      .replace(/^(hi|hey|hello)[,!.\s]+/i, "")
      .replace(/^(my name is|my name's|name is|i am|i'm|im|this is|it's|its|it is)\s+/i, "")
      .replace(/[.!?,]+$/, "")
      .trim();
    if (/^[a-zA-Z][a-zA-Z' -]{0,38}$/.test(name) && name.split(/\s+/).length <= 3 && !/\b(no|yes|ok|okay|hi|hey|hello|thanks)\b/i.test(name)) {
      out.name = name.replace(/\b[a-z]/g, (c) => c.toUpperCase());
    }
  }
  return out;
}

export const missing = (fields) => FIELDS.find((f) => !fields[f]) || null;

// One scripted turn. Returns the reply, the merged fields, which field is now being asked for
// and whether the time slots should be offered.
export function scriptTurn(fields, asking, text) {
  const safety = /\b(gas|carbon monoxide|co alarm|co detector)\b/i.test(text) && /\b(smell|smells|leak|alarm|detector|monoxide)\b/i.test(text);
  const turn = scriptTurnInner(fields, asking, text);
  return safety ? { ...turn, reply: `${SAFETY} ${turn.reply}` } : turn;
}

const SAFETY = "If you smell gas or a CO alarm is going off, leave the house now and call your gas company or 911 from outside.";

function scriptTurnInner(fields, asking, text) {
  const merged = { ...fields };
  // A field is filled once; it changes only when it is the one being asked for, or a new ZIP is sent.
  for (const [k, v] of Object.entries(extract(text, asking))) if (!merged[k] || k === asking || k === "zip") merged[k] = v;
  const next = missing(merged);
  if (!next) {
    const first = merged.name.split(/\s+/)[0];
    return { reply: `Thanks, ${first}. Here are the next open times. Tap one that works.`, fields: merged, asking: null, offerSlots: true, understood: true };
  }
  // "Something else" is an answer, not a miss: ask for details instead of apologising.
  const stuck = next === asking && asking !== null && !/\b(something else|other)\b/i.test(text);
  return { reply: stuck ? REPHRASE[next] : ask(next, merged.issue), fields: merged, asking: next, offerSlots: false, understood: !stuck };
}

// Three bookable times from a given date. Weekdays only; an urgent job also gets a same-day slot
// when it is still early enough.
export function slotsFrom(date, urgent) {
  const day = (d) => d.toLocaleDateString("en-US", { weekday: "short" });
  const next = [];
  const d = new Date(date);
  while (next.length < 2) {
    d.setDate(d.getDate() + 1);
    if (d.getDay() !== 0 && d.getDay() !== 6) next.push(day(d));
  }
  const sameDay = urgent && new Date(date).getHours() < 15 && new Date(date).getDay() % 6 !== 0;
  return sameDay ? ["Today 4pm", `${next[0]} 8am`, `${next[0]} 10am`] : [`${next[0]} 10am`, `${next[0]} 1pm`, `${next[1]} 8am`];
}

export const booked = (slot) => `You're booked for ${slot}. A tech will text when on the way.`;
