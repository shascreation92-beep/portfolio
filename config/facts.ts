/**
 * Everything here has to come from Faizan.
 *
 * null or false means "not supplied yet". The preview then shows a "To confirm" note,
 * and the production site leaves the item out. `npm run launch-check` lists what is missing.
 */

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
  publicName: string | null;
  publicRole: string | null;
  city: string | null;
  registeredName: string | null;
  /** Real profile addresses only, never a network's home page. */
  socialProfiles: { label: string; url: string }[];
  privacyAndTermsReviewed: boolean;
}

export const business: Business = {
  publicName: null,
  publicRole: null,
  city: null,
  registeredName: null,
  socialProfiles: [],
  privacyAndTermsReviewed: false,
};

/** Only people who agreed to be shown. */
export const team: { name: string; role: string; photo?: string; linkedin?: string }[] = [];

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
    deliverable: false,
    priceConfirmed: false,
    usd: 900,
    gbp: 700,
    from: true,
    unit: "a month",
    covers: "Technical fixes, collection pages, product pages and one monthly report",
  },
  "white-label": {
    name: "White label SEO",
    deliverable: false,
    priceConfirmed: false,
    usd: 350,
    gbp: 280,
    from: true,
    unit: "a month per site",
    covers: "SEO work and reports under your agency's name",
  },
  audit: {
    name: "SEO audit",
    deliverable: false,
    priceConfirmed: false,
    usd: 450,
    gbp: 350,
    from: false,
    unit: "one time",
    covers: "A ranked fix list your developer can use. The fee comes off month one if you continue",
  },
  "ai-search": {
    name: "Answer engine optimization",
    deliverable: false,
    priceConfirmed: false,
    usd: 400,
    gbp: 320,
    from: false,
    unit: "a month",
    covers: "Question tracking, answer pages and a plan for mentions on other sites",
  },
  "product-upload": {
    name: "Shopify product upload",
    deliverable: false,
    priceConfirmed: false,
    usd: 60,
    gbp: 50,
    from: false,
    unit: "per 100 simple products",
    covers: "Names, prices, stock, options and images, checked before import",
  },
};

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
  leadRetention: null as string | null,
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
};

export type AnswerId = keyof typeof answers;
export type ClaimId = keyof typeof claims;
