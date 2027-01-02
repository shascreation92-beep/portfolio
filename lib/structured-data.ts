import { business, contact, services } from "@/config/facts";
import { absoluteUrl, site, siteUrl } from "@/config/site";
import { images } from "@/content/images";
import type { Page } from "@/content/types";

const organizationId = `${siteUrl}/#organization`;
const founderId = `${siteUrl}/about/#founder`;
const isFounder = Boolean(business.publicName && /founder/i.test(business.publicRole ?? ""));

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
      ...(isFounder && { founder: { "@id": founderId } }),
      ...(business.city && { address: { "@type": "PostalAddress", addressLocality: business.city, addressCountry: business.country.code } }),
      ...(business.socialProfiles.length > 0 && { sameAs: business.socialProfiles.map((profile) => profile.url) }),
    },
  ];

  if (business.publicName && (page.path === "/about/" || page.article?.reviewed || isFounder)) {
    graph.push({
      "@type": "Person",
      "@id": founderId,
      name: business.publicName,
      url: absoluteUrl("/about/"),
      worksFor: { "@id": organizationId },
      ...(business.publicRole && { jobTitle: business.publicRole }),
      ...(business.publicBio && { description: business.publicBio }),
      ...(business.publicProfiles.length > 0 && { sameAs: business.publicProfiles.map((profile) => profile.url) }),
    });
  }

  if (page.path === "/") graph.push({ "@type": "WebSite", "@id": `${siteUrl}/#website`, name: site.name, url: `${siteUrl}/`, publisher: { "@id": organizationId } });

  if (page.path === "/about/") graph.push({ "@type": "AboutPage", url: absoluteUrl(page.path), name: page.h1, mainEntity: { "@id": organizationId } });

  if (page.service) {
    const { name, area } = page.service;
    const priced = "currency" in page.service ? { ...services[page.service.id], currency: page.service.currency } : undefined;
    graph.push({
      "@type": "Service",
      name,
      description: "covers" in page.service ? page.service.covers : services[page.service.id].covers,
      url: absoluteUrl(page.path),
      areaServed: area,
      provider: { "@id": organizationId },
      ...(priced?.priceConfirmed && {
        offers: {
          "@type": "Offer",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            [priced.from ? "minPrice" : "price"]: priced[priced.currency],
            priceCurrency: priced.currency.toUpperCase(),
            unitText: priced.unit,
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
      ...(images[page.path] && { image: absoluteUrl(images[page.path].file.src) }),
      mainEntityOfPage: absoluteUrl(page.path),
      dateModified: page.article.checked,
      author: { "@type": "Organization", "@id": organizationId, name: site.name, url: absoluteUrl("/about/") },
      publisher: { "@id": organizationId },
    });
    // The founder read the text and did not write it, so the founder is the reviewer and not the author.
    if (page.article.reviewed && business.publicName) {
      graph.push({ "@type": "WebPage", "@id": absoluteUrl(page.path), name: page.h1, reviewedBy: { "@id": founderId }, lastReviewed: page.article.reviewed });
    }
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
