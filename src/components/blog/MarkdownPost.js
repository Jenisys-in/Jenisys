import Link from "next/link";
import Footer from "../Footer";
import PageHero from "../ui-brand/PageHero";
import CallBanner from "../home/CallBanner";
import Cta from "../ui-brand/Cta";
import { AUTHOR } from "@/lib/posts";

const fmtDate = (iso) => new Date(iso).toLocaleDateString("en-US", { year: "numeric", month: "long", day: "numeric" });

// Inline tokens → React. Links: site paths use <Link>; https links open safely in a new tab. Nothing is injected as HTML.
function Inline({ tokens }) {
  return tokens.map((t, i) => {
    if (t.t === "strong") return <strong key={i} className="font-semibold text-ink">{t.v}</strong>;
    if (t.t === "em") return <em key={i}>{t.v}</em>;
    if (t.t === "code") return <code key={i} className="rounded bg-deep px-1.5 py-0.5 font-mono text-[0.9em] text-ink">{t.v}</code>;
    if (t.t === "link") {
      if (t.href.startsWith("/")) return <Link key={i} href={t.href} className="j-link">{t.v}</Link>;
      if (t.href.startsWith("https://")) return <a key={i} href={t.href} target="_blank" rel="noopener noreferrer" className="j-link">{t.v}</a>;
      return <span key={i}>{t.v}</span>;
    }
    return <span key={i}>{t.v}</span>;
  });
}

function Block({ b }) {
  const p = "mt-5 max-w-[68ch] text-[17px] leading-[1.75] text-ink-muted";
  switch (b.type) {
    case "h2": return <h2 id={b.id} className="j-h3 mt-12 scroll-mt-28 text-ink"><Inline tokens={b.inline} /></h2>;
    case "h3": return <h3 id={b.id} className="mt-8 scroll-mt-28 font-display text-xl font-semibold text-ink"><Inline tokens={b.inline} /></h3>;
    case "h4": return <h4 id={b.id} className="mt-6 font-semibold text-ink"><Inline tokens={b.inline} /></h4>;
    case "p": return <p className={p}><Inline tokens={b.inline} /></p>;
    case "ul": return <ul className="mt-5 max-w-[68ch] list-disc space-y-2 pl-5 text-[17px] leading-[1.7] text-ink-muted">{b.items.map((it, i) => <li key={i}><Inline tokens={it} /></li>)}</ul>;
    case "ol": return <ol className="mt-5 max-w-[68ch] list-decimal space-y-2 pl-5 text-[17px] leading-[1.7] text-ink-muted">{b.items.map((it, i) => <li key={i}><Inline tokens={it} /></li>)}</ol>;
    case "quote": return <blockquote className="mt-6 max-w-[68ch] border-l-2 border-signal pl-5 font-display text-[19px] leading-relaxed text-ink"><Inline tokens={b.inline} /></blockquote>;
    case "code": return <pre className="mt-5 overflow-x-auto rounded-xl border border-line bg-deep p-4 font-mono text-[14px] text-ink"><code>{b.text}</code></pre>;
    case "table":
      return (
        <div className="mt-6 overflow-x-auto rounded-2xl border border-line">
          <table className="w-full min-w-[520px] text-left text-[15px]">
            <thead className="bg-deep font-mono text-[12px] uppercase tracking-[0.06em] text-ink-muted">
              <tr>{b.head.map((c, i) => <th key={i} scope="col" className="px-4 py-3"><Inline tokens={c} /></th>)}</tr>
            </thead>
            <tbody>
              {b.rows.map((r, ri) => (
                <tr key={ri} className="border-t border-line align-top">
                  {r.map((c, ci) => ci === 0
                    ? <th key={ci} scope="row" className="px-4 py-3 font-semibold text-ink"><Inline tokens={c} /></th>
                    : <td key={ci} className="px-4 py-3 text-ink-muted"><Inline tokens={c} /></td>)}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
    default: return null;
  }
}

// Answer-first article. The opening paragraph is shown as "The short answer"; the rest follows as written.
export default function MarkdownPost({ post }) {
  const [first, ...rest] = post.tree;
  const toc = rest.filter((b) => b.type === "h2");
  return (
    <div className="j-night">
      <PageHero
        eyebrow={`Article · ${post.category}`}
        title={post.title}
        crumbs={[{ label: "Home", href: "/" }, { label: "Blog", href: "/blog" }, { label: post.title }]}
      >
        <p className="mt-6 font-mono text-[13px] text-ink-muted">
          By <Link href={AUTHOR.url} className="text-ink underline underline-offset-2 hover:text-signal">{AUTHOR.name}</Link>
          {" · "}Published <time dateTime={post.date}>{fmtDate(post.date)}</time>
          {post.updated && post.updated !== post.date && <>{" · "}Updated <time dateTime={post.updated}>{fmtDate(post.updated)}</time></>}
          {" · "}{post.readingTime}
        </p>
      </PageHero>

      <div className="j-paper">
        <article className="j-wrap max-w-3xl py-12 md:py-16">
          <section aria-labelledby="short-answer" className="j-panel j-light-edge p-6 md:p-8">
            <h2 id="short-answer" className="j-eyebrow mb-3">The short answer</h2>
            <p className="text-[18px] leading-[1.65] text-ink md:text-[19px]"><Inline tokens={first.inline} /></p>
          </section>

          {toc.length > 2 && (
            <nav aria-label="In this article" className="mt-10 rounded-2xl border border-line p-5">
              <p className="j-eyebrow mb-3">In this article</p>
              <ol className="list-decimal pl-5 text-[15px]">
                {toc.map((h) => <li key={h.id}><a href={`#${h.id}`} className="j-link inline-block py-2.5">{h.inline.map((t) => t.v).join("")}</a></li>)}
              </ol>
            </nav>
          )}

          {rest.map((b, i) => <Block key={i} b={b} />)}

          <section className="mt-14 rounded-2xl border border-line p-6 md:p-8" aria-labelledby="post-next-step">
            <h2 id="post-next-step" className="j-h3 text-ink">Want this built for your business?</h2>
            <p className="mt-3 text-ink-muted">
              Book a free 30-minute call. We look at your process and give you an honest price range.
              See <Link href="/pricing" className="j-link">pricing</Link> or <Link href="/case-study" className="j-link">our work</Link>.
            </p>
            <Cta className="mt-6" note={false} source={`blog-${post.slug}`} />
          </section>

          <p className="mt-10 text-[15px] text-ink-muted">
            Written by <Link href={AUTHOR.url} className="j-link">{AUTHOR.name}</Link>, founder of Jenisys and a full-stack and AI engineer.
          </p>
        </article>
      </div>
      <CallBanner />
      <Footer />
    </div>
  );
}
