import type { IconName } from "../../components/Icon";
import type { AddedServiceId } from "../../lib/forms";
import type { Gated, Question } from "../types";
import { moreServices } from "./more-services.ts";

/**
 * Every service on the site: address, status, menu text and main keyword.
 * Services added after launch also keep their whole page here.
 *
 * "draft" shows in the preview only. The live menu, sitemap, forms and links leave it out.
 * Set a service to "live" once the team can deliver it.
 */
export type Status = "live" | "draft";

/** The groups on the page with all services. */
export const serviceGroups = [
  { title: "SEO", icon: "search", text: "Get found on Google, in your city or worldwide" },
  { title: "AI", icon: "robot", text: "Show up in AI answers and save time with AI" },
  { title: "Ads and email", icon: "megaphone", text: "Bring in buyers now and bring them back later" },
  { title: "Store and website", icon: "layout", text: "Build, move, fix or improve your site" },
  { title: "Leads and team", icon: "phone", text: "Get more inquiries and people to answer them" },
  { title: "For agencies", icon: "people", text: "We do the work, your agency keeps the client" },
  { title: "Insurance and mortgage", icon: "shield", text: "Help for agents, brokers and loan officers" },
] as const satisfies readonly { title: string; icon: IconName; text: string }[];

interface Entry {
  name: string;
  path: string;
  status: Status;
  icon: IconName;
  /** Left out for links to a section, which has no keyword of its own. */
  keyword?: string;
  /** Short line under the name, in the menu and on cards. */
  line: string;
  column?: (typeof serviceGroups)[number]["title"];
}

export interface AddedService extends Entry {
  status: Status;
  keyword: string;
  /** Shown only when priceConfirmed is true. Until then the page says "Get a quote". */
  price: string | null;
  priceConfirmed: boolean;
  priceDependsOn: string;
  /** What others charge, with its source. */
  priceContext?: PriceContext;
  title: string;
  description: string;
  h1: string;
  answer: string;
  answerMore?: Gated;
  /** Points to a page that is easy to mix up with this one. */
  instead?: { text: string; to: CatalogId };
  whoFor: string[];
  included: Gated[];
  excluded: string[];
  sections: Section[];
  steps: { title: string; text: Gated }[];
  faqs: Question[];
  related: CatalogId[];
}

interface PriceContext {
  text: string;
  source: { label: string; url: string };
}

export type Section =
  | { heading: string; intro?: string; parts: ({ title: string; text: string } | { extra: ExtraId })[] }
  | { heading: string; intro?: string; head: string[]; rows: string[][] };

const seoProjectPrices: PriceContext = {
  text: "For comparison: in a survey of 439 SEO providers, the most common price for a one-time project was $2,501 to $5,000. That is what others charge, not our price.",
  source: { label: "Ahrefs, updated August 2024", url: "https://ahrefs.com/blog/seo-pricing" },
};

/**
 * Smaller services that get a section on another page and no page of their own.
 * "draft" works the same way as above.
 */
export type ExtraId =
  | "other-ad-platforms"
  | "local-services-ads"
  | "ad-tracking"
  | "ad-creative"
  | "writing-jobs"
  | "ai-consulting"
  | "youtube-seo"
  | "website-design"
  | "wordpress-sites";

export const extras: Record<ExtraId, { status: Status; icon: IconName; title: string; text: Gated }> = {
  "other-ad-platforms": {
    status: "draft",
    icon: "megaphone",
    title: "Other ad platforms",
    text: { needs: "otherAdPlatforms", text: (value) => `Besides Google, Facebook and Instagram, we run ads on ${value}. We suggest one only when your buyers are there.` },
  },
  "local-services-ads": {
    status: "live",
    icon: "shield",
    title: "Local Services Ads",
    text: "Google's pay-per-lead ads for local trades and services. You need a public, verified Google Business Profile, and some trades need license or identity checks. We help you prepare the papers and manage the leads.",
  },
  "ad-tracking": {
    status: "live",
    icon: "chart",
    title: "Analytics and tracking",
    text: "We check that calls, forms and orders are counted once, in Google Analytics and in the ad accounts. Without that, nobody knows which ad paid for itself.",
  },
  "ad-creative": {
    status: "live",
    icon: "pen",
    title: "Ad pictures and short video",
    text: "We turn your photos and footage into ad pictures and short clips, with a few versions to compare. We do not film at your place.",
  },
  "writing-jobs": {
    status: "live",
    icon: "pen",
    title: "Blog, page, product and press release writing",
    text: "One team writes all four, so they sound like one company. We write press releases for real news. We do not send them out to collect keyword links, because Google treats that as link spam.",
  },
  "ai-consulting": {
    status: "live",
    icon: "bolt",
    title: "AI consulting",
    text: "A look at how your team works, and a short list of tasks where AI saves time, where it does not and what each would cost. You can build the list with us or with someone else.",
  },
  "youtube-seo": {
    status: "live",
    icon: "search",
    title: "YouTube SEO",
    text: "Titles, descriptions, chapters and thumbnails for videos you already have, based on what people search for on YouTube.",
  },
  "website-design": {
    status: "live",
    icon: "layout",
    title: "Website design from zero",
    text: "No old site to protect? Then we start with your buyers' questions, plan the pages and design around real text.",
  },
  "wordpress-sites": {
    status: "live",
    icon: "code",
    title: "WordPress",
    text: "We redesign and build WordPress sites with as few plugins as we can, so there is less to update and less to break.",
  },
};

const launch = {
  "shopify-seo": {
    name: "Shopify SEO",
    path: "/services/shopify-seo/",
    status: "live",
    icon: "bag",
    keyword: "shopify seo services",
    line: "Collections, products and theme fixes",
    column: "SEO",
  },
  audit: {
    name: "SEO audit",
    path: "/services/seo-audit/",
    status: "live",
    icon: "list",
    keyword: "seo audit services",
    line: "A ranked list of what to fix",
    column: "SEO",
  },
  "ai-search": {
    name: "AI search (AEO)",
    path: "/services/ai-search-optimization/",
    status: "live",
    icon: "answer",
    keyword: "ai search optimization services",
    line: "Get named in ChatGPT and AI Overviews",
    column: "AI",
  },
  "product-upload": {
    name: "Product upload",
    path: "/services/shopify-product-upload/",
    status: "live",
    icon: "box",
    keyword: "shopify product upload",
    line: "Products checked, formatted and imported",
    column: "Store and website",
  },
  "white-label": {
    name: "White label SEO",
    path: "/services/white-label-seo/",
    status: "live",
    icon: "people",
    keyword: "white label seo",
    line: "SEO work under your agency's name",
    column: "For agencies",
  },
} satisfies Record<string, Entry>;

export type CatalogId = keyof typeof launch | AddedServiceId;

export const added: Record<AddedServiceId, AddedService> = {
  "shopify-migration": {
    name: "Shopify migration",
    path: "/services/shopify-migration/",
    status: "live",
    icon: "move",
    keyword: "shopify migration services",
    line: "Move your store and keep your traffic safe",
    column: "Store and website",
    price: "From $1,500 for up to 300 simple products",
    priceConfirmed: false,
    priceDependsOn: "The price depends on the platform you leave, how many products and options you have, and which systems connect to the store.",
    title: "Shopify Migration Services With SEO Protection",
    description: "Move from WooCommerce, Magento, BigCommerce or Squarespace to Shopify. Products, customers and redirects checked before launch.",
    h1: "Shopify migration services",
    answer:
      "We move your store to Shopify and protect the pages that already bring you traffic. Products, customers, orders, blog posts and page addresses are listed first, moved second and checked third. You approve a test store before anything goes live.",
    whoFor: [
      "Stores on WooCommerce, Magento, BigCommerce or Squarespace that have decided on Shopify",
      "Owners who get a good share of sales from Google and do not want to lose it in the move",
      "Teams that have no time to copy hundreds of products by hand",
    ],
    included: [
      "A full page list of the old store",
      "Import of products, collections, customers and orders",
      "An address map with 301 redirects",
      "Page titles and descriptions moved with the pages",
      "Test orders before launch",
      "A Search Console check for 30 days after launch",
    ],
    excluded: [
      "Your Shopify plan and paid apps",
      "Building custom apps",
      "Customer passwords. Customers set new ones",
      "A new theme design, unless we quote it with the move",
    ],
    sections: [
      {
        heading: "What changes from each platform",
        intro: "The store you leave decides which parts need the most care.",
        parts: [
          {
            title: "WooCommerce to Shopify",
            text: "WooCommerce stores usually keep products under /product/ and categories under /product-category/. Shopify uses /products/ and /collections/, so nearly every address changes and needs a redirect. We also list what each plugin does and decide whether Shopify, an app or a small theme change replaces it.",
          },
          {
            title: "Magento to Shopify",
            text: "Magento stores often have many product attributes, customer groups and more than one store view. We map each of these to a Shopify option, tag or field before we import anything. Filter pages need a decision too: redirect the few that get visits and let the rest go.",
          },
          {
            title: "BigCommerce to Shopify",
            text: "BigCommerce product addresses often sit straight after the domain, with no folder. All of them move to /products/ on Shopify. Product options and modifiers also work in another way, so we check that every size, color and extra charge still adds up.",
          },
          {
            title: "Squarespace to Shopify",
            text: "Shopify's help pages say Squarespace exports up to 10,000 physical and service products, but leaves out variant images, image descriptions and reviews. Blog posts and pages have to be copied by hand. We plan that work in the quote, so it does not surprise you later.",
          },
        ],
      },
      {
        heading: "What can move and what cannot",
        head: ["Item", "What happens"],
        rows: [
          ["Products and collections", "Imported from a file, then checked against the old store"],
          ["Customers", "Names, emails and addresses can move"],
          ["Past orders", "Can move in most cases, often with an import app"],
          ["Passwords", "Cannot move. Customers set a new one"],
          ["Saved cards", "Do not move with the customer file"],
          ["Reviews", "Move through a review app, if the old store can export them"],
          ["Page addresses", "Change, so each old address gets a redirect"],
        ],
      },
    ],
    steps: [
      { title: "Audit the old store", text: "We list every page, product and connected tool, and mark the pages that get visits." },
      { title: "Build the test store", text: "We set up Shopify where only you and we can see it." },
      { title: "Move the data", text: "Products go first, then customers, then past orders, so they link up." },
      { title: "Map every address", text: "Each old address gets its closest new page, not the home page." },
      { title: "Test", text: "We place test orders and check tax, delivery, emails and redirects." },
      { title: "Go live", text: "You approve. We switch the domain at a quiet hour for your store." },
      { title: "Watch traffic and errors", text: "We check Search Console for 30 days and fix missing redirects." },
    ],
    faqs: [
      { q: "Will I lose my Google rankings?", a: "Some movement is normal after any move. Correct redirects, kept content and testing lower the risk. Nobody can promise zero change." },
      { q: "How long does a Shopify migration take?", a: "It depends on product count and connected systems. You get dates after the first audit." },
      { q: "Will my store go offline?", a: "We build on a test store, so your current store keeps selling until the switch." },
      { q: "Can you move orders and customers?", a: "Yes, in most cases. Passwords cannot be moved." },
      { q: "What do you need from me?", a: "Admin access to both stores, your domain login and one person who can approve things." },
    ],
    related: ["shopify-seo", "seo-migration", "shopify-development", "product-upload"],
  },

  "technical-seo": {
    name: "Technical SEO",
    path: "/services/technical-seo/",
    status: "live",
    icon: "tool",
    keyword: "technical seo services",
    line: "Crawling, speed and duplicate pages, fixed",
    column: "SEO",
    price: "From $750 per project",
    priceConfirmed: false,
    priceDependsOn: "The price depends on the size of the site, the platform and how many problems are on the agreed list.",
    title: "Technical SEO Services: We Find It and Fix It",
    description: "Crawling, indexing, speed, duplicate pages and structured data, fixed in your site and checked again after launch.",
    h1: "Technical SEO services",
    answer:
      "Technical SEO makes sure Google can find, read and show your pages. We fix blocked pages, duplicate addresses, slow templates, broken links and missing structured data. Then we check again to prove each fix worked.",
    instead: { text: "This service fixes the problems. Want the list only?", to: "audit" },
    whoFor: [
      "Sites with pages that Google has not indexed",
      "Owners who paid for an audit and have nobody to make the fixes",
      "Stores where filters and tags create thousands of addresses",
    ],
    included: [
      "A crawl and index check",
      "Duplicate pages and filter pages",
      "Redirects and broken links",
      "Page speed, template by template",
      "Sitemap, robots.txt and canonical addresses",
      "Structured data",
      "A report that shows each problem before and after",
    ],
    excluded: ["New articles", "Link building", "A full redesign", "Hosting fees"],
    sections: [
      {
        heading: "What we fix most often",
        head: ["What you notice", "What we check"],
        rows: [
          ["Google is not showing my pages", "Blocked pages, noindex tags, missing links to the page and thin copies"],
          ["The wrong page shows up", "Duplicate addresses and canonical tags that point to another page"],
          ["The site is slow on a phone", "Large images, app scripts and code loaded on pages that do not use it"],
          ["Old links end on an error page", "Redirects, chains of redirects and links inside the site"],
          ["Google crawls pages nobody needs", "Filter, sort and search addresses that never end"],
        ],
      },
      {
        heading: "Structured data and schema code",
        parts: [
          {
            title: "What it does",
            text: "Schema code tells search engines what a page is about in a form they can read: a product, a price, a business or a breadcrumb trail.",
          },
          {
            title: "What we add",
            text: "Only facts that a visitor can see on the page. Markup that claims more than the page shows breaks Google's rules. It can make a page eligible for a richer result, but Google decides whether to show one.",
          },
        ],
      },
    ],
    steps: [
      { title: "Crawl", text: "We read the site the way a search engine does and compare it with Search Console." },
      { title: "Rank problems by effect", text: "Pages that earn money come first. Cosmetic warnings go last." },
      { title: "Agree the list", text: "You see each fix and its price before we start." },
      { title: "Fix on a test copy", text: "Your live site is not our test bench." },
      { title: "Go live", text: "You approve, and we publish the changes." },
      { title: "Crawl again", text: "We run the same checks and show you what changed." },
    ],
    faqs: [
      { q: "What are technical SEO services?", a: "Work on how your site is built, so search engines can crawl, understand and index it." },
      { q: "Do I need this if I have an audit?", a: "If nobody has fixed the items in the audit, yes." },
      { q: "Which platforms do you work on?", a: { needs: "technicalPlatforms", text: (value) => `We work on ${value}.` } },
      { q: "Do you change my live site directly?", a: "No. Changes are tested on a copy or theme duplicate first." },
      { q: "How soon will I see a change?", a: "Fixes can be checked at once. Google needs time to crawl the site again." },
    ],
    related: ["audit", "seo-migration", "shopify-seo", "website-maintenance"],
  },

  "email-marketing": {
    name: "Email and Klaviyo",
    path: "/services/ecommerce-email-marketing/",
    status: "live",
    icon: "mail",
    keyword: "ecommerce email marketing agency",
    line: "Welcome, cart and repeat-order emails",
    column: "Ads and email",
    price: "$900 setup for 5 flows, then from $600 a month",
    priceConfirmed: false,
    priceDependsOn: "The price depends on how many flows you need, how many campaigns you send and the size of your list.",
    title: "E-commerce Email Marketing Agency (Klaviyo)",
    description: "Welcome, abandoned cart and repeat-order emails for online stores. Set up in Klaviyo and improved every month.",
    h1: "E-commerce email marketing for Shopify stores",
    answer:
      "We set up the emails that bring shoppers back: welcome, abandoned cart, after purchase and win-back. Then we send planned campaigns each month. You see orders from email in one report.",
    answerMore: { text: "You own the account and the list.", claim: "clientOwnsAccounts" },
    whoFor: [
      "Stores that get first orders but few second ones",
      "Owners who pay for Klaviyo and only send a newsletter now and then",
      "Stores with steady visitors and no signup form that works",
    ],
    included: [
      "A check of your account and list",
      "A signup form",
      "5 core flows",
      "Email design in your brand",
      "Monthly campaigns",
      "List cleaning",
      "A monthly report",
    ],
    excluded: ["Your Klaviyo subscription", "SMS fees", "Bought email lists. We never use them"],
    sections: [
      {
        heading: "The five flows we build first",
        intro: "A flow is an email, or a short set of emails, that goes out by itself when a shopper does something.",
        head: ["Flow", "When it sends", "What it is for"],
        rows: [
          ["Welcome", "Someone joins your list", "Say who you are and answer first doubts"],
          ["Abandoned cart", "Someone leaves with items in the cart", "Bring them back while they still want it"],
          ["Browse reminder", "Someone looks at a product and leaves", "Show the product again with useful details"],
          ["After purchase", "An order is placed", "Care tips, a request for an honest review and what goes with it"],
          ["Win-back", "A customer has been quiet for a while", "Give a reason to return, or let them go"],
        ],
      },
      {
        heading: "Sending rules that keep you out of spam",
        parts: [
          {
            title: "Your domain has to prove itself",
            text: "Mail services check that you may send from your own domain. We set up those records before the first campaign and keep one-click unsubscribe on.",
          },
          {
            title: "Only people who said yes",
            text: "Klaviyo's rules ban bought, rented and borrowed lists. We mail people who agreed to hear from you, and we stop mailing people who never open.",
          },
        ],
      },
      {
        heading: "Email for B2B sellers",
        parts: [
          {
            title: "Longer gaps, fewer emails",
            text: "Business buyers take longer and often need a colleague to agree. For them we write quote follow-ups, reorder reminders and short case notes in place of discount emails.",
          },
        ],
      },
    ],
    steps: [
      { title: "Check account and list", text: "We look at what sends now, who gets it and what it earns." },
      { title: "Fix the sending setup", text: "Domain records, sender name and unsubscribe links." },
      { title: "Build the flows", text: "You approve the words and the design." },
      { title: "Test", text: "We send every email to ourselves on a phone and a computer." },
      { title: "Send campaigns", text: "You see the plan for the month before anything goes out." },
      { title: "Review monthly", text: "We keep what works and change what does not." },
    ],
    faqs: [
      { q: "What does a Klaviyo agency do?", a: "It builds automatic emails, sends campaigns and keeps the list healthy." },
      { q: "Which flows come first?", a: "Welcome, abandoned cart and after purchase." },
      { q: "Is the Klaviyo fee included?", a: "No. You pay Klaviyo directly." },
      { q: "Can you email a list I bought?", a: "No. It harms delivery and can break the law." },
      { q: "Do you work with other tools?", a: { needs: "emailTools", text: (value) => `Yes. We also work with ${value}.` } },
    ],
    related: ["ecommerce-cro", "shopify-development", "automation"],
  },

  "ecommerce-cro": {
    name: "Conversion rate (CRO)",
    path: "/services/ecommerce-cro/",
    status: "live",
    icon: "chart",
    keyword: "ecommerce conversion rate optimization services",
    line: "Turn more visitors into buyers",
    column: "Store and website",
    price: "Store review $350, monthly work from $700",
    priceConfirmed: false,
    priceDependsOn: "The price depends on whether you want a one-time store review or monthly work, and on how much we build for you.",
    title: "E-commerce Conversion Rate Optimization Services",
    description: "Find where shoppers leave your store, fix it and measure the change. Product pages, cart and checkout.",
    h1: "E-commerce conversion rate optimization services",
    answer:
      "Conversion rate optimization (CRO) turns more of your current visitors into buyers. We find where people leave, change one thing at a time and measure it. It suits stores that already have steady traffic but too few orders.",
    whoFor: [
      "Stores with steady visitors and too few orders",
      "Owners who pay for ads and see people leave on the product page",
      "Teams that keep changing the theme and never know what helped",
    ],
    included: [
      "A check that your tracking counts correctly",
      "Page recordings and heatmaps",
      "A review of product pages, cart and checkout",
      "A ranked list of changes",
      "Design and build of the changes",
      "A before and after report",
    ],
    excluded: ["Ad spend", "New product photos", "Fees for testing tools"],
    sections: [
      {
        heading: "Where shoppers leave",
        head: ["Page", "What often gets in the way"],
        rows: [
          ["Product page", "Unclear size, delivery cost or return rules, and photos that hide the detail people want"],
          ["Collection page", "Filters that do not help, or 200 products in no useful order"],
          ["Cart", "A delivery cost that appears for the first time"],
          ["Checkout", "Too many fields, a missing payment method or a forced account"],
        ],
      },
      {
        heading: "Analytics and tracking",
        parts: [
          {
            title: "We fix the counting first",
            text: "If orders are counted twice or not at all, every decision after that is a guess. We check that views, cart adds, checkouts and orders match what your store shows.",
          },
          {
            title: "Recordings with consent",
            text: "Recording tools need the right notice and, in many countries, a yes from the visitor. We set them up to hide what people type.",
          },
        ],
      },
      {
        heading: "When A/B tests do not work",
        parts: [
          {
            title: "Small stores need another method",
            text: "Stores with few orders cannot run reliable A/B tests, because luck decides the winner. For them we fix clear problems and compare periods. That is weaker proof than a test, and we say so in the report.",
          },
        ],
      },
    ],
    steps: [
      { title: "Check tracking", text: "We make sure the numbers can be trusted." },
      { title: "Watch real visits", text: "Recordings and heatmaps show where people stop." },
      { title: "Pick changes", text: "We rank them by likely effect and effort. You choose." },
      { title: "Build", text: "Changes go on a duplicate theme that you approve." },
      { title: "Measure", text: "A test where you have enough orders, a period comparison where you do not." },
      { title: "Keep or undo", text: "If a change did not help, we take it out." },
    ],
    faqs: [
      { q: "How much traffic do I need?", a: "Enough orders to compare fairly. We check your numbers first and tell you if it is too early." },
      { q: "Is CRO better than more ads?", a: "If visitors come but do not buy, fix the store first." },
      { q: "Do you change my theme?", a: "Yes, on a duplicate theme that you approve." },
      { q: "What is a good conversion rate?", a: "It changes by product, price and country. Compare with your own past numbers." },
      { q: "Can you guarantee more sales?", a: "No. We show what we changed and what happened." },
    ],
    related: ["shopify-development", "google-ads", "email-marketing"],
  },

  "shopify-development": {
    name: "Shopify development",
    path: "/services/shopify-development/",
    status: "live",
    icon: "code",
    keyword: "custom shopify development services",
    line: "Theme changes, sections and speed fixes",
    column: "Store and website",
    price: null,
    priceConfirmed: false,
    priceDependsOn: "Send us your list of changes. We quote a fixed price for the list, so you know the total before we start.",
    title: "Custom Shopify Development Services",
    description: "Theme changes, new sections, speed fixes and app setup for Shopify stores. Built on a test theme first.",
    h1: "Custom Shopify development services",
    answer:
      "We change and build Shopify stores: new sections, product page layouts, filters, speed fixes and app connections. Every change is made on a copy of your theme. You check it before customers see it.",
    whoFor: [
      "Stores with a list of small changes that nobody gets to",
      "Owners whose theme almost does what they need",
      "Marketing teams that need a section they can edit without code",
    ],
    included: ["Theme setup or changes", "Custom sections", "Collection filters", "App setup", "Speed work", "Testing on phones", "A short handover video"],
    excluded: ["Paid themes", "App subscriptions", "Custom apps, unless we quote them"],
    sections: [
      {
        heading: "Jobs we are asked for",
        parts: [
          { title: "Product pages", text: "Size guides, delivery details, comparison tables and layouts that change by product type." },
          { title: "Sections you can edit", text: "Blocks your team can move and fill in the theme editor, with no code." },
          { title: "Filters and collections", text: "Filters based on facts such as size, material or fit, so shoppers reach the right product sooner." },
          { title: "Speed", text: "We find the scripts and images that slow each template. Code left behind by removed apps is a common cause." },
        ],
      },
      {
        heading: "App or custom code?",
        head: ["Choose", "When"],
        rows: [
          ["An app", "The function is complex, needs its own data or must stay up to date with outside services"],
          ["Theme code", "The function is simple, such as a size chart, a badge or a delivery note"],
          ["Nothing", "Shopify already does it, which happens more often than you might expect"],
        ],
      },
    ],
    steps: [
      { title: "Send your list", text: "Rough notes and screenshots are fine." },
      { title: "Fixed quote", text: "You see what each item costs and can drop any of them." },
      { title: "Build on a copy", text: "Customers keep seeing your current theme." },
      { title: "You review", text: "You get a preview link to open on your phone." },
      { title: "Go live", text: "We publish the copy and keep the old theme as a backup." },
      { title: "Fixes after launch", text: { needs: "fixDays", text: (value) => `If something we built breaks within ${value} days, we fix it at no extra cost.` } },
    ],
    faqs: [
      { q: "Can you edit my current theme?", a: "Yes, on a duplicate first." },
      { q: "Do I need Shopify Plus?", a: "Not for most work. Apps that change the information, shipping and payment pages of the checkout need it." },
      { q: "Can you replace an app with code?", a: "Often, for simple functions. We check the cost against the app fee." },
      { q: "Who owns the code?", a: "You do.", claim: "clientOwnsAccounts" },
      { q: "Do you build new stores?", a: { needs: "buildsNewStores", text: (value) => value } },
    ],
    related: ["shopify-migration", "ecommerce-cro", "website-maintenance", "shopify-seo"],
  },

  "website-maintenance": {
    name: "Maintenance",
    path: "/services/website-maintenance/",
    status: "live",
    icon: "shield",
    keyword: "website maintenance services",
    line: "Monthly checks, updates and small fixes",
    column: "Store and website",
    price: "From $199 a month with 3 hours",
    priceConfirmed: false,
    priceDependsOn: "The price depends on the platform, how many apps or plugins you run and how many hours you want each month.",
    title: "Website Maintenance for Shopify and WordPress",
    description: "Monthly updates, checks, small fixes and backups for your store or website, with a clear hour limit.",
    h1: "Website maintenance services",
    answer:
      "We keep your site working each month: updates, backups, broken links, form tests, speed checks and small changes. You get a fixed number of hours, a reply time and a short monthly report.",
    whoFor: [
      "Owners who find out about a broken form from a customer",
      "Stores with many apps and nobody watching them",
      "WordPress sites with a row of updates waiting",
    ],
    included: [
      "A monthly check of forms, cart and checkout",
      "App or plugin updates",
      "A backup check",
      "Broken links",
      "Small text and image changes",
      "A monthly report",
    ],
    excluded: ["New pages", "A redesign", "Security certification", "Hosting"],
    sections: [
      {
        heading: "The monthly checklist",
        intro: "This is the full list we go through. Items that do not fit your platform are left out.",
        head: ["Area", "What we do"],
        rows: [
          ["Forms", "Send a test through each form and confirm that it arrives"],
          ["Cart and checkout", "Add a product, start a checkout and check delivery options"],
          ["Updates", "Update plugins, apps and themes on a copy first where the platform allows it"],
          ["Backups", "Confirm that a recent backup exists and can be opened"],
          ["Links", "Find broken links and redirect or repair them"],
          ["Speed", "Test the home page and main templates on a phone"],
          ["Search Console", "Read new errors and note what needs work"],
          ["Access", "List who can log in, so you can remove old accounts"],
          ["Small changes", "Text and image changes within your hours"],
          ["Report", "What we checked, what we fixed and what is left"],
        ],
      },
      {
        heading: "Shopify and WordPress need different care",
        parts: [
          {
            title: "Shopify maintenance",
            text: "Shopify runs the servers and its own software. Your part is the theme, the apps, the links and the forms. That is where things break.",
          },
          {
            title: "WordPress website maintenance",
            text: "WordPress, the theme and every plugin update on their own schedule, and one update can break another. We test updates on a copy when your hosting allows it, and check that the backup works first.",
          },
        ],
      },
    ],
    steps: [
      { title: "First health check", text: "We go through the whole checklist once and note what is wrong." },
      { title: "Fix urgent items", text: "Broken forms and checkout problems come first." },
      { title: "Monthly routine", text: "The same checks every month, plus your small changes." },
      { title: "Report", text: "One page in plain English, with the hours we used." },
    ],
    faqs: [
      { q: "What is on the maintenance list?", a: "Forms, cart and checkout, updates, backups, links, speed, Search Console, access and small changes. The full checklist is on this page." },
      { q: "Does Shopify need maintenance?", a: "Shopify runs the hosting. Apps, theme code, links and forms still need checks." },
      { q: "Do unused hours roll over?", a: { needs: "unusedHours", text: (value) => value } },
      { q: "How fast do you reply?", a: { needs: "maintenanceReply", text: (value) => value } },
      { q: "Can I cancel?", a: { needs: "maintenanceNotice", text: (value) => value } },
    ],
    related: ["shopify-development", "technical-seo", "audit"],
  },

  "ai-chatbots": {
    name: "AI chatbots",
    path: "/services/ai-chatbot-development/",
    status: "live",
    icon: "answer",
    keyword: "ai chatbot development services",
    line: "Answers from your own content, day and night",
    column: "AI",
    price: "$600 setup, then $100 a month plus the tool fee",
    priceConfirmed: false,
    priceDependsOn: "The price depends on how many questions the bot should answer, where it runs and which tools it connects to.",
    title: "AI Chatbot Development Services",
    description: "A website or WhatsApp chatbot that answers from your own content and passes hard questions to a person.",
    h1: "AI chatbot development services",
    answer:
      "We build chatbots that answer common questions from your own pages, collect leads and hand hard questions to a person. Most small firms do not need custom software, so we start with a proven tool and set it up properly.",
    whoFor: [
      "Stores that answer the same delivery and return questions every day",
      "Service firms that lose inquiries in the evening",
      "Small teams that want fewer repeat messages, not fewer people",
    ],
    included: [
      "A list of real questions from your inbox",
      "Cleaning up the content the bot reads",
      "Bot setup",
      "Handover to a person",
      "50 test questions",
      "A monthly review of wrong answers",
    ],
    excluded: ["The tool subscription", "Medical, legal or financial advice by the bot", "Cold messages"],
    sections: [
      {
        heading: "What the bot should and should not do",
        head: ["Good job for a bot", "Job for a person"],
        rows: [
          ["Delivery times, return rules and opening hours", "Complaints and angry customers"],
          ["Which size or model fits a simple need", "A refund outside the rules"],
          ["Taking a name, an email and a question", "A price that needs judgment"],
          ["Pointing to the right page", "Any question the content does not answer"],
        ],
      },
      {
        heading: "Website, Shopify or WhatsApp",
        parts: [
          {
            title: "On your website or Shopify store",
            text: "The bot opens on the pages you choose. We start with one page, read the chats and add more pages when the answers are good.",
          },
          {
            title: "On WhatsApp",
            text: "You need a WhatsApp business account. Its rules say people must agree to hear from you, and that there must be a clear way to reach support beyond the bot. We build both in from the start.",
          },
        ],
      },
    ],
    steps: [
      { title: "Collect questions", text: "We read your inbox and chat history, with private details removed." },
      { title: "Prepare answers", text: "We fix gaps and old facts in your pages. A bot repeats what it reads." },
      { title: "Build", text: "We set up the tool, the tone and the handover." },
      { title: "Test", text: "We ask 50 questions, including rude and strange ones." },
      { title: "Launch on one page", text: "A small start keeps mistakes small." },
      { title: "Improve", text: "Each month we read wrong answers and correct the source." },
    ],
    faqs: [
      { q: "Will it give wrong answers?", a: "It can. We limit it to your content, test it and send unsure questions to a person." },
      { q: "Does it work with Shopify?", a: "Yes, through a supported chat tool." },
      { q: "Can it work on WhatsApp?", a: "Yes, with a business account that follows WhatsApp rules." },
      { q: "Do visitors know it is a bot?", a: "Yes. We always say so." },
      { q: "Do I need a custom bot?", a: "Usually not at the start." },
    ],
    related: ["ai-agents", "automation", "customer-support"],
  },

  "white-label-ppc": {
    name: "White label PPC",
    path: "/services/white-label-ppc/",
    status: "live",
    icon: "megaphone",
    keyword: "white label ppc",
    line: "Google and Meta ads under your brand",
    column: "For agencies",
    price: "From $250 per account a month",
    priceConfirmed: false,
    priceDependsOn: "We charge a flat fee per account. It depends on the number of accounts, campaigns and platforms, not on a share of ad spend.",
    title: "White Label PPC for Agencies: Google and Meta Ads",
    description: "We run Google and Meta ads for your clients under your brand. Flat fee per account and reports with your logo.",
    h1: "White label PPC for agencies",
    answer:
      "We manage Google and Meta ads for your clients, under your agency name. You keep the client, set your own price and send our report with your logo.",
    answerMore: { text: "We never contact your client unless you ask.", claim: "neverContactsAgencyClients" },
    whoFor: [
      "Agencies that sell SEO or web design and get asked about ads",
      "Agencies with more ad accounts than hours",
      "Freelancers who want to offer ads without hiring",
    ],
    included: [
      "An account review",
      "Campaign setup",
      "Weekly checks",
      "A monthly report with your brand",
      "Notes for your client call",
      { text: "A non-disclosure agreement", needs: "nda" },
    ],
    excluded: ["Ad spend", "Sales calls with your clients", "Video production"],
    sections: [
      {
        heading: "Who does what",
        intro: "White label PPC outsourcing works when each side knows its part.",
        head: ["Task", "Your agency", "Us"],
        rows: [
          ["Sells the service and sets the price", "Yes", "No"],
          ["Talks to the client", "Yes", "No"],
          ["Builds and checks campaigns", "No", "Yes"],
          ["Writes the monthly report", "Adds a comment", "Yes"],
          ["Pays for ads", "The client, straight to Google or Meta", "No"],
        ],
      },
      {
        heading: "Platforms we run for agencies",
        parts: [
          {
            title: "White label Google Ads",
            text: "Search, Shopping and Performance Max. We read search terms every week and block the ones that waste money.",
          },
          {
            title: "White label Facebook and Instagram ads",
            text: "Audience setup, ad text and checks on what each result costs. You or your client supply photos and video.",
          },
        ],
      },
    ],
    steps: [
      { title: "Partner call", text: "You tell us about your clients and how you like to work." },
      { title: "One paid test account", text: "You judge our work on one account before you send more." },
      { title: "Setup", text: "We fix tracking, then build or repair the campaigns." },
      { title: "Weekly checks", text: "Budgets, search terms, ads and landing pages." },
      { title: "Monthly report", text: "Your logo, plain words and notes for your client call." },
    ],
    faqs: [
      { q: "What is white label PPC?", a: "Another team runs the ads and your agency sells the service under its own name." },
      { q: "Who owns the ad accounts?", a: "Your client.", claim: "clientOwnsAccounts" },
      { q: "Will you contact my client?", a: "No, unless you ask us to.", claim: "neverContactsAgencyClients" },
      { q: "Is there a minimum number of accounts?", a: { needs: "ppcMinimum", text: (value) => value } },
      { q: "Which platforms?", a: "Google and Meta. We add others only if we confirm we can deliver." },
    ],
    related: ["white-label", "google-ads", "meta-ads"],
  },

  "social-media": {
    name: "Social media",
    path: "/services/social-media-management/",
    status: "live",
    icon: "share",
    keyword: "social media management services",
    line: "Posts, short videos and replies each month",
    column: "Ads and email",
    price: "From $600 a month",
    priceConfirmed: false,
    priceDependsOn: "The price depends on how many platforms, posts and videos you want each month.",
    title: "Social Media Management Services and Prices",
    description: "Monthly posts, reels, replies and a clear report for small businesses and online stores.",
    h1: "Social media management services",
    answer:
      "We plan, design and publish your social posts each month, reply to comments and report what worked. You approve the calendar before anything is posted.",
    whoFor: [
      "Small businesses that post for two weeks and then stop",
      "Online stores with good products and quiet pages",
      "B2B firms that want to be seen where their buyers read",
    ],
    included: [
      "A monthly plan",
      { needs: "socialPosts", text: (value) => `${value} posts a month` },
      { needs: "socialVideos", text: (value) => `${value} short videos a month` },
      "Captions",
      "Replies on working days",
      "A monthly report",
    ],
    excluded: ["Ad spend", "Filming at your place", "Bought followers, ever"],
    sections: [
      {
        heading: "What we do on each platform",
        intro: "You do not need all of them. We suggest two to start.",
        parts: [
          { title: "Instagram", text: "Product posts, reels and stories that answer what people ask in messages." },
          { title: "Facebook", text: "Page posts, local updates and replies. Useful when your buyers already use Facebook groups and messages." },
          { title: "TikTok", text: "Short, simple videos that show the product in use." },
          { title: "LinkedIn", text: "Posts for B2B firms, written from what you know, in the voice of a person at your company." },
          { title: "Pinterest", text: "Pins that link to your products. It suits home, fashion, food and craft." },
          { title: "Short video", text: "We cut and caption clips from footage you send. One clip can serve several platforms." },
          { extra: "youtube-seo" },
          { extra: "ad-creative" },
          {
            title: "Customer-style video",
            text: "Videos that look like a customer filmed them. If a creator is paid or gets the product free, the post says so. We never pass an actor off as a real customer.",
          },
        ],
      },
      {
        heading: "Social media for B2B and small businesses",
        parts: [
          {
            title: "Fewer posts with a purpose",
            text: "A small firm does not need to post every day. We would rather answer a real customer question twice a week than fill a calendar with holidays and quotes.",
          },
        ],
      },
    ],
    steps: [
      { title: "Learn your brand", text: "You send photos, product files, brand rules and things you never want to say." },
      { title: "Plan the month", text: "You get a calendar with the text and the picture for each post." },
      { title: "You approve", text: "Nothing is posted before you say yes." },
      { title: "Post and reply", text: "We publish, answer comments and pass serious messages to you." },
      { title: "Report", text: "What people saved, clicked and asked, and what we change next month." },
    ],
    faqs: [
      { q: "How much does social media management cost?", a: "It depends on the platforms, posts and videos you need. Tell us, and we send the price in writing before any work starts." },
      { q: "Do you create the content?", a: "Yes, from your photos, product files and brand rules." },
      { q: "Do I approve posts?", a: "Yes, before publishing." },
      { q: "Which platforms should I use?", a: "We suggest two to start, based on where your buyers are." },
      { q: "Do you guarantee followers?", a: "No." },
    ],
    related: ["meta-ads", "email-marketing", "ai-search"],
  },

  "ecommerce-seo": {
    name: "E-commerce SEO",
    path: "/services/ecommerce-seo/",
    status: "live",
    icon: "search",
    keyword: "ecommerce seo services",
    line: "For stores that are not on Shopify",
    column: "SEO",
    price: "From $900 a month",
    priceConfirmed: false,
    priceDependsOn: "The price depends on the platform, the number of categories and products, and how much text you need.",
    title: "E-commerce SEO Services for Growing Stores",
    description: "SEO for WooCommerce, Magento, BigCommerce and custom stores: categories, filters, products and content.",
    h1: "E-commerce SEO services",
    answer:
      "We help online stores get found for the products and categories they sell. The work covers category pages, filters, product text, site structure and links between pages.",
    instead: { text: "Is your store on Shopify? Use this page:", to: "shopify-seo" },
    whoFor: [
      "Stores on WooCommerce, Magento, BigCommerce or a custom system",
      "Shops with hundreds of products and little text of their own",
      "Owners who depend on ads and want a second source of orders",
    ],
    included: [
      "A keyword map for your categories",
      "Category and product text",
      "Control of filters and duplicate pages",
      "Links between related pages",
      "Structured data",
      "A monthly report",
    ],
    excluded: ["Product photos", "Ads", "Paid links"],
    sections: [
      {
        heading: "What we check first on a store",
        head: ["Question", "What we look for"],
        rows: [
          ["Can Google reach it?", "Blocked pages, broken links and old addresses with no redirect"],
          ["Do collections say anything?", "Collection pages with a title and a grid, and no text to rank"],
          ["Is one product on many addresses?", "Copies made by filters, tags and collection links"],
          ["What slows the theme?", "Scripts from apps, including apps you removed"],
          ["Do pages answer buyers?", "Size, delivery, returns and fit, in plain words"],
          ["Do AI tools name you?", "Whether ChatGPT, Gemini and Perplexity mention you for the questions that matter"],
        ],
      },
      {
        heading: "Where store SEO work goes",
        parts: [
          {
            title: "Category pages",
            text: "Many shoppers search for a type of product, not a model number. A category page needs a clear name, a short useful text and the right products at the top.",
          },
          {
            title: "Filters",
            text: "Color, size and price filters can create more addresses than you have products. Google's own guide says crawling them costs your server a lot for little gain. We pick the few that people search for and keep crawlers out of the rest.",
          },
          {
            title: "Product text",
            text: "The supplier's text is on many other sites. We write our own for the products that sell or have demand, and leave the long tail for later.",
          },
          {
            title: "Sold-out products",
            text: "Items that come back stay online with a date. Items that are gone for good point to the closest match.",
          },
        ],
      },
      {
        heading: "What to expect",
        parts: [
          {
            title: "Slower than ads, and it depends on rivals",
            text: "Big stores already rank for short, popular searches. We start with narrower categories where a smaller store has a fair chance.",
          },
        ],
      },
    ],
    steps: [
      { title: "Check the store", text: "We crawl it and read Search Console." },
      { title: "Map the categories", text: "Each category gets one main search to answer." },
      { title: "Fix the structure", text: "Filters, duplicates and links between pages come first." },
      { title: "Write the pages", text: "Categories first, then products with demand." },
      { title: "Report each month", text: "What we did, what changed and what comes next." },
    ],
    faqs: [
      { q: "Which platforms do you work on?", a: { needs: "ecommercePlatforms", text: (value) => `We work on ${value}.` } },
      { q: "Do category pages matter more than products?", a: "Often, because shoppers search by category." },
      { q: "Do I need text on every product?", a: "Start with the products that sell or have demand." },
      { q: "How long does it take?", a: "Usually months. It depends on your site and rivals." },
      { q: "Will you use AI for product text?", a: "As a draft at most. A person checks every fact." },
    ],
    related: ["shopify-seo", "technical-seo", "ecommerce-cro", "international-seo"],
  },

  "seo-migration": {
    name: "SEO migration",
    path: "/services/seo-migration/",
    status: "live",
    icon: "shield",
    keyword: "seo migration services",
    line: "Change domain or design without losing pages",
    column: "SEO",
    price: null,
    priceConfirmed: false,
    priceDependsOn: "The price depends on how many addresses change, how many of them get visits and who puts the redirects in place.",
    priceContext: seoProjectPrices,
    title: "SEO Migration Services",
    description: "New domain, redesign or new platform? We list your pages, map every redirect, check launch day and watch your traffic for 30 days.",
    h1: "SEO migration services",
    answer:
      "We protect your search traffic when a site gets a new domain, a new design or a new platform. We list your pages, map old addresses to new ones, check everything on launch day and watch the numbers for 30 days.",
    instead: { text: "Do you want us to move the store itself to Shopify? See", to: "shopify-migration" },
    whoFor: [
      "Firms that change their name or domain",
      "Sites that get a new design with new addresses",
      "Teams whose developer moves the site and wants someone to own the SEO part",
    ],
    included: [
      "A list of every page on the old site",
      "The pages that bring visits and links, marked",
      "A redirect map, old address to new address",
      "Checks on the test site before launch",
      "Launch-day checks",
      "A 30-day watch with a short report each week",
    ],
    excluded: ["Building or designing the new site", "Moving products, orders or customers", "Domain and hosting fees", "New page text, unless we quote it"],
    sections: [
      {
        heading: "Which kind of move is yours?",
        head: ["Move", "What usually goes wrong", "What we do"],
        rows: [
          ["New domain", "Old addresses all point to the new home page", "Send each page to its own match and tell Google in Search Console"],
          ["Redesign", "Pages that rank are cut because nobody checked", "Mark the pages to keep before anyone designs"],
          ["New platform", "Every address changes shape", "Build redirect rules and test them on the full list"],
          ["Two sites into one", "Two pages compete for one topic", "Pick the stronger page and redirect the other"],
        ],
      },
      {
        heading: "Launch-day checks",
        parts: [
          { title: "Can Google get in?", text: "Test sites are often blocked on purpose. We check that the block is gone, because it is easy to forget and expensive to miss." },
          { title: "Does each redirect land?", text: "We run the whole list. Each old address should reach its final page in one step." },
          { title: "Are the basics still there?", text: "Titles, main headings, canonical addresses, structured data, the sitemap and your analytics." },
        ],
      },
      {
        heading: "What Google says about moves",
        parts: [
          {
            title: "Change one thing at a time",
            text: "Google's guide suggests moving first and redesigning later, or the other way round. If you must do both at once, we plan for more checks.",
          },
          { title: "Keep the redirects", text: "Google advises keeping them for as long as you can, and generally for at least a year." },
          { title: "Expect some movement", text: "Rankings can go up and down while Google reads the new addresses. For a medium site that can take a few weeks or more." },
        ],
      },
    ],
    steps: [
      { title: "List the pages", text: "We combine a crawl, your sitemap, Search Console and your analytics." },
      { title: "Map the redirects", text: "Each old address gets the closest new page. You approve the map." },
      { title: "Check the test site", text: "We look for missing pages, lost text and blocked sections." },
      { title: "Launch day", text: "We run the checks as soon as the new site is up." },
      { title: "Watch for 30 days", text: "We follow errors, indexed pages and visits, and fix what we find." },
    ],
    faqs: [
      { q: "What is an SEO migration?", a: "The search part of a site move. It makes sure that visitors and Google find the new page when they ask for the old one." },
      { q: "Will my traffic drop?", a: "It can move for some weeks, even when everything is done well. Good redirects and kept content lower the risk. Nobody can promise zero change." },
      { q: "When should I bring you in?", a: "Before the new site is designed. Pages are easy to keep at that point and hard to bring back later." },
      { q: "We already launched and lost traffic. Can you help?", a: "Often. We compare the old pages with the new site and look for missing redirects, blocked pages and lost text. What we can recover depends on what is left of the old site." },
      { q: "Can our own developer add the redirects?", a: "Yes. We hand over the map in the format they need and test it after they are done." },
    ],
    related: ["shopify-migration", "technical-seo", "website-redesign", "audit"],
  },

  "international-seo": {
    name: "International SEO",
    path: "/services/international-seo/",
    status: "live",
    icon: "globe",
    keyword: "international seo services",
    line: "The right page for each country and language",
    column: "SEO",
    price: null,
    priceConfirmed: false,
    priceDependsOn: "The price depends on how many countries and languages you serve and how much text each one needs.",
    priceContext: seoProjectPrices,
    title: "International SEO Services",
    description: "Country and language pages, hreflang, local currency and local keywords. We agree before the quote who checks the text in each language.",
    h1: "International SEO services",
    answer:
      "International SEO helps each visitor find the page made for their country and language. We plan the addresses, set up hreflang, research local searches and agree with you who checks the text in each language.",
    whoFor: [
      "Stores that ship to more than one country",
      "Firms whose UK buyers land on the US page",
      "Sites that added a translation and got no visits from it",
    ],
    included: [
      "A plan for countries, languages and addresses",
      "Hreflang setup and testing",
      "Local keyword research for each market",
      "Advice on currency, delivery and return details",
      "A check of the text by a reader of that language, agreed before we start",
      "A report by country",
    ],
    excluded: ["Languages for which we have no reader, yours or ours", "Legal or tax advice for each country", "Paid translation software", "Local offices or addresses you do not have"],
    sections: [
      {
        heading: "How to set up the addresses",
        head: ["Option", "Example", "Good to know"],
        rows: [
          ["Folders", "store.com/uk/", "One site to run. A good start for most small firms"],
          ["Subdomains", "uk.store.com", "Easy to host apart, and more to look after"],
          ["Country domains", "store.co.uk", "A clear signal for one country, and each site needs its own work"],
        ],
      },
      {
        heading: "What hreflang does",
        parts: [
          { title: "It connects versions of a page", text: "Hreflang tells Google that two pages are the same page for different countries or languages. It helps Google show the right one. It does not make a page rank higher by itself." },
          { title: "It only works in pairs", text: "Every version has to list itself and all the others. If one page forgets to link back, Google may ignore the tags. We test the full set." },
        ],
      },
      {
        heading: "Same language, different buyers",
        parts: [
          { title: "UK and US English", text: "People in the UK search for trainers and sofas, and people in the US search for sneakers and couches. Prices, sizes, delivery and return rules differ too. A copy with a new currency sign is not enough." },
          { title: "No forced redirects", text: "Google advises against sending visitors to another version by guessing where they are. We add a clear link to the other version and let people choose." },
        ],
      },
      {
        heading: "Who checks the text?",
        parts: [{ title: "No reader, no page", text: "We work in English. For any other language, we agree before the quote who reads and corrects the text, on your side or ours. Without a reader, we leave that language out. A page with odd wording costs you more trust than no page." }],
      },
    ],
    steps: [
      { title: "Pick the markets", text: "We look at where visits and orders already come from." },
      { title: "Plan the addresses", text: "You get one structure that still works when you add the next country." },
      { title: "Research local searches", text: "We start from what people type there, not from a translation." },
      { title: "Write and check", text: "A person who speaks the language reads every page." },
      { title: "Set up hreflang", text: "We test every pair before and after launch." },
      { title: "Report by country", text: "You see each market on its own." },
    ],
    faqs: [
      { q: "What are international SEO services?", a: "Work that helps search engines show each visitor the version of your site made for their country or language." },
      { q: "Do I need a separate domain for each country?", a: "Usually not. Folders on one domain are easier to run. A country domain makes sense when you have a team and budget for that market." },
      { q: "Can I use automatic translation?", a: "As a first draft at most. A person who speaks the language has to correct it before it goes live." },
      { q: "Which languages can you work in?", a: "English. For any other language, tell us which one you need, and we agree on a reader before we quote. If we cannot find one, we say so." },
      { q: "Do I need hreflang for the UK and the USA?", a: "If you have a page for each, yes. Both are in English, so the tags help Google tell them apart." },
    ],
    related: ["ecommerce-seo", "technical-seo", "shopify-seo", "audit"],
  },

  "b2b-saas-seo": {
    name: "B2B and SaaS SEO",
    path: "/services/b2b-saas-seo/",
    status: "live",
    icon: "briefcase",
    keyword: "b2b seo agency",
    line: "Pages that lead to demo requests",
    column: "SEO",
    price: null,
    priceConfirmed: false,
    priceDependsOn: "The price depends on how many pages you need, how technical the topic is and how much your own experts can help.",
    priceContext: seoProjectPrices,
    title: "B2B and SaaS SEO Agency",
    description: "SEO for software and B2B firms with a long buying time: comparison pages, use-case pages and demo requests as the goal.",
    h1: "B2B and SaaS SEO agency",
    answer:
      "We do SEO for software and B2B firms whose buyers take weeks or months to decide. We build comparison pages, use-case pages and clear answers, and we measure demo requests, not only visits.",
    instead: { text: "Do you need leads from ads or outreach? See", to: "lead-generation" },
    whoFor: [
      "SaaS firms that get blog visits and few demo requests",
      "B2B firms where several people have to agree before buying",
      "Founders who still write every page themselves",
    ],
    included: [
      "A map of what buyers search at each stage",
      "Comparison and alternative pages",
      "Use-case and industry pages, where you have something real to say",
      "Interviews with your team, so the text is right",
      "Technical fixes",
      "Tracking of demo requests by page",
    ],
    excluded: ["Bought contact lists", "Cold calls", "Paid links", "Invented reviews or ratings on comparison pages"],
    sections: [
      {
        heading: "Pages that help a long decision",
        head: ["Page", "The question it answers"],
        rows: [
          ["Use case", "Can this solve my problem, in my kind of firm?"],
          ["Comparison", "How does it differ from the tool I already know?"],
          ["Alternative", "I want to leave my current tool. What else is there?"],
          ["Integration", "Does it work with what we already use?"],
          ["Pricing", "Can I take a number to my boss?"],
          ["Security and setup", "What will our IT team ask?"],
        ],
      },
      {
        heading: "Fair comparison pages",
        parts: [
          { title: "Say where the other tool is better", text: "Buyers check. A page that admits one real weakness is easier to believe than a table where you win every row. We date the facts and link to the source." },
        ],
      },
      {
        heading: "Demo requests as the goal",
        parts: [
          { title: "Visits are a step, not the result", text: "A page with 50 visits and three demo requests beats one with 5,000 visits and none. We set up tracking so you can see which page the request came from." },
          { title: "Your sales team has the best keywords", text: "We ask them what buyers say in calls. Those questions often have few searches and strong intent." },
        ],
      },
    ],
    steps: [
      { title: "Talk to sales", text: "We collect the real questions and objections." },
      { title: "Map the stages", text: "From the first problem to the final comparison." },
      { title: "Fix what blocks you", text: "Technical problems and pages that compete with each other." },
      { title: "Write near the sale first", text: "Comparison, use-case and pricing pages before general articles." },
      { title: "Measure requests", text: "Each month you see which pages led to a demo." },
    ],
    faqs: [
      { q: "How is B2B SEO different?", a: "Fewer people search, each sale is worth more and several people decide. Pages have to help a buyer convince colleagues." },
      { q: "How long does SaaS SEO take?", a: "Usually months, and the buying time comes on top. Pages close to the decision tend to show results first." },
      { q: "Do you write about technical products?", a: "Yes, with help from your experts. We interview them, write the draft and they check the facts." },
      { q: "Should we name competitors on our site?", a: "You can, if the facts are correct, dated and fair. Ask your lawyer if you are unsure about a trademark." },
      { q: "Do you promise a number of demos?", a: "No. We show which pages bring requests and work on more of those." },
    ],
    related: ["technical-seo", "ai-search", "audit", "lead-generation"],
  },

  "ai-agents": {
    name: "AI agents",
    path: "/services/ai-agent-development/",
    status: "live",
    icon: "robot",
    keyword: "ai agent development services",
    line: "Software that does small tasks, with your approval",
    column: "AI",
    price: null,
    priceConfirmed: false,
    priceDependsOn: "The price depends on the task, how many systems the agent has to reach and how much checking it needs. Tool and usage fees are separate.",
    title: "AI Agent Development Services",
    description: "Small AI agents for small firms: one task at a time, with human approval, a log of every action and clear limits.",
    h1: "AI agent development services",
    answer:
      "We build small AI agents that do one task for you, such as sorting inquiries or preparing a report. A person approves what matters, every action is logged and the agent has clear limits. We work with small firms, not large enterprises.",
    instead: { text: "Do you want something that answers questions from visitors? See", to: "ai-chatbots" },
    whoFor: [
      "Small firms with one task that eats hours every week",
      "Teams that copy the same data between two or three tools",
      "Owners who want to try an agent on something low-risk first",
    ],
    included: [
      "A check of whether you need an agent at all",
      "One task, written down step by step",
      "Links to the tools the task needs",
      "Human approval before anything is sent, paid or deleted",
      "A log of every action",
      "Limits on access, spending and number of actions",
    ],
    excluded: ["Tool and usage fees", "Agents that send cold messages", "Decisions about hiring, credit, health or law", "Large systems that need a software company"],
    sections: [
      {
        heading: "Agent, chatbot or simple automation?",
        head: ["Tool", "What it does", "Pick it when"],
        rows: [
          ["Simple automation", "Follows fixed rules", "The steps are always the same. It is cheaper and easier to trust"],
          ["Chatbot", "Answers questions", "Visitors ask the same things again and again"],
          ["AI agent", "Does a task and chooses the next step", "The input differs each time and needs some judgment"],
        ],
      },
      {
        heading: "Three small tasks to start with",
        parts: [
          { title: "Sort new inquiries", text: "The agent reads each message, adds a label, looks up the sender in your CRM and writes a draft reply. A person reads the draft and presses send." },
          { title: "Check product data", text: "The agent compares a supplier's file with your store and lists missing sizes, odd prices and empty fields. You decide what to change." },
          { title: "Prepare the weekly report", text: "The agent collects numbers from your tools and writes a first summary with a link to each source. You correct it before it goes out." },
        ],
      },
      {
        heading: "How we keep it under control",
        parts: [
          { title: "Approval", text: "Anything that reaches a customer, spends money or deletes data waits for a person." },
          { title: "Logs", text: "You can see what the agent read, what it did and when. If something goes wrong, you can trace it." },
          { title: "Limits", text: "The agent gets access to the tools it needs and nothing else. It stops when it reaches a set number of actions or a set cost." },
          { title: "What can still go wrong", text: "Agents make mistakes, and text from outside can try to trick them. That is why we start with tasks where a mistake is cheap." },
        ],
      },
    ],
    steps: [
      { title: "Pick one task", text: "We look for one that is frequent, dull and low-risk." },
      { title: "Write it down", text: "If the steps are not clear to a person, an agent will not guess them." },
      { title: "Build a small version", text: "It works on copies of your data first." },
      { title: "Test on old cases", text: "We compare its work with what your team did." },
      { title: "Run with approval", text: "A person checks every action in the first weeks." },
      { title: "Review", text: "We read the log and decide what to loosen, fix or stop." },
    ],
    faqs: [
      { q: "What is an AI agent?", a: "Software that uses an AI model to carry out a task in several steps, with access to tools such as your inbox or CRM." },
      { q: "What is the difference between an agent and a chatbot?", a: "A chatbot answers questions. An agent does things, so it needs tighter limits." },
      { q: "Can it act without a person?", a: "For harmless steps, yes. Anything that sends, pays or deletes waits for approval." },
      { q: "Is my data safe?", a: "We limit what the agent can open and tell you which outside services see the data before we connect them. No system is free of risk." },
      { q: "Will it replace my staff?", a: "That is not the aim. It takes over parts of a task, and a person still has to check the work." },
    ],
    related: ["ai-chatbots", "automation", "customer-support"],
  },

  "website-redesign": {
    name: "Website redesign",
    path: "/services/website-redesign/",
    status: "live",
    icon: "layout",
    keyword: "website redesign services",
    line: "Keep what ranks and fix what confuses",
    column: "Store and website",
    price: null,
    priceConfirmed: false,
    priceDependsOn: "The price depends on the number of page types, how much text changes and which platform the site runs on.",
    title: "Website Redesign Services",
    description: "A new design that keeps the pages people already find, fixes what confuses visitors and moves old addresses safely.",
    h1: "Website redesign services",
    answer:
      "We redesign websites without throwing away what works. We keep the pages people already find, fix the parts that confuse visitors and move old addresses safely. You approve the design before we build it.",
    instead: { text: "Is another team designing the site? For the traffic part only, see", to: "seo-migration" },
    whoFor: [
      "Sites that look dated and still bring inquiries",
      "Firms whose visitors call to ask what is already on the site",
      "Owners who cannot change a page without a developer",
    ],
    included: [
      "A review of what visitors use and what they skip",
      "A list of pages to keep, merge or remove",
      "Design for phone and desktop",
      "Build and testing",
      "Redirects for every address that changes",
      "A short handover so your team can edit pages",
    ],
    excluded: ["Logo and brand design", "Photography and video", "Hosting and domain fees", "Paid themes, plugins and fonts"],
    sections: [
      {
        heading: "Keep, fix or remove?",
        head: ["What we find", "What we do"],
        rows: [
          ["A page that ranks and brings inquiries", "Keep the address, the topic and the main text. Change the layout with care"],
          ["A page that ranks and confuses people", "Keep the address and rewrite the unclear part"],
          ["Two pages on one topic", "Merge them and redirect the weaker one"],
          ["A page nobody visits or needs", "Remove it, and redirect it if there is a close match"],
        ],
      },
      {
        heading: "What usually confuses visitors",
        parts: [
          { title: "They cannot tell what you do", text: "The first screen should say what you sell, for whom and what to do next." },
          { title: "The menu uses your words, not theirs", text: "Internal names for departments and packages mean nothing to a new visitor." },
          { title: "The next step is hidden", text: "Each page needs one clear action, on a phone too." },
        ],
      },
      { heading: "New sites and WordPress", parts: [{ extra: "website-design" }, { extra: "wordpress-sites" }] },
    ],
    steps: [
      { title: "Review the old site", text: "We look at visits, inquiries, searches and the questions your staff hear." },
      { title: "Decide page by page", text: "You see what stays, what merges and what goes." },
      { title: "Design the key pages", text: "Real text goes in from the start, so the design fits it." },
      { title: "Build and test", text: "We test on phones, by keyboard and on slow connections." },
      { title: "Move the addresses", text: "Redirects are ready before launch." },
      { title: "Launch and check", text: "We test forms, links and redirects on the live site." },
    ],
    faqs: [
      { q: "Will a redesign hurt my SEO?", a: "It can, if pages, text or addresses disappear without a plan. We mark what brings visits before any design work starts." },
      { q: "How long does a website redesign take?", a: "It depends on the number of page types and how fast you can approve. You get dates with the quote." },
      { q: "Can I keep my platform?", a: "Often, yes. We only suggest a change if the platform is what holds you back." },
      { q: "Do I have to write the text?", a: "No. We can rewrite it from your current pages and a call with you. You check the facts." },
      { q: "Do I need a full redesign?", a: "Not always. If a few pages cause the trouble, fixing those costs less. We tell you if that is the case." },
    ],
    related: ["seo-migration", "website-maintenance", "ecommerce-cro", "audit"],
  },

  "google-shopping": {
    name: "Google Shopping",
    path: "/services/google-shopping-ads/",
    status: "live",
    icon: "tag",
    keyword: "google shopping agency",
    line: "Product feed fixes and Shopping campaigns",
    column: "Ads and email",
    price: null,
    priceConfirmed: false,
    priceDependsOn: "The price depends on how many products you sell, the state of your product feed and how many countries you advertise in. You pay Google for the ads.",
    title: "Google Shopping Ads Management",
    description: "Product feed fixes, Merchant Center problems, product groups and profit per product for stores that sell with Google Shopping ads.",
    h1: "Google Shopping ads management",
    answer:
      "We run Google Shopping ads for online stores. We fix the product feed, clear Merchant Center problems, group products by what they earn and look at profit per product, not only sales.",
    instead: { text: "Do you want text ads on search results? See", to: "google-ads" },
    whoFor: [
      "Stores with products refused in Merchant Center",
      "Owners whose ads bring sales and no profit",
      "Shops where a few products use up most of the budget",
    ],
    included: [
      "A check of Merchant Center and your product feed",
      "Better product titles, types and details in the feed",
      "Fixes for refused products",
      "Product groups based on margin and sales",
      "Weekly checks of searches and spend",
      "A monthly report with profit by product group",
    ],
    excluded: ["Ad spend", "Product photos", "Feed app fees", "A promise that Google will lift a suspension"],
    sections: [
      {
        heading: "Common Merchant Center problems",
        head: ["Problem", "What we check"],
        rows: [
          ["The price does not match", "The feed, the product page and the structured data must show the same price and currency. Google may refuse the product, and repeated problems can lead to a suspension"],
          ["Missing product codes", "Barcodes and brand names, where the maker gives them"],
          ["Wrong stock", "How often the feed updates, and what happens when an item sells out"],
          ["Unclear delivery or returns", "Whether the store and Merchant Center say the same thing"],
          ["Account suspended", "What the notice says, what is wrong on the site, and a fix before anyone asks for a review"],
        ],
      },
      {
        heading: "Profit per product",
        parts: [
          { title: "Sales can hide a loss", text: "Take a product that sells for $40 and costs $25 to buy, pack and send. It leaves $15. If the ad cost per sale is $18, each order loses $3. This is an example, not a client result." },
          { title: "Group by what you keep", text: "Products with a good margin get room to spend. Products with a thin margin get a tighter limit, or none." },
        ],
      },
      {
        heading: "Shopping and Performance Max",
        parts: [
          { title: "Two ways to show products", text: "Standard Shopping gives you more control over searches and products. Performance Max also shows ads on YouTube, Gmail and other places, and Google decides more of it. We pick one for each product group and tell you why." },
        ],
      },
    ],
    steps: [
      { title: "Check the feed", text: "We compare it with your store and list what is wrong." },
      { title: "Fix Merchant Center", text: "Refused products and account problems come first." },
      { title: "Get your costs", text: "You share margins, so we can judge profit." },
      { title: "Group the products", text: "By margin, price and past sales." },
      { title: "Run and check weekly", text: "We block searches that waste money and move the budget." },
      { title: "Report monthly", text: "What you spent, what sold and what was left." },
    ],
    faqs: [
      { q: "What does a Google Shopping agency do?", a: "It looks after your product feed, Merchant Center account and Shopping campaigns." },
      { q: "Why are my products disapproved?", a: "Common reasons are a price that does not match the page, missing product codes and unclear delivery or return details. Merchant Center names the reason for each product." },
      { q: "Can you fix a suspended account?", a: "We can find the likely cause, fix the site and prepare the review request. Google makes the decision." },
      { q: "Do I need to share my margins?", a: "It helps a lot. Without them we can only judge sales, not profit." },
      { q: "Does it work with Shopify?", a: "Yes. Shopify can send products to Merchant Center through an app. We check what arrives there." },
    ],
    related: ["google-ads", "ecommerce-cro", "product-upload"],
  },

  "local-seo": {
    name: "Local SEO",
    path: "/services/local-seo/",
    status: "live",
    icon: "pin",
    keyword: "local seo services",
    line: "Get found by people near you",
    column: "SEO",
    price: null,
    priceConfirmed: false,
    priceDependsOn: "The price depends on how many locations you have, how many services need a page and what shape your site and Google profile are in.",
    title: "Local SEO Services for Service Businesses",
    description: "Local SEO for trades, clinics and local firms: Google profile, service pages, reviews and listings, reported by calls and inquiries.",
    h1: "Local SEO services",
    answer:
      "We help people near you find your business on Google Search and Maps. We fix your Google Business Profile, write a proper page for each service, correct your listings and set up an honest way to ask for reviews. You see calls and inquiries each month.",
    instead: { text: "Is the Google profile the only problem? See", to: "google-business-profile" },
    whoFor: [
      "Trades and home services that travel to the customer",
      "Clinics, law firms, salons and shops that people visit",
      "Firms with a few branches that each need to be found",
    ],
    included: [
      "A check of your Google profile, site and listings",
      "Profile fixes: categories, services, hours and photos",
      "One useful page for each main service",
      "The same name, address and phone number everywhere",
      "A review request your team can send after each job",
      "A monthly report on calls, direction requests and forms",
    ],
    excluded: [
      "A promise of a place on the map",
      "Bought, traded or written reviews",
      "Fake addresses or virtual offices",
      "A page for every town with only the name changed",
      "Ad spend",
    ],
    sections: [
      {
        heading: "What decides who shows on the map",
        intro: "Google names three things. It also says nobody can pay for a better local ranking.",
        head: ["Factor", "What it means", "What we can do"],
        rows: [
          ["Relevance", "How well your profile matches the search", "Choose the right main category, list real services and back them up with pages on your site"],
          ["Distance", "How far you are from the person searching", "Nothing. Anyone who says they can change this is guessing or breaking the rules"],
          ["Prominence", "How well known your business is", "Honest reviews, correct listings and mentions from local groups, suppliers and news sites"],
        ],
      },
      {
        heading: "Service pages, not town pages",
        parts: [
          { title: "When a place deserves a page", text: "A branch with its own address and staff does. So does an area where you can show real jobs, prices or rules that differ from the next town." },
          { title: "When it does not", text: "Fifty pages with the same text and a new town name are what Google calls doorway pages. They break its spam policies, so we do not build them." },
          { title: "What a good service page says", text: "What the job involves, what changes the price, how soon you can come, which areas you cover and photos of work you did." },
        ],
      },
    ],
    steps: [
      { title: "Check", text: "We look at your profile, site, reviews and the firms that show up now." },
      { title: "Fix the profile", text: "Wrong categories, old hours and duplicate profiles come first." },
      { title: "Write the service pages", text: "The services that earn you the most go first." },
      { title: "Clean the listings", text: "We correct the directories your customers use." },
      { title: "Start asking for reviews", text: "Every customer gets the same short request, happy or not." },
      { title: "Report", text: "Calls, direction requests and forms, next to the same month before." },
    ],
    faqs: [
      { q: "What is included in local SEO services?", a: "Your Google Business Profile, service pages, listings, a review routine and a monthly report on calls and inquiries." },
      { q: "How long does local SEO take?", a: "Profile corrections can show within days. Moving up for busy searches usually takes months, and it depends on the firms around you." },
      { q: "I work from home and visit customers. Can I use this?", a: "Yes. Google lets you hide your address and show a service area. You need to meet customers in person." },
      { q: "Do I need a website, or is the profile enough?", a: "A profile alone can bring calls. A site gives Google and customers proof of what you do, so most firms need both." },
      { q: "Can you remove a bad review?", a: "Only Google can. We report reviews that break its rules and help you answer the rest calmly." },
      { q: "Do you work with firms in more than one town?", a: "Yes. Each real branch gets its own profile and page. We do not invent locations." },
    ],
    related: ["google-business-profile", "google-ads", "lead-generation", "audit"],
  },

  "google-business-profile": {
    name: "Google Business Profile",
    path: "/services/google-business-profile-optimization/",
    status: "live",
    icon: "shield",
    keyword: "google business profile optimization",
    line: "Set up, corrected and kept up to date",
    column: "SEO",
    price: null,
    priceConfirmed: false,
    priceDependsOn: "The price depends on the number of locations, whether a profile is suspended or duplicated, and whether you want a one-time fix or monthly care.",
    title: "Google Business Profile Optimization",
    description: "We set up or correct your Google Business Profile: categories, services, hours, photos, posts and review replies, within Google's rules.",
    h1: "Google Business Profile optimization",
    answer:
      "We set up, correct and look after your Google Business Profile, the box with your hours, photos and reviews on Search and Maps. We fix categories, services and duplicates, add photos and posts, and draft replies to reviews. You stay the owner.",
    instead: { text: "Do your website and listings need work too? See", to: "local-seo" },
    whoFor: [
      "Firms with wrong hours, an old address or the wrong category",
      "Owners who never claimed the profile, or lost access to it",
      "Busy teams that leave reviews and questions unanswered",
    ],
    included: [
      "A check against Google's rules",
      "Main and extra categories",
      "Services, description, hours and holiday hours",
      "Photos sorted, named and added from the ones you send",
      "Posts for real offers, news and events",
      "Draft replies to reviews, for you to approve",
      "A tagged website link, so visits can be counted",
    ],
    excluded: [
      "Writing or buying reviews",
      "Keywords added to your business name",
      "A profile for an address where you do not work",
      "A promise that Google will lift a suspension",
    ],
    sections: [
      {
        heading: "What Google allows and what it does not",
        head: ["Question", "Google's rule"],
        rows: [
          ["Can I add my service or town to the name?", "No. Use the name on your sign and papers. Extra words can get a profile suspended"],
          ["Can I use a virtual office or PO box?", "No. You have to work from the address you show"],
          ["Can I have two profiles for one business?", "No. One profile per business, and one for each real branch with its own staff"],
          ["I visit customers and have no shop. Can I join?", "Yes. You hide the address and set a service area, up to about two hours' drive from your base"],
          ["Can I offer a discount for a review?", "No. Rewards for reviews are not allowed"],
        ],
      },
      {
        heading: "One-time fix or monthly care?",
        parts: [
          { title: "One-time fix", text: "Good when the details are wrong and your week is quiet. We correct everything and show one person on your team how to keep it right." },
          { title: "Monthly care", text: "Good when reviews arrive every week, offers change often or you have several branches. We keep the profile current and send you replies to approve." },
        ],
      },
    ],
    steps: [
      { title: "Get access", text: "You add us as a manager. You remain the owner and can remove us at any time." },
      { title: "Check the rules", text: "We make sure the name, address and type of business qualify before we change anything." },
      { title: "Correct the basics", text: "Categories, services, hours and links." },
      { title: "Add proof", text: "Your own photos and real offers. No stock pictures." },
      { title: "Answer reviews", text: "We write drafts. You approve them." },
      { title: "Report", text: "Calls, direction requests and website clicks from the profile." },
    ],
    faqs: [
      { q: "What is Google Business Profile optimization?", a: "It means making the profile complete, correct and useful, so Google can match it with the right searches and customers can decide." },
      { q: "Is a Google Business Profile free?", a: "Yes. Google does not charge for it. You pay us for the work." },
      { q: "Can you fix a suspended profile?", a: "We can find the likely reason, correct it and prepare the appeal. Google decides." },
      { q: "Can an online store have a profile?", a: "Only if customers can visit you or you visit them. A store that only ships does not qualify." },
      { q: "How often should I post?", a: "When you have something to say, such as an offer, an event or new hours. Posting for its own sake helps nobody." },
    ],
    related: ["local-seo", "google-ads", "social-media", "audit"],
  },

  "google-ads": {
    name: "Google Ads",
    path: "/services/google-ads-management/",
    status: "live",
    icon: "megaphone",
    keyword: "google ads agency",
    line: "Search and Performance Max campaigns",
    column: "Ads and email",
    price: null,
    priceConfirmed: false,
    priceDependsOn: "The price depends on the number of campaigns, countries and landing pages. Our fee is separate from your ad spend, which you pay straight to Google.",
    title: "Google Ads Agency for Leads and Online Sales",
    description: "Google Ads management for service firms and stores: tracking first, narrow campaigns, weekly search checks and a report on cost per lead or sale.",
    h1: "Google Ads agency for leads and sales",
    answer:
      "We set up and run Google Ads for service firms and online stores. Tracking comes first, then a small group of searches from people ready to buy. Each week we block searches that waste money. The account and its history stay yours.",
    instead: { text: "Do you want product ads with pictures and prices? See", to: "google-shopping" },
    whoFor: [
      "Service firms that need calls and inquiries soon",
      "Owners who spend each month and cannot say what came back",
      "Stores that want to show up for a few searches while SEO grows",
    ],
    included: [
      "A check of your account, tracking and landing pages",
      "Tracking for calls, forms and orders",
      "Search campaigns, and Performance Max where it fits",
      "Ad text, with versions to compare",
      "A weekly look at real searches, with bad ones blocked",
      "A monthly report on cost per lead or per sale",
    ],
    excluded: ["Ad spend, which you pay to Google", "A promised number of leads or sales", "New landing pages, unless we quote them", "Ads for things Google does not allow"],
    sections: [
      {
        heading: "How your budget behaves",
        head: ["What you may see", "Why it happens"],
        rows: [
          ["One day costs twice your daily budget", "For most campaigns, Google may spend up to two times the daily average on a busy day"],
          ["The month still adds up", "For most campaigns, the monthly limit is 30.4 times your daily average"],
          ["Clicks come and calls do not", "The searches are too broad, or the page does not answer what the ad promised"],
          ["Google reports more sales than you had", "The same order is counted twice, or page views are counted as sales. We fix this first"],
        ],
      },
      {
        heading: "How much should you spend?",
        parts: [
          { title: "Start from your own numbers", text: "Take the profit from one customer and the share of inquiries that become customers. If a customer leaves you $400 and one in five inquiries buys, a lead is worth up to $80 before you lose money. This is an example, not a client result." },
          { title: "Too small a budget teaches nothing", text: "If a lead costs $50 and you spend $100, you learn from two leads. We would rather narrow the area or the service than spread a small budget over everything." },
        ],
      },
      { heading: "Goes well with Google Ads", parts: [{ extra: "local-services-ads" }, { extra: "ad-tracking" }] },
    ],
    steps: [
      { title: "Check the account", text: "We look at past spend, searches and what counts as a result." },
      { title: "Fix the tracking", text: "No new spend until calls, forms and orders are counted once." },
      { title: "Choose the searches", text: "We start with people who are ready to buy, in the places you serve." },
      { title: "Write the ads", text: "You approve every ad before it runs." },
      { title: "Check each week", text: "We block bad searches and move money to what works." },
      { title: "Report each month", text: "What you spent, what came in and what we change next." },
    ],
    faqs: [
      { q: "What does a Google Ads agency do?", a: "It sets up tracking, chooses searches, writes ads, controls the budget and reports what each lead or sale cost." },
      { q: "How much should I spend on Google Ads?", a: "It depends on what a customer is worth to you and what a click costs in your trade. We work it out with you before you spend." },
      { q: "How fast will I see results?", a: "Ads can bring visits on the first day. Judging them fairly takes longer, because you need enough leads to compare." },
      { q: "Who owns the ad account?", a: "You do. You add us as a manager and you can remove us. The history stays with you." },
      { q: "Do Google Ads help my SEO?", a: "No. Google says advertising has no effect on your place in the normal results. Ads can show you which searches bring customers, and that helps you plan SEO." },
      { q: "Can you take over an account someone else built?", a: "Yes. We check it first and keep what works." },
    ],
    related: ["google-shopping", "meta-ads", "lead-generation", "local-seo"],
  },

  "meta-ads": {
    name: "Facebook and Instagram ads",
    path: "/services/facebook-instagram-ads/",
    status: "live",
    icon: "people",
    keyword: "facebook ads agency",
    line: "Reach new buyers and bring visitors back",
    column: "Ads and email",
    price: null,
    priceConfirmed: false,
    priceDependsOn: "The price depends on how many campaigns you run and how many new pictures and videos you need each month. You pay Meta for the ads.",
    title: "Facebook Ads Agency for Facebook and Instagram",
    description: "Facebook and Instagram ads for online stores and local firms: tracking, ad pictures, short video, retargeting and a plain monthly report.",
    h1: "Facebook and Instagram ads agency",
    answer:
      "We plan, make and run ads on Facebook and Instagram for online stores and local firms. We test a few clear ideas, bring back people who left without buying and check Meta's numbers against your real orders or booked jobs.",
    instead: { text: "Do people already search for what you sell? Start with", to: "google-ads" },
    whoFor: [
      "Stores with products that look good in a picture or a short clip",
      "Local firms with an offer people understand in one line",
      "Brands that get visitors and want them back",
    ],
    included: [
      "Pixel and server tracking, checked with test orders",
      "A plan with two or three ideas to compare",
      "Ad text and pictures from your photos and clips",
      "Campaigns for new buyers and for past visitors",
      "Lead forms with questions that filter out poor leads",
      "A monthly report next to your own sales numbers",
    ],
    excluded: ["Ad spend, which you pay to Meta", "Filming at your place", "Paid creators or influencers", "A promised return on ad spend"],
    sections: [
      {
        heading: "Google or Meta?",
        head: ["Your situation", "Where we would start"],
        rows: [
          ["People search for your service when they need it", "Google Ads"],
          ["Your product is new and nobody searches for it yet", "Facebook and Instagram"],
          ["Buyers need to see it to want it", "Facebook and Instagram"],
          ["You get visits and few orders", "Fix the page first, then bring visitors back with ads"],
          ["You have a small budget", "One of the two, not both"],
        ],
      },
      {
        heading: "What we watch out for",
        parts: [
          { title: "Cheap leads can be poor leads", text: "A form that takes one tap brings many names and few buyers. We add a question or two, then ask your team which leads were worth a call." },
          { title: "Meta counts in its own way", text: "Meta can credit itself with a sale that would have happened anyway. We put its number next to your store or CRM and show you both." },
          { title: "Ads wear out", text: "When the same people see one ad too often, results drop. We plan new pictures before that happens." },
        ],
      },
      { heading: "Pictures, video and other platforms", parts: [{ extra: "ad-creative" }, { extra: "other-ad-platforms" }] },
    ],
    steps: [
      { title: "Check tracking and past ads", text: "We look at what was counted and what worked." },
      { title: "Agree the offer", text: "A weak offer stays weak with a better picture. We settle this first." },
      { title: "Make the ads", text: "You approve every picture, clip and line." },
      { title: "Run a small test", text: "Two or three ideas, with enough budget to compare them fairly." },
      { title: "Keep what works", text: "We move money to the best idea and replace the worst." },
      { title: "Report each month", text: "Spend, leads or orders, and what your own system says." },
    ],
    faqs: [
      { q: "What does a Facebook ads agency do?", a: "It plans the offer, makes the ads, sets up tracking, runs the campaigns and reports what each lead or order cost." },
      { q: "Is Facebook better than Instagram for ads?", a: "You do not have to choose. Both run from one account, and we can see which one brings buyers." },
      { q: "How much should I spend?", a: "Enough to get a fair number of leads or orders for each idea you test. We work that out from your profit per sale." },
      { q: "Do I need video?", a: "It helps, and a phone clip is enough. We cut and caption what you send." },
      { q: "Who owns the ad account and the audiences?", a: "You do. We work inside your account." },
    ],
    related: ["google-ads", "social-media", "email-marketing", "ecommerce-cro"],
  },

  "lead-generation": {
    name: "Lead generation",
    path: "/services/lead-generation/",
    status: "live",
    icon: "chart",
    keyword: "lead generation services",
    line: "From first click to booked call",
    column: "Leads and team",
    price: null,
    priceConfirmed: false,
    priceDependsOn: "The price depends on the channels we use, whether you need a landing page or CRM setup and whether our agents make the calls. Ad spend and tool fees are separate.",
    title: "Lead Generation Services for B2B and Service Firms",
    description: "Lead generation built as one system: channel, landing page, quick follow-up, CRM and a report on what each good lead costs.",
    h1: "Lead generation services",
    answer:
      "We build the whole path from first click to booked call: the channel, the landing page, the form, the quick reply and the CRM. Then we report what a good lead costs you, not how many names you collected.",
    instead: { text: "Do you only want help with ads? See", to: "google-ads" },
    whoFor: [
      "Service firms that depend on calls and booked visits",
      "B2B firms that sell to a clear type of company",
      "Teams that get inquiries and answer them too late",
    ],
    included: [
      "A written definition of a good lead, agreed with you",
      "One or two channels to start: search, ads or B2B outreach",
      "A landing page with one clear action",
      "Leads sent to your CRM with their source",
      "An instant reply and an alert to the right person",
      "A monthly report on good leads, booked calls and cost",
    ],
    excluded: ["A promised number of leads or sales", "Bought email lists", "Ad spend, phone costs and tool fees", "Closing the sale, which stays with your team"],
    sections: [
      {
        heading: "Which channel suits you?",
        head: ["Channel", "Fits when", "Watch out for"],
        rows: [
          ["Google search ads", "People search when they need you", "Costly clicks in crowded trades"],
          ["Local SEO", "You serve an area and can wait some months", "Slow start"],
          ["Facebook and Instagram ads", "Your offer is easy to grasp in a picture", "Many weak leads if the form is too easy"],
          ["B2B email and LinkedIn", "You can name the companies you want", "Rules on contacting people differ by country, so we check them first"],
          ["Calling agents", "Leads need a quick call or a few questions", "Needs a good script and clean records"],
        ],
      },
      {
        heading: "Where leads get lost",
        parts: [
          { title: "Between the form and the first reply", text: "People who ask three firms often talk to the one that answers first. An instant message and an alert to your phone cost little and close that gap." },
          { title: "Between the lead and the CRM", text: "Leads in an inbox get forgotten. Each one should have an owner, a source and a next step." },
          { title: "Between sales and marketing", text: "If nobody says which leads were good, the ads keep bringing the wrong ones. We ask your team every week." },
        ],
      },
    ],
    steps: [
      { title: "Do the sums", text: "Profit per customer, share of leads that buy and what you can pay for one. Our free calculator uses the same method." },
      { title: "Define a good lead", text: "Place, size, need and timing. Everyone uses the same words." },
      { title: "Build the path", text: "Page, form, reply, CRM and tracking. We test it with our own leads first." },
      { title: "Start one channel", text: "One at a time, so you know what worked." },
      { title: "Listen to sales", text: "Each week your team marks the leads that were worth a call." },
      { title: "Add or stop", text: "We add a channel only when the first one pays." },
    ],
    faqs: [
      { q: "What do lead generation services include?", a: "Finding people who may buy, getting their details with permission, answering fast and passing the good ones to your sales team." },
      { q: "How much does a lead cost?", a: "It depends on your trade, your area and the channel. Nobody can tell you honestly before a test. We can work out the most you should pay." },
      { q: "Do you charge per lead?", a: "No. Paying per lead rewards quantity. We quote the work and report the quality." },
      { q: "Do you do B2B lead generation?", a: "Yes. We build a list of companies that fit, contact the right person and book the call. We follow the rules of each country on cold contact." },
      { q: "Can you work with our CRM?", a: "In most cases, yes. Tell us which one you use and we check it before we quote." },
    ],
    related: ["google-ads", "local-seo", "automation", "meta-ads"],
  },

  automation: {
    name: "AI automation",
    path: "/services/ai-automation/",
    status: "live",
    icon: "bolt",
    keyword: "ai automation agency",
    line: "Send leads to your CRM and cut repeat work",
    column: "AI",
    price: null,
    priceConfirmed: false,
    priceDependsOn: "The price depends on how many tools have to work together, how many steps the job has and whether you want us to look after it each month. Tool and AI fees are separate.",
    title: "AI Automation Agency for Small Businesses",
    description: "We connect your forms, inbox, CRM and sheets so leads get a quick reply and repeat work runs on its own, with a person in control.",
    h1: "AI automation agency for small businesses",
    answer:
      "We connect the tools you already use, so repeat work runs without copying and pasting. New leads reach your CRM, get a quick reply and alert the right person. AI is used only where a fixed rule cannot do the job.",
    instead: { text: "Does the task need decisions, not fixed steps? See", to: "ai-agents" },
    whoFor: [
      "Teams that copy the same details between two or three tools",
      "Firms that answer new leads hours later",
      "Owners who build the same report by hand every week",
    ],
    included: [
      "A list of repeat tasks, sorted by hours saved",
      "Automations in n8n, Zapier, Make or custom code",
      "An alert when a step fails",
      "Tests with real cases before launch",
      "A short written guide with a drawing of each flow",
      "Accounts in your name",
    ],
    excluded: ["Tool, message and AI usage fees", "Automations that send mass messages without consent", "A promise of hours or money saved", "Replacing your CRM, unless we quote it"],
    sections: [
      {
        heading: "Automation, chatbot or agent?",
        head: ["You need", "What fits"],
        rows: [
          ["The same steps every time, such as form to CRM to alert", "Automation, on this page"],
          ["Answers to customer questions, day and night", "A chatbot"],
          ["A task where each case is different and somebody has to judge", "An AI agent, with approval by a person"],
          ["Something you do twice a year", "Nothing. Do it by hand"],
        ],
      },
      {
        heading: "Good first automations",
        parts: [
          { title: "Quick reply to new leads", text: "A form, call or ad lead lands in the CRM, gets a message within moments and alerts the person on duty. If nobody answers, a reminder follows." },
          { title: "Appointments and reminders", text: "A booking creates the record, sends the details and reminds the customer the day before." },
          { title: "Documents into rows", text: "AI reads an invoice or order form and fills in the sheet. Unclear ones go to a person." },
          { title: "The weekly report", text: "Numbers from your ads, store and CRM arrive in one sheet on Monday morning." },
        ],
      },
      {
        heading: "Why automations break",
        parts: [{ title: "They fail quietly", text: "A password changes or a form gets a new field, and leads stop arriving. That is why each flow has an alert, a log and a named person who gets the warning." }],
      },
    ],
    steps: [
      { title: "List the repeat work", text: "Your team shows us what they do by hand." },
      { title: "Pick one", text: "Frequent, dull and easy to check." },
      { title: "Draw it", text: "You approve the steps before we build." },
      { title: "Build and test", text: "We use copies of real cases, including messy ones." },
      { title: "Go live", text: "It runs next to the old way until you trust it." },
      { title: "Hand over", text: "You get the accounts, the guide and the alert settings." },
    ],
    faqs: [
      { q: "What does an AI automation agency do?", a: "It connects your tools so routine steps run on their own, and uses AI for parts such as reading text or sorting messages." },
      { q: "Which tools do you use?", a: "n8n, Zapier, Make and custom code. The choice depends on what you already pay for and who will look after it." },
      { q: "Do I need a CRM first?", a: "It helps with leads. If you have none, we can start with a sheet and move later." },
      { q: "Is my customer data safe?", a: "We ask for the least access that works and keep accounts in your name. Before we start, you get a list of the tools that will see the data." },
      { q: "What happens when it breaks?", a: "You get an alert. We fix it under monthly care, or you call us when you need us." },
    ],
    related: ["ai-agents", "ai-chatbots", "lead-generation", "customer-support"],
  },

  ...moreServices,
};

/** The only services in the menu, in this order. Every other one is on the page with all services. */
export const mainServices: CatalogId[] = [
  "shopify-seo",
  "white-label",
  "local-seo",
  "ai-search",
  "google-ads",
  "lead-generation",
  "shopify-development",
  "automation",
  "audit",
];

/** In the order of the page with all services. Links that have no page of their own open a section on an existing page. */
export const catalog: Record<CatalogId, Entry> = {
  "shopify-seo": launch["shopify-seo"],
  "seo-services": added["seo-services"],
  "ecommerce-seo": added["ecommerce-seo"],
  "local-seo": added["local-seo"],
  "google-business-profile": added["google-business-profile"],
  "technical-seo": added["technical-seo"],
  "seo-content": added["seo-content"],
  "digital-pr": added["digital-pr"],
  audit: launch.audit,
  "seo-migration": added["seo-migration"],
  "international-seo": added["international-seo"],
  "b2b-saas-seo": added["b2b-saas-seo"],
  "ai-search": launch["ai-search"],
  geo: added.geo,
  "ai-chatbots": added["ai-chatbots"],
  "ai-agents": added["ai-agents"],
  automation: added.automation,
  "google-ads": added["google-ads"],
  "google-shopping": added["google-shopping"],
  "meta-ads": added["meta-ads"],
  "lead-generation": added["lead-generation"],
  "email-marketing": added["email-marketing"],
  "social-media": added["social-media"],
  "shopify-development": added["shopify-development"],
  "web-development": added["web-development"],
  "shopify-migration": added["shopify-migration"],
  "ecommerce-cro": added["ecommerce-cro"],
  "website-redesign": added["website-redesign"],
  "website-maintenance": added["website-maintenance"],
  "product-upload": launch["product-upload"],
  "white-label": launch["white-label"],
  "white-label-ppc": added["white-label-ppc"],
  "lead-follow-up": added["lead-follow-up"],
  "missed-call": added["missed-call"],
  "crm-setup": added["crm-setup"],
  "custom-crm": added["custom-crm"],
  "ghl-assistant": added["ghl-assistant"],
  "virtual-assistants": added["virtual-assistants"],
  "customer-support": added["customer-support"],
  "insurance-seo": added["insurance-seo"],
  "mortgage-seo": added["mortgage-seo"],
  "insurance-assistant": added["insurance-assistant"],
  "insurance-appointments": added["insurance-appointments"],
};

export const problems: { text: string; to: CatalogId }[] = [
  { text: "My store gets visitors but few orders", to: "ecommerce-cro" },
  { text: "I am moving to Shopify and worry about losing traffic", to: "shopify-migration" },
  { text: "ChatGPT names my competitors, not me", to: "ai-search" },
  { text: "Google is not showing my pages", to: "technical-seo" },
  { text: "People nearby find other firms on the map", to: "local-seo" },
  { text: "I pay for ads and cannot tell what they bring", to: "google-ads" },
  { text: "New leads wait hours for an answer", to: "automation" },
  { text: "First orders come in, second orders do not", to: "email-marketing" },
  { text: "My agency has more client work than staff", to: "white-label" },
];
