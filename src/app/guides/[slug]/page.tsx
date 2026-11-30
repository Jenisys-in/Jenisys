import { notFound } from "next/navigation";
import GuidePage from "@/components/guides/GuidePage";
import { guides, guideBySlug, AUTHOR } from "@/lib/guides";
import { pageMeta, SITE } from "@/lib/seo";

export const dynamicParams = false;

export function generateStaticParams() {
  return guides.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const g = guideBySlug[slug];
  if (!g) return {};
  return pageMeta({ title: g.seoTitle, description: g.description, path: `/guides/${slug}`, type: "article" });
}

export default async function Page({ params }) {
  const { slug } = await params;
  const g = guideBySlug[slug];
  if (!g) notFound();
  const url = `${SITE}/guides/${slug}`;
  const ld = [
    {
      "@context": "https://schema.org",
      "@type": "Article",
      headline: g.title,
      description: g.description,
      url,
      mainEntityOfPage: url,
      datePublished: g.published,
      dateModified: g.published,
      author: { "@type": "Person", "@id": AUTHOR.id, name: AUTHOR.name, url: `${SITE}${AUTHOR.url}` },
      publisher: { "@id": `${SITE}#organization` },
      about: { "@type": "Service", name: g.title, provider: { "@id": `${SITE}#organization` }, url: `${SITE}/services/${g.service}` },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name: "Guides", item: `${SITE}/guides` },
        { "@type": "ListItem", position: 3, name: g.title, item: url },
      ],
    },
  ];
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld) }} />
      <GuidePage guide={g} />
    </>
  );
}
