// Long-form layout for articles and guides: the short answer first, then the contents list. On wide screens
// the list moves to the left and stays in view while the text scrolls.
export default function ArticleLayout({ answer, answerTitle = "The short answer", toc = [], tocLabel, children }) {
  return (
    <article className="j-wrap grid gap-x-12 py-12 md:py-16 lg:grid-cols-12">
      <section aria-labelledby="short-answer" className="j-panel j-light-edge p-6 md:p-8 lg:col-span-8 lg:col-start-5">
        <h2 id="short-answer" className="j-eyebrow mb-3">{answerTitle}</h2>
        <div className="text-[18px] leading-[1.65] text-ink md:text-[19px]">{answer}</div>
      </section>
      {toc.length > 2 && (
        <nav aria-label={tocLabel} className="mt-10 rounded-2xl border border-line p-5 lg:sticky lg:top-28 lg:col-span-3 lg:col-start-1 lg:row-span-2 lg:row-start-1 lg:mt-0 lg:self-start lg:rounded-none lg:border-0 lg:border-l lg:p-0 lg:pl-5">
          <p className="j-eyebrow mb-2">{tocLabel}</p>
          <ul className="text-[15px] leading-snug">
            {toc.map((h) => (
              <li key={h.id}><a href={`#${h.id}`} className="inline-block py-2.5 text-ink-muted transition-colors duration-150 hover:text-signal lg:py-2">{h.label}</a></li>
            ))}
          </ul>
        </nav>
      )}
      <div className="min-w-0 lg:col-span-8 lg:col-start-5">{children}</div>
    </article>
  );
}
