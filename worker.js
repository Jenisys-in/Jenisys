// Wraps the OpenNext worker and adds the daily scheduled job (was Vercel Cron in vercel.json).
import handler from "./.open-next/worker.js";

export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";

export default {
  fetch: handler.fetch,
  async scheduled(_event, env, ctx) {
    const req = new Request("https://www.jenisys.in/api/cron/daily", {
      headers: env.CRON_SECRET ? { authorization: `Bearer ${env.CRON_SECRET}` } : {},
    });
    ctx.waitUntil(handler.fetch(req, env, ctx));
  },
};
