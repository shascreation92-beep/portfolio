import { Claim } from "@/components/gates";
import type { IconName } from "@/components/Icon";
import { Markdown } from "@/components/Markdown";
import { isFormId } from "@/lib/forms";
import { parseQuestions } from "@/lib/markdown";
import type { Block, DirectoryGroup, Page } from "../types";
import { aiSearch } from "./ai-search";
import { audit } from "./audit";
import { catalog } from "./catalog";
import { articles } from "./guides";
import { productUpload } from "./product-upload";
import { shopifySeo } from "./shopify-seo";
import { countryTexts, guideTexts, guideTopics, industryTexts, textPages, type GuideTopic, type TextPage } from "./texts";
import { tools, toolsCard } from "./tools";
import { ukShopifySeo } from "./uk-shopify-seo";
import { whiteLabel } from "./white-label";

const parents = { guides: "/guides/", industries: "/industries/", countries: "/locations/" } as const;

const names = new Map<string, string>([
  ...textPages.map((page) => [page.path, page.crumb] as const),
  ...[shopifySeo, ukShopifySeo, whiteLabel, audit, aiSearch, productUpload].map((page) => [page.path, page.crumb] as const),
  ...articles.map((page) => [page.path, page.crumb] as const),
  ...tools.map((page) => [page.path, page.crumb] as const),
  ...Object.values(catalog).map((service) => [service.path, service.name] as const),
  ["/tools/templates/", "Free templates"],
  ["/free-seo-audit/", "Free SEO audit"],
  ["/pricing/", "Pricing"],
]);

function related(page: TextPage) {
  return page.related.map((path) => {
    const label = names.get(path);
    if (!label) throw new Error(`${page.path} points to ${path}, which does not exist`);
    return { label, path };
  });
}

const questionsHeading = "Common questions";

function toPage(text: TextPage): Page {
  if (!isFormId(text.form)) throw new Error(`${text.path} asks for the form "${text.form}", which does not exist`);
  const blocks = text.sections.map(({ heading, body }): Block =>
    heading === questionsHeading ? { kind: "faq", heading, items: parseQuestions(body) } : { kind: "prose", heading, body: <Markdown source={body} /> },
  );
  if (text.result !== undefined) {
    const end = blocks.findIndex((block) => block.kind === "faq");
    blocks.splice(end < 0 ? blocks.length : end, 0, { kind: "result", heading: "A client result", result: text.result });
  }
  return {
    path: text.path,
    parent: parents[text.kind],
    lang: "en",
    versions: text.hreflang ? { group: "shopify-seo", hreflang: text.hreflang } : undefined,
    title: text.title,
    description: text.description,
    h1: text.h1,
    crumb: text.crumb,
    answer: <Markdown source={text.intro} />,
    form: text.form,
    needs: text.needs,
    article: text.sources.length > 0 || text.kind === "guides" ? { checked: text.checked, reviewed: text.reviewed, sources: text.sources } : undefined,
    blocks: [...blocks, { kind: "related", heading: text.kind === "guides" ? "Read next" : "Useful next", paths: related(text) }],
  };
}

export const guidePages = guideTexts.map(toPage);
export const industryPages = industryTexts.map(toPage);
export const countryPages = countryTexts.map(toPage);

/** Topics of the guides that are written in code. */
const codedTopics: Record<string, GuideTopic> = {
  "/guides/is-shopify-good-for-seo/": "shopify",
  "/guides/best-shopify-seo-apps/": "shopify",
  "/guides/shopify-seo-checklist/": "shopify",
  "/guides/how-to-choose-an-seo-agency/": "choose",
  "/guides/google-ads-vs-seo/": "choose",
  "/guides/seo-pricing/": "cost",
  "/guides/local-seo-pricing/": "cost",
  "/guides/google-ads-management-pricing/": "cost",
  "/guides/how-to-rank-on-google-maps/": "local",
};

const allGuides = [
  ...articles.map((page) => ({ page, topic: codedTopics[page.path] })),
  ...guidePages.map((page, index) => ({ page, topic: guideTexts[index].topic! })),
];
const lost = allGuides.find(({ topic }) => !topic);
if (lost) throw new Error(`${lost.page.path} has no topic for the list of guides`);

const topicIcons: Record<GuideTopic, IconName> = {
  cost: "tag",
  choose: "people",
  local: "pin",
  shopify: "bag",
  seo: "search",
  ai: "answer",
  leads: "phone",
  automation: "bolt",
  crm: "briefcase",
  website: "layout",
  measure: "chart",
};

const topicLines: Record<GuideTopic, string> = {
  cost: "What SEO, ads and websites cost, and why",
  choose: "Compare your options before you pay anyone",
  local: "Show up on Google Maps and near you",
  shopify: "Get more buyers to your store pages",
  seo: "Fix and improve your pages step by step",
  ai: "How AI answers pick who to mention",
  leads: "Get inquiries and answer them faster",
  automation: "Let software do the repeat work",
  crm: "Pick one, set it up and keep it clean",
  website: "Plan, build or move your site safely",
  measure: "See what your marketing brings in",
};

const groups: DirectoryGroup[] = (Object.keys(guideTopics) as GuideTopic[]).map((topic) => ({
  id: topic,
  title: guideTopics[topic],
  icon: topicIcons[topic],
  text: topicLines[topic],
  items: allGuides.filter((guide) => guide.topic === topic).map(({ page }) => ({ title: page.h1, text: page.description, path: page.path })),
}));

export const guidesHub: Page = {
  path: "/guides/",
  lang: "en",
  title: "SEO, Ads, CRM and Shopify Guides - Nexven SEO",
  description: "Plain English guides about costs, choosing an agency, SEO, AI search, ads, CRMs and Shopify. Each one starts with the answer and links to its sources.",
  h1: "Guides",
  crumb: "Guides",
  answer: <p>Short, plain guides for store owners, local firms and agencies. Each one starts with the answer and says when the facts were checked.</p>,
  blocks: [
    { kind: "directory", heading: "Find a guide", intro: "Pick a subject, or type what you want to know.", filter: "Search the guides", cards: { unit: ["guide", "guides"], extra: toolsCard }, groups },
    {
      kind: "prose",
      heading: "How we make our guides",
      id: "how",
      body: (
        <>
          <ul>
            <li>The answer comes first, and the details follow.</li>
            <li>Rules, prices and survey numbers link to their source. A guide without sources is our own advice, and it says so.</li>
            <li>Numbers in our examples show how a sum works. They are invented and are not client results.</li>
            <li>If we have not tested something, we say so.</li>
            <li>The date shows when we last checked the facts.</li>
            <li>&ldquo;Reviewed by&rdquo; means that the named person read the full text.</li>
          </ul>
          <Claim id="guidesDraftedWithAi">
            <p>We use AI tools to help with research and first drafts. A person reads each guide before it goes live.</p>
          </Claim>
          <p>
            Did you find a mistake? <a href="/contact/">Tell us</a>, and we correct the page and its date.
          </p>
          <p>
            Have a question we should answer? <a href="/contact/">Send it to us</a>. Want to do it yourself? Try the <a href="/tools/">free tools</a>.
          </p>
        </>
      ),
    },
  ],
};
