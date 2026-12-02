import { defineCloudflareConfig } from "@opennextjs/cloudflare";
import staticAssetsIncrementalCache from "@opennextjs/cloudflare/overrides/incremental-cache/static-assets-incremental-cache";

// Serves the pages prerendered at build time straight from the static assets, instead of rendering them on every request.
export default defineCloudflareConfig({
  incrementalCache: staticAssetsIncrementalCache,
});
