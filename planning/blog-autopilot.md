# Blog autopilot: the playbook every scheduled run follows

Owner: Tuhin Das. Repository: `Jenisys-in/Jenisys`, working branch `claude/charming-goldberg-dyj5cz`.
OpenSEO project: `c62fe8ce-0524-4f91-bd11-83dd704c8b6c` (Search Console connected: `https://www.jenisys.in/`).
Goal: 2–3 posts a month that answer real buyer questions, rank, get quoted by AI answer engines and lead to a booked call.

## Permission (granted by the owner on 30 November 2026)

The owner asked for posts to go live without manual review (`mode: "live"` in `content/blog/registry.json`). That permission covers **only**:
- new or edited files in `content/blog/` (posts and `registry.json`),
- the generated file `src/content/posts.generated.json`,
- merging the pull request that contains only those files, and submitting the new URLs to IndexNow.

Do **not** merge if the change touches anything else (site code, dependencies, config, other pages), if any check fails, or if you are unsure a claim is true. Leave the pull request open, send a push notification, and stop. To return to manual review, the owner says "blog: draft mode" (set `mode` to `draft`: open PRs, never merge) or "stop the blog automation" (disable the scheduled task `trig_…` with update_trigger enabled=false).

## The run, step by step

### 0. Start
1. `cd /home/user/Jenisys` (clone `https://github.com/Jenisys-in/Jenisys` there if missing). `git fetch origin main claude/charming-goldberg-dyj5cz`, check out `claude/charming-goldberg-dyj5cz`, `git merge --no-edit origin/main`. Never force-push. GitHub only through `gh api` REST.
2. **Stop conditions, checked first:** if `gh` does not work, or neither WebSearch nor the research script (section 3) returns anything, send a push notification ("Blog run stopped: <tool> unavailable") and stop. Never write a post without research data. OpenSEO being out of credits or offline is **not** a reason to stop: without it, skip step 1 and refreshes, use the registry as memory, and write a new post. If **any tool call is denied** during the run, do not look for another way around it: leave any PR open, notify, stop.
3. Read `mode` in `content/blog/registry.json`: `live` = merge after all checks pass; `draft` = open the PR and never merge.
4. `npm ci` if `node_modules` is missing. Read `content/blog/registry.json` and OpenSEO `get_project_context` (business facts, writing preferences, research log). Do not re-buy research listed in the log.

### 1. Measure (no credits)
- `get_search_console_performance` for the last 28 days: dimensions `["query","page"]`, and pages under `/blog/` and `/guides/`.
- Record a snapshot per post in the registry (`posts[].snapshots`: date, clicks, impressions, position).
- Note "striking distance" queries: position 5–20 with impressions ≥ 20.

### 2. Decide: refresh or new
- **Refresh** an existing post instead of writing a new one when: the post is ≥ 60 days old **and** has queries at position 8–20, or its clicks fell by more than half since the last snapshot. Refresh = answer the queries it is close on, update facts and sources, set `updated:` to today. Same URL.
- Otherwise write a **new** post. At most one post per run.

### 3. Research a new topic (free sources only: spend 0 OpenSEO credits)
Topic clusters (stay inside them):
1. Automation tools: n8n, Make, Zapier, custom code, integrations, AI agents in workflows.
2. AI automation by industry for service businesses: accounting and bookkeeping, real estate, clinics, law firms, recruiters, trades and home services.
3. Costs and buying decisions: agency vs freelancer vs in-house, scoping, fixed price, discovery.
4. MVPs for founders: what to build first, stacks (Next.js, Supabase, React Native, Flutter), adding AI to a product, launch.
5. Proof: write-ups that expand one of our case studies.

Do not call OpenSEO tools that cost credits (`research_keywords`, `get_keyword_metrics`, `get_serp_results`) unless the owner says credits are topped up. Its Search Console, project memory and IndexNow tools stay free and in use.

Candidates come from, in order: striking-distance Search Console queries → OpenSEO `get_suggested_keywords` (free) → candidates and volumes already in the research log → new ideas from the clusters. Then:
1. Run `node scripts/blog/research.mjs "candidate one" "candidate two"` on 5–10 candidates (add `--country in`, `gb` or `au` for other markets). It returns Bing impressions for the last 4 weeks, related Bing searches, Google autocomplete, and whether the keyword is already targeted.
2. Run WebSearch for the top 2 candidates and read the pages that rank (section 3A).

How to read the numbers:
- Bing volume is for **comparing topics**. It is far below Google's: never present it as Google traffic or total demand.
- `unmeasured` means Bing publishes no number for that phrase. It does not mean nobody searches it (Bing shows nothing for "n8n vs zapier", which has 720 US Google searches a month in our log).
- A candidate needs at least one sign of real demand: Search Console impressions, a Bing number, a volume in our log, or `inGoogleAutocomplete: true`. If the exact phrase is missing but autocomplete lists a close version, target that version. With no sign at all, reject it.
- There is no free difficulty score. Judge it from who ranks: official docs and big brands = hard; forums, thin listicles and small agencies = winnable. Write "difficulty: judged from results", never a made-up number.
- If a source fails, carry on with the others and record it in the run notes.
Score each candidate: demand (as above), difficulty (judged from the results page), buying intent (commercial > informational), fit with a service page, and whether we have real experience to add. Reject a keyword already in `registry.reservedKeywords` or targeted by an existing post (the build also rejects it).
Log what you researched: `update_project_context` → `appendResearchLog` (date, seeds, chosen topic).
## 3A. Search intent, competitor analysis and content differentiation

Before selecting the final keyword, analyze the top results from WebSearch (up to 10; its order can differ from Google's, so do not quote exact positions).

For each candidate, determine:

- Dominant search intent: informational, commercial investigation, transactional, or navigational.
- Intended audience and likely buyer.
- Common questions answered by competing pages.
- Important questions competitors fail to answer.
- Content depth and practical usefulness.
- Whether the results are dominated by official documentation, established publishers, vendors, or agencies.
- Whether Jenisys has credible expertise or approved business evidence to contribute something original.

Do not assume a keyword is easy to rank for merely because its reported difficulty is low.

Identify a genuine content gap before approving the topic.

### Geographic relevance

Evaluate keyword opportunities against the intended customer market.

Distinguish US, India, and global English-language search demand where research data is available.

Do not automatically prioritize US search volume over Indian or global opportunities.

Consider Jenisys' service positioning, ability to serve the target market, and the commercial relevance of the search.

### Final topic approval

A topic must satisfy all of these conditions:

1. Clear search intent.
2. Relevant Jenisys service or buyer problem.
3. Credible search opportunity.
4. Meaningful differentiation from existing content.
5. Verified facts and sufficient research material.
6. A natural opportunity to link to a relevant service page.
7. A realistic reason why the article could help generate qualified leads.

If these conditions cannot be satisfied, record the rejected topic and select another candidate or skip the run.

## 3B. AI answer-engine readiness

Write articles that are easy for both people and search engines to understand and accurately extract.

Apply these principles:

- Answer the primary question directly near the beginning.
- Use descriptive headings that communicate the actual subject.
- Define technical terms clearly.
- Identify products, vendors, technologies, and relevant entities by their proper names.
- Explain comparisons using explicit criteria.
- Attribute external facts to their original sources.
- Use concise, self-contained explanations that remain meaningful when quoted independently.
- Include useful examples and implementation considerations.
- Keep structured data consistent with visible page content.

Do not write unnaturally for AI search engines.

Do not invent citations, quotations, statistics, or third-party endorsements.

Do not claim that an article has earned AI citations without verifiable evidence.

## 3C. Refresh decision quality

Before refreshing an existing article, distinguish between:

- Ranking deterioration.
- CTR deterioration.
- Search-demand changes.
- Technical indexing issues.
- Outdated or incomplete content.

Do not automatically refresh an article based on a single noisy snapshot.

Require sufficient impressions and clicks to support a meaningful performance conclusion. When data is insufficient, retain the existing article and collect more evidence.

Preserve the original URL, primary search intent, and useful existing content.

Do not change the target keyword simply to chase a higher-volume opportunity.

## 7A. Visual design and article experience

Before writing and after generating an article, inspect the existing Jenisys blog experience and article template.

Preserve the existing design system, including:

- Typography and heading hierarchy.
- Purple/blue visual identity.
- Content width and whitespace.
- Responsive layouts.
- Navigation and footer.
- Cards, tables, callouts and other existing article components.

The article must feel like a natural part of the Jenisys website.

Use existing components and styling. Do not modify global styles, shared components, templates, dependencies, or unrelated site code during an autonomous publishing run.

Use diagrams, illustrations and comparison tables only when they improve understanding. Never fabricate screenshots, product interfaces, statistics, or visual evidence.

### Visual verification

Inspect the rendered article on:

- Desktop.
- Mobile.
- Tablet, where practical.

Verify:

- No horizontal overflow.
- No broken images.
- No clipped content.
- Readable typography.
- Proper table responsiveness.
- Consistent spacing.
- Functional navigation.
- Accessible contrast.
- No unexpected layout shifts.

If a design defect requires modifying files outside the authorized publishing scope, stop and request owner approval.

A successful build alone does not establish visual quality.

## 8A. Final content quality assessment

Before opening the PR, independently evaluate the finished article:

1. Does it answer the target search query better than a generic summary?
2. Is the information factually accurate?
3. Does it contain genuinely useful original explanations?
4. Is every company-specific claim supported?
5. Are external facts linked to primary sources?
6. Does it match search intent?
7. Does it naturally connect to Jenisys services?
8. Is the writing clear and free from repetitive AI-generated filler?
9. Does the page look polished on desktop and mobile?
10. Would the intended buyer find it worth reading and sharing?

If the answer to any material quality requirement is no, improve the article or stop the run.

Never lower quality standards to meet the scheduled publishing cadence.

### 4. Gather facts
- **Our facts** only from the repository: `src/lib/offers.js` (prices, timelines, inclusions), `src/lib/case-study-data.js` and `src/lib/outcomes.js` (project results), `src/lib/upwork.js` (reviews, quoted verbatim, client names never added). Never invent clients, numbers, quotes or experiences.
- **Outside facts** (tool features, billing units, laws, statistics) only from the primary source: the vendor's own docs or the official body. Verify with WebSearch restricted to the official domain (`allowed_domains`); cite the exact URL in the same paragraph. Leave out prices of third-party tools.
- If a needed fact cannot be verified, rewrite the sentence without it.

### 5. Write `content/blog/<slug>.md`
Front matter (all required except `updated`):
```
---
title: The question as the reader would ask it
seoTitle: Keyword first, ≤ 60 characters
description: 120–160 characters, says what the reader gets
date: YYYY-MM-DD (today)
category: Short label, e.g. Automation tools
cluster: one of automation-tools | industry | costs | mvp | proof
targetKeyword: the one search this post targets
cover: 1 to 3 words shown large on the article cover (optional; the category is used without it)
---
```
Body rules:
- **First paragraph = the answer**, ≤ 70 words, no preamble. It is shown as "The short answer".
- At least 3 `##` headings phrased as questions people search. Short paragraphs, plain English, one idea each.
- At least 2 internal links to real pages: the matching service, cost guide and/or case study. Link the case study whenever its result is mentioned.
- Every percentage, "research shows", "according to" or statistic carries a source link in the same paragraph (https, or our `/case-study/` page for our own results).
- End with a `## Frequently asked questions` section: 3–5 `### questions` with 1–3 sentence answers.
- 900–1,800 words. Tables for comparisons. No hype, no filler, no "In today's fast-paced world".
- Author is Tuhin Das (added by the template). Do not write "I did X" unless it is in our case studies.

### 6. Check (all must pass, in this order)
1. `npm run blog:check` (front matter, lengths, answer-first, headings, FAQs, links, unsourced claims, banned text, slug and keyword clashes).
2. `npm run build` (runs the same check again, then builds the whole site).
3. `npm start` on port 3100, then for the new URL: HTTP 200, exactly one `<h1>`, canonical is `https://www.jenisys.in/blog/<slug>`, every JSON-LD block parses (BlogPosting, BreadcrumbList, FAQPage), the post appears on `/blog`, in `/sitemap.xml` and in `/llms.txt`, `/og?path=/blog/<slug>` returns an image.
4. `git diff --name-only origin/main` lists only `content/blog/*` and `src/content/posts.generated.json`.

### 7. Publish
1. Commit (`Blog: <title>`) and push the branch.
2. Open a PR with `gh api repos/Jenisys-in/Jenisys/pulls` (base `main`). PR body: the target keyword and why it was chosen (volume, difficulty, Search Console evidence), the internal links, and a **claims table**: every factual claim → its source URL or repository file.
3. Wait for the `Workers Builds: jenisys` check (Cloudflare) to report `success` on the PR's head commit: read it with `gh api repos/Jenisys-in/Jenisys/commits/<sha>/check-runs` and check the `conclusion` field of that check run itself, not a general "check suite completed" event. Hosting moved from Vercel to Cloudflare on 2 December 2026; merging to `main` deploys automatically.
4. Squash-merge: `gh api repos/Jenisys-in/Jenisys/pulls/<n>/merge -X PUT -f merge_method=squash`.
5. Poll `https://www.jenisys.in/blog/<slug>` until it returns 200 (up to 10 minutes).
6. OpenSEO `submit_indexnow_urls` with the post URL and `https://www.jenisys.in/blog`. If OpenSEO is offline, POST `{host, key, urlList}` to `https://api.indexnow.org/indexnow` (host `www.jenisys.in`; the key is the name of the `.txt` file in `public/`).
7. If the live page fails after the merge: open a revert PR (`git revert` the squash commit on a new branch), merge it, notify the owner.

### 8. Record and report
- Add the post to `registry.json` → `posts` (slug, targetKeyword, cluster, published, source PR) and append to `runs` (date, action: new/refresh/skip, slug, sources used, notes). Commit with the next post or in a tiny PR containing only `content/blog/registry.json` (same merge permission).
- Push notification (PushNotification tool): "New post live: <title> — <url>" or "Blog run stopped: <reason>, PR <link>".
- Reply in the session with a 3-line summary.

## Cadence
Scheduled on the 2nd, 12th and 22nd of each month (≈ 3 posts a month; a run may refresh instead of writing new). If two runs in a row find no candidate that passes, write nothing and say so.
