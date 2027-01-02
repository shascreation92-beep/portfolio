import { canShowExtra, Extra } from "@/components/Blocks";
import { site } from "@/config/site";
import { addedServiceIds, type AddedServiceId } from "@/lib/forms";
import { isShown, relatedServices } from "@/lib/services";
import type { Block, Page } from "../types";
import { added, catalog, type Section } from "./catalog";

function sectionBlock(section: Section): Block | null {
  if ("rows" in section) return { kind: "table", heading: section.heading, intro: section.intro, head: section.head, rows: section.rows };
  const parts = section.parts.filter((part) => !("extra" in part) || canShowExtra(part.extra));
  if (parts.length === 0) return null;
  return {
    kind: "prose",
    heading: section.heading,
    body: (
      <>
        {section.intro && <p>{section.intro}</p>}
        {parts.map((part) =>
          "extra" in part ? (
            <div key={part.extra}>
              <Extra id={part.extra} />
            </div>
          ) : (
            <div key={part.title}>
              <h3>{part.title}</h3>
              <p>{part.text}</p>
            </div>
          ),
        )}
      </>
    ),
  };
}

const choosing = { label: "How to choose an SEO agency", path: "/guides/how-to-choose-an-seo-agency/" };
const seoPrices = { label: "SEO pricing", path: "/guides/seo-pricing/" };
const adsPrices = { label: "Google Ads management pricing", path: "/guides/google-ads-management-pricing/" };
const adsOrSeo = { label: "Google Ads vs SEO", path: "/guides/google-ads-vs-seo/" };
const maps = { label: "How to rank on Google Maps", path: "/guides/how-to-rank-on-google-maps/" };
const checker = { label: "Free SEO checker", path: "/tools/seo-checker/" };
const leadSums = { label: "Lead ROI calculator", path: "/tools/lead-generation-roi-calculator/" };

/** Guides and free tools that help a buyer before they ask for a price. */
const reading: Partial<Record<AddedServiceId, { label: string; path: string }[]>> = {
  "local-seo": [{ label: "Local SEO pricing", path: "/guides/local-seo-pricing/" }, maps],
  "google-business-profile": [maps, { label: "Free profile audit", path: "/tools/google-business-profile-audit/" }],
  "google-ads": [adsPrices, adsOrSeo],
  "google-shopping": [adsPrices, adsOrSeo],
  "meta-ads": [leadSums],
  "white-label-ppc": [adsPrices],
  "lead-generation": [leadSums, adsOrSeo],
  "technical-seo": [checker, { label: "Shopify SEO checklist", path: "/guides/shopify-seo-checklist/" }],
  "seo-migration": [checker],
  "website-redesign": [checker],
  "ecommerce-seo": [seoPrices, choosing],
  "b2b-saas-seo": [seoPrices, choosing],
};

/** Turns one entry of the catalog into a page. Every page keeps the same order of sections. */
function toPage(id: AddedServiceId): Page {
  const service = added[id];
  return {
    path: service.path,
    parent: "/services/",
    lang: "en",
    title: `${service.title} - ${site.name}`,
    description: service.description,
    h1: service.h1,
    crumb: service.name,
    answer: <p>{service.answer}</p>,
    answerMore: service.answerMore,
    form: "quote",
    service: { id, name: service.h1, area: "United States and United Kingdom", covers: service.description },
    otherVersion: service.instead && isShown(service.instead.to) ? { text: service.instead.text, label: catalog[service.instead.to].name, path: catalog[service.instead.to].path } : undefined,
    blocks: [
      {
        kind: "prose",
        heading: "Who it is for",
        body: (
          <ul>
            {service.whoFor.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        ),
      },
      { kind: "scope", heading: "What you get", included: service.included, excluded: service.excluded },
      ...service.sections.map(sectionBlock).filter((block) => block !== null),
      { kind: "steps", heading: "How it works", steps: service.steps },
      { kind: "quote", heading: "What it costs", id, dependsOn: service.priceDependsOn, context: service.priceContext, read: reading[id] },
      { kind: "proof", heading: "Proof", samples: ["service-result"] },
      { kind: "faq", heading: "Common questions", items: service.faqs },
      { kind: "services", heading: "Related services", ids: relatedServices(id) },
    ],
  };
}

export const addedServicePages: Page[] = addedServiceIds.filter(isShown).map(toPage);
