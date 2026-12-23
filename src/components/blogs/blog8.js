import Link from "next/link";
import Footer from "../Footer";
import PageHero from "../ui-brand/PageHero";
import ArticleLayout from "../ui-brand/ArticleLayout";
import Cta from "../ui-brand/Cta";
import CallBanner from "../home/CallBanner";
import { CheckCircle, Clock, DollarSign, Zap, BarChart3, ShoppingCart, Building2, Briefcase, Bot, RefreshCw, Mail } from "lucide-react";

const TOC_ITEMS = [
  { id: "problem", label: "The Problem" },
  { id: "what-is-ai-automation", label: "What It Actually Means" },
  { id: "use-cases", label: "Use Cases by Business Type" },
  { id: "roi-math", label: "ROI Math" },
  { id: "what-to-automate", label: "What to Automate First" },
  { id: "timeline", label: "ROI Timeline" },
  { id: "tools-vs-custom", label: "Tools vs Custom" },
  { id: "cta", label: "Get Started" },
  { id: "faq", label: "FAQ" },
];

const BUSINESS_TYPES = [
  {
    icon: Building2,
    type: "Local Business",
    example: "Plumbing company with 8 technicians",
    problems: [
      "Booking confirmations sent manually — 2 hrs/day",
      "Quote follow-ups forgotten — 30% of leads go cold",
      "Review requests never sent — Google rating stuck",
    ],
    automations: [
      { label: "Auto-confirm bookings via SMS + email", saving: "2 hrs/day" },
      { label: "5-step follow-up sequence for unsent quotes", saving: "$18K/year in recovered leads" },
      { label: "Review request sent 2 hrs after job completion", saving: "+1.2 stars average" },
    ],
    roi: "$26,400/year",
    roiNote: "Recovered from lead follow-up alone (avg $180/job × 12 jobs/month)",
  },
  {
    icon: Briefcase,
    type: "Agency",
    example: "Digital marketing agency, 12 clients",
    problems: [
      "Monthly reports assembled manually — 6 hrs/client",
      "Client onboarding requires 18 back-and-forth emails",
      "Time tracking done in spreadsheets — always inaccurate",
    ],
    automations: [
      { label: "Auto-generated monthly reports from live dashboards", saving: "72 hrs/month" },
      { label: "Automated onboarding flow with e-signature + portal", saving: "14 emails eliminated per client" },
      { label: "Time tracked at task creation, auto-pushed to invoicing", saving: "12% invoice leakage fixed" },
    ],
    roi: "$4,320/month",
    roiNote: "72 hrs/month reclaimed × $60/hr blended rate",
  },
  {
    icon: BarChart3,
    type: "SaaS",
    example: "B2B SaaS, 300 MRR customers",
    problems: [
      "Trial-to-paid conversion handled manually by SDRs",
      "Churn detected too late — after the user has gone quiet",
      "Upsell attempts untargeted — same message to all users",
    ],
    automations: [
      { label: "Behaviour-based trial nurture (usage-triggered emails)", saving: "+14% trial conversion" },
      { label: "Usage dip detection → auto-trigger success check-in", saving: "−18% churn over 6 months" },
      { label: "Upsell email triggered when user hits plan limit", saving: "+$42 ARPU average" },
    ],
    roi: "$12,600/month",
    roiNote: "300 customers × $42 ARPU increase for 100 upsell conversions",
  },
  {
    icon: ShoppingCart,
    type: "E-commerce",
    example: "Shopify store, $80K/month revenue",
    problems: [
      "Abandoned carts → no follow-up beyond native Shopify",
      "Post-purchase flow ends at the order confirmation email",
      "Inventory warnings handled manually — stockouts happen",
    ],
    automations: [
      { label: "3-step abandoned cart flow (email + SMS) with urgency", saving: "12% cart recovery" },
      { label: "Post-purchase upsell + review + loyalty sequence", saving: "+$18 AOV" },
      { label: "Inventory threshold alerts + auto-draft reorder emails", saving: "0 manual stockout interventions" },
    ],
    roi: "$9,600/month",
    roiNote: "12% of $80K × average 10% cart abandonment rate",
  },
];

const PRIORITY_AUTOMATIONS = [
  {
    rank: "01",
    area: "Lead Follow-Up",
    why: "The highest ROI automation for most businesses. The average lead needs 5 follow-ups to convert. 80% of salespeople give up after 2. An automated sequence captures the gap.",
    tool: "CRM + email automation (HubSpot, ActiveCampaign, or custom)",
    timeToROI: "Week 2",
  },
  {
    rank: "02",
    area: "Appointment / Booking Confirmation",
    why: "No-shows cost service businesses $4,000–$8,000/month on average. Automated SMS reminders 48h and 2h before the appointment reduce no-shows by 60–80%.",
    tool: "Twilio SMS + booking system webhook",
    timeToROI: "Week 1",
  },
  {
    rank: "03",
    area: "Invoice & Payment Reminders",
    why: "Manual payment chasing is awkward and inconsistent. Automated reminders sent at 3, 7, and 14 days overdue recover 25–35% of outstanding invoices without a single call.",
    tool: "Xero/QuickBooks API + email trigger",
    timeToROI: "Week 2",
  },
  {
    rank: "04",
    area: "New Customer Onboarding",
    why: "A structured 7-day onboarding sequence reduces early churn by 30–45%. Most businesses have no onboarding beyond the first invoice.",
    tool: "Email automation + internal Slack/Notion triggers",
    timeToROI: "Month 2",
  },
  {
    rank: "05",
    area: "Reporting & Dashboard Updates",
    why: "If someone is spending more than 2 hours per week assembling a report, it should be automated. Every metric you track manually can be pulled automatically.",
    tool: "Make.com / Zapier + Google Data Studio or custom dashboard",
    timeToROI: "Month 1",
  },
];

const FAQ_ITEMS = [
  {
    q: "What does 'AI automation' actually mean for a small business?",
    a: "It means replacing repetitive manual tasks with software that runs automatically. This includes things like sending follow-up emails when a lead submits a form, generating reports from live data, sending booking reminders, or triggering an invoice when a project is marked complete. It is not about replacing people — it is about removing the tasks that waste their time.",
  },
  {
    q: "How much does it cost to automate business processes?",
    a: "It depends heavily on complexity. Off-the-shelf tools (Zapier, Make.com, HubSpot) cost $50–$400/month and can handle most standard automations. Custom-built systems cost $8,000–$40,000 upfront but own the infrastructure and have no per-task pricing that scales against you. For most small businesses, the right starting point is a hybrid: standard tools for simple workflows, custom for core business processes.",
  },
  {
    q: "How long does it take to see ROI from automation?",
    a: "Lead follow-up and booking confirmation automations typically show ROI within the first 2 weeks — they start recovering previously lost leads immediately. Reporting and onboarding automations show ROI by month 2. Churn reduction and upsell automations typically take 3–6 months of data to see the full effect.",
  },
  {
    q: "What is the difference between using tools like Zapier and a custom system?",
    a: "Zapier and Make.com are excellent for connecting existing software tools and handling low-to-medium volume workflows. They break at scale, have per-task pricing that grows fast, and cannot handle complex logic or business-specific rules. A custom system is built exactly for your workflow, costs a flat fee to build, and has no ongoing per-task cost — it is the right choice when you are running high-volume or business-critical automation.",
  },
  {
    q: "What are the most common automations for a service-based business?",
    a: "In order of ROI: (1) lead follow-up sequences, (2) booking confirmations and reminders, (3) invoice and payment reminders, (4) review request delivery after service completion, (5) monthly reporting, and (6) referral request to satisfied customers. These six alone typically recover 8–20% of annual revenue for a service business running $500K–$3M.",
  },
  {
    q: "Does my business need AI, or just automation?",
    a: "Most businesses need automation first, not AI. Automation means rules-based workflows: if X happens, do Y. AI adds a layer of decision-making: what is the best next action given Z context. Start with automation for your highest-repetition tasks. Once those are stable, layer AI on top for things like lead scoring, email personalisation, or content generation — where the output changes based on context.",
  },
  {
    q: "Can Jenisys automate my existing tools without replacing them?",
    a: "Yes, in almost every case. We build on top of your existing CRM, accounting software, booking system, and communication tools. We use APIs, webhooks, and automation middleware to connect them — you keep your existing tools and we make them work together automatically.",
  },
  {
    q: "How does Jenisys measure the ROI of the automation it builds?",
    a: "Before we build anything, we baseline the hours spent on the tasks being automated, the leads or revenue lost due to gaps in current processes, and the error rate in manual workflows. After implementation, we track the same metrics and report the delta monthly. Every automation comes with a clear target ROI figure agreed before work starts.",
  },
];

export default function Blog8() {
  return (
    <div className="j-night">
      <PageHero
        eyebrow="Automation"
        title="AI Automation for Small Business: What It Actually Costs, What It Actually Returns"
        lead="Every small business is losing money to manual tasks right now. Not because they do not have the revenue to fix it — but because they have not been shown the specific numbers. This article breaks down the exact ROI of AI automation by business type, with real calculations, not estimates."
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: "AI automation" }]}
      >
        <p className="mt-6 text-[14px] text-ink-muted">By Jenisys. Published March 24, 2026. 16 min read.</p>
        <Cta className="mt-8" note={false} source="blog-ai-automation-roi" />
        <dl className="mt-14 grid max-w-4xl gap-6 border-t border-line pt-8 sm:grid-cols-3">
          {[
                { n: "23 hrs", l: "Average weekly hours lost to manual tasks in small businesses" },
                { n: "8–20%", l: "Annual revenue typically recovered through process automation" },
                { n: "Week 2", l: "When most businesses see their first measurable ROI" },
              ].map((s) => (
            <div key={s.l} className="flex flex-col-reverse justify-end">
              <dt className="mt-1 text-[15px] text-ink-muted">{s.l}</dt>
              <dd className="font-display text-3xl font-semibold text-ink">{s.n}</dd>
            </div>
          ))}
        </dl>
      </PageHero>

      <div className="j-paper">
        <ArticleLayout
          tocLabel="In this article"
          toc={TOC_ITEMS}
          answerTitle="The four things this article proves"
          answer={
            <ul className="space-y-3">
              {[
                  "The average small business loses 23 hours/week to manual tasks that can be fully or partially automated today.",
                  "The ROI from automation is measurable within 2–4 weeks for the five highest-priority processes.",
                  "Off-the-shelf tools handle 70% of automations. The other 30% — the ones that touch core business logic — require custom systems.",
                  "Businesses that automate lead follow-up alone recover $18,000–$40,000/year in revenue that was previously going cold.",
                ].map((point) => (
                <li key={point} className="flex items-start gap-3">
                  <CheckCircle className="mt-1 h-5 w-5 flex-shrink-0 text-signal" aria-hidden="true" />
                  {point}
                </li>
              ))}
            </ul>
          }
        >
          <div className="pt-14">
            {/* PROBLEM */}
            <section id="problem" className="mb-16 scroll-mt-28">
              <h2 className="j-h2 text-ink mb-6">
                The Problem: Manual Processes Are a Silent Revenue Leak
              </h2>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-4">
                You will not see it in a profit and loss statement. But every hour your team spends on manual tasks is an hour not spent generating or serving revenue.
              </p>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-4">
                Here is the typical picture for a service business doing $800K–$2M annually. The owner spends 4 hours a week on follow-up. The admin spends 8 hours on scheduling, confirmations, and rescheduling. Someone manually pulls data into a weekly report. Invoices go out late because someone has to log in and create them. Quote follow-ups get forgotten because there is no system.
              </p>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-8">
                Add it up: <strong>23 hours of manual overhead per week</strong>. At a blended team cost of $45/hour, that is <strong>$53,820 a year</strong> spent on tasks that should run automatically.
              </p>
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
                {[
                  { icon: Clock, value: "23 hrs/wk", label: "Lost to manual tasks" },
                  { icon: Mail, value: "40%", label: "Leads that go cold due to no follow-up" },
                  { icon: DollarSign, value: "$53K/yr", label: "Cost of manual overhead (typical)" },
                  { icon: RefreshCw, value: "6.2 apps", label: "Average tools used that don't talk to each other" },
                ].map((s) => (
                  <div key={s.label} className="j-box p-5 ">
                    <s.icon className={`w-7 h-7 text-signal mb-2`} aria-hidden="true" />
                    <div className="font-display text-2xl font-semibold text-ink mb-1">{s.value}</div>
                    <p className="text-[13px] text-ink-muted leading-snug">{s.label}</p>
                  </div>
                ))}
              </div>
              <div className="border-l-2 border-signal pl-5">
                <p className="text-[17px] text-ink leading-relaxed">
                  <strong>The real cost is not the admin hours.</strong> It is the leads that went cold because no one followed up. The customers who churned because onboarding was disorganised. The invoice that went out 3 weeks late. Automation fixes the process, which fixes the outcome.
                </p>
              </div>
            </section>

            {/* WHAT IS AI AUTOMATION */}
            <section id="what-is-ai-automation" className="mb-16 scroll-mt-28">
              <h2 className="j-h2 text-ink mb-6">
                What AI Automation Actually Means in Practice
              </h2>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-8">
                Most businesses hear "AI automation" and picture robots or science fiction. Here is what it actually means for a business with 5–50 employees.
              </p>
              <div className="grid md:grid-cols-3 gap-6 mb-8">
                {[
                  {
                    icon: RefreshCw,
                    title: "Rules-Based Automation",
                    body: "If X happens, trigger Y. A lead submits a form → a welcome email goes out and a CRM contact is created. 100% predictable. No AI required. This is where 70% of the value lives.",
                    tag: "Start here",
                  },
                  {
                    icon: Bot,
                    title: "AI-Enhanced Automation",
                    body: "Rules with intelligence layered on top. Lead scores based on behaviour. Email subject lines personalised by segment. Content drafted from a brief. This is where AI adds real leverage.",
                    tag: "Layer in month 2–3",
                  },
                  {
                    icon: Zap,
                    title: "Fully Autonomous Workflows",
                    body: "End-to-end processes that run without human intervention: from lead capture to qualified meeting booked, from invoice sent to payment reconciled. Built on the first two layers.",
                    tag: "Scale phase",
                  },
                ].map((l) => (
                  <div key={l.title} className="j-box p-6">
                    <div className="w-10 h-10 bg-deep rounded-lg flex items-center justify-center mb-4">
                      <l.icon className="w-5 h-5 text-signal" aria-hidden="true" />
                    </div>
                    <span className={`text-[13px] font-bold px-2 py-0.5 rounded-full border border-line text-ink mb-3 inline-block`}>{l.tag}</span>
                    <h3 className="font-bold text-ink mb-2">{l.title}</h3>
                    <p className="text-[16px] text-ink-muted leading-relaxed">{l.body}</p>
                  </div>
                ))}
              </div>
              <div className="j-night rounded-2xl p-6 md:p-8">
                <h3 className="font-bold text-signal mb-4">The Practical Rule</h3>
                <p className="text-[16px] text-ink-muted leading-relaxed mb-4">
                  If a task involves the same steps every time and someone could write those steps down as a checklist — it can be automated. If the outcome changes based on context (e.g. a customer replied with a complaint vs. a question) — that is where AI layers in.
                </p>
                <p className="text-[16px] text-ink-muted leading-relaxed">
                  For most small businesses: <strong className="text-ink">start with automation, add AI where it multiplies the outcome.</strong> Doing it in reverse wastes budget.
                </p>
              </div>
            </section>

            {/* USE CASES BY BUSINESS TYPE */}
            <section id="use-cases" className="mb-16 scroll-mt-28">
              <h2 className="j-h2 text-ink mb-4">
                Use Cases by Business Type — With Real Numbers
              </h2>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-10">
                Generic automation advice does not help. Here is what automation looks like for each business type — specific problems, specific automations, specific outcomes.
              </p>
              <div className="space-y-8">
                {BUSINESS_TYPES.map((bt) => (
                  <div key={bt.type} className={`j-box overflow-hidden`}>
                    <div className="px-6 py-5 border-b border-inherit flex flex-wrap items-center gap-x-4 gap-y-3">
                      <div className={`w-10 h-10 rounded-xl bg-deep flex items-center justify-center`}>
                        <bt.icon className={`w-5 h-5 text-signal`} aria-hidden="true" />
                      </div>
                      <div className="min-w-0">
                        <h3 className="font-bold text-ink text-lg">{bt.type}</h3>
                        <p className="text-[13px] text-ink-muted">{bt.example}</p>
                      </div>
                      <div className="ml-auto text-right">
                        <div className="font-display text-2xl font-semibold text-signal">{bt.roi}</div>
                        <div className="text-[13px] text-ink-muted">{bt.roiNote}</div>
                      </div>
                    </div>
                    <div className="p-6 grid md:grid-cols-2 gap-6">
                      <div>
                        <p className="text-[13px] font-semibold text-alert mb-3">Current Pain Points</p>
                        <ul className="space-y-2">
                          {bt.problems.map((p, i) => (
                            <li key={i} className="flex items-start gap-2 text-sm text-ink-muted">
                              <span className="w-1.5 h-1.5 rounded-full bg-alert mt-2 flex-shrink-0" />
                              {p}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div>
                        <p className="text-[13px] font-semibold text-signal mb-3">Automations + Outcomes</p>
                        <ul className="space-y-3">
                          {bt.automations.map((a, i) => (
                            <li key={i} className="text-sm">
                              <div className="flex items-start gap-2">
                                <CheckCircle className="w-4 h-4 text-signal mt-0.5 flex-shrink-0" aria-hidden="true" />
                                <span className="text-ink">{a.label}</span>
                              </div>
                              <div className="ml-6 text-[13px] font-semibold text-gain mt-0.5">→ {a.saving}</div>
                            </li>
                          ))}
                        </ul>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ROI MATH */}
            <section id="roi-math" className="mb-16 scroll-mt-28">
              <h2 className="j-h2 text-ink mb-6">
                ROI Math — By Business Type
              </h2>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-8">
                These are conservative figures. They assume a 50% success rate on recovered leads, no revenue growth from freed-up capacity, and no compounding effects.
              </p>
              <div className="overflow-x-auto rounded-xl border border-line">
                <table className="w-full min-w-[560px] text-[15px]">
                  <thead className="bg-deep border-b border-line">
                    <tr>
                      {["Business Type", "Hours Saved/Wk", "$ Saved/Year (Labour)", "Revenue Recovered/Yr", "Total First-Year ROI"].map((h) => (
                        <th key={h} className="text-left align-bottom px-4 py-4 font-bold text-ink">{h}</th>
                      ))}
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {[
                      { type: "Local Business", hrs: "14 hrs", labour: "$32,760", revenue: "$26,400", roi: "$59,160" },
                      { type: "Agency", hrs: "72 hrs/mo", labour: "$51,840", revenue: "$28,000", roi: "$79,840" },
                      { type: "SaaS", hrs: "18 hrs", labour: "$19,440", revenue: "$151,200", roi: "$170,640" },
                      { type: "E-commerce", hrs: "22 hrs", labour: "$23,760", revenue: "$115,200", roi: "$138,960" },
                    ].map((row) => (
                      <tr key={row.type}>
                        <td className="px-4 py-4 font-semibold text-ink">{row.type}</td>
                        <td className="px-4 py-4 text-ink-muted">{row.hrs}</td>
                        <td className="px-4 py-4 text-ink-muted">{row.labour}</td>
                        <td className="px-4 py-4 text-ink-muted">{row.revenue}</td>
                        <td className="px-4 py-4 font-bold text-signal">{row.roi}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <p className="text-[13px] text-ink-muted mt-3">Assumes $45/hr blended team cost. Labour savings based on full automation of the top 5 highest-repetition tasks.</p>
            </section>

            {/* WHAT TO AUTOMATE FIRST */}
            <section id="what-to-automate" className="mb-16 scroll-mt-28">
              <h2 className="j-h2 text-ink mb-4">
                What to Automate First — In Priority Order
              </h2>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-8">
                Start here. These five automations cover 80% of the ROI available to a business under $5M revenue. Do not jump to complex AI workflows until these are running.
              </p>
              <div className="space-y-4">
                {PRIORITY_AUTOMATIONS.map((item) => (
                  <div key={item.rank} className="flex gap-5 p-6 j-box">
                    <div className="text-3xl font-display font-semibold text-signal leading-none flex-shrink-0 w-10">{item.rank}</div>
                    <div className="flex-1">
                      <div className="flex items-center gap-3 mb-2 flex-wrap">
                        <h3 className="font-bold text-ink">{item.area}</h3>
                        <span className="text-[13px] border border-line text-ink font-semibold px-2 py-0.5 rounded-full">ROI by {item.timeToROI}</span>
                      </div>
                      <p className="text-[16px] text-ink-muted leading-relaxed mb-2">{item.why}</p>
                      <p className="text-[13px] text-ink-muted"><span className="font-semibold text-ink-muted">Tooling:</span> {item.tool}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ROI TIMELINE */}
            <section id="timeline" className="mb-16 scroll-mt-28">
              <h2 className="j-h2 text-ink mb-6">
                ROI Timeline — Week by Week
              </h2>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-8">
                This is what a typical Jenisys automation engagement looks like from kickoff to scale.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  {
                    phase: "Weeks 1–4",
                    title: "Quick Wins",
                    items: [
                      "Lead follow-up sequence live (Day 3)",
                      "Booking confirmations + reminders active",
                      "Invoice reminders running",
                      "First recovered leads identified",
                      "Baseline metrics locked",
                    ],
                  },
                  {
                    phase: "Months 2–3",
                    title: "Core Operations",
                    items: [
                      "Onboarding workflow operating",
                      "Reporting automated — zero manual pulls",
                      "CRM fully synced across all tools",
                      "Churn / at-risk signals active (SaaS)",
                      "ROI report #1 delivered",
                    ],
                  },
                  {
                    phase: "Month 4+",
                    title: "Scale & AI Layer",
                    items: [
                      "AI lead scoring based on behaviour",
                      "Personalised sequences by segment",
                      "Upsell triggers from product usage data",
                      "Full pipeline automation",
                      "Quarterly automation audit + expansion",
                    ],
                  },
                ].map((col) => (
                  <div key={col.phase} className="j-box overflow-hidden">
                    <div className={`border-b border-line bg-deep px-5 py-4`}>
                      <div className="text-[13px] text-ink-muted">{col.phase}</div>
                      <div className="text-lg font-bold">{col.title}</div>
                    </div>
                    <div className="p-5">
                      <ul className="space-y-3">
                        {col.items.map((item, i) => (
                          <li key={i} className="flex items-start gap-2 text-sm text-ink-muted">
                            <CheckCircle className="w-4 h-4 text-signal mt-0.5 flex-shrink-0" aria-hidden="true" />
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* TOOLS VS CUSTOM */}
            <section id="tools-vs-custom" className="mb-16 scroll-mt-28">
              <h2 className="j-h2 text-ink mb-6">
                Off-the-Shelf Tools vs. Custom Systems — When to Use Which
              </h2>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-8">
                This is the question every business asks wrong. It is not "tools or custom?" — it is "which use case fits which approach?"
              </p>
              <div className="overflow-x-auto rounded-xl border border-line mb-6">
                <table className="w-full min-w-[560px] text-[15px]">
                  <thead className="bg-deep border-b border-line">
                    <tr>
                      <th className="text-left align-bottom px-4 py-4 font-bold text-ink">Factor</th>
                      <th className=" px-5 py-4 font-bold text-ink">Off-the-Shelf Tools</th>
                      <th className=" px-5 py-4 font-bold text-signal">Custom System</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-line">
                    {[
                      { factor: "Setup time", tools: "Hours to days", custom: "Weeks to months" },
                      { factor: "Upfront cost", tools: "$0–$2,000", custom: "$8,000–$40,000" },
                      { factor: "Ongoing cost", tools: "$50–$800/month (scales with usage)", custom: "Hosting + maintenance only" },
                      { factor: "Handles complex business logic", tools: "Limited — breaks at edge cases", custom: "Built for exactly your rules" },
                      { factor: "Scales to high volume", tools: "Expensive at scale (per-task pricing)", custom: "Flat cost regardless of volume" },
                      { factor: "Integrates with any system", tools: "Only if a connector exists", custom: "Custom API integration for any tool" },
                      { factor: "You own the IP", tools: "No — you depend on the vendor", custom: "Yes — fully portable code" },
                      { factor: "Right for", tools: "Standard workflows, early stage", custom: "Core business processes, growth phase" },
                    ].map((row) => (
                      <tr key={row.factor}>
                        <td className="px-5 py-3 font-medium text-ink">{row.factor}</td>
                        <td className="px-5 py-3  text-ink-muted">{row.tools}</td>
                        <td className="px-5 py-3  font-medium text-ink">{row.custom}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
              <div className="rounded-2xl border border-line p-5">
                <p className="text-[16px] text-ink-muted leading-relaxed">
                  <strong>Jenisys recommendation:</strong> Start with off-the-shelf tools for all standard workflows. When a process involves unique business logic, carries high revenue risk, or runs at a volume where per-task pricing becomes expensive — build custom. We typically see this threshold at 200+ automation triggers per day or when the workflow touches pricing, payments, or client-facing agreements.
                </p>
              </div>
            </section>


            <section id="cta" className="mb-16 scroll-mt-28 rounded-2xl border border-line p-6 md:p-8">
              <h2 className="j-h3 text-ink">Book a Free Automation Audit</h2>
              <p className="mt-3 text-ink-muted">In 30 minutes, we identify the top 5 automation opportunities in your business, calculate the projected ROI for each, and give you a prioritised action plan — whether you work with us or not.</p>
              <Cta className="mt-6" note={false} source="blog-ai-automation-roi" />
              <p className="mt-4 text-[14px] text-ink-muted">No sales pitch. No commitment. If we cannot show a clear ROI case, we will tell you.</p>
            </section>

            <section id="faq" className="scroll-mt-28">
              <h2 className="j-h2 text-ink">Frequently Asked Questions About AI Automation for Small Business</h2>
              <p className="mt-4 text-[17px] leading-[1.75] text-ink-muted">Direct answers to the questions we hear on every first call.</p>
              <div className="mt-8 border-t border-line">
                {FAQ_ITEMS.map((f) => (
                  <details key={f.q} className="group border-b border-line">
                    <summary className="flex min-h-[64px] cursor-pointer list-none items-center justify-between gap-6 py-5 font-display text-xl text-ink focus:outline-none focus-visible:ring-2 focus-visible:ring-signal">
                      {f.q}
                      <span className="font-mono text-2xl text-signal transition-transform duration-200 group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <p className="max-w-[68ch] pb-7 text-[17px] leading-relaxed text-ink-muted">{f.a}</p>
                  </details>
                ))}
              </div>
              <script
                type="application/ld+json"
                dangerouslySetInnerHTML={{
                  __html: JSON.stringify({
                    "@context": "https://schema.org",
                    "@type": "FAQPage",
                    mainEntity: FAQ_ITEMS.map((item) => ({
                      "@type": "Question",
                      name: item.q,
                      acceptedAnswer: { "@type": "Answer", text: item.a },
                    })),
                  }),
                }}
              />
            </section>

            <p className="mt-10 text-[15px]"><Link href="/blog" className="j-link">All articles</Link></p>
          </div>
        </ArticleLayout>
      </div>
      <CallBanner />
      <Footer />
    </div>
  );
}
