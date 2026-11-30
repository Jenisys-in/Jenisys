import type { MetadataRoute } from "next";

// Everything public is open to search engines and AI answer engines (GEO). Only the API is closed.
// The AI crawlers are listed by name so the intent is explicit, not only implied by "*".
const AI_CRAWLERS = ["GPTBot", "OAI-SearchBot", "ChatGPT-User", "ClaudeBot", "Claude-SearchBot", "Claude-User", "PerplexityBot", "Perplexity-User", "Google-Extended", "Applebot-Extended", "Bingbot", "DuckAssistBot"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: "https://www.jenisys.in/sitemap.xml",
  };
}
