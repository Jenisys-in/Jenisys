import { RibbonStill } from "../ui-brand/Line";

// Typographic cover drawn in the page: the topic in large type over a ribbon bent differently for each article.
// `cover` is optional in the post's front matter; the category stands in when it is missing.
export default function PostCover({ post, large = false }) {
  return (
    <div className="j-night relative isolate flex aspect-[1200/630] items-end overflow-hidden rounded-xl p-6 md:p-7" aria-hidden="true">
      <RibbonStill lite seed={post.slug} className="absolute inset-0 -z-10 h-full w-full transition-transform duration-500 ease-out group-hover:scale-105" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-void via-void/50 to-transparent" />
      <span className={`max-w-[11ch] font-display font-semibold leading-[0.95] tracking-[-0.035em] text-balance ${large ? "text-[clamp(38px,5.4vw,72px)]" : "text-[clamp(34px,3.2vw,42px)]"}`}>
        {post.cover || post.category}
      </span>
    </div>
  );
}
