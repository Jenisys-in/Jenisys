# Product

<!-- impeccable:product-schema 1 -->

## Platform

web

## Users

Primary: owners and operators of small service businesses (accounting and bookkeeping firms, real estate agencies, clinics, law firms, recruiters, trades and home services), mainly in the US, Australia and the UK. They lose hours to manual work (re-typing data between tools, chasing follow-ups, unanswered enquiries) and want it gone at a fixed price without becoming technical.

Secondary: founders, first-time and non-technical, who need a first product (MVP) quickly and have been let down by freelancers. They compare agencies by price, proof and how much risk they carry.

Visitors arrive from search, LinkedIn and Upwork and are deciding whether to book a free 30-minute call.

## Product Purpose

Jenisys sells fixed-price AI automations and MVP development, and the website exists to win the first paying clients. Success: a qualified visitor books the free call (via Cal.com) or sends a brief, and every enquiry reaches the Jesper CRM.

## Positioning

Fixed price agreed before the build, usually after a $499 Discovery Sprint that is credited in full if the client builds with Jenisys; weekly demos; the client owns the code, hosting accounts and data. Supporting facts: Atlanta and Kolkata offices, Top Rated on Upwork.

## Operating Context

Founded 2023 by Tuhin Das (full-stack and AI engineer). The company is new and has no paying clients yet through this site. Leads are handled in Jesper (the company's own CRM). Content is expanded through an automated blog (about three posts a month) and answer-first cost guides.

## Capabilities and Constraints

- Offers and prices (USD, "from"): Automation Starter $1,500 (one workflow, about 2 weeks); Automation Growth $4,000 (up to 3 workflows, about 4 weeks); MVP Launch $7,500 (web, about 6 weeks); MVP Plus $15,000 (web, iOS, Android, about 10 weeks); Discovery Sprint $499 (5 working days, credited in full); Support Essentials $499/month, Support Plus $999/month. Source of truth: `src/lib/offers.js`.
- Booking is Cal.com (`cal.com/jenisys-info-slhbij/30min`); forms and bookings sync to Supabase and the Jesper CRM.
- Stack: Next.js (App Router), React 19, Tailwind v4, Vercel, Supabase.
- Performance and SEO matter: mobile Lighthouse performance 92 to 96, largest paint about 0.9 s; every page is static HTML.
- The site must never state unverified claims. All proof comes from real projects, the Upwork profile or cited sources.
- Undecided: the domain (`.in` signals India; a generic domain may replace it).

## Brand Commitments

- Name: Jenisys. Not related to Genesys, Ginesys, Josys or Jenesys.
- Logo mark: a looping "J" ribbon in navy, blue and cyan.
- Voice: plain English, specific, honest, no hype.
- The site follows the in-house "Signal on Paper" visual system (existing implementation in `src/app/global.css`), which is incumbent design authority.

## Evidence on Hand

- Case studies with measured results (`src/lib/case-study-data.js`, `src/lib/outcomes.js`): NSW adjudication registry (claims 18 days to 6), US SaaS billing (monthly close 2 days to 4 hours, billing tickets -80%), enterprise document AI (search time -80%, token spend -35%), Node.js integration bridge, Dockerized Supabase and Auth0 deployment.
- Upwork: Top Rated, 7 of 7 reviews five stars, four verbatim reviews (`src/lib/upwork.js`).
- Absent and not to be fabricated: team photos, product screens, client logos, a founder note, named testimonials.

## Product Principles

1. Lead with the service business: automation that gives a team its hours back, priced up front.
2. Prove, don't claim: every number traces to a case study, the Upwork profile or a cited source.
3. One clear action: book the free 30-minute call; the brief form is the secondary path.
4. Answer first: pages open with the direct answer (price, timeline, what is included), then detail.
5. Stay fast and honest: nothing decorative may cost speed or readability.

## Accessibility & Inclusion

Target WCAG 2.2 AA: contrast, keyboard use, visible focus, reduced-motion support and 44px touch targets. Known gap: the home hero's continuous light effect has no pause control (WCAG 2.2.2); it was removed at the owner's request, so any future continuous motion should reconsider this.
