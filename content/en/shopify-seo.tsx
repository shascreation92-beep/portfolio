import { Answer, PriceSentence } from "@/components/gates";
import { answers } from "@/config/facts";
import type { Page } from "../types";
import { questions as q } from "./questions";

const from = (price: string) => `Prices start ${price}.`;

export const shopifyVersions = "shopify-seo";

export const shopifySeo: Page = {
  path: "/services/shopify-seo/",
  parent: "/services/",
  lang: "en",
  versions: { group: shopifyVersions, hreflang: "en", isDefault: true },
  title: "Shopify SEO Services and Prices - Nexven SEO",
  description: "Shopify SEO services for US stores: theme fixes, collection pages, product pages and a monthly report. See the scope, the timeline and the price.",
  h1: "Shopify SEO services for US stores",
  crumb: "Shopify SEO, USA",
  answer: (
    <p>
      Our Shopify SEO services help US stores get found on Google. We fix the theme, write collection and product pages, and report each month. They suit
      stores that already sell and want more buyers from search.
      <PriceSentence id="shopify-seo" currency="usd">
        {from}
      </PriceSentence>
    </p>
  ),
  form: "store-review",
  service: { id: "shopify-seo", name: "Shopify SEO services", area: "United States", currency: "usd" },
  otherVersion: { text: "Selling in the UK?", label: "View the UK page", path: "/uk/shopify-seo-agency/" },
  glance: {
    title: "At a glance",
    rows: [
      { label: "For", value: "Shopify stores selling in the USA" },
      { label: "First fixes", value: "Weeks 2 to 4" },
      { label: "Collection pages", value: "From month 2" },
      { label: "Report", value: "Once a month, in plain English" },
      { label: "Call hours", ready: Boolean(answers.usCallHours), value: <Answer id="usCallHours">{(value) => `${value} Eastern Time`}</Answer> },
    ],
  },
  blocks: [
    {
      kind: "scope",
      heading: "What you get each month",
      included: [
        "Technical fixes in your theme, starting with the ones that block sales",
        "Titles, descriptions and headings for collections and products",
        "New text for collection pages that people search for",
        "Product page answers on size, material, shipping and returns",
        "Internal links between guides, collections and products",
        "Redirects for products and collections you remove",
        "One report with the work done and the Search Console numbers",
      ],
      excluded: [
        "Paid links of any kind",
        "Ad spend and ad management",
        "A new theme or a full store redesign",
        "Product photography",
        "The monthly cost of apps you choose to keep",
        "A promise of a certain position or income",
      ],
    },
    {
      kind: "table",
      heading: "What we fix on a Shopify store",
      intro: "Shopify handles many basics for you. It adds canonical tags, builds the sitemap and turns on SSL. These are the parts it leaves to you.",
      head: ["Problem", "What it does to you", "What we do"],
      rows: [
        ["Collection pages with no text", "Google sees a grid of products and little to rank", "Write a short intro and answer the questions buyers ask about that category"],
        ["Copied supplier descriptions", "Your page matches many other stores", "Rewrite the products that sell most, then work down the list"],
        ["Links to products through collections", "One product sits on several addresses", "Change the theme links so they point to the main product address"],
        ["Old app code left in the theme", "Pages load scripts that do nothing", "Find the leftover code and remove it on a copy of your theme"],
        ["Deleted products with no redirect", "Visitors and links end on an error page", "Redirect each one to the closest product or collection"],
        ["Titles cut off or repeated", "Shoppers cannot tell your results apart", "Write one clear title for each page that matters"],
      ],
    },
    {
      kind: "prose",
      heading: "Filter pages need a plan",
      body: (
        <>
          <p>
            Filters for size, color and price can create thousands of addresses from a small catalog. Google says the best way to keep it out of filter
            pages you do not need is a rule in robots.txt. Shopify&rsquo;s default file already blocks sorted collections and collections that combine
            several tags.
          </p>
          <p>
            Some filters deserve their own page. If people search for &ldquo;walnut dining table&rdquo;, that should be a real collection with its own
            title, text and products. A filter result will rarely do that job. We go through your filters, pick the few with demand and turn those into
            collections. The rest stay useful for shoppers and out of Google&rsquo;s way.
          </p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "Who edits your theme",
      body: (
        <>
          <p>
            We work on a copy of your theme, never on the live one. You get a preview link, look at the change and say yes before it is published. If
            something goes wrong, the old theme is still there and can be put back in a minute.
          </p>
          <p>
            Already have a developer you trust? We write the instructions with the file name, the reason and a screenshot, and check the result when it is
            done.
          </p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "Moving to Shopify, or just moved",
      body: (
        <>
          <p>
            Most traffic lost in a move comes from old addresses that lead nowhere. Shopify uses fixed folders such as /products/ and /collections/, so
            nearly every address changes when you come from another platform.
          </p>
          <ul>
            <li>
              <strong>Before the move:</strong> we list every page that gets visits or links and match it to its new address.
            </li>
            <li>
              <strong>On the day:</strong> we load the redirects, test them and send Google the new sitemap.
            </li>
            <li>
              <strong>After the move:</strong> we watch Search Console for errors and fix what we missed.
            </li>
          </ul>
          <p>
            If the move has already happened, we compare old and new addresses and look for the gaps. That check tells us whether the lost traffic can
            come back.
          </p>
        </>
      ),
    },
    {
      kind: "steps",
      heading: "The first four months",
      intro: "The order can change after the first check, because a store with broken redirects needs those before it needs new text.",
      steps: [
        { when: "Week 1", title: "Access and check", text: "You give us a collaborator account and view access to Search Console. We check the store and agree on the fix list." },
        { when: "Weeks 2 to 4", title: "Technical fixes", text: "Redirects, duplicate addresses, titles, leftover app code and anything that stops Google from reading a page." },
        { when: "Month 2", title: "Collection pages", text: "We start with the categories that already show in Google but sit too low to get clicks." },
        { when: "Month 3", title: "Products and first guides", text: "Better text for your best sellers, and one or two guides that answer questions buyers ask before they choose." },
        { when: "Month 4 onward", title: "Repeat what works", text: "We use the numbers to choose the next pages. If something is not working, the report says so and we change the plan." },
      ],
    },
    {
      kind: "prose",
      heading: "Written for US shoppers",
      body: (
        <>
          <p>
            Small details decide whether a page fits the way people search and buy. We use US words and sizes, such as couch, comforter and inches. We
            put shipping cost and delivery time near the price, because that is often the last question before checkout. We say whether sales tax is added
            at checkout.
          </p>
          <p>
            We also plan around your calendar. Pages for Black Friday and the holidays need to be live weeks before the sale. The address should stay the
            same every year, so the page keeps the links it earns.
          </p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "How this helps in AI answers",
      body: (
        <p>
          Google says the normal basics of search apply to its AI features, and that no special file or markup is needed. A collection page that answers
          real questions in plain words is easier to quote than one that only shows products. If AI answers are your main worry, look at{" "}
          <a href="/services/ai-search-optimization/">answer engine optimization</a>, where we track who gets named.
        </p>
      ),
    },
    {
      kind: "prices",
      heading: "Shopify SEO prices",
      intro: "Prices are in US dollars. The monthly price depends on the number of products, the state of the theme and how many pages need writing. The audit and the upload can be bought on their own.",
      ids: ["shopify-seo", "audit", "product-upload"],
      currency: "usd",
      after: (
        <p>
          You see the full price before you sign. <a href="/pricing/">Compare all prices</a>.
        </p>
      ),
    },
    {
      kind: "prose",
      heading: "When you should not hire us",
      body: (
        <>
          <p>
            If your store is new and has no sales yet, start with the free settings in Shopify and with our guide, <a href="/guides/is-shopify-good-for-seo/">Is Shopify good for SEO?</a>{" "}
            Monthly SEO is slow, and it will not test whether people want your product.
          </p>
          <p>
            If you need sales this month, ads are faster. If you only want to know what is wrong, buy the <a href="/services/seo-audit/">audit</a> and
            stop there.
          </p>
        </>
      ),
    },
    { kind: "proof", heading: "Client results", samples: ["case-1", "store-review"] },
    {
      kind: "faq",
      heading: "Questions about Shopify SEO",
      items: [q.shopifyCostUs, q.shopifyIncluded, q.shopifyTime, q.shopifyWhoEdits, q.usHours, q.migration, q.shopifyGood, q.guarantee],
    },
  ],
};

