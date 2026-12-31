import type { Locale } from "../types";
import { addedServicePages } from "./added-services";
import { aiSearch } from "./ai-search";
import { audit } from "./audit";
import { about, contactPage, pricing, privacy, terms, work } from "./company";
import { articles, guidesHub } from "./guides";
import { home } from "./home";
import { productUpload } from "./product-upload";
import { shopifySeo } from "./shopify-seo";
import { tools, toolsHub } from "./tools";
import { ui } from "./ui";
import { ukShopifySeo } from "./uk-shopify-seo";
import { whiteLabel } from "./white-label";

export const en: Locale = {
  ui,
  pages: [
    home,
    shopifySeo,
    ukShopifySeo,
    whiteLabel,
    audit,
    aiSearch,
    productUpload,
    ...addedServicePages,
    pricing,
    work,
    about,
    contactPage,
    guidesHub,
    ...articles,
    toolsHub,
    ...tools,
    privacy,
    terms,
  ],
};
