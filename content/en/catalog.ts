import type { IconName } from "../../components/Icon";
import type { AddedServiceId } from "../../lib/forms";
import type { Gated, Question } from "../types";

/**
 * Every service on the site: address, status, menu text and main keyword.
 * Services added after launch also keep their whole page here.
 *
 * "draft" shows in the preview only. The live menu, sitemap, forms and links leave it out.
 * Set a service to "live" once the team can deliver it.
 */
export type Status = "live" | "draft";

export const menuColumns = ["SEO", "AI", "Ads and email", "Store and website", "For agencies"] as const;

interface Entry {
  name: string;
  path: string;
  status: Status;
  icon: IconName;
  /** Left out for links to a section, which has no keyword of its own. */
  keyword?: string;
  /** Short line under the link, in the menu and on cards. */
  line: string;
  column?: (typeof menuColumns)[number];
}

export interface AddedService extends Entry {
  status: Status;
  keyword: string;
  /** Shown only when priceConfirmed is true. Until then the page says "Get a quote". */
  price: string | null;
  priceConfirmed: boolean;
  priceDependsOn: string;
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

export type Section =
  | { heading: string; intro?: string; parts: { title: string; text: string }[] }
  | { heading: string; intro?: string; head: string[]; rows: string[][] };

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
    icon: "chart",
    keyword: "seo audit services",
    line: "A ranked list of what to fix",
    column: "SEO",
  },
  "local-seo": {
    name: "Local SEO",
    path: "/about/#search",
    status: "live",
    icon: "search",
    line: "Google Business Profile and local searches",
    column: "SEO",
  },
  "ai-search": {
    name: "AI search (AEO)",
    path: "/services/ai-search-optimization/",
    status: "live",
    icon: "answer",
    keyword: "answer engine optimization",
    line: "Get named in ChatGPT and AI Overviews",
    column: "AI",
  },
  automation: {
    name: "AI automation",
    path: "/about/#web",
    status: "live",
    icon: "bolt",
    line: "Send leads to your CRM and cut repeat work",
    column: "AI",
  },
  "google-ads": {
    name: "Google Ads",
    path: "/about/#ads",
    status: "live",
    icon: "megaphone",
    line: "Search and Performance Max campaigns",
    column: "Ads and email",
  },
  "meta-ads": {
    name: "Facebook and Instagram ads",
    path: "/about/#ads",
    status: "live",
    icon: "megaphone",
    line: "Reach new buyers and bring visitors back",
    column: "Ads and email",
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
  "customer-support": {
    name: "Customer support",
    path: "/about/#assistants",
    status: "live",
    icon: "people",
    line: "Remote staff for your inbox and tickets",
  },
} satisfies Record<string, Entry>;

export type CatalogId = keyof typeof launch | AddedServiceId;

export const added: Record<AddedServiceId, AddedService> = {
  "shopify-migration": {
    name: "Shopify migration",
    path: "/services/shopify-migration/",
    status: "draft",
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
    related: ["shopify-seo", "shopify-development", "product-upload"],
  },

  "technical-seo": {
    name: "Technical SEO",
    path: "/services/technical-seo/",
    status: "draft",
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
    related: ["audit", "shopify-seo", "website-maintenance"],
  },

  "email-marketing": {
    name: "Email and Klaviyo",
    path: "/services/ecommerce-email-marketing/",
    status: "draft",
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
    status: "draft",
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
    status: "draft",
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
    status: "draft",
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
    status: "draft",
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
      "Service firms that lose enquiries in the evening",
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
    related: ["automation", "customer-support", "ai-search"],
  },

  "white-label-ppc": {
    name: "White label PPC",
    path: "/services/white-label-ppc/",
    status: "draft",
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
    status: "draft",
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
    status: "draft",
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
    related: ["shopify-seo", "technical-seo", "ecommerce-cro"],
  },
};

/** In menu order. Links that have no page of their own open a section on an existing page. */
export const catalog: Record<CatalogId, Entry> = {
  "shopify-seo": launch["shopify-seo"],
  "ecommerce-seo": added["ecommerce-seo"],
  "technical-seo": added["technical-seo"],
  audit: launch.audit,
  "local-seo": launch["local-seo"],
  "ai-search": launch["ai-search"],
  "ai-chatbots": added["ai-chatbots"],
  automation: launch.automation,
  "google-ads": launch["google-ads"],
  "meta-ads": launch["meta-ads"],
  "email-marketing": added["email-marketing"],
  "social-media": added["social-media"],
  "shopify-development": added["shopify-development"],
  "shopify-migration": added["shopify-migration"],
  "ecommerce-cro": added["ecommerce-cro"],
  "website-maintenance": added["website-maintenance"],
  "product-upload": launch["product-upload"],
  "white-label": launch["white-label"],
  "white-label-ppc": added["white-label-ppc"],
  "customer-support": launch["customer-support"],
};

export const problems: { text: string; to: CatalogId }[] = [
  { text: "My store gets visitors but few orders", to: "ecommerce-cro" },
  { text: "I am moving to Shopify and worry about losing traffic", to: "shopify-migration" },
  { text: "ChatGPT names my competitors, not me", to: "ai-search" },
  { text: "Google is not showing my pages", to: "technical-seo" },
  { text: "First orders come in, second orders do not", to: "email-marketing" },
  { text: "My agency has more client work than staff", to: "white-label" },
];
