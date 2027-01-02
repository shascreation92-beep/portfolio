import type { Page } from "../types";
import { catalog, mainServices, serviceGroups } from "./catalog";
import { toolsCard } from "./tools";
import { countryTexts, industryTexts, type TextPage } from "./texts";

const slug = (title: string) => title.toLowerCase().replaceAll(" ", "-");

export const allServices: Page = {
  path: "/services/",
  lang: "en",
  title: "All Services: SEO, Ads, Websites and AI - Nexven SEO",
  description: "Every Nexven SEO service on one page: SEO, AI search, ads, email, Shopify, websites, CRM, follow-up, virtual assistants and white label work.",
  h1: "All services",
  crumb: "Services",
  answer: (
    <p>
      Every service we offer, in groups. Most clients need one or two of them. If you are not sure which, tell us the problem and we say what we would do
      first.
    </p>
  ),
  form: "quote",
  secondLink: { label: "See prices", path: "/pricing/" },
  blocks: [
    { kind: "services", heading: "Our main services", ids: mainServices },
    {
      kind: "directory",
      heading: "Find any service",
      intro: "Pick a group, or type what you need.",
      filter: "Search the services",
      cards: { unit: ["service", "services"], extra: toolsCard },
      groups: serviceGroups.map(({ title, icon, text }) => ({
        id: slug(title),
        title,
        icon,
        text,
        items: Object.values(catalog)
          .filter((service) => service.column === title)
          .map(({ name, line, path }) => ({ title: name, text: line, path })),
      })),
    },
    { kind: "problems", heading: "Not sure what you need?", intro: "Pick the line that sounds like you." },
    {
      kind: "related",
      heading: "More about how we work",
      paths: [
        { label: "Our team's skills and tools", path: "/about/#services" },
        { label: "Prices", path: "/pricing/" },
        { label: "Industries", path: "/industries/" },
        { label: "Countries", path: "/locations/" },
        { label: "Free tools", path: "/tools/" },
      ],
    },
  ],
};

const list = (pages: TextPage[]) => pages.map((page) => ({ title: page.h1, text: page.description, path: page.path }));

export const industriesHub: Page = {
  path: "/industries/",
  lang: "en",
  title: "Marketing by Industry: Who We Work For - Nexven SEO",
  description: "How SEO, ads and follow-up differ for dentists, law firms, home services, real estate, insurance, mortgage and online stores.",
  h1: "Marketing by industry",
  crumb: "Industries",
  answer: <p>Each trade has its own searches, rules and way of deciding. These pages say what we would do first for yours, and which rules to check before you advertise.</p>,
  form: "site-review",
  blocks: [
    {
      kind: "directory",
      heading: "Pick your industry",
      filter: "Search the industries",
      groups: [
        { id: "local", title: "Local firms", items: list(industryTexts.filter((page) => !page.path.startsWith("/insurance/") && !page.path.startsWith("/mortgage/") && !page.path.includes("store"))) },
        { id: "finance", title: "Insurance and mortgage", items: list(industryTexts.filter((page) => page.path === "/insurance/" || page.path === "/mortgage/")) },
        { id: "stores", title: "Online stores", items: list(industryTexts.filter((page) => page.path.includes("store"))) },
      ],
    },
    {
      kind: "related",
      heading: "Your trade is not here?",
      paths: [
        { label: "Local SEO", path: "/services/local-seo/" },
        { label: "Lead generation", path: "/services/lead-generation/" },
        { label: "Ask us", path: "/contact/" },
      ],
    },
  ],
};

export const locationsHub: Page = {
  path: "/locations/",
  lang: "en",
  title: "Countries We Work With - Nexven SEO",
  description: "SEO for stores and firms in the USA, UK, Canada, Australia, Singapore and the UAE. We work remotely and have no local offices there.",
  h1: "Countries we work with",
  crumb: "Countries",
  answer: <p>We work remotely, in English. We have no office in these countries and do not pretend to. Each page covers what is different there: search habits, tax on prices and language.</p>,
  form: "site-review",
  blocks: [
    {
      kind: "directory",
      heading: "Pick a country",
      filter: "Search the countries",
      groups: [
        {
          id: "countries",
          title: "Countries",
          items: [
            { title: "Shopify SEO in the USA", text: "Our main market. Prices in dollars.", path: "/services/shopify-seo/" },
            { title: "Shopify SEO in the UK", text: "Prices in pounds, and pages written for UK shoppers.", path: "/uk/shopify-seo-agency/" },
            ...list(countryTexts),
          ],
        },
      ],
    },
  ],
};
