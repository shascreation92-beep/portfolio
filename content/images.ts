import type { StaticImageData } from "next/image";
import about from "@/images/about.webp";
import aiAgents from "@/images/ai-agents.webp";
import aiAutomation from "@/images/ai-automation.webp";
import aiChatbot from "@/images/ai-chatbot.webp";
import aiSearch from "@/images/ai-search.webp";
import b2bSaasSeo from "@/images/b2b-saas-seo.webp";
import contact from "@/images/contact.webp";
import ecommerceCro from "@/images/ecommerce-cro.webp";
import ecommerceSeo from "@/images/ecommerce-seo.webp";
import emailMarketing from "@/images/email-marketing.webp";
import facebookInstagramAds from "@/images/facebook-instagram-ads.webp";
import googleAds from "@/images/google-ads.webp";
import googleBusinessProfile from "@/images/google-business-profile.webp";
import googleShopping from "@/images/google-shopping.webp";
import guideAdsVsSeo from "@/images/guide-ads-vs-seo.webp";
import guideChooseSeoAgency from "@/images/guide-choose-seo-agency.webp";
import guideGoogleAdsPricing from "@/images/guide-google-ads-pricing.webp";
import guideGoogleMaps from "@/images/guide-google-maps.webp";
import guideLocalSeoPricing from "@/images/guide-local-seo-pricing.webp";
import guideSeoPricing from "@/images/guide-seo-pricing.webp";
import guideShopifyApps from "@/images/guide-shopify-apps.webp";
import guideShopifyGoodForSeo from "@/images/guide-shopify-good-for-seo.webp";
import guideShopifySeoChecklist from "@/images/guide-shopify-seo-checklist.webp";
import guides from "@/images/guides.webp";
import home from "@/images/home.webp";
import internationalSeo from "@/images/international-seo.webp";
import leadGeneration from "@/images/lead-generation.webp";
import localSeo from "@/images/local-seo.webp";
import pricing from "@/images/pricing.webp";
import productUpload from "@/images/product-upload.webp";
import seoAudit from "@/images/seo-audit.webp";
import seoMigration from "@/images/seo-migration.webp";
import shopifyDevelopment from "@/images/shopify-development.webp";
import shopifyMigration from "@/images/shopify-migration.webp";
import shopifySeo from "@/images/shopify-seo.webp";
import socialMedia from "@/images/social-media.webp";
import technicalSeo from "@/images/technical-seo.webp";
import toolLeadCalculator from "@/images/tool-lead-calculator.webp";
import toolProfileAudit from "@/images/tool-profile-audit.webp";
import toolSeoChecker from "@/images/tool-seo-checker.webp";
import tools from "@/images/tools.webp";
import ukShopifySeo from "@/images/uk-shopify-seo.webp";
import websiteMaintenance from "@/images/website-maintenance.webp";
import websiteRedesign from "@/images/website-redesign.webp";
import whiteLabelPpc from "@/images/white-label-ppc.webp";
import whiteLabelSeo from "@/images/white-label-seo.webp";
import work from "@/images/work.webp";

export interface PageImage {
  file: StaticImageData;
  /** What the picture shows, for people who cannot see it. */
  alt: string;
  /** Demo pictures carry a label in the preview. Remove this line when a real picture takes its place. */
  demo?: true;
}

/** One picture for each page. Cards that link to the page show the same one. */
export const images: Record<string, PageImage> = {
  "/": { file: home, alt: "A store page, a search result and a short fix list", demo: true },
  "/services/shopify-seo/": { file: shopifySeo, alt: "A Shopify collection page next to a search result for it", demo: true },
  "/uk/shopify-seo-agency/": { file: ukShopifySeo, alt: "A UK store page with prices in pounds next to a search result", demo: true },
  "/services/white-label-seo/": { file: whiteLabelSeo, alt: "A monthly report with room for your logo, and who talks to whom", demo: true },
  "/services/seo-audit/": { file: seoAudit, alt: "A fix list sorted by importance, with one finding explained", demo: true },
  "/services/ai-search-optimization/": { file: aiSearch, alt: "An AI answer that names its sources, and the questions we track", demo: true },
  "/services/shopify-product-upload/": { file: productUpload, alt: "A product sheet turned into store products", demo: true },
  "/services/shopify-migration/": { file: shopifyMigration, alt: "An old store moved to a new one, with old addresses redirected", demo: true },
  "/services/technical-seo/": { file: technicalSeo, alt: "Page code next to a list of technical checks", demo: true },
  "/services/ecommerce-email-marketing/": { file: emailMarketing, alt: "A reminder email and the steps that lead to it", demo: true },
  "/services/ecommerce-cro/": { file: ecommerceCro, alt: "Two versions of a product page, side by side", demo: true },
  "/services/shopify-development/": { file: shopifyDevelopment, alt: "A theme editor with one section selected, and its code", demo: true },
  "/services/website-maintenance/": { file: websiteMaintenance, alt: "A calendar with weekly check days and a list of monthly checks", demo: true },
  "/services/ai-chatbot-development/": { file: aiChatbot, alt: "A shop chat on a phone, and how an answer is made", demo: true },
  "/services/white-label-ppc/": { file: whiteLabelPpc, alt: "An ads report with room for your logo, next to an example ad", demo: true },
  "/services/social-media-management/": { file: socialMedia, alt: "A post plan next to a post on a phone", demo: true },
  "/services/ecommerce-seo/": { file: ecommerceSeo, alt: "A category tree next to the store page it leads to", demo: true },
  "/services/seo-migration/": { file: seoMigration, alt: "Old addresses matched to new ones, with a launch checklist", demo: true },
  "/services/international-seo/": { file: internationalSeo, alt: "A globe with page versions in four languages", demo: true },
  "/services/b2b-saas-seo/": { file: b2bSaasSeo, alt: "A comparison page with a form to book a demo", demo: true },
  "/services/ai-agent-development/": { file: aiAgents, alt: "An agent that drafts price changes and waits for approval", demo: true },
  "/services/website-redesign/": { file: websiteRedesign, alt: "A page plan next to the finished page", demo: true },
  "/services/google-shopping-ads/": { file: googleShopping, alt: "Shopping results, with checks for the product feed and campaigns", demo: true },
  "/services/local-seo/": { file: localSeo, alt: "A map with pins next to a list of local firms", demo: true },
  "/services/google-business-profile-optimization/": { file: googleBusinessProfile, alt: "A business profile next to a list of checks", demo: true },
  "/services/google-ads-management/": { file: googleAds, alt: "A search ad next to a list of blocked words", demo: true },
  "/services/facebook-instagram-ads/": { file: facebookInstagramAds, alt: "An ad on a phone, with two test pictures and three audiences", demo: true },
  "/services/lead-generation/": { file: leadGeneration, alt: "A form, a call back and a booked time", demo: true },
  "/services/ai-automation/": { file: aiAutomation, alt: "A new enquiry sorted and sent to four places", demo: true },
  "/guides/is-shopify-good-for-seo/": { file: guideShopifyGoodForSeo, alt: "What Shopify has built in, and what stays your job", demo: true },
  "/guides/best-shopify-seo-apps/": { file: guideShopifyApps, alt: "Eight kinds of app, with three marked", demo: true },
  "/guides/how-to-choose-an-seo-agency/": { file: guideChooseSeoAgency, alt: "Six questions to ask, with answers from two agencies", demo: true },
  "/guides/google-ads-vs-seo/": { file: guideAdsVsSeo, alt: "Two example charts: ads that stop at once, and SEO that builds slowly", demo: true },
  "/guides/seo-pricing/": { file: guideSeoPricing, alt: "Three things that change a price, next to a quote", demo: true },
  "/guides/local-seo-pricing/": { file: guideLocalSeoPricing, alt: "A map with three locations next to a price calculator", demo: true },
  "/guides/google-ads-management-pricing/": { file: guideGoogleAdsPricing, alt: "An example split between clicks and management fees", demo: true },
  "/guides/how-to-rank-on-google-maps/": { file: guideGoogleMaps, alt: "A map with one large pin, and what you can change", demo: true },
  "/guides/shopify-seo-checklist/": { file: guideShopifySeoChecklist, alt: "A checklist of Shopify SEO jobs next to a shopping bag", demo: true },
  "/guides/": { file: guides, alt: "Three stacks of guides", demo: true },
  "/tools/": { file: tools, alt: "Three free tools and an example result", demo: true },
  "/tools/lead-generation-roi-calculator/": { file: toolLeadCalculator, alt: "A calculator next to the steps from visitor to customer", demo: true },
  "/tools/seo-checker/": { file: toolSeoChecker, alt: "An example list of fixes for one page, with a magnifying glass", demo: true },
  "/tools/google-business-profile-audit/": { file: toolProfileAudit, alt: "Yes or no questions about a business profile, next to a map", demo: true },
  "/pricing/": { file: pricing, alt: "A written quote with the work, the start date and the price", demo: true },
  "/work/": { file: work, alt: "The layout we use for a case study, with empty boxes", demo: true },
  "/about/": { file: about, alt: "A desk with a screen, a lamp, a plant and a mug", demo: true },
  "/contact/": { file: contact, alt: "An envelope with a message and a reply", demo: true },
};
