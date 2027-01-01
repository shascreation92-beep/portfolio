import { Answer, PriceSentence } from "@/components/gates";
import { answers } from "@/config/facts";
import { isShown } from "@/lib/services";
import type { Page } from "../types";
import { catalog } from "./catalog";
import { questions as q } from "./questions";

export const audit: Page = {
  path: "/services/seo-audit/",
  parent: "/services/",
  lang: "en",
  title: "SEO Audit Services: Scope and Price - Nexven SEO",
  description: "SEO audit services with one fixed price. You get a ranked fix list your developer can use. See what we check, what is not included and what it costs.",
  h1: "SEO audit with a fix list your developer can use",
  crumb: "SEO audit",
  answer: (
    <p>
      Our SEO audit services find what stops your site from ranking and list the fixes in order of value. They suit store owners and agencies who want
      clear answers before paying for monthly work.
      <PriceSentence id="audit" currency="usd">
        {(price) => `An audit costs ${price}.`}
      </PriceSentence>
    </p>
  ),
  form: "audit",
  service: { id: "audit", name: "SEO audit services", area: "United States and United Kingdom", currency: "usd" },
  glance: {
    title: "At a glance",
    rows: [
      { label: "For", value: "Stores, service firms and agencies" },
      { label: "Price", value: "One fixed price for one site" },
      { label: "You get", value: "A ranked list, written for the person who fixes it" },
      { label: "We need", value: "View access to Search Console and Analytics" },
      { label: "Ready in", ready: Boolean(answers.auditWorkingDays), value: <Answer id="auditWorkingDays">{(value) => `${value} working days`}</Answer> },
    ],
  },
  blocks: [
    {
      kind: "table",
      heading: "What we check",
      intro: "We look at these areas on every site. For a store, most of the time goes to collections, products and filters.",
      head: ["Area", "Questions we answer"],
      rows: [
        ["Reach", "Can Google open every page that matters? Is anything blocked by mistake?"],
        ["Index", "Which pages does Google keep, which does it skip, and which should not be there?"],
        ["Addresses", "Do old links redirect? Is the same page on several addresses?"],
        ["Page basics", "Does each page have its own title, one main heading and a clear topic?"],
        ["Content", "Do pages answer what buyers ask, or do they repeat the supplier's text?"],
        ["Links inside the site", "Can a visitor and Google reach key pages in a few clicks?"],
        ["Speed on a phone", "What makes the page slow, and which script or image causes it?"],
        ["Structured data", "Is the markup valid, and does it match what the page shows?"],
        ["Search data", "Which pages get seen but not clicked, and which searches are you close on?"],
        ["Competitors", "What do the pages above you have that yours do not?"],
      ],
    },
    {
      kind: "scope",
      heading: "What is in the price",
      included: [
        "A check of one site in one language",
        "A ranked fix list with the page, the problem and the fix",
        "Screenshots, so nobody has to guess what we mean",
        "A sheet your developer can sort and tick off",
        "The first five things to do, if you have time for no more",
        "One call to go through the list",
      ],
      excluded: [
        "Making the fixes, which we quote separately",
        "Writing new pages or articles",
        "Security testing of any kind",
        "A check of ad accounts",
        "Sites in several languages, unless we agree on a price first",
        "A forecast of traffic or sales",
      ],
    },
    {
      kind: "prose",
      heading: "How we rank the fixes",
      body: (
        <>
          <p>
            Free tools give every site hundreds of warnings. Most do not matter. We put each problem through three questions: how many important pages does
            it touch, how much could it change and how long does it take to fix?
          </p>
          <p>
            A collection page that Google cannot reach comes before a missing image description on a blog post from 2019. Every item says why it has its
            place, so you can disagree with us and move it.
          </p>
        </>
      ),
    },
    {
      kind: "table",
      heading: "What one line of the fix list looks like",
      intro: "This is the format only. It is an example we wrote for this page, and it does not come from a client site.",
      head: ["Part", "Example"],
      rows: [
        ["Problem", "Product links in collections use the long address with the collection name in it"],
        ["Where", "The product card file in the theme"],
        ["Why it matters", "Google finds two addresses for each product and has to pick one"],
        ["Fix", "Link to the short product address"],
        ["Who", "Theme developer"],
        ["How to check", "Open a collection, hover over a product and read the address"],
      ],
    },
    {
      kind: "steps",
      heading: "How the audit runs",
      steps: [
        { when: "Before we start", title: "Scope and price in writing", text: "You send the site address. We confirm what is covered and what it costs." },
        { when: "Week 1", title: "Access and checks", text: "You give us view access. We crawl the site, read the search data and look at key pages by hand." },
        { when: "Then", title: "Write and rank", text: "We remove the noise, group the problems and put them in order." },
        { when: "Last step", title: "The call", text: "We go through the list with you and your developer and answer questions." },
      ],
    },
    {
      kind: "prose",
      heading: "Audits for online stores",
      body: (
        <>
          <p>
            An e-commerce SEO audit has its own problems. Stores have many near-copies of the same page, products that come and go, and filters that
            create new addresses with every click. We spend time on these questions:
          </p>
          <ul>
            <li>Which filter pages does Google crawl, and does it need to?</li>
            <li>What happens to a product page when the item sells out for good?</li>
            <li>Are there categories people search for that have no page?</li>
            <li>Which app scripts load on pages that do not use them?</li>
          </ul>
          <p>
            On Shopify, we also check the theme for leftovers. Shopify&rsquo;s own help pages say that removing an app does not always remove its code.
          </p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "After the audit",
      body: (
        <>
          <p>You have three good options, and none of them locks you in:</p>
          <ul>
            <li>Give the list to your own developer. It is written for that.</li>
            <li>
              Ask us to make the fixes for a separate price.
              {isShown("technical-seo") && (
                <>
                  {" "}
                  That is our <a href={catalog["technical-seo"].path}>technical SEO service</a>.
                </>
              )}
            </li>
            <li>
              Move to monthly work. For stores, that is our <a href="/services/shopify-seo/">Shopify SEO service</a>.
            </li>
          </ul>
          <p>If the audit shows your site is in good shape, we tell you. You will have paid for a clear answer, and you can spend the rest elsewhere.</p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "When a free check is enough",
      body: (
        <p>
          If you have fewer than about 20 pages and no traffic yet, you probably do not need a paid audit. Set up Search Console, fix the errors it shows
          and ask for our <a href="/#form">free site review</a>. Buy the audit when you have pages that earn money and you need to know what holds them
          back.
        </p>
      ),
    },
    {
      kind: "prices",
      heading: "Audit price",
      intro: "One price for one site. There is no charge until we agree on the scope.",
      ids: ["audit"],
      currency: "both",
    },
    { kind: "proof", heading: "Sample audit and reviews", samples: ["audit-pages", "audit-review"] },
    {
      kind: "faq",
      heading: "Questions about audits",
      items: [q.auditWhat, q.auditCost, q.auditDeliverables, q.auditTime, q.auditFix, q.auditAccess, q.auditOften],
    },
  ],
};
