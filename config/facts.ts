/**
 * Everything here has to come from Faizan.
 *
 * null or false means "not supplied yet". The preview then shows a "To confirm" note,
 * and the production site leaves the item out. `npm run launch-check` lists what is missing.
 */

import type { AddedServiceId } from "../lib/forms";

export type Currency = "usd" | "gbp";
export type ServiceId = "shopify-seo" | "white-label" | "audit" | "ai-search" | "product-upload";

interface Contact {
  /** Digits only with country code, for example "447700900000". */
  whatsapp: string | null;
  phone: string | null;
  email: string | null;
  bookingUrl: string | null;
}

export const contact: Contact = { whatsapp: null, phone: null, email: null, bookingUrl: null };

interface Business {
  /** Faizan confirmed the name and role on 2 January 2027. It matches the LinkedIn profile. */
  publicName: string | null;
  publicRole: string | null;
  /** Two or three true sentences: what this person has done and since when. */
  publicBio: string | null;
  /** This person's own profiles, such as LinkedIn. Company pages go in socialProfiles. */
  publicProfiles: { label: string; url: string }[];
  city: string | null;
  country: { name: string; code: string };
  registeredName: string | null;
  /** Real profile addresses only, never a network's home page. */
  socialProfiles: { label: string; url: string }[];
  privacyAndTermsReviewed: boolean;
}

export const business: Business = {
  publicName: "Faizan Muhammad",
  publicRole: "Founder and CEO",
  publicBio: null,
  publicProfiles: [{ label: "Faizan Muhammad on LinkedIn", url: "https://www.linkedin.com/in/faizan-muhammad-b214a0362/" }],
  city: "Islamabad",
  country: { name: "Pakistan", code: "PK" },
  registeredName: null,
  socialProfiles: [{ label: "Instagram", url: "https://www.instagram.com/nexvenseo" }],
  privacyAndTermsReviewed: false,
};

/** Only people who agreed to be shown. */
export const team: { name: string; role: string; photo?: string; linkedin?: string }[] = [];

/**
 * Brands Faizan worked on, and the work, from his messages of 2 January 2027.
 * The work came through other companies, so never call them clients of this agency.
 * The name is written the way the company writes it. No results or dates, because he gave none.
 * Set confirmed to true once he has said that the brand may be named.
 * `open` is one more question to settle before that.
 */
export const brands: { name: string; trade: string; work: { label: string; path?: string }[]; open?: string; confirmed: boolean }[] = [
  { name: "Arhaus", trade: "Furniture", work: [{ label: "Website updates" }], confirmed: false },
  { name: "LINLEY", trade: "Furniture", work: [{ label: "Meta ads", path: "/services/facebook-instagram-ads/" }], confirmed: false },
  {
    name: "NY Roofing",
    trade: "Roofing, Brooklyn",
    work: [
      { label: "Website build", path: "/services/web-development/" },
      { label: "Local SEO", path: "/services/local-seo/" },
    ],
    confirmed: false,
  },
  {
    name: "Rivera Construction LLC",
    trade: "Roofing, Washington State",
    work: [
      { label: "Google Business Profile", path: "/services/google-business-profile-optimization/" },
      { label: "Google Ads", path: "/services/google-ads-management/" },
    ],
    confirmed: false,
  },
  {
    name: "Signature Nails",
    trade: "Nail salon, Texas",
    work: [
      { label: "Website work", path: "/services/web-development/" },
      { label: "Local SEO", path: "/services/local-seo/" },
    ],
    open: "the site footer says “Designed by ZOTA”, so what was your part?",
    confirmed: false,
  },
];

interface Service {
  name: string;
  /** True once Faizan confirms the team can deliver this page's scope and timeline today. */
  deliverable: boolean;
  /** True once Faizan confirms the prices below. */
  priceConfirmed: boolean;
  usd: number;
  gbp: number;
  from: boolean;
  unit: string;
  covers: string;
}

/** Amounts are the suggestions from the "Service Prices" sheet. They are not confirmed. */
export const services: Record<ServiceId, Service> = {
  "shopify-seo": {
    name: "Shopify and e-commerce SEO",
    deliverable: true,
    priceConfirmed: false,
    usd: 900,
    gbp: 700,
    from: true,
    unit: "a month",
    covers: "Technical fixes, collection pages, product pages and one monthly report",
  },
  "white-label": {
    name: "White label SEO",
    deliverable: true,
    priceConfirmed: false,
    usd: 350,
    gbp: 280,
    from: true,
    unit: "a month per site",
    covers: "SEO work and reports under your agency's name",
  },
  audit: {
    name: "SEO audit",
    deliverable: true,
    priceConfirmed: false,
    usd: 450,
    gbp: 350,
    from: false,
    unit: "one time",
    covers: "A ranked fix list your developer can use. The fee comes off month one if you continue",
  },
  "ai-search": {
    name: "Answer engine optimization",
    deliverable: true,
    priceConfirmed: false,
    usd: 400,
    gbp: 320,
    from: false,
    unit: "a month",
    covers: "Question tracking, answer pages and a plan for mentions on other sites",
  },
  "product-upload": {
    name: "Shopify product upload",
    deliverable: true,
    priceConfirmed: false,
    usd: 60,
    gbp: 50,
    from: false,
    unit: "per 100 simple products",
    covers: "Names, prices, stock, options and images, checked before import",
  },
};

/** Faizan set this on 1 January 2027. The privacy policy states it, and lib/store.ts deletes older messages. */
export const leadRetentionMonths = 12;

/** Answers that are null need a real value from Faizan. */
export const answers = {
  usCallHours: null as string | null,
  ukCallHours: null as string | null,
  noticePeriod: null as string | null,
  vat: null as string | null,
  auditWorkingDays: null as string | null,
  whiteLabelTurnaround: null as string | null,
  nda: null as string | null,
  seoTitlesAddOn: null as string | null,
  supplierDataPrivacy: null as string | null,
  accountLead: null as string | null,
  leadRetention: `${leadRetentionMonths} months` as string | null,
  technicalPlatforms: null as string | null,
  emailTools: null as string | null,
  buildsNewStores: null as string | null,
  fixDays: null as string | null,
  unusedHours: null as string | null,
  maintenanceReply: null as string | null,
  maintenanceNotice: null as string | null,
  ppcMinimum: null as string | null,
  socialPosts: null as string | null,
  socialVideos: null as string | null,
  ecommercePlatforms: null as string | null,
  otherAdPlatforms: null as string | null,
};

/** Answers that only matter once the service is live. */
export const answerService: Partial<Record<AnswerId, AddedServiceId>> = {
  technicalPlatforms: "technical-seo",
  emailTools: "email-marketing",
  buildsNewStores: "shopify-development",
  fixDays: "shopify-development",
  unusedHours: "website-maintenance",
  maintenanceReply: "website-maintenance",
  maintenanceNotice: "website-maintenance",
  ppcMinimum: "white-label-ppc",
  socialPosts: "social-media",
  socialVideos: "social-media",
  ecommercePlatforms: "ecommerce-seo",
};

export const answerLabels: Record<keyof typeof answers, string> = {
  usCallHours: "call hours in US Eastern Time",
  ukCallHours: "call hours in UK time",
  noticePeriod: "notice period and handover when a client cancels",
  vat: "VAT answer for UK clients, checked with an accountant",
  auditWorkingDays: "real number of working days for an audit",
  whiteLabelTurnaround: "real turnaround days for an audit, an article and a report",
  nda: "whether you will sign an NDA",
  seoTitlesAddOn: "extra price per 100 products for SEO titles",
  supplierDataPrivacy: "who can open a client's product file and when it is deleted",
  accountLead: "name and role of the person who runs client accounts",
  leadRetention: "how long form messages are kept",
  technicalPlatforms: "platforms you fix (your report suggests Shopify, WordPress and Next.js)",
  emailTools: "email tools besides Klaviyo (your report suggests Mailchimp, Omnisend and Shopify Email)",
  buildsNewStores: "whether you build new Shopify stores",
  fixDays: "days of free fixes after launch (your report suggests 14)",
  unusedHours: "whether unused maintenance hours roll over",
  maintenanceReply: "maintenance reply time, with hours and time zone",
  maintenanceNotice: "notice period for maintenance",
  ppcMinimum: "minimum number of white label ad accounts",
  socialPosts: "posts a month (your report suggests 12)",
  socialVideos: "short videos a month (your report suggests 4)",
  ecommercePlatforms: "store platforms you work on (your report suggests WooCommerce, Magento and BigCommerce)",
  otherAdPlatforms: "which of YouTube, LinkedIn, Pinterest, TikTok and Microsoft ads you can run",
};

/** Promises the draft copy makes. Set to true only if it is what really happens. */
export const claims = {
  repliesInOneBusinessDay: false,
  repliesWithVideo: false,
  editsThemeOurselves: false,
  neverContactsAgencyClients: false,
  teamInPakistan: false,
  clientOwnsAccounts: false,
  monthlyReportContents: false,
  auditDeliverables: false,
  fixesQuotedSeparately: false,
  sampleBatchFirst: false,
  specialistPerSkill: false,
  founderStory: false,
  ownSiteAuditPublic: false,
  guidesDraftedWithAi: false,
};

export const claimLabels: Record<keyof typeof claims, string> = {
  repliesInOneBusinessDay: "you reply within one business day",
  repliesWithVideo: "you reply to a free review with a short video",
  editsThemeOurselves: "your team makes the theme changes",
  neverContactsAgencyClients: "you never contact an agency's client",
  teamInPakistan: "the team is in Pakistan and says so",
  clientOwnsAccounts: "clients own the site, accounts and data",
  monthlyReportContents: "what the monthly report contains",
  auditDeliverables: "what the audit delivers",
  fixesQuotedSeparately: "audit fixes are a separate quote",
  sampleBatchFirst: "a sample batch and a second-person check on every upload",
  specialistPerSkill: "a specialist looks after each service",
  founderStory: "the short About story",
  ownSiteAuditPublic: "publishing the audit of your own old site",
  guidesDraftedWithAi: "telling readers that AI helps to draft the guides and a person reads each one",
};

export type AnswerId = keyof typeof answers;
export type ClaimId = keyof typeof claims;
