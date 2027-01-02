import { Answer, PriceSentence } from "@/components/gates";
import { answers } from "@/config/facts";
import type { Page } from "../types";
import { questions as q } from "./questions";
import { shopifyVersions } from "./shopify-seo";

export const ukShopifySeo: Page = {
  path: "/uk/shopify-seo-agency/",
  lang: "en-GB",
  versions: { group: shopifyVersions, hreflang: "en-GB" },
  title: "Shopify SEO Agency for UK Stores - Nexven SEO",
  description: "A Shopify SEO agency for UK stores. Collection pages, delivery and returns pages, and theme fixes, with prices in pounds and calls in UK hours.",
  h1: "Shopify SEO agency for UK stores",
  crumb: "Shopify SEO, UK",
  answer: (
    <p>
      Nexven SEO is a remote Shopify SEO agency that works with UK stores. We improve the pages British shoppers land on, from category to checkout
      questions, and sort out the technical faults behind them.
      <PriceSentence id="shopify-seo" currency="gbp">
        {(price) => `Monthly work is priced ${price}.`}
      </PriceSentence>
    </p>
  ),
  form: "uk-store-review",
  service: { id: "shopify-seo", name: "Shopify SEO for UK stores", area: "United Kingdom", currency: "gbp" },
  otherVersion: { text: "Selling in the USA?", label: "View the USA page", path: "/services/shopify-seo/" },
  glance: {
    title: "Working with a UK store",
    rows: [
      { label: "Prices", value: "In pounds, fixed in writing" },
      { label: "Spelling", value: "British English on every page" },
      { label: "Contract", value: "Direct with us, no reseller" },
      { label: "Call hours", ready: Boolean(answers.ukCallHours), value: <Answer id="ukCallHours">{(value) => `${value} UK time`}</Answer> },
      { label: "Where we are", value: "A remote team with no UK office, and we say so" },
    ],
  },
  blocks: [
    {
      kind: "prose",
      heading: "UK shoppers search differently",
      body: (
        <>
          <p>
            A store that uses American text loses British searches. People here type sofa, duvet, trainers and jewellery. They search in centimetres and
            stone, and they add &ldquo;UK&rdquo; when results look foreign. We check the words your customers use and write your collections around
            them.
          </p>
          <p>
            Many UK stores also run on a theme or product feed written for the US market. We look for dollar signs, zip codes, &ldquo;shipping&rdquo;
            in place of &ldquo;delivery&rdquo; and dates in the wrong order. Each one makes a shopper wonder whether you really deliver to them.
          </p>
        </>
      ),
    },
    {
      kind: "table",
      heading: "Delivery and returns pages that earn their place",
      intro: "Shoppers look for these answers before they buy, and often on Google. They are usually hidden in one long policy page.",
      head: ["What people ask", "Where it often goes wrong", "What we write"],
      rows: [
        ["Do you deliver to the Highlands or Northern Ireland?", "A surcharge appears at checkout with no warning", "A delivery table by area, linked from product pages"],
        ["When will a large item arrive?", "“3 to 5 days” on a made-to-order sofa", "Lead time for each range, and what happens on delivery day"],
        ["Can I send it back?", "A policy copied from a US template", "The 14-day right to cancel an online order, your own terms and who pays for the return"],
        ["Is VAT included?", "Prices change late in checkout", "One clear line near the price"],
      ],
      after: <p>We write these pages from the terms you give us. They are not legal advice, so have your own adviser check the policy itself.</p>,
    },
    {
      kind: "scope",
      heading: "What the monthly work covers",
      included: [
        "Research into the words UK shoppers use for what you sell",
        "Collection pages, with headings and answers for each category",
        "Delivery, returns and size guide pages",
        "Fixes for duplicate addresses, redirects and slow theme code",
        "Setup checks if you sell in more than one country",
        "Useful guides that link to the products they mention",
        "A monthly summary with clicks, pages improved and next steps",
      ],
      excluded: [
        "Paid placements in blogs or directories",
        "Legal wording for terms and policies",
        "Google Ads, Meta ads or their budgets",
        "Photography and video",
        "A UK office address or in-person meetings",
        "Any promise of a place on page one",
      ],
    },
    {
      kind: "prose",
      heading: "Selling in the UK, Ireland and further",
      body: (
        <>
          <p>
            Plenty of UK shops add euro or dollar prices and end up with three copies of the same page. Google then has to guess which one to show. The
            fix is a set of tags called hreflang, which tells it that one page is for the UK and another is for Ireland.
          </p>
          <p>
            The tags only work when every version points to the others. We check that on your store, along with the default page for visitors from
            anywhere else. If a country page changes nothing except the currency symbol, we will tell you whether it is worth keeping.
          </p>
        </>
      ),
    },
    {
      kind: "table",
      heading: "Agency, freelancer or app?",
      intro: "You have three sensible options. This is how they compare for a small or mid-sized UK store.",
      head: ["Option", "Good for", "Watch out for"],
      rows: [
        ["A larger UK agency", "Big catalogues, face-to-face meetings and several services at once", "You may pay for account managers. Ask who does the work"],
        ["A freelancer", "One clear job, such as titles or a migration check", "Holidays and sickness stop the work. Ask who covers"],
        ["An SEO app", "Bulk edits and structured data", "It does not know your customers, and it can slow the theme"],
        ["A small remote team like ours", "Steady monthly work on pages and theme, with the price agreed in writing", "No UK office, and we cannot visit your warehouse"],
      ],
    },
    {
      kind: "steps",
      heading: "How the first quarter runs",
      steps: [
        { when: "Week 1", title: "Look at the store together", text: "One call to learn your margins, best sellers and delivery rules. We ask which products you would like to sell more of." },
        { when: "Weeks 2 and 3", title: "Clear the faults", text: "We fix missing redirects, repeated addresses, titles in American English and scripts left behind by old apps." },
        { when: "Weeks 4 to 8", title: "Rebuild key categories", text: "We rewrite your most valuable collections one at a time. You approve the text for the first one, and the rest follow its style." },
        { when: "Weeks 9 to 12", title: "Answer the buying questions", text: "Delivery, returns, sizing and care pages, each linked from the products they help to sell." },
        { when: "After that", title: "Plan by season", text: "We work ahead of bank holiday sales, Black Friday and the last Christmas delivery dates." },
      ],
    },
    {
      kind: "prose",
      heading: "An example: a furniture shop",
      body: (
        <>
          <p>
            This is an example of the method, not a client story. Take a shop with one collection called &ldquo;Sofas&rdquo; and 140 products behind
            filters. Shoppers search for corner sofas, two-seater sofas and sofas that fit through a narrow door.
          </p>
          <p>
            We would turn the first two into their own collections. The third becomes a guide on measuring for delivery, with a link to the models that
            come in parts. The filters stay for browsing. The shop then has three useful pages where it had one crowded one.
          </p>
        </>
      ),
    },
    {
      kind: "prices",
      heading: "Prices in pounds",
      intro: "These are set prices in pounds. They do not move with the exchange rate.",
      ids: ["shopify-seo", "audit", "product-upload"],
      currency: "gbp",
      after: (
        <p>
          Not ready for monthly work? <a href="/services/seo-audit/">An audit</a> gives you a list to work from.
        </p>
      ),
    },
    {
      kind: "prose",
      heading: "What to ask any agency before you sign",
      body: (
        <>
          <p>Ask us these, and ask the others on your list too.</p>
          <ul>
            <li>Who edits the theme, and is that in the price?</li>
            <li>Do you ever pay for links? The safe answer is no.</li>
            <li>What will I see in month one?</li>
            <li>What happens to the content and accounts if we leave?</li>
            <li>Can you show me the Search Console data behind that case study?</li>
          </ul>
          <p>
            An agency that promises a position is promising something Google controls. Ask what they will do each month, then judge them on that.
          </p>
        </>
      ),
    },
    { kind: "proof", heading: "A UK client story", samples: ["case-1", "store-review"] },
    {
      kind: "faq",
      heading: "Questions from UK stores",
      items: [q.whatAgencyDoes, q.ukHours, q.vat, q.teamPlace, q.shopifyOwnSeo, q.bestApp, q.ownership, q.cancel],
    },
  ],
};
