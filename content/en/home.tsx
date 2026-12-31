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
  h1: "SEO for online stores and the agencies that serve them",
  crumb: "Home",
  answer: (
    <p>
      We fix Shopify and e-commerce sites, write the pages buyers search for and show you the Search Console numbers each month. We do not guarantee
      rankings, because nobody honestly can.
    </p>
  ),
  form: "site-review",
  secondLink: { label: "See prices", path: "/pricing/" },
  formFirst: true,
  h1Phrase: "online stores",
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
      kind: "links",
      heading: "Smaller jobs you can start with",
      intro: "You do not have to sign up for monthly work. These three stand on their own.",
      items: [
        { title: "SEO audit", text: "One fixed price for a ranked fix list your developer can use.", path: "/services/seo-audit/", icon: "chart", price: "audit" },
        {
          title: "Answer engine optimization",
          text: "We track the questions your buyers ask in Google, ChatGPT, Gemini and Perplexity, and work on getting you named.",
          path: "/services/ai-search-optimization/",
          icon: "answer",
          price: "ai-search",
        },
        {
          title: "Shopify product upload",
          text: "Send a sheet and images. We check, format and import the products.",
          path: "/services/shopify-product-upload/",
          icon: "box",
          price: "product-upload",
        },
      ],
    },
    {
      kind: "cards",
      heading: "Everything else we do",
      intro: "SEO for stores and agencies is our main work. We can also run these for you, one at a time or together.",
      items: serviceLines.map(({ id, icon, title, text, tools }) => ({ icon, title, text, tools: tools.slice(0, 4), path: `/about/#${id}` })),
    },
    {
      kind: "cards",
      heading: "What we check first on a store",
      items: [
        { icon: "search", title: "Can Google reach it?", text: "Blocked pages, broken links and old addresses with no redirect" },
        { icon: "pen", title: "Do collections say anything?", text: "Collection pages with a title and a grid, and no text to rank" },
        { icon: "copies", title: "Is one product on many addresses?", text: "Copies made by filters, tags and collection links" },
        { icon: "bolt", title: "What slows the theme?", text: "Scripts from apps, including apps you removed" },
        { icon: "answer", title: "Do pages answer buyers?", text: "Size, delivery, returns and fit, in plain words" },
        { icon: "chart", title: "Do AI tools name you?", text: "Whether ChatGPT, Gemini and Perplexity mention you for the questions that matter" },
      ],
    },
    {
      kind: "steps",
      heading: "How it works",
      steps: [
        { when: "First", title: "We check your site and your competitors", text: "We read your site the way Google does and look at who ranks for the things you sell." },
        { when: "Then", title: "You get a fix list in order of value", text: "Each item says what is wrong, where it is and why it comes before the next one." },
        { when: "Next", title: "We do the work", text: "Technical fixes come first. Collection pages, product pages and guides follow." },
        { when: "Every month", title: "You get one clear report", text: "It shows what we did, what changed in Search Console and what we plan to do next." },
      ],
    },
    {
      kind: "prose",
      heading: "What we will not do",
      body: (
        <>
          <p>No paid links. No fake reviews. No &ldquo;number one in 30 days&rdquo;. If we cannot help, we say so.</p>
          <p>
            Paid links break Google&rsquo;s spam policies and can cost you the traffic you already have. A site that sells for a living should not carry
            that risk so an agency can show quick results.
          </p>
        </>
      ),
    },
    { kind: "proof", heading: "Results and reviews", samples: ["store-review", "logos", "numbers"] },
    {
      kind: "prose",
      heading: "Proof you can check today",
      ready: claims.ownSiteAuditPublic,
      body: (
        <Claim id="ownSiteAuditPublic">
          <p>
            We audited our own old website, found it was failing at the basics and rebuilt it. <a href="/work/">Read what we found and what we changed</a>.
          </p>
        </Claim>
      ),
    },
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
