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
2. **Stop conditions, checked first:** if the OpenSEO tools are not available, or `gh` does not work, send a push notification ("Blog run stopped: <tool> unavailable") and stop. Never write a post without research data. If **any tool call is denied** during the run, do not look for another way around it: leave any PR open, notify, stop.
3. Read `mode` in `content/blog/registry.json`: `live` = merge after all checks pass; `draft` = open the PR and never merge.
4. `npm ci` if `node_modules` is missing. Read `content/blog/registry.json` and OpenSEO `get_project_context` (business facts, writing preferences, research log). Do not re-buy research listed in the log.

### 1. Measure (no credits)
- `get_search_console_performance` for the last 28 days: dimensions `["query","page"]`, and pages under `/blog/` and `/guides/`.
- Record a snapshot per post in the registry (`posts[].snapshots`: date, clicks, impressions, position).
- Note "striking distance" queries: position 5–20 with impressions ≥ 20.

### 2. Decide: refresh or new
- **Refresh** an existing post instead of writing a new one when: the post is ≥ 60 days old **and** has queries at position 8–20, or its clicks fell by more than half since the last snapshot. Refresh = answer the queries it is close on, update facts and sources, set `updated:` to today. Same URL.
- Otherwise write a **new** post. At most one post per run.

### 3. Research a new topic (hard cap: 300 OpenSEO credits per run)
Topic clusters (stay inside them):
1. Automation tools: n8n, Make, Zapier, custom code, integrations, AI agents in workflows.
2. AI automation by industry for service businesses: accounting and bookkeeping, real estate, clinics, law firms, recruiters, trades and home services.
3. Costs and buying decisions: agency vs freelancer vs in-house, scoping, fixed price, discovery.
4. MVPs for founders: what to build first, stacks (Next.js, Supabase, React Native, Flutter), adding AI to a product, launch.
5. Proof: write-ups that expand one of our case studies.

Candidates come from, in order: striking-distance Search Console queries → `get_suggested_keywords` (free) → `research_keywords` on 1–2 seeds from the clusters (≈54 credits each) → `get_serp_results` for the top 2 candidates (depth 10, ≈5 credits each).
Score each candidate: monthly volume (US), difficulty (prefer < 30), buying intent (commercial > informational), fit with a service page, and whether we have real experience to add. Reject a keyword already in `registry.reservedKeywords` or targeted by an existing post (the build also rejects it).
Log what you bought: `update_project_context` → `appendResearchLog` (date, seeds, chosen topic).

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
6. OpenSEO `submit_indexnow_urls` with the post URL and `https://www.jenisys.in/blog`.
7. If the live page fails after the merge: open a revert PR (`git revert` the squash commit on a new branch), merge it, notify the owner.

### 8. Record and report
- Add the post to `registry.json` → `posts` (slug, targetKeyword, cluster, published, source PR) and append to `runs` (date, action: new/refresh/skip, slug, credits used, notes). Commit with the next post or in a tiny PR containing only `content/blog/registry.json` (same merge permission).
- Push notification (PushNotification tool): "New post live: <title> — <url>" or "Blog run stopped: <reason>, PR <link>".
- Reply in the session with a 3-line summary.

## Cadence
Scheduled on the 2nd, 12th and 22nd of each month (≈ 3 posts a month; a run may refresh instead of writing new). If two runs in a row find no candidate that passes, write nothing and say so.
