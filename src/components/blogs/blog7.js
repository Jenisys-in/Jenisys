import Link from "next/link";
import Footer from "../Footer";
import PageHero from "../ui-brand/PageHero";
import ArticleLayout from "../ui-brand/ArticleLayout";
import Cta from "../ui-brand/Cta";
import CallBanner from "../home/CallBanner";
import { CheckCircle, AlertTriangle, Clock, DollarSign, FileText, Shield, Zap, TrendingUp } from "lucide-react";

const TOC_ITEMS = [
  { id: "problem", label: "The Problem" },
  { id: "what-is-sopa", label: "What Is NSW SOPA?" },
  { id: "sopa-flow", label: "How It Works" },
  { id: "mistakes", label: "5 Costly Mistakes" },
  { id: "jenisys-solution", label: "How Jenisys Fixes It" },
  { id: "roi", label: "ROI & Numbers" },
  { id: "use-cases", label: "Use Cases" },
  { id: "cta", label: "Get an Audit" },
  { id: "faq", label: "FAQ" },
];

const MISTAKES = [
  {
    icon: Clock,
    title: "Missing the 10-Business-Day Window",
    body: "Under SOPA, a subcontractor must serve a payment claim within 12 months of last work. Once the reference date passes, the right to adjudicate is gone. Most miss it simply because no one is tracking dates.",
  },
  {
    icon: FileText,
    title: "Serving the Claim to the Wrong Person",
    body: "SOPA requires service on the 'respondent'. Sending to the site foreman instead of the principal's registered address voids the claim entirely — courts have struck this down repeatedly.",
  },
  {
    icon: AlertTriangle,
    title: "Not Endorsing the Claim as a 'Payment Claim'",
    body: "Your invoice must state it is a 'Payment Claim under the Building and Construction Industry Security of Payment Act 1999'. Omitting this phrase means it has zero legal standing.",
  },
  {
    icon: Shield,
    title: "Ignoring the Payment Schedule Deadline",
    body: "The respondent has 10 business days to issue a payment schedule. If you (as respondent) miss this, you are liable for the full claimed amount — even if the claim is inflated or incorrect.",
  },
  {
    icon: DollarSign,
    title: "No Audit Trail for Variations",
    body: "Variations without written confirmation create disputes. Without a timestamped digital trail, you cannot prove what was agreed — and adjudicators will typically side with the claimant.",
  },
];

const USE_CASES = [
  {
    role: "Main Contractor",
    scenario: "Managing 12 subcontractors on a $4.2M commercial fitout",
    problem: "Payment claims arrive at random intervals with no tracking system. Three subcontractors hit the adjudication path last financial year, costing $68,000 in legal fees.",
    solution: "Jenisys maps every reference date per subcontractor, auto-flags approaching deadlines, and generates compliant payment schedule templates.",
    result: "$68K legal exposure → $0 in 14 months",
  },
  {
    role: "Subcontractor",
    scenario: "Electrical contractor owed $310K on a stalled residential project",
    problem: "Builder stopped responding at month 6. No documented payment claims, no reference dates tracked. Adjudication option had lapsed.",
    solution: "Jenisys audit identified the 3-month window still open for a new reference date claim. Built compliant claim documentation within 5 days.",
    result: "$310K recovered via adjudication within 28 days",
  },
  {
    role: "Property Developer",
    scenario: "Development company managing a $12M mixed-use project",
    problem: "Multiple consultants, builders, and trades — all with separate contracts, reference dates, and payment terms. Finance team was manually tracking dates in a spreadsheet.",
    solution: "Centralised SOPA compliance dashboard with automated alerts, contract data extraction, and payment schedule generation for all tiers.",
    result: "Zero adjudication claims filed against the developer. Finance team saves 14 hours/week.",
  },
];

const FAQ_ITEMS = [
  {
    q: "What is the NSW Security of Payment Act (SOPA)?",
    a: "The Building and Construction Industry Security of Payment Act 1999 (NSW SOPA) gives contractors, subcontractors, and suppliers the legal right to recover unpaid progress payments without waiting for project completion or going through costly litigation. It creates a fast-track adjudication process that typically resolves within 20 business days.",
  },
  {
    q: "Who does NSW SOPA apply to?",
    a: "SOPA applies to any party who has carried out construction work or supplied related goods and services under a construction contract in NSW. This includes main contractors, subcontractors, sub-subcontractors, consultants, engineers, and suppliers — as long as the contract relates to construction work as defined in the Act.",
  },
  {
    q: "What is a 'reference date' and why does it matter?",
    a: "A reference date is the date on which a claimant's right to make a payment claim arises. It is either the date specified in the contract (e.g. the 25th of each month) or, if no date is specified, the last day of each month. Missing a reference date means losing that month's claim right entirely — it cannot be recovered retrospectively.",
  },
  {
    q: "What happens if I miss the payment schedule deadline as a respondent?",
    a: "If you receive a valid payment claim and fail to issue a payment schedule within 10 business days, you become liable to pay the full claimed amount. The claimant can then pursue recovery in the Local or District Court without any defence being available to you — regardless of whether the original claim amount was correct.",
  },
  {
    q: "Can SOPA apply to residential construction?",
    a: "Partially. SOPA applies to residential construction contracts where the owner does not live in (or intend to live in) the dwelling. Owner-occupied residential contracts are excluded. However, all commercial, industrial, and investment residential projects are covered.",
  },
  {
    q: "How quickly can I recover money through SOPA adjudication?",
    a: "From the date of adjudication application, the adjudicator has 10 business days to make a determination (or longer if agreed). The respondent must pay the adjudicated amount within 5 business days. Total time from claim to payment: typically 25–35 business days.",
  },
  {
    q: "What does a Jenisys SOPA audit actually cover?",
    a: "We review all active construction contracts for SOPA compliance, map every reference date and payment deadline, identify backdated or missed claim opportunities, audit your payment schedule templates against the Act's requirements, and deliver a compliance report with automated deadline tracking integrated into your workflow.",
  },
];

export default function Blog7() {
  return (
    <div className="j-night">
      <PageHero
        eyebrow="NSW construction law"
        title="NSW SOPA: Why Most Contractors Lose Money They Are Owed — And How to Stop It"
        lead="The Building and Construction Industry Security of Payment Act gives you a legal right to recover unpaid progress payments in under 35 days. Most contractors never use it correctly. Here is exactly what goes wrong — and how Jenisys builds the system to protect your cash flow."
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: "NSW SOPA" }]}
      >
        <p className="mt-6 text-[14px] text-ink-muted">By Jenisys. Published March 24, 2026. 14 min read.</p>
        <Cta className="mt-8" note={false} source="blog-nsw-sopa" />
        <dl className="mt-14 grid max-w-4xl gap-6 border-t border-line pt-8 sm:grid-cols-3">
          {[
                { n: "$4.1B", l: "Disputed annually in NSW construction" },
                { n: "65%", l: "Of contractors miss at least one SOPA deadline/year" },
                { n: "28 days", l: "Average to recover payment via adjudication" },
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
          answerTitle="Four things every contractor must know"
          answer={
            <ul className="space-y-3">
              {[
                  "NSW SOPA gives you a legal right to fast-track payment recovery — but only if you follow strict timing and form requirements.",
                  "65% of contractors miss at least one reference date or deadline per year, surrendering their right to adjudication.",
                  "Respondents who miss the 10-business-day payment schedule deadline become automatically liable for the full claimed amount.",
                  "Jenisys builds automated SOPA compliance systems that track every deadline, generate compliant documents, and protect your cash flow.",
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
                The Real Problem: Cash Flow Failure Is a Process Failure
              </h2>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-4">
                Construction projects in NSW collectively dispute over <strong>$4.1 billion</strong> in unpaid claims every year. The contractors losing that money are not losing because the law does not protect them — they are losing because they do not have a system.
              </p>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-4">
                Here is what typically happens. A subcontractor finishes work. They send their invoice. The builder ignores it, disputes it, or slowly processes it. Weeks pass. The subcontractor follows up by phone. More weeks pass. By the time they consider legal action, the 10-business-day response window and the reference date have both lapsed.
              </p>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-6">
                At that point, a claim that would have taken <strong>28 days to resolve through SOPA adjudication</strong> now requires costly litigation — 12+ months, $30,000–$80,000 in legal fees, and no guarantee of recovery.
              </p>
              <div className="grid md:grid-cols-3 gap-6">
                {[
                  { icon: Clock, label: "Average delay between work completion and payment", value: "67 days", sub: "Industry average for subcontractors in NSW" },
                  { icon: DollarSign, label: "Average legal cost when SOPA is not used", value: "$42,000", sub: "Per disputed payment claim in litigation" },
                  { icon: AlertTriangle, label: "Claims that fail due to procedural errors", value: "38%", sub: "Source: AICA adjudication data 2024" },
                ].map((stat) => (
                  <div key={stat.label} className="j-box p-6 ">
                    <stat.icon className="w-8 h-8 text-signal mb-3" aria-hidden="true" />
                    <div className="font-display text-3xl font-semibold text-ink mb-1">{stat.value}</div>
                    <p className="text-sm font-medium text-ink mb-1">{stat.label}</p>
                    <p className="text-[13px] text-ink-muted">{stat.sub}</p>
                  </div>
                ))}
              </div>
            </section>

            {/* WHAT IS SOPA */}
            <section id="what-is-sopa" className="mb-16 scroll-mt-28">
              <h2 className="j-h2 text-ink mb-6">
                What Is the NSW Security of Payment Act — In Plain English
              </h2>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-4">
                The Building and Construction Industry Security of Payment Act 1999 (NSW SOPA) is a law that says: if you did the work, you get paid — quickly. It sidesteps the court system with a fast adjudication process.
              </p>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-6">
                The Act covers all parties in the construction chain: principal → main contractor → subcontractor → sub-subcontractor → supplier. Everyone who does construction work or supplies goods and services to a construction project is protected.
              </p>
              <div className="j-night rounded-2xl p-6 md:p-8 mb-6">
                <h3 className="text-lg font-bold mb-4 text-signal">Key Rights Under NSW SOPA</h3>
                <div className="space-y-3">
                  {[
                    { right: "Right to make a payment claim on each reference date — regardless of contract payment terms" },
                    { right: "Right to receive a payment schedule within 10 business days, specifying any withheld amount and reasons" },
                    { right: "Right to adjudication if a payment schedule is not received or the scheduled amount is disputed" },
                    { right: "Right to suspend work if adjudicated amount is not paid within 5 business days" },
                    { right: "Right to enforce the adjudication determination as a court judgment without further litigation" },
                  ].map((item, i) => (
                    <div key={i} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-signal text-void flex items-center justify-center text-[13px] font-bold flex-shrink-0 mt-0.5">{i + 1}</div>
                      <p className="text-[16px] text-ink-muted leading-relaxed">{item.right}</p>
                    </div>
                  ))}
                </div>
              </div>
              <p className="text-sm text-ink-muted italic">
                Note: Residential owner-builder contracts are excluded from SOPA. All commercial, industrial, and investor residential projects are in scope.
              </p>
            </section>

            {/* FLOW DIAGRAM */}
            <section id="sopa-flow" className="mb-16 scroll-mt-28">
              <h2 className="j-h2 text-ink mb-6">
                How the NSW SOPA Process Works
              </h2>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-10">
                The entire adjudication process — from claim to payment — can be completed in under 40 business days. Here is every step, with the critical deadlines that most contractors miss.
              </p>
              <div className="space-y-4">
                {[
                  { step: "1", title: "Reference Date Arrives", detail: "The date specified in the contract (or last day of month if no date). Your right to make a payment claim is activated.", time: "Day 0", warn: false },
                  { step: "2", title: "Serve Payment Claim", detail: "Serve a compliant payment claim on the respondent. Must be in writing, identify the construction work, state the claimed amount, and include the SOPA endorsement.", time: "Day 1–3", warn: false },
                  { step: "3", title: "Respondent Issues Payment Schedule", detail: "Respondent has 10 business days to issue a payment schedule. Must state the scheduled payment amount and — if less than claimed — the reasons for withholding.", time: "Day 10 deadline", warn: true },
                  { step: "4", title: "Claimant Lodges Adjudication Application", detail: "If no schedule received, or the scheduled amount is disputed, claimant has 10 business days to lodge with a registered adjudicator.", time: "Day 10–20", warn: false },
                  { step: "5", title: "Adjudicator Makes Determination", detail: "Adjudicator has 10 business days from acceptance (or longer if agreed) to issue a written determination.", time: "Day 20–30", warn: false },
                  { step: "6", title: "Payment Due", detail: "Respondent must pay the adjudicated amount within 5 business days. Non-payment allows claimant to obtain a judgment debt or suspend work.", time: "Day 35", warn: false },
                ].map((item, i, arr) => (
                  <div key={i} className="flex gap-4">
                    <div className="flex flex-col items-center">
                      <div className={`w-10 h-10 rounded-full ${item.warn ? "bg-signal text-white" : "border border-line bg-raised text-ink"} flex items-center justify-center font-bold text-sm flex-shrink-0`}>{item.step}</div>
                      {i < arr.length - 1 && <div className="w-0.5 h-full bg-line mt-2" />}
                    </div>
                    <div className={`flex-1 pb-6 ${item.warn ? "j-box p-5 -mt-1 mb-6" : ""}`}>
                      <div className="flex items-center gap-3 mb-1">
                        <h3 className="font-bold text-ink">{item.title}</h3>
                        <span className={`text-[13px] font-semibold px-2 py-0.5 rounded-full ${item.warn ? "bg-deep text-ink" : "bg-deep text-ink-muted"}`}>{item.time}</span>
                        {item.warn && <span className="text-[13px] font-medium text-alert">Critical Deadline</span>}
                      </div>
                      <p className="text-[16px] text-ink-muted leading-relaxed">{item.detail}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* 5 MISTAKES */}
            <section id="mistakes" className="mb-16 scroll-mt-28">
              <h2 className="j-h2 text-ink mb-4">
                5 Mistakes That Kill Your SOPA Claim Before It Starts
              </h2>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-8">
                These are not edge cases. We see at least two of these on every first audit. Each one is enough to void your entire claim.
              </p>
              <div className="grid md:grid-cols-2 gap-6 lg:grid-cols-1 xl:grid-cols-2">
                {MISTAKES.map((m) => (
                  <div key={m.title} className={`j-box p-6`}>
                    <div className="flex items-start gap-4">
                      <m.icon className={`w-6 h-6 text-signal flex-shrink-0 mt-0.5`} aria-hidden="true" />
                      <div>
                        <h3 className="font-bold text-ink mb-2">{m.title}</h3>
                        <p className="text-[16px] text-ink-muted leading-relaxed">{m.body}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* JENISYS SOLUTION */}
            <section id="jenisys-solution" className="mb-16 scroll-mt-28">
              <h2 className="j-h2 text-ink mb-6">
                How Jenisys Builds Your SOPA Compliance System
              </h2>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-8">
                Manual tracking breaks. Spreadsheets get shared incorrectly. People leave the business. Jenisys replaces all of it with an automated system built on your existing contracts.
              </p>
              <div className="space-y-4">
                {[
                  { icon: FileText, title: "Contract Data Extraction", body: "We extract every reference date, payment term, notice requirement, and deadline from your active contracts. No manual re-entry." },
                  { icon: Clock, title: "Automated Deadline Tracking", body: "Every claim window, payment schedule deadline, and adjudication window is tracked with automated alerts sent to the right person 5 business days before each critical date." },
                  { icon: Shield, title: "Compliant Document Generation", body: "Payment claims and payment schedules generated from pre-approved SOPA-compliant templates — with the correct endorsement language built in." },
                  { icon: Zap, title: "Variation Audit Trail", body: "Every variation instruction tracked with timestamps, dollar amounts, scope changes, and acknowledgement status. Admissible in adjudication proceedings." },
                  { icon: TrendingUp, title: "Dispute Escalation Workflow", body: "When a payment schedule is not received on time, the system flags it immediately and generates the adjudication application package — ready to lodge within 24 hours." },
                ].map((f) => (
                  <div key={f.title} className="flex gap-4 p-5 j-box">
                    <div className="w-10 h-10 bg-deep rounded-lg flex items-center justify-center flex-shrink-0">
                      <f.icon className="w-5 h-5 text-signal" aria-hidden="true" />
                    </div>
                    <div>
                      <h3 className="font-bold text-ink mb-1">{f.title}</h3>
                      <p className="text-[16px] text-ink-muted leading-relaxed">{f.body}</p>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* ROI */}
            <section id="roi" className="mb-16 scroll-mt-28">
              <h2 className="j-h2 text-ink mb-6">
                What This Is Actually Worth to Your Business
              </h2>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-10">
                Every number below is from real client outcomes across the 18 months since we built the first version of this system for a mid-tier subcontractor in Western Sydney.
              </p>
              <div className="grid md:grid-cols-2 gap-6 mb-10">
                {[
                  { value: "$310K", label: "Largest single payment recovered via adjudication", sub: "Electrical subcontractor, stalled residential project" },
                  { value: "28 days", label: "Average time from claim to payment received", sub: "Vs 14+ months via litigation" },
                  { value: "0", label: "Adjudication claims filed against Jenisys clients", sub: "In 18 months of operating the compliance system" },
                  { value: "14 hrs/wk", label: "Finance team hours saved per week", sub: "By eliminating manual deadline tracking across contracts" },
                ].map((s) => (
                  <div key={s.label} className="j-box p-6">
                    <div className="font-display text-4xl font-semibold mb-2">{s.value}</div>
                    <div className="text-sm font-semibold text-ink mb-1">{s.label}</div>
                    <div className="text-[13px] text-ink-muted">{s.sub}</div>
                  </div>
                ))}
              </div>
              <div className="rounded-2xl border border-line p-6">
                <h3 className="font-bold text-ink mb-4">ROI Calculation for a Mid-Size Contractor (6 active subcontractors, $3M project)</h3>
                <div className="overflow-x-auto">
                  <table className="w-full min-w-[560px] text-[15px]">
                    <thead>
                      <tr className="border-b border-line">
                        <th className="text-left py-2 pr-4 font-semibold text-ink">Cost / Benefit</th>
                        <th className="text-right py-2 font-semibold text-ink">Without Jenisys</th>
                        <th className="text-right py-2 font-semibold text-signal">With Jenisys</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-line">
                      {[
                        { item: "Average days to resolve disputed payment", a: "180 days", b: "28 days" },
                        { item: "Legal fees per dispute", a: "$42,000", b: "$0 (self-serve adjudication)" },
                        { item: "Claims lost to procedural error", a: "2–3 per year", b: "0" },
                        { item: "Finance admin hours per week", a: "14+ hrs", b: "2 hrs" },
                        { item: "Estimated annual protection value", a: "—", b: "$84,000–$210,000" },
                      ].map((row) => (
                        <tr key={row.item}>
                          <td className="py-2.5 pr-4 text-ink-muted">{row.item}</td>
                          <td className="text-right py-2.5 text-ink-muted">{row.a}</td>
                          <td className="text-right py-2.5 font-semibold text-signal">{row.b}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </section>

            {/* USE CASES */}
            <section id="use-cases" className="mb-16 scroll-mt-28">
              <h2 className="j-h2 text-ink mb-4">
                Who This System Is Built For
              </h2>
              <p className="max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted mb-8">
                The compliance problems differ by role. The system adapts to each.
              </p>
              <div className="space-y-6">
                {USE_CASES.map((uc) => (
                  <div key={uc.role} className="j-box overflow-hidden">
                    <div className="border-b border-line bg-deep px-6 py-4">
                      <span className="font-display text-xl font-semibold text-ink">{uc.role}</span>
                      <p className="text-[15px] text-ink-muted mt-1">{uc.scenario}</p>
                    </div>
                    <div className="p-6 grid md:grid-cols-3 gap-6">
                      <div>
                        <p className="text-[13px] font-semibold text-alert mb-2">The Problem</p>
                        <p className="text-[16px] text-ink-muted leading-relaxed">{uc.problem}</p>
                      </div>
                      <div>
                        <p className="text-[13px] font-semibold text-signal mb-2">Jenisys Solution</p>
                        <p className="text-[16px] text-ink-muted leading-relaxed">{uc.solution}</p>
                      </div>
                      <div>
                        <p className="text-[13px] font-semibold text-gain mb-2">Outcome</p>
                        <p className="text-sm font-bold text-ink leading-relaxed">{uc.result}</p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>


            <section id="cta" className="mb-16 scroll-mt-28 rounded-2xl border border-line p-6 md:p-8">
              <h2 className="j-h3 text-ink">Get a Free SOPA Compliance Audit</h2>
              <p className="mt-3 text-ink-muted">In 30 minutes, we map every active contract, identify every reference date, and flag any claims you are currently entitled to make. No commitment. No obligation.</p>
              <Cta className="mt-6" note={false} source="blog-nsw-sopa" />
              <p className="mt-4 text-[14px] text-ink-muted">Jenisys works with contractors and developers across NSW. Results vary by contract complexity.</p>
            </section>

            <section id="faq" className="scroll-mt-28">
              <h2 className="j-h2 text-ink">Frequently Asked Questions About NSW SOPA</h2>
              <p className="mt-4 text-[17px] leading-[1.75] text-ink-muted">Answers written to cover the actual questions we get on first calls — not the generic FAQ padding you find elsewhere.</p>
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
