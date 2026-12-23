// One list of articles: the two hand-built posts in blogData.js plus every Markdown post in content/blog
// (compiled by scripts/blog/build-posts.mjs). Everything that lists articles reads from here.
import generated from "@/content/posts.generated.json";
import { blogs } from "./blogData";

export const mdPosts = generated;

export const AUTHOR = { name: "Tuhin Das", id: "https://www.jenisys.in/about#tuhin-das", url: "/about" };

const fromComponent = ({ component, ...b }) => ({ ...b, updated: b.dateModified || b.date, kind: "component" });
const fromMarkdown = (p) => ({
  slug: p.slug, title: p.title, seoTitle: p.seoTitle, description: p.description, excerpt: p.description,
  category: p.category, cover: p.cover, date: p.date, updated: p.updated, readingTime: p.readingTime, kind: "markdown",
});

export const allPosts = [...blogs.map(fromComponent), ...mdPosts.map(fromMarkdown)].sort((a, b) => b.date.localeCompare(a.date));
export const mdPostBySlug = Object.fromEntries(mdPosts.map((p) => [p.slug, p]));
