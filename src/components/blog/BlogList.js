import Link from "next/link";
import PostCover from "./PostCover";

const fmt = (d) => new Date(d).toLocaleDateString("en-US", { year: "numeric", month: "short", day: "numeric", timeZone: "UTC" });

// Article list: the newest post leads, the rest follow in a grid.
export default function BlogList({ posts }) {
  return (
    <section className="j-section-tight" aria-label="Articles">
      <div className="j-wrap">
        <ul className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
          {posts.map((p, i) => {
            const lead = i === 0;
            return (
              <li key={p.slug} className={lead ? "border-b border-line pb-14 md:col-span-full" : ""}>
                <Link href={`/blog/${p.slug}`} className={`group focus:outline-none focus-visible:ring-2 focus-visible:ring-signal ${lead ? "grid items-center gap-6 lg:grid-cols-12 lg:gap-12" : "block"}`}>
                  <div className={lead ? "lg:col-span-7" : ""}><PostCover post={p} large={lead} /></div>
                  <div className={lead ? "lg:col-span-5" : "mt-5"}>
                    <p className="text-[14px] text-ink-muted">
                      <span className="text-signal">{p.category}</span>
                      <span className="mt-0.5 block">{fmt(p.date)}, {p.readingTime}</span>
                    </p>
                    <h2 className={`${lead ? "j-h2" : "j-h3"} mt-3 text-ink transition-colors duration-200 group-hover:text-signal`}>{p.title}</h2>
                    <p className="mt-3 line-clamp-3 text-[16px] leading-relaxed text-ink-muted">{p.excerpt || p.description}</p>
                    <span className="mt-5 inline-flex items-center gap-2 text-[15px] text-ink">
                      Read the article <span className="font-mono transition-transform duration-200 group-hover:translate-x-1" aria-hidden="true">→</span>
                    </span>
                  </div>
                </Link>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
