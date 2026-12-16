// Wraps the OpenNext worker and adds the daily scheduled job (was Vercel Cron in vercel.json).
import handler from "./.open-next/worker.js";

export { DOQueueHandler, DOShardedTagCache, BucketCachePurge } from "./.open-next/worker.js";

export default {
  fetch(request, env, ctx) {
    // jenisys.in redirects to www.jenisys.in, as it did on Vercel.
    const url = new URL(request.url);
    if (url.hostname === "jenisys.in") {
      url.hostname = "www.jenisys.in";
      url.protocol = "https:"; // one hop, even for http://jenisys.in
      return Response.redirect(url.toString(), 308);
    }
    return handler.fetch(request, env, ctx);
  },
  async scheduled(_event, env, ctx) {
    const req = new Request("https://www.jenisys.in/api/cron/daily", {
      headers: env.CRON_SECRET ? { authorization: `Bearer ${env.CRON_SECRET}` } : {},
    });
    ctx.waitUntil(handler.fetch(req, env, ctx));
  },
};
