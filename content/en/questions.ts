import { priceIsVisible, priceLabel } from "@/lib/prices";
import type { Currency, ServiceId } from "@/config/facts";
import type { Question } from "../types";

const price = (id: ServiceId, currency: Currency) => {
  const label = priceLabel(id, currency);
  return label.charAt(0).toLowerCase() + label.slice(1);
};

/** Uses the price when it may be shown, and a true sentence without a number when it may not. */
const costs = (id: ServiceId, currency: Currency, withPrice: (price: string) => string, without: string) =>
  priceIsVisible(id) ? withPrice(price(id, currency)) : without;

/** Questions from the "Buyer Questions" and "Local Questions" sheets. */
export const questions = {
  shopifyCostUs: {
    q: "How much does Shopify SEO cost?",
    a: costs(
      "shopify-seo",
      "usd",
      (value) => `Our monthly work is priced ${value}. Bigger stores cost more because there are more products and filters to fix. You see the full price before you sign.`,
      "It depends on the size of the store. Bigger stores have more products and filters to fix. You see the full price before you sign.",
    ),
  },
  usHours: {
    q: "Do you work in US time zones?",
    a: { needs: "usCallHours", text: (value) => `Yes. We answer between ${value} Eastern Time, and calls are booked in your time zone.` },
  },
  shopifyIncluded: {
    q: "What is included in your Shopify SEO services?",
    a: "Technical fixes, collection pages, product pages, guide content and a monthly report. The table on this page lists what is in and what is out.",
  },
  shopifyTime: {
    q: "How long does Shopify SEO take?",
    a: "Technical fixes can show in search within weeks. Sales growth usually takes months, and it depends on how strong your competitors are. Nobody can give you a date for a position.",
  },
  shopifyWhoEdits: {
    q: "Who makes the changes, you or our developer?",
    a: "We make the theme changes ourselves, on a copy of your theme, and you approve the copy before it goes live. If you prefer to use your own developer, we write the instructions instead.",
    claim: "editsThemeOurselves",
  },
  migration: {
    q: "Can you fix rankings lost after a Shopify migration?",
    a: "Often, if the old pages were not redirected. We compare the old and new addresses first. We make no promise before that check.",
  },
  shopifyGood: {
    q: "Is Shopify good for SEO?",
    a: "Yes, for most stores. The basics work well. Filter pages, repeated product addresses and slow apps are the usual problems, and there is a fix for each.",
  },
  guarantee: {
    q: "Can you guarantee first page rankings?",
    a: "No. Nobody controls Google. What we commit to is the work, the reporting and honest advice.",
  },
  whatAgencyDoes: {
    q: "What does a Shopify SEO agency do?",
    a: "It fixes how Google reads your store, improves collection and product pages, and earns mentions on other sites so more buyers find you.",
  },
  vat: { q: "Do you charge VAT?", a: { needs: "vat", text: (value) => value } },
  shopifyOwnSeo: {
    q: "Does Shopify offer SEO services?",
    a: "Shopify gives you basic SEO settings, and its partners sell services. Shopify does not run ongoing SEO for your store.",
  },
  bestApp: {
    q: "What is the best SEO app for Shopify?",
    a: "Most stores need one or none. Theme and content fixes matter more than apps. Our guide to Shopify SEO apps explains when one is worth paying for.",
  },
  ukHours: {
    q: "Can we have calls in UK working hours?",
    a: { needs: "ukCallHours", text: (value) => `Yes. Calls run between ${value} UK time.` },
  },
  aeoWhat: {
    q: "What is answer engine optimization?",
    a: "It means making your content easy for AI answers and Google to understand, trust and quote. In the UK it is spelled answer engine optimisation. The work is the same.",
  },
  geoWhat: {
    q: "What is generative engine optimization?",
    a: "It is work that helps AI tools such as ChatGPT, Gemini and Perplexity mention your brand. It overlaps heavily with good SEO.",
  },
  seoAeoGeo: {
    q: "What is the difference between SEO, AEO and GEO?",
    a: "SEO wins links in search results. AEO wins direct answers. GEO wins mentions in AI replies. The base work is the same for all three.",
  },
  whyCompetitor: {
    q: "Why does ChatGPT recommend my competitor and not me?",
    a: "Usually because other sites mention them more, or because your pages do not answer the question clearly.",
  },
  aiGuarantee: {
    q: "Can you guarantee my brand is number one in ChatGPT?",
    a: "No. Answers change by person and by day. We track how often you are named and show you the record.",
  },
  aeoCost: {
    q: "How much do AEO services cost?",
    a: costs(
      "ai-search",
      "usd",
      (value) => `Ours cost ${value}. That covers question tracking, answer pages and a plan for mentions on other sites.`,
      "It depends on how many questions we track and how many pages need work. You get the price in writing before we start.",
    ),
  },
  seoDead: {
    q: "Is SEO dead because of AI?",
    a: "No. AI answers still pull from pages that search engines can find. The goal now includes being quoted, as well as being clicked.",
  },
  auditWhat: {
    q: "What is an SEO audit?",
    a: "A check of what stops your site from ranking, with the fixes listed in order of value.",
  },
  auditCost: {
    q: "How much is an SEO audit?",
    a: costs(
      "audit",
      "usd",
      (value) => `Ours costs ${value}, for one site. If you continue with monthly work, the fee comes off month one.`,
      "We charge one fixed price for one site. You get it in writing before we start.",
    ),
  },
  auditDeliverables: {
    q: "What do I get in the audit?",
    a: "A ranked fix list, screenshots, a call to go through it, and a sheet your developer can work from.",
    claim: "auditDeliverables",
  },
  auditTime: {
    q: "How long does an SEO audit take?",
    a: { needs: "auditWorkingDays", text: (value) => `${value} working days from the day we have access.` },
  },
  auditFix: {
    q: "Do you fix the problems too?",
    a: "Yes, as a separate quote. Your own developer can also use the fix list without us.",
    claim: "fixesQuotedSeparately",
  },
  auditAccess: {
    q: "What access do you need?",
    a: "View access to Search Console and Analytics. If we check the theme of a Shopify store, we also need a collaborator account.",
  },
  auditOften: {
    q: "How often should you do an SEO audit?",
    a: "Do a full audit once a year and a light check every quarter. Always do one after a redesign or a move to a new platform.",
  },
  whiteLabelWhat: { q: "What is white label SEO?", a: "We do the SEO work and you put your brand on it. Your client deals with you." },
  contactClient: {
    q: "Will you contact my client?",
    a: "Never, unless you ask us to. We put that in the contract.",
    claim: "neverContactsAgencyClients",
  },
  whiteLabelCost: {
    q: "What do white label prices start at?",
    a: costs(
      "white-label",
      "usd",
      (value) => `They start ${value}. Tell us how many sites you look after and we send prices for that number.`,
      "It depends on the number of sites and the work on each one. Tell us both and we send you partner prices.",
    ),
  },
  whiteLabelWorth: {
    q: "Is white label SEO worth it for a small agency?",
    a: "It is, if your margin covers checking the work and talking to the client. Test it with one client first.",
  },
  whiteLabelSpeed: {
    q: "How fast do you deliver?",
    a: { needs: "whiteLabelTurnaround", text: (value) => value },
  },
  nda: { q: "Will you sign an NDA?", a: { needs: "nda", text: (value) => value } },
  report: {
    q: "What will you report each month?",
    a: "The work done, Search Console clicks, leads or sales, AI mentions and the next steps.",
    claim: "monthlyReportContents",
  },
  uploadCost: {
    q: "How much does Shopify product upload cost?",
    a: costs(
      "product-upload",
      "usd",
      (value) => `We charge ${value.replace("per 100 simple products", "for every 100 simple products")}. Products with many options take longer, so we quote those after we see the file.`,
      "It depends on the number of products and options. We quote after we see a sample file.",
    ),
  },
  uploadErrors: {
    q: "How do you prevent product upload errors?",
    a: "We upload a small sample batch first. A second person checks it. The full import starts after you approve the sample.",
    claim: "sampleBatchFirst",
  },
  uploadTitles: {
    q: "Can you write SEO titles while uploading?",
    a: { needs: "seoTitlesAddOn", text: (value) => `Yes. It costs ${value} extra per 100 products.` },
  },
  uploadFile: {
    q: "What file do you need from us?",
    a: "A sheet with names, prices, stock, options and image links. We send you a template.",
  },
  uploadPrivacy: {
    q: "Is our supplier data kept private?",
    a: { needs: "supplierDataPrivacy", text: (value) => value },
  },
  seoCost: {
    q: "How much does SEO cost?",
    a: costs(
      "shopify-seo",
      "usd",
      (value) => `Monthly SEO for a store is priced ${value}. An audit is a smaller first step at one fixed price. All prices are on the pricing page.`,
      "It depends on the size of the site and how strong your competitors are. An audit at one fixed price is the smallest first step.",
    ),
  },
  teamPlace: {
    q: "Where is your team based?",
    a: "Pakistan. We work remotely, with hours that overlap with yours.",
    claim: "teamInPakistan",
  },
  whoWorks: {
    q: "Who will work on my account?",
    a: { needs: "accountLead", text: (value) => value },
  },
  adsAndLeads: {
    q: "Can you run paid ads and lead generation together?",
    a: "Yes. Google Search ads reach people who are ready to buy. Meta ads on Facebook and Instagram build interest. Landing pages and follow-up turn both into enquiries.",
  },
  automation: {
    q: "What does AI automation for a business look like?",
    a: "Repeat work done by tools such as n8n, Make, Zapier and AI agents. They can sort new enquiries, update your CRM, send SMS or WhatsApp alerts, copy data between sheets and build reports.",
  },
  remoteStaff: {
    q: "How do virtual assistants and calling agents work?",
    a: "We provide trained remote staff and manage them for you. Assistants handle your email and calendar. Calling agents dial leads or answer your support line. You get a daily report.",
  },
  specialists: {
    q: "How does your team cover so many skills?",
    a: "The work is split by skill: search, paid ads, websites and automation, content, assistants, and calling and data. A specialist looks after each part.",
    claim: "specialistPerSkill",
  },
  ownership: {
    q: "Who owns the website, ad accounts and data?",
    a: "You do. Everything is in your name.",
    claim: "clientOwnsAccounts",
  },
  cancel: { q: "What happens if I cancel?", a: { needs: "noticePeriod", text: (value) => value } },
} as const satisfies Record<string, Question>;
