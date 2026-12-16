// Solution pages (/hvac and /agency-partners): copy and the few values you will want to change.
// Edit prices, the pilot offer and the demo video HERE. Every place on the pages (and the SEO text) reads from this file.
import { money } from "./offers";

export const CTA = {
  hvac: "Book a 15-min demo",
  agency: "Book a 15-min intro call",
};

// ---------- HVAC: missed-call text-back ----------
export const hvacConfig = {
  price: 297, // dollars a month
  // Remove the pilot offer everywhere by setting enabled to false.
  pilot: { enabled: true, spots: 2 },
  // Paste a Loom share link (https://www.loom.com/share/…) or just the video id. Leave empty to show the "coming soon" block.
  loomUrl: "",
};

const hvacPrice = `${money(hvacConfig.price)}/month`;
const pilotLine = `First month free for our first ${hvacConfig.pilot.spots} pilot clients`;

export const hvac = {
  slug: "hvac",
  name: "Missed-call text-back for HVAC companies",
  audience: "Built for small HVAC companies, starting in Texas.",
  h1: "Never lose an HVAC job to a missed call.",
  lead: "When you can’t pick up, the caller gets a text in seconds. They get followed up. They get booked.",
  problem: {
    title: "A missed call is a job that goes to the next company on Google.",
    items: [
      { t: "You’re on a roof. Or under a house.", d: "The phone rings and you can’t answer. A caller with a dead AC doesn’t wait. They call the next company." },
      { t: "Calls come in after hours.", d: "Nights, weekends, the middle of a heat wave. Nobody is in the office to pick up." },
      { t: "Web leads sit and go cold.", d: "A form comes in while you’re on a job. By the time you reply, they’ve booked someone else." },
    ],
  },
  strip: ["Missed call", "Text in seconds", "Booked job"],
  steps: [
    { who: "caller", from: "The caller", t: "Missed call", d: "Someone calls and you can’t answer. You forward missed calls from your current number." },
    { who: "you", from: "Your business", t: "Instant text", d: "Within seconds the caller gets a short text. It asks what they need." },
    { who: "you", from: "Your business", t: "Automatic follow-up", d: "If they don’t reply, they get a follow-up text and email. It stops when they answer." },
    { who: "done", from: "Your calendar", t: "Booked", d: "They pick a time on your calendar. Or you get the lead, with name, number and what they asked for, in one place." },
  ],
  stepsNote: "Every week you get a short report: calls caught and jobs booked.",
  included: [
    "Setup in 7 days",
    "Works with your current number (call forwarding)",
    "Follow-up texts and emails",
    "Lead tracking: every missed call and lead in one place",
    "A weekly report",
    "Support when you need it",
  ],
  priceBlock: {
    from: hvacConfig.price,
    per: "month",
    line: "No long contract. Cancel anytime.",
  },
  pilot: hvacConfig.pilot.enabled
    ? { title: "Pilot offer", line: pilotLine, note: "We are taking on a small number of pilot clients first. Book a demo to see if there’s a spot." }
    : null,
  faqs: [
    { q: "Do I need a new phone number?", a: "No. You keep your current number. You forward the calls you miss, and we handle the rest." },
    { q: "Will it sound robotic?", a: "No. The messages are short and plain, like a note from your office. You approve the wording before anything goes out." },
    { q: "How long is setup?", a: "About 7 days. We set up the texts and the follow-up, test it with you, then turn it on." },
    { q: "What if I already use Jobber or Housecall Pro?", a: "Keep using it. This does not replace your scheduling software. We can send every lead to you by email so you can add it to your system. Ask us on the call about your setup." },
    {
      q: "What does it cost after the first month?",
      a: hvacConfig.pilot.enabled
        ? `It’s from ${hvacPrice}. If you’re one of our first ${hvacConfig.pilot.spots} pilot clients, month one is free. After that, it’s the regular monthly price.`
        : `It’s from ${hvacPrice}. We confirm your exact price on the call, before you start.`,
    },
    { q: "Can I cancel?", a: "Yes, anytime. There is no long contract." },
  ],
  finalTitle: "Stop sending jobs to the next company.",
  finalBody: "See how it works in 15 minutes. You’ll know if it fits your shop.",
};

// ---------- Agency partners: white-label dev + AI automation ----------
export const agencyConfig = {
  retainerFrom: 500, // dollars a month, for a block of dev hours
};

export const agency = {
  slug: "agency-partners",
  name: "White-label dev and AI automation for agencies",
  audience: "For marketing, branding and web agencies.",
  h1: "Your overflow dev and AI automation team, under your brand.",
  lead: "Say yes to more client work. We build it behind you. You keep the client and the credit.",
  problem: {
    title: "Good projects walk away when your dev team is full.",
    items: [
      { t: "You turn work down.", d: "Or you promise a date you can’t hit. Either way, the client notices." },
      { t: "Hiring is slow and costly.", d: "You pay for a developer before the work shows up. And you wait to find the right one." },
      { t: "Clients now ask for AI.", d: "Automation and chatbots are on their wish lists. You may not have anyone who builds them yet." },
    ],
  },
  stack: {
    seen: "What your client sees",
    front: { t: "Your agency", d: "Your brand. Your relationship. Your invoice." },
    back: { t: "Jenisys", d: "We build, test and hand over. Out of sight." },
  },
  build: {
    title: "White-label web development and AI automation, built to your brief.",
    items: [
      { t: "Websites", d: "WordPress, Webflow and Next.js." },
      { t: "Web apps", d: "Portals, dashboards and internal tools for your clients." },
      { t: "Integrations", d: "Connect the tools your clients already use." },
      { t: "AI automation and chatbots", d: "Lead follow-up, document handling and assistants for your clients." },
      { t: "Maintenance", d: "Updates, fixes and monitoring after launch." },
    ],
  },
  how: {
    title: "How we work with agencies",
    items: [
      "Your brand only. We stay in the background.",
      "We never contact your clients unless you ask.",
      "NDA on request.",
      "US-hours overlap for calls.",
      "Async updates the rest of the time.",
      "Fixed quotes, or a monthly retainer.",
    ],
  },
  options: {
    title: "Two ways to work together",
    items: [
      { t: "Per project", price: "Fixed price", d: "You send the brief. We send a fixed quote. You approve it before we start." },
      { t: "Monthly retainer", price: `From ${money(agencyConfig.retainerFrom)}/month`, d: "A block of dev hours each month for ongoing work and small requests." },
    ],
  },
  test: {
    title: "Start small.",
    body: "Give us one small paid task first. We’ll quote it up front. You judge the quality, the communication and the timing before you commit to more.",
  },
  faqs: [
    { q: "How do you handle client confidentiality?", a: "Your clients stay your clients. We work under your brand and we don’t contact them unless you ask. We sign an NDA on request." },
    { q: "What about time zones?", a: "We have offices in Atlanta and Kolkata. We overlap with US hours for calls and send async updates the rest of the time." },
    { q: "Who does the work?", a: "Our engineers, led by Tuhin Das, the founder. You’ll know who is on your project before it starts." },
    { q: "How do revisions work?", a: "Every quote says how many rounds of changes it includes. Small changes inside that are free. Bigger changes get a new quote before we start." },
    { q: "How do you price?", a: `Per project, we give a fixed price after we see the brief. On a retainer, it’s from ${money(agencyConfig.retainerFrom)} a month for a block of dev hours.` },
    { q: "Can we start with one project?", a: "Yes. That’s how most partnerships should start. Begin with one small paid task or one project, then decide." },
  ],
  finalTitle: "Take on the work you’re turning down.",
  finalBody: "Book a 15-minute call. Tell us what you’re building for clients, and we’ll tell you honestly if we can help.",
};

// ---------- SEO ----------
export const solutionSeo = {
  hvac: {
    title: "Missed-Call Text Back for HVAC Companies | Jenisys",
    description: `Missed-call text back and lead follow-up automation for HVAC companies. Callers get a text in seconds and get booked. From ${hvacPrice}, no long contract.`,
    path: "/hvac",
  },
  "agency-partners": {
    title: "White-Label Web Dev & AI Automation for Agencies | Jenisys",
    description: `White label web development and white label AI automation for agencies. Your overflow dev team under your brand. Retainers from ${money(agencyConfig.retainerFrom)}/month.`,
    path: "/agency-partners",
  },
};
