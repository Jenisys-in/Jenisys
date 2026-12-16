import type { MetadataRoute } from "next";
import { offers } from "@/lib/offers";
import { blogs } from "@/lib/blogData";
import { entries } from "@/lib/case-study-data";
import { guides } from "@/lib/guides";
import { mdPosts } from "@/lib/posts";

const SITE = "https://www.jenisys.in";

export default function sitemap(): MetadataRoute.Sitemap {
  // Date the static pages last changed in a way that matters to search engines. Update it when content changes:
  // a build alone is not a content change, so the sitemap does not claim every page is new on every deploy.
  const now = new Date("2026-12-16");
  const page = (path: string, priority: number, changeFrequency: "weekly" | "monthly" | "yearly" = "monthly") => ({
    url: `${SITE}${path}`,
    lastModified: now,
    changeFrequency,
    priority,
  });
  return [
    page("", 1, "weekly"),
    page("/services", 0.9),
    ...offers.map((o) => page(`/services/${o.slug}`, 0.9)),
    page("/pricing", 0.9),
    { ...page("/hvac", 0.8), lastModified: new Date("2026-12-16") },
    { ...page("/agency-partners", 0.8), lastModified: new Date("2026-12-16") },
    page("/case-study", 0.8),
    ...entries.map((e) => ({ ...page(`/case-study/${e.slug}`, 0.7), lastModified: new Date(e.date) })),
    page("/guides", 0.8),
    ...guides.map((g) => ({ ...page(`/guides/${g.slug}`, 0.8), lastModified: new Date(g.published) })),
    page("/blog", 0.8, "weekly"),
    ...blogs.map((b) => ({ ...page(`/blog/${b.slug}`, 0.7), lastModified: new Date(b.dateModified || b.date) })),
    ...mdPosts.map((p) => ({ ...page(`/blog/${p.slug}`, 0.7), lastModified: new Date(p.updated || p.date) })),
    page("/about", 0.6),
    page("/contact", 0.8),
    page("/career", 0.4),
    page("/evaluate", 0.6),
    page("/privacy-policy", 0.2, "yearly"),
  ];
}
