# Moving jenisys.in from Vercel to Cloudflare Workers

Status: DONE on 2 December 2026. jenisys.in and www.jenisys.in are served by the Cloudflare Worker `jenisys`; every push to `main` builds and deploys through Cloudflare Workers Builds (`npx opennextjs-cloudflare build`, `npx wrangler deploy`). Vercel is no longer used.

## What changed in the code
- `open-next.config.ts`, `wrangler.jsonc`, `worker.js`: OpenNext build for Cloudflare Workers. `worker.js` adds the daily scheduled job (replaces the Vercel cron in `vercel.json`; same route, `CRON_SECRET` bearer header).
- Removed `@vercel/analytics` and `@vercel/speed-insights` (they only work on Vercel). Use Cloudflare Web Analytics instead (toggle in the dashboard once the site is proxied).
- Rate limiter and visitor country now read Cloudflare's `cf-connecting-ip` and `cf-ipcountry` headers.
- Local checks passed on the Workers runtime (`wrangler dev`): all pages, sitemap, robots, llms.txt, OG image, redirects, middleware, API validation. Bundle 26.7 MiB (limit 64 MiB).

## Environment variables (set in Cloudflare: Settings > Variables and Secrets, and as Build variables for NEXT_PUBLIC_*)
NEXT_PUBLIC_SUPABASE_URL, SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY (or SUPABASE_SECRET_KEY), JESPER_API_URL, JESPER_API_KEY, CAL_WEBHOOK_SECRET, CRON_SECRET, NEXT_PUBLIC_CAL_LINK, EMAIL, EMAIL_USER, EMAIL_PASS, ADMIN_API_KEY, NEXT_PUBLIC_ADMIN_API_KEY, GOOGLE_CREDENTIALS, CLOUDINARY_* (if used). NEXT_PUBLIC_* values are baked in at build time, so they must exist in the build environment.

## Cutover order
1. Connect the GitHub repo in Cloudflare (Workers & Pages > Create > Import a repository), branch `claude/cloudflare-trial`, build command `npx opennextjs-cloudflare build`, deploy command `npx wrangler deploy`.
2. Add variables, deploy, test on the `*.workers.dev` address (pages, contact form email, booking webhook test, `/api/cron/daily` with the secret).
3. Add custom domains `jenisys.in` and `www.jenisys.in` to the Worker (this replaces the A records pointing at Vercel).
4. Check the live site, Search Console, Cal.com webhook, and form email. Keep Vercel deployed for a few days as the fallback.
5. Remove `vercel.json`, then the Vercel project.

## Known risks
- Contact and newsletter email use `nodemailer` over Gmail SMTP; confirm a real send works on Workers.
- `googleapis` (meetings API) is large and unused by the site; remove it later.
