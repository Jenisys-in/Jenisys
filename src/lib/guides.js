// Answer-first cost guides. Every price, timeline and inclusion below is read from the published
// pricing in lib/offers.js, so the guides can never disagree with /pricing. No market statistics,
// no invented figures: where we do not know something, the guide says how we work it out with you.
import { pricing, money } from "./offers";

const tiers = (offer) => pricing.find((p) => p.offer === offer)?.tiers || [];
const tier = (offer, name) => tiers(offer).find((t) => t.name === name);

const sprint = tier("discovery-sprint", "Discovery Sprint");
const launch = tier("mvp-development", "MVP Launch");
const plus = tier("mvp-development", "MVP Plus");
const starter = tier("ai-automation", "Automation Starter");
const growth = tier("ai-automation", "Automation Growth");
const essentials = tier("support", "Support Essentials");
const supportPlus = tier("support", "Support Plus");

export const AUTHOR = { name: "Tuhin Das", id: "https://www.jenisys.in/about#tuhin-das", url: "/about" };

export const guides = [
  {
    slug: "mvp-development-cost",
    seoTitle: "How Much Does an MVP Cost? Fixed Prices Explained",
    description: `A web MVP costs from ${money(launch.price)} and takes about 6 weeks; web plus iOS and Android from ${money(plus.price)} in about 10 weeks. What drives the price, and what is included.`,
    title: "How much does an MVP cost?",
    eyebrow: "Cost guide · MVP development",
    answer: `At Jenisys, a web MVP costs from ${money(launch.price)} and takes about 6 weeks. A web and mobile MVP (iOS and Android) costs from ${money(plus.price)} and takes about 10 weeks. Both are fixed prices agreed before the build starts, usually after a ${money(sprint.price)} Discovery Sprint that is credited in full against the build.`,
    service: "mvp-development",
    offer: "mvp-development",
    published: "2026-11-30",
    sections: [
      {
        q: "What do you get for each price?",
        tableOffer: "mvp-development",
        body: [
          "The two packages differ in how many screens, platforms and integrations the first version has. Anything beyond them gets a custom quote after discovery.",
        ],
      },
      {
        q: "What changes the price of an MVP?",
        body: [
          `The number of core screens: ${launch.name} covers up to 8, ${plus.name} up to 15. Every extra screen is more design, build and testing.`,
          `The platforms: a web app is one codebase. Adding iOS and Android apps, as in ${plus.name}, adds the mobile build and the app store submission.`,
          `Integrations: ${launch.name} includes payments or one key integration, ${plus.name} up to 3. Each outside system (payments, CRM, maps, email) has to be connected and tested.`,
          "AI features such as search, chat, summaries or document understanding can be added to either package and are priced in discovery.",
        ],
      },
      {
        q: "How do you keep the price fixed?",
        body: [
          `Most projects start with the ${money(sprint.price)} Discovery Sprint: 5 working days that end with a written scope (every feature, screen and integration listed), a clickable prototype and a fixed quote and timeline. If you build with us, the ${money(sprint.price)} is credited in full.`,
          "Once the quote is agreed, the price is fixed. If we underestimated, that is on us. You see working software in a demo every week, so there is no big reveal at the end.",
        ],
      },
      {
        q: "How much does it cost to build an app?",
        body: [
          `For a first version of an app (an MVP), our prices start at ${money(launch.price)} for a web app and ${money(plus.price)} for a web app with iOS and Android apps. A larger app, with many roles, complex workflows or many integrations, gets a custom quote once the scope is written down in discovery.`,
        ],
      },
      {
        q: "What happens after launch?",
        body: [
          `${launch.name} includes 60 days of fixes after launch and ${plus.name} includes 90. After that, a support plan from ${money(essentials.price)} a month covers monitoring, security updates, fixes and small changes.`,
          "You own the code, the hosting accounts and the data from day one.",
        ],
      },
    ],
    faqs: [
      { q: "How much does an MVP cost?", a: `A web MVP costs from ${money(launch.price)} (about 6 weeks) and a web plus mobile MVP from ${money(plus.price)} (about 10 weeks), at a fixed price agreed before the build.` },
      { q: "How long does it take to build an MVP?", a: "About 6 weeks for a web MVP and about 10 weeks for web plus iOS and Android. You get the exact timeline in writing after the Discovery Sprint." },
      { q: "Is the price fixed?", a: "Yes. After discovery you get a fixed quote. If we underestimated, that is on us." },
      { q: "Who owns the code?", a: "You do. The code, the hosting accounts and the data are yours from day one." },
    ],
  },
  {
    slug: "ai-automation-cost",
    seoTitle: "AI Automation Cost: Fixed Prices for Small Business",
    description: `One AI automation costs from ${money(starter.price)} and is live in about 2 weeks; up to three, with an AI assistant and a dashboard, from ${money(growth.price)}. What drives the price.`,
    title: "How much does AI automation cost?",
    eyebrow: "Cost guide · AI automation",
    answer: `At Jenisys, one automated workflow costs from ${money(starter.price)} and is usually live in about 2 weeks. Up to three workflows, with an AI assistant trained on your content and a simple reporting dashboard, cost from ${money(growth.price)} and take about 4 weeks. Both are fixed prices.`,
    service: "ai-automation",
    offer: "ai-automation",
    published: "2026-11-30",
    sections: [
      {
        q: "What do you get for each price?",
        tableOffer: "ai-automation",
        body: ["Most service businesses start with one workflow that removes the most manual work, then add more once it pays for itself."],
      },
      {
        q: "What changes the price of an automation?",
        body: [
          `The number of workflows: ${starter.name} is one workflow, ${growth.name} up to three.`,
          `The number of tools to connect: ${starter.name} connects up to 3 tools (for example your website form, your CRM and your email); ${growth.name} has no limit.`,
          "The AI work: every workflow can include an AI step that reads, writes or sorts. An AI assistant that answers from your own content is part of Automation Growth.",
        ],
      },
      {
        q: "How much does an AI agent or AI assistant cost?",
        body: [
          `An AI assistant trained on your own content, which answers common questions and can book appointments into your calendar, is included in ${growth.name}, from ${money(growth.price)}. A larger or more autonomous agent gets a custom quote after discovery.`,
        ],
      },
      {
        q: "What kinds of work can be automated?",
        list: [
          "Lead capture and follow-up: every enquiry lands in your CRM and gets an instant reply and a follow-up sequence.",
          "Document and invoice processing: AI reads invoices, receipts and forms and files the details in your accounting or practice software.",
          "AI chat and booking: answers common questions from your own content and books appointments.",
          "Reporting: the numbers you pull together every week, updated automatically in one place.",
        ],
      },
      {
        q: "Are there other costs?",
        body: [
          "Tools such as Zapier, Make, n8n and the OpenAI or Claude APIs have their own subscription or usage fees. We confirm which tools your workflow needs, and every integration, during discovery, before you commit.",
          `${starter.name} includes 30 days of fixes after launch and ${growth.name} includes 60. After that, a support plan from ${money(essentials.price)} a month is optional.`,
        ],
      },
    ],
    faqs: [
      { q: "How much does AI automation cost for a small business?", a: `One automated workflow costs from ${money(starter.price)} (about 2 weeks); up to three workflows with an AI assistant and dashboard from ${money(growth.price)} (about 4 weeks).` },
      { q: "Which tools can you connect?", a: "Tools such as HubSpot, Xero, QuickBooks, Google Workspace and Microsoft 365, built with Make, n8n or Zapier and OpenAI or Claude for the AI step. Every integration is confirmed during discovery." },
      { q: "How long until an automation is live?", a: "About 2 weeks for a single workflow and about 4 weeks for up to three." },
      { q: "What if it breaks after launch?", a: `Fixes are included for 30 days (Starter) or 60 days (Growth). After that, support plans start at ${money(essentials.price)} a month.` },
    ],
  },
  {
    slug: "website-maintenance-cost",
    seoTitle: "Website Maintenance Cost: Monthly Plans Explained",
    description: `Website and app maintenance from ${money(essentials.price)} a month for 10 developer hours, or ${money(supportPlus.price)} for 25 hours and a 1-business-day response. What is included.`,
    title: "How much does website maintenance cost?",
    eyebrow: "Cost guide · Maintenance and support",
    answer: `Our maintenance plans for websites, apps and automations cost ${money(essentials.price)} a month for 10 developer hours (${essentials.name}) or ${money(supportPlus.price)} a month for 25 hours with a response within 1 business day (${supportPlus.name}). Both include monitoring, security updates and a monthly report, and you can cancel anytime.`,
    service: "support",
    offer: "support",
    published: "2026-11-30",
    sections: [
      {
        q: "What do the website maintenance packages include?",
        tableOffer: "support",
        body: [],
      },
      {
        q: "Why does a website or app need maintenance?",
        body: [
          "Software nobody looks after slowly breaks: libraries go out of date, integrations change and small bugs pile up. A plan covers uptime checks, dependency and security updates, and verified backups, so this is handled for you.",
        ],
      },
      {
        q: "What are the developer hours used for?",
        body: [
          "Fixing bugs and making small changes and improvements. Each month you get a report of what we did, what we found and what we recommend next.",
        ],
      },
      {
        q: "Which plan is right for me?",
        body: [
          `${essentials.name} (${money(essentials.price)} a month) suits a site or app that mostly needs to stay secure and working, with a few changes a month. ${supportPlus.name} (${money(supportPlus.price)} a month) suits a product you are still improving, or one where you need answers within a business day, and adds a quarterly improvement plan.`,
        ],
      },
    ],
    faqs: [
      { q: "How much does website maintenance cost per month?", a: `${money(essentials.price)} a month for 10 developer hours, or ${money(supportPlus.price)} a month for 25 hours with a response within 1 business day.` },
      { q: "What is included in a maintenance plan?", a: "Monitoring and security updates, fixes and small changes from your monthly hours, and a monthly report. Support Plus adds a 1-business-day response and a quarterly improvement plan." },
      { q: "Is there a contract?", a: "No long-term contract: plans are monthly and you can cancel anytime." },
    ],
  },
];

export const guideBySlug = Object.fromEntries(guides.map((g) => [g.slug, g]));
