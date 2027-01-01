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
  /** Where a stock photo came from. Leave it out for your own picture. */
  source?: string;
}

/** One picture for each page. Cards that link to the page show the same one. */
export const images: Record<string, PageImage> = {
  "/": {
    file: home,
    alt: "An open laptop lit in blue and violet",
    source: "https://www.pexels.com/photo/open-laptop-illuminated-with-neon-lights-34803972/",
  },
  "/services/shopify-seo/": {
    file: shopifySeo,
    alt: "A hand holding a bank card over a laptop",
    source: "https://www.pexels.com/photo/online-shopping-with-credit-card-and-laptop-29205862/",
  },
  "/uk/shopify-seo-agency/": {
    file: ukShopifySeo,
    alt: "A London street in the evening with a red bus",
    source: "https://www.pexels.com/photo/central-london-street-at-night-15521503/",
  },
  "/services/white-label-seo/": {
    file: whiteLabelSeo,
    alt: "Two people shaking hands over papers on a table",
    source: "https://www.pexels.com/photo/handshake-between-two-people-9870144/",
  },
  "/services/seo-audit/": {
    file: seoAudit,
    alt: "A laptop in a dark room showing website statistics",
    source: "https://www.pexels.com/photo/close-up-shot-of-a-laptop-computer-12969403/",
  },
  "/services/ai-search-optimization/": {
    file: aiSearch,
    alt: "A hand typing on a keyboard in violet light",
    source: "https://www.pexels.com/photo/photo-of-person-typing-on-computer-keyboard-735911/",
  },
  "/services/shopify-product-upload/": {
    file: productUpload,
    alt: "A jar being photographed under studio lights",
    source: "https://www.pexels.com/photo/professional-product-photography-studio-setup-40897051/",
  },
  "/services/shopify-migration/": {
    file: shopifyMigration,
    alt: "A pile of cardboard boxes",
    source: "https://www.pexels.com/photo/cardboard-box-pile-in-warehouse-setting-36504458/",
  },
  "/services/technical-seo/": {
    file: technicalSeo,
    alt: "Program code on a dark screen",
    source: "https://www.pexels.com/photo/software-source-code-program-code-code-on-a-computer-screen-the-developer-is-working-on-program-codes-in-the-office-photo-with-source-code-16592498/",
  },
  "/services/ecommerce-email-marketing/": {
    file: emailMarketing,
    alt: "A card with the word Letter on a dark envelope",
    source: "https://www.pexels.com/photo/white-card-on-top-of-an-envelope-7430700/",
  },
  "/services/ecommerce-cro/": {
    file: ecommerceCro,
    alt: "A person paying by card on a laptop",
    source: "https://www.pexels.com/photo/a-person-buying-online-6633607/",
  },
  "/services/shopify-development/": {
    file: shopifyDevelopment,
    alt: "The HTML code of a web page in an editor",
    source: "https://www.pexels.com/photo/html-code-on-computer-screen-in-dark-mode-36571389/",
  },
  "/services/website-maintenance/": {
    file: websiteMaintenance,
    alt: "Hand tools laid out on a black surface",
    source: "https://www.pexels.com/photo/composition-of-assorted-service-instruments-on-black-surface-7238606/",
  },
  "/services/ai-chatbot-development/": {
    file: aiChatbot,
    alt: "Hands holding a phone against a teal background",
    source: "https://www.pexels.com/photo/human-hands-holding-smart-phone-9785021/",
  },
  "/services/white-label-ppc/": {
    file: whiteLabelPpc,
    alt: "Two people in suits shaking hands across a table",
    source: "https://www.pexels.com/photo/diverse-anonymous-colleagues-shaking-hands-at-table-with-coffee-and-folders-5673475/",
  },
  "/services/social-media-management/": {
    file: socialMedia,
    alt: "A person looking at a photo post on a phone in the dark",
    source: "https://www.pexels.com/photo/close-up-shot-of-a-person-browsing-the-internet-9334307/",
  },
  "/services/ecommerce-seo/": {
    file: ecommerceSeo,
    alt: "Clothes on rails in a warmly lit shop",
    source: "https://www.pexels.com/photo/elegant-fashion-store-interior-with-chic-display-35045844/",
  },
  "/services/seo-migration/": {
    file: seoMigration,
    alt: "A server with cables in blue light",
    source: "https://www.pexels.com/photo/light-on-computer-hardware-17489150/",
  },
  "/services/international-seo/": {
    file: internationalSeo,
    alt: "A globe against a dark background",
    source: "https://www.pexels.com/photo/globe-on-stand-against-black-background-6220536/",
  },
  "/services/b2b-saas-seo/": {
    file: b2bSaasSeo,
    alt: "An empty meeting room with a long table",
    source: "https://www.pexels.com/photo/an-empty-conference-room-5387614/",
  },
  "/services/ai-agent-development/": {
    file: aiAgents,
    alt: "A robot hand and a human hand reaching for each other",
    source: "https://www.pexels.com/photo/person-reaching-out-to-a-robot-8386434/",
  },
  "/services/website-redesign/": {
    file: websiteRedesign,
    alt: "A notebook with page sketches next to a phone",
    source: "https://www.pexels.com/photo/notebook-beside-the-iphone-on-table-196644/",
  },
  "/services/google-shopping-ads/": {
    file: googleShopping,
    alt: "Red and grey shopping bags on a black surface",
    source: "https://www.pexels.com/photo/paper-bags-on-black-surface-7987867/",
  },
  "/services/local-seo/": {
    file: localSeo,
    alt: "A shop door sign that says Come in, we're open",
    source: "https://www.pexels.com/photo/open-sign-of-a-store-19418844/",
  },
  "/services/google-business-profile-optimization/": {
    file: googleBusinessProfile,
    alt: "A lit cafe in a brick building with tables outside",
    source: "https://www.pexels.com/photo/cafeteria-in-a-brown-brick-building-10623540/",
  },
  "/services/google-ads-management/": {
    file: googleAds,
    alt: "Hands typing on a laptop",
    source: "https://www.pexels.com/photo/close-up-of-hands-typing-on-a-laptop-keyboard-37771535/",
  },
  "/services/facebook-instagram-ads/": {
    file: facebookInstagramAds,
    alt: "A photo post on a phone in a dark room",
    source: "https://www.pexels.com/photo/a-person-using-a-smartphone-in-a-dark-room-6943446/",
  },
  "/services/lead-generation/": {
    file: leadGeneration,
    alt: "An old black telephone on a dark table",
    source: "https://www.pexels.com/photo/vintage-rotary-phone-on-dark-table-36650036/",
  },
  "/services/ai-automation/": {
    file: aiAutomation,
    alt: "A close view of a blue circuit board",
    source: "https://www.pexels.com/photo/blue-and-silver-circuit-board-6636476/",
  },
  "/guides/is-shopify-good-for-seo/": {
    file: guideShopifyGoodForSeo,
    alt: "A hand with a blue bank card over a laptop keyboard",
    source: "https://www.pexels.com/photo/close-up-shot-of-a-person-holding-a-credit-card-15195243/",
  },
  "/guides/best-shopify-seo-apps/": {
    file: guideShopifyApps,
    alt: "App icons on a phone held in the dark",
    source: "https://www.pexels.com/photo/icons-on-smartphone-touchscreen-16345434/",
  },
  "/guides/how-to-choose-an-seo-agency/": {
    file: guideChooseSeoAgency,
    alt: "A dim meeting room with sun on the tables",
    source: "https://www.pexels.com/photo/sunlit-empty-conference-room-interior-design-29625510/",
  },
  "/guides/google-ads-vs-seo/": {
    file: guideAdsVsSeo,
    alt: "A white and a black chess knight face to face",
    source: "https://www.pexels.com/photo/two-white-and-black-chess-knights-facing-each-other-on-chess-board-839428/",
  },
  "/guides/seo-pricing/": {
    file: guideSeoPricing,
    alt: "A calculator, dollar bills, coins and a notebook",
    source: "https://www.pexels.com/photo/black-calculator-beside-coins-and-notebook-5466785/",
  },
  "/guides/local-seo-pricing/": {
    file: guideLocalSeoPricing,
    alt: "A lit shop front with an awning at night",
    source: "https://www.pexels.com/photo/charming-street-view-of-cafes-at-night-28948074/",
  },
  "/guides/google-ads-management-pricing/": {
    file: guideGoogleAdsPricing,
    alt: "A calculator on top of dollar bills",
    source: "https://www.pexels.com/photo/black-and-white-calculator-on-top-of-dollar-bills-5942527/",
  },
  "/guides/how-to-rank-on-google-maps/": {
    file: guideGoogleMaps,
    alt: "Coloured pins in a paper map",
    source: "https://www.pexels.com/photo/close-up-photo-of-assorted-color-of-push-pins-on-map-1078850/",
  },
  "/guides/shopify-seo-checklist/": {
    file: guideShopifySeoChecklist,
    alt: "A hand ticking boxes on a list in a notebook",
    source: "https://www.pexels.com/photo/hand-writing-on-notebook-with-checklist-35719571/",
  },
  "/guides/": {
    file: guides,
    alt: "Shelves full of books",
    source: "https://www.pexels.com/photo/interior-of-a-bookstore-13754032/",
  },
  "/tools/": {
    file: tools,
    alt: "Three wrenches on a dark table",
    source: "https://www.pexels.com/photo/close-up-photo-of-repair-tools-5414383/",
  },
  "/tools/lead-generation-roi-calculator/": {
    file: toolLeadCalculator,
    alt: "A calculator on a phone next to a printed bar chart",
    source: "https://www.pexels.com/photo/a-person-holding-magnifying-glass-7948068/",
  },
  "/tools/seo-checker/": {
    file: toolSeoChecker,
    alt: "A magnifying glass on a blue surface",
    source: "https://www.pexels.com/photo/close-up-photo-of-magnifying-glass-on-blue-surface-4144768/",
  },
  "/tools/google-business-profile-audit/": {
    file: toolProfileAudit,
    alt: "A phone showing a route on a city map",
    source: "https://www.pexels.com/photo/person-holding-a-phone-with-map-on-the-screen-14629408/",
  },
  "/pricing/": {
    file: pricing,
    alt: "A person signing a document",
    source: "https://www.pexels.com/photo/selective-focus-photography-of-person-signing-on-paper-261621/",
  },
  "/work/": {
    file: work,
    alt: "A notebook and a pen on a dark wooden desk",
    source: "https://www.pexels.com/photo/marketing-notebook-office-pen-97076/",
  },
  "/about/": {
    file: about,
    alt: "A desk with a laptop and a lamp in violet light",
    source: "https://www.pexels.com/photo/laptop-on-desk-in-purple-room-5948342/",
  },
  "/contact/": {
    file: contact,
    alt: "A laptop and a phone on a wooden desk",
    source: "https://www.pexels.com/photo/modern-office-workspace-with-laptop-and-smartphone-34170828/",
  },
};
