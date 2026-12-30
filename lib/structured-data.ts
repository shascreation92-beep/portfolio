import { business, contact, services } from "@/config/facts";
import { absoluteUrl, site, siteUrl } from "@/config/site";
import type { Page } from "@/content/types";

const organizationId = `${siteUrl}/#organization`;

/** Only facts a visitor can see on the page. Samples and unconfirmed prices never get in here. */
export function structuredData(page: Page, trail: Page[]) {
  const graph: Record<string, unknown>[] = [
    {
      "@type": "Organization",
      "@id": organizationId,
      name: site.name,
      url: `${siteUrl}/`,
      logo: absoluteUrl("/icon.png"),
      description: site.summary,
      ...(contact.email && { email: contact.email }),
      ...(business.registeredName && { legalName: business.registeredName }),
      ...(business.socialProfiles.length > 0 && { sameAs: business.socialProfiles.map((profile) => profile.url) }),
    },
  ];

  if (page.service) {
    const { id, name, area, currency } = page.service;
    const { priceConfirmed, from, unit, covers } = services[id];
    graph.push({
      "@type": "Service",
      name,
      description: covers,
      url: absoluteUrl(page.path),
      areaServed: area,
      provider: { "@id": organizationId },
      ...(priceConfirmed && {
        offers: {
          "@type": "Offer",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            [from ? "minPrice" : "price"]: services[id][currency],
            priceCurrency: currency.toUpperCase(),
            unitText: unit,
          },
        },
      }),
    });
  }

  if (page.article) {
    graph.push({
      "@type": "Article",
      headline: page.h1,
      description: page.description,
      mainEntityOfPage: absoluteUrl(page.path),
      dateModified: page.article.checked,
      author: business.publicName ? { "@type": "Person", name: business.publicName } : { "@id": organizationId },
      publisher: { "@id": organizationId },
    });
  }

  if (trail.length > 0) {
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: trail.map((item, index) => ({
        "@type": "ListItem",
        position: index + 1,
        name: item.crumb,
        item: absoluteUrl(item.path),
      })),
    });
  }

  return JSON.stringify({ "@context": "https://schema.org", "@graph": graph }).replace(/</g, "\\u003c");
}
