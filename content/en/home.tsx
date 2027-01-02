import { Claim, Pending } from "@/components/gates";
import { claims } from "@/config/facts";
import type { Page } from "../types";
import { questions as q } from "./questions";
import { serviceLines } from "./services";

export const home: Page = {
  path: "/",
  lang: "en",
  title: "SEO for Online Stores and Agencies - Nexven SEO",
  description: "Nexven SEO helps Shopify and e-commerce stores get found, and does white label work for agencies. See what is included, how it works and what it costs.",
  h1: "You run it. We grow it.",
  crumb: "Home",
  answer: (
    <>
      <p className="lead-line">SEO for online stores and the agencies that serve them.</p>
      <p>
        We fix Shopify and e-commerce sites, write the pages buyers search for and show you the Search Console numbers each month. We do not guarantee
        rankings, because nobody honestly can.
      </p>
    </>
  ),
  form: "site-review",
  secondLink: { label: "See prices", path: "/pricing/" },
  formFirst: true,
  h1Phrase: "We grow it.",
  tagline: "Shopify SEO and white label SEO",
  strip: { label: "Where your buyers look", names: ["Google Search", "AI Overviews", "ChatGPT", "Gemini", "Perplexity"] },
  blocks: [
    {
      kind: "links",
      heading: "Who we help",
      wideFirst: true,
      items: [
        {
          title: "Shopify stores in the USA",
          text: "Technical fixes, collection pages and product pages, priced in dollars.",
          path: "/services/shopify-seo/",
          icon: "bag",
          price: "shopify-seo",
        },
        {
          title: "Shopify stores in the UK",
          text: "The same kind of work, priced in pounds and written for UK shoppers, delivery and returns.",
          path: "/uk/shopify-seo-agency/",
          icon: "search",
        },
        {
          title: "Agencies that need an SEO team",
          text: "We do the audits, content and reports under your name. Your client stays your client.",
          path: "/services/white-label-seo/",
          icon: "people",
          price: "white-label",
        },
        {
          title: "Local service businesses",
          text: "Trades, clinics and local firms that need calls. We work on your Google profile, service pages and reviews.",
          path: "/services/local-seo/",
          icon: "shield",
        },
      ],
    },
    { kind: "problems", heading: "What is going wrong?", intro: "Pick the line that sounds like you." },
    {
      kind: "steps",
      heading: "How it works",
      picture: "/",
      steps: [
        { when: "First", title: "We check your site and your competitors", text: "We read your site the way Google does and look at who ranks for the things you sell." },
        { when: "Then", title: "You get a fix list in order of value", text: "Each item says what is wrong, where it is and why it comes before the next one." },
        { when: "Next", title: "We do the work", text: "Technical fixes come first. Collection pages, product pages and guides follow." },
        { when: "Every month", title: "You get one clear report", text: "It shows what we did, what changed in Search Console and what we plan to do next." },
      ],
    },
    {
      kind: "jobs",
      heading: "Start with a smaller job",
      intro: "You do not have to sign up for monthly work. These three stand on their own.",
      items: [
        { title: "SEO audit", text: "A ranked fix list your developer can use.", path: "/services/seo-audit/", price: "audit" },
        { title: "Answer engine optimization", text: "We work on getting you named by ChatGPT, Gemini, Perplexity and Google.", path: "/services/ai-search-optimization/", price: "ai-search" },
        { title: "Shopify product upload", text: "Send a sheet and images. We check, format and import the products.", path: "/services/shopify-product-upload/", price: "product-upload" },
      ],
      also: { label: "We also do this work", items: [...serviceLines.map(({ id, title }) => ({ title, path: `/about/#${id}` })), { title: "See all services", path: "/services/" }] },
    },
    {
      kind: "jobs",
      heading: "Free tools",
      intro: "Use them now. They ask for no email address.",
      items: [
        { title: "SEO checker", text: "Type in a page address and see what to fix first.", path: "/tools/seo-checker/" },
        { title: "Shopify SEO audit", text: "Fourteen questions about your store, with the fix for each problem.", path: "/tools/shopify-seo-audit/" },
        { title: "Lead generation ROI calculator", text: "What a lead costs you, and the most it may cost.", path: "/tools/lead-generation-roi-calculator/" },
      ],
      also: {
        label: "More tools and guides",
        items: [
          { title: "Google Ads budget calculator", path: "/tools/google-ads-budget-calculator/" },
          { title: "Schema generator", path: "/tools/schema-generator/" },
          { title: "Free templates", path: "/tools/templates/" },
          { title: "See all tools", path: "/tools/" },
          { title: "See all guides", path: "/guides/" },
        ],
      },
    },
    {
      kind: "prose",
      heading: "What we will not do",
      body: (
        <p>
          No paid links. No fake reviews. No &ldquo;number one in 30 days&rdquo;. Paid links break Google&rsquo;s spam policies and can cost you the traffic you
          already have. If we cannot help, we say so.
        </p>
      ),
    },
    { kind: "proof", heading: "Results and reviews", samples: ["store-review"] },
    {
      kind: "prose",
      heading: "Who you deal with",
      ready: claims.founderStory,
      body: (
        <>
          <Claim id="founderStory">
            <p>
              Nexven SEO is a small remote team. <a href="/about/">Read about us</a>.
            </p>
          </Claim>
          <Pending what="your name, role and photo" />
        </>
      ),
    },
    { kind: "faq", heading: "Common questions", items: [q.guarantee, q.seoCost, q.teamPlace, q.ownership, q.seoDead] },
  ],
};
