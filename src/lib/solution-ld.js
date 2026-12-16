import { SITE } from "./seo";

// Service + BreadcrumbList JSON-LD for a solution page. FAQPage JSON-LD comes from the FAQ component on the page.
export function solutionLd({ name, description, path, audience, price, per }) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "Service",
      name,
      description,
      url: `${SITE}${path}`,
      provider: { "@id": `${SITE}#organization` },
      areaServed: "US",
      audience: { "@type": "Audience", audienceType: audience },
      offers: {
        "@type": "Offer",
        priceCurrency: "USD",
        priceSpecification: { "@type": "UnitPriceSpecification", priceCurrency: "USD", price: price, unitText: per, valueAddedTaxIncluded: false },
        description: `From $${price} a ${per}`,
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE },
        { "@type": "ListItem", position: 2, name, item: `${SITE}${path}` },
      ],
    },
  ];
}
