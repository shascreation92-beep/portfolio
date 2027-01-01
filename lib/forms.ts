/** Field rules shared by the form on the page and the check on the server. */

export interface FieldRule {
  name: string;
  type: "text" | "email" | "url" | "textarea" | "select";
  required: boolean;
  max: number;
  options?: readonly string[];
}

const name: FieldRule = { name: "name", type: "text", required: true, max: 100 };
const email: FieldRule = { name: "email", type: "email", required: true, max: 200 };
const url: FieldRule = { name: "url", type: "url", required: true, max: 300 };
const optionalMessage: FieldRule = { name: "message", type: "textarea", required: false, max: 3000 };
const requiredMessage: FieldRule = { ...optionalMessage, required: true };

/** Services whose text is in content/en/more-services.ts. */
export const moreServiceIds = [
  "seo-services",
  "seo-content",
  "geo",
  "digital-pr",
  "web-development",
  "lead-follow-up",
  "missed-call",
  "crm-setup",
  "custom-crm",
  "ghl-assistant",
  "virtual-assistants",
  "customer-support",
  "insurance-seo",
  "mortgage-seo",
  "insurance-assistant",
  "insurance-appointments",
] as const;

export type MoreServiceId = (typeof moreServiceIds)[number];

export const addedServiceIds = [
  "shopify-migration",
  "technical-seo",
  "email-marketing",
  "ecommerce-cro",
  "shopify-development",
  "website-maintenance",
  "ai-chatbots",
  "white-label-ppc",
  "social-media",
  "ecommerce-seo",
  "seo-migration",
  "international-seo",
  "b2b-saas-seo",
  "ai-agents",
  "website-redesign",
  "google-shopping",
  "local-seo",
  "google-business-profile",
  "google-ads",
  "meta-ads",
  "lead-generation",
  "automation",
  ...moreServiceIds,
] as const;

export type AddedServiceId = (typeof addedServiceIds)[number];

export const planOptions = ["shopify-seo", "white-label", "audit", "ai-search", "product-upload", "ads", "web", "content", "assistants", "calling", ...addedServiceIds, "not-sure"] as const;

export const forms = {
  "site-review": [name, email, url, optionalMessage],
  "store-review": [name, email, url, optionalMessage],
  "uk-store-review": [name, email, url, optionalMessage],
  "partner-prices": [name, email, url, { name: "clients", type: "text", required: false, max: 100 }, optionalMessage],
  audit: [name, email, url, { name: "platform", type: "text", required: false, max: 100 }, optionalMessage],
  "ai-visibility": [name, email, url, { name: "questions", type: "textarea", required: true, max: 2000 }],
  "sample-file": [
    name,
    email,
    { name: "fileUrl", type: "url", required: true, max: 500 },
    { name: "productCount", type: "text", required: true, max: 50 },
    optionalMessage,
  ],
  plan: [name, email, { name: "plan", type: "select", required: true, max: 40, options: planOptions }, url, optionalMessage],
  quote: [name, email, { name: "plan", type: "select", required: true, max: 40, options: planOptions }, { ...url, required: false }, optionalMessage],
  call: [name, email, { name: "callTime", type: "text", required: true, max: 150 }, { ...url, required: false }, optionalMessage],
  contact: [
    name,
    email,
    { name: "plan", type: "select", required: false, max: 40, options: planOptions },
    { ...url, required: false },
    requiredMessage,
  ],
} as const satisfies Record<string, readonly FieldRule[]>;

export type FormId = keyof typeof forms;

export const isFormId = (value: string): value is FormId => Object.hasOwn(forms, value);

/** Hidden field. People never see it, so any value means a bot filled it in. */
export const trapField = "company_fax";
export const startedField = "started_at";

const emailPattern = /^[^\s@<>"',;:]+@[^\s@<>"',;:]+\.[a-z]{2,}$/i;

export function isEmail(value: string) {
  return value.length <= 200 && emailPattern.test(value);
}

/** Accepts "store.com" as well as a full address, and returns the full address. */
export function normaliseUrl(value: string): string | null {
  try {
    const url = new URL(/^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`);
    const isWeb = url.protocol === "https:" || url.protocol === "http:";
    return isWeb && /\.[a-z0-9-]{2,}$/i.test(url.hostname) && !url.username ? url.href : null;
  } catch {
    return null;
  }
}
