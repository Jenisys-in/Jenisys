# SEO, GEO and AEO audit and fixes (30 November 2026)

Branch: `claude/charming-goldberg-dyj5cz`. Not merged, not deployed.

## What the research found

| Check | Result |
|---|---|
| Technical crawl (OpenSEO, 28 pages) | Clean: no broken links, no missing titles, descriptions or H1s, no redirect chains. Only "title too long" on 10 pages (fixed below). |
| Index status (Search Console URL Inspection, 30 Nov) | **Indexed:** home, the four service pages, pricing, About. **"Discovered – currently not indexed":** `/services`, the NSW case study, the AI automation blog post. (A `site:` search showed only the home page; Search Console is the reliable source.) |
| Search Console, last 3 months | Brand query "jenisys": position 2.7, 93 impressions, 10 clicks. Impressions mostly from India (123), then the UK and Australia (12 each); almost none from the US. Old URLs (`/services/IT-consulting`, `/industries`, `/services/cloud-solutions`…) still collect impressions and all 308-redirect correctly. |
| Brand search "jenisys" (live US desktop check) | jenisys.in is **not in the top 20** in the US. Google treats the name as a misspelling of Genesys, Ginesys, Josys or Jenesys. A different company ranks with `jenisys.eu`. |
| Search "jenisys.in" | Other companies only. |
| Target terms ("ai automation agency", "mvp development company", "website maintenance services", "fixed price mvp development") | Not ranking. Page 1 is directories, "top 10" lists and Reddit, plus agency sites with years of links. |
| Search Console | Not connected to OpenSEO, so real index status and queries are unknown. |
| Backlinks | Effectively none measured. |

**Conclusion:** the site is technically sound. It does not rank because Google barely knows it exists, cannot tell the brand apart from similar names, and has no outside signals (links, profiles, reviews) that it is a real business. Code changes help Google understand the site; only off-site work builds the trust that moves rankings.

## What was changed in the code

| Area | Change |
|---|---|
| Entity (brand disambiguation) | Organization data now has founder (Tuhin Das, linked to the About page Person), founding year 2023, `knowsAbout` topics, the four services with prices (`makesOffer`, support priced per month) and the logo as an image object. The personal Upwork profile stays on the Person, not the Organization; add the Upwork agency profile URL to `sameAs` when available. New `WebSite` data ties jenisys.in to the organization. |
| `llms.txt` (AI answer engines) | Added the cost guides and a "Company facts" block: founding year, founder, offices, how we work, and an explicit note that Jenisys is not Genesys, Ginesys, Josys or Jenesys. |
| `robots.txt` | AI crawlers (GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended and others) explicitly allowed; non-standard `Host` line removed. |
| Sitemap | Real "last changed" dates instead of the build time on every page; new guide pages added (now 25 URLs). |
| Titles | All 10 long titles shortened to 49–54 characters, keyword first (pricing, services, evaluation, 5 case studies, 2 blog posts). |
| New answer-first pages (AEO) | `/guides` and three cost guides: MVP development cost, AI automation cost, website maintenance cost. Each opens with a 2–3 sentence answer, then one heading per question, a price table, FAQs, Article + Breadcrumb + FAQPage data and a named author. Every figure is read from `lib/offers.js`, so the guides always match `/pricing`. |
| Internal links | Guides linked from the footer, the pricing page and each matching service page. |
| IndexNow | Key file `public/f2f6ab77c45c440c8a75097512328821.txt` added. After deploy, new and changed URLs are submitted to Bing and other IndexNow engines (Bing feeds several AI assistants). |
| Booking dialog (bug fix) | The Cal.com calendar is now placed only after its script has loaded, so closing the dialog quickly no longer logs an "Element not found" error. Verified: the real Cal.com calendar renders inside the dialog. |

**Keyword targets for the guides (US, monthly searches, difficulty 0–100):** "how much does it cost to build an app" 480 / 8 · "website maintenance cost" 320 / 5 · "mvp development cost" 140 / 0 · "website maintenance packages" 140 / 0 · "ai agent development cost" 140 / n.a. · "mvp cost" 50 / 0.

## What only you can do (this is what moves rankings)

In order of impact:

1. **Google Search Console** (if not already): verify the domain property, submit `https://www.jenisys.in/sitemap.xml`, remove the old `sitemap-0.xml` entry, then use **URL Inspection → Request indexing** on: home, the four service pages, pricing, the three guides, the case studies and About. Then connect Search Console to OpenSEO at https://app.openseo.so/p/c62fe8ce-0524-4f91-bd11-83dd704c8b6c/search-performance so progress can be measured.
2. **Bing Webmaster Tools:** add the site (import from Search Console takes 2 minutes) and submit the sitemap. Bing powers ChatGPT search and Copilot answers.
3. **Google Business Profile** for the Atlanta office (and Kolkata if you receive clients there). Same name, address and phone as the site.
4. **Profiles that link back** (same name, description and URL everywhere; copy is in `11-listing-copy.md`): Clutch, GoodFirms, DesignRush, LinkedIn company page, Crunchbase, Upwork agency profile (add the website link), GitHub organization.
5. **Reviews:** ask your 7 Upwork clients for a Clutch or Google review.
6. **Founder presence:** post on LinkedIn as Tuhin Das, linking to the guides and case studies. Answer real questions on Reddit or Quora where you have expertise, without spamming links.
7. **Domain decision:** `.in` signals India to Google. If you ever plan to move to a `.com`/`.co`/`.io`, do it now, before rankings build up (see `05-seo-roadmap.md`, section G3).

## Realistic expectations

- Indexing of the main pages: days to a few weeks after Search Console submission.
- Brand search ("jenisys", "jenisys agency"): should start showing the site within weeks once indexed and the profiles above exist.
- Low-difficulty terms (the cost guides, "website maintenance packages"): months, not weeks, and dependent on links and profiles.
- Competitive terms ("ai automation agency", "mvp development company"): page 1 is held by directories and long-established sites; expect 6–12 months of steady off-site work. No one can honestly guarantee the top position.

## Next content (after the first pages are indexed)

| Page | Why |
|---|---|
| "n8n automation agency" service angle | 720 US searches, difficulty 32; you already build with n8n |
| One industry page per real client type (construction claims, SaaS billing) | Backed by the NSW and SaaS case studies |
| "Zapier vs Make vs n8n vs custom" comparison | Common pre-purchase question; answer-engine friendly |
