import { Claim, Pending } from "@/components/gates";
import { claims } from "@/config/facts";
import type { Page } from "../types";
import { questions as q } from "./questions";
import { serviceLines } from "./services";

export const home: Page = {
  path: "/",
  lang: "en",
  title: "SEO, Ads, Websites and AI Automation - Nexven SEO",
  description: "One team for SEO, Google and Facebook ads, Shopify and websites, CRM and AI automation. See what we do, how it works and get a quote.",
  h1: "You run it. We grow it.",
  crumb: "Home",
  answer: (
    <>
      <p className="lead-line">SEO, Ads, Websites and AI Automation for Growing Businesses</p>
      <p>
        Get found on Google, turn visitors into buyers and let automation handle the repeat work. One team for all of it, with clear monthly reports.
      </p>
    </>
  ),
  form: "site-review",
  secondLink: { label: "See prices", path: "/pricing/" },
  formFirst: true,
  h1Phrase: "We grow it.",
  tagline: "For stores, agencies and local firms",
  strip: { label: "Where your buyers look", names: ["Google Search", "AI Overviews", "ChatGPT", "Gemini", "Perplexity"] },
  blocks: [
    {
      kind: "links",
      heading: "Who we help",
      mosaic: true,
      items: [
        {
          title: "Shopify stores in the USA",
          text: "Technical fixes, collection pages and product pages, priced in dollars.",
          path: "/services/shopify-seo/",
          icon: "bag",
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
        },
        {
          title: "Local service businesses",
          text: "Trades, clinics and local firms that need calls. We work on your Google profile, service pages and reviews.",
          path: "/services/local-seo/",
          icon: "shield",
        },
        {
          title: "Businesses that need leads",
          text: "Google, Facebook and Instagram ads, the page they lead to, and a quick reply to every inquiry.",
          path: "/services/lead-generation/",
          icon: "megaphone",
        },
        {
          title: "Teams buried in repeat work",
          text: "We connect your forms, email and CRM, so reminders, follow-ups and data entry run by themselves.",
          path: "/services/ai-automation/",
          icon: "bolt",
        },
      ],
    },
    { kind: "brands", heading: "Brands we’ve worked on", intro: "Work delivered through partner companies." },
    { kind: "problems", heading: "What is going wrong?", intro: "Pick the line that sounds like you." },
    {
      kind: "steps",
      heading: "How it works",
      picture: "/",
      steps: [
        { when: "First", title: "We look at what you have", text: "Your website, your ads, your leads and the tasks that eat your time. We also check what your competitors do." },
        { when: "Then", title: "You get a plan in order of value", text: "Each item says what we would do, why it matters and why it comes before the next one." },
        { when: "Next", title: "We do the work", text: "SEO, ads, web pages or automation, whichever you chose. The most useful job comes first." },
        { when: "Every month", title: "You get one clear report", text: "It shows what we did, what changed in your traffic, leads or sales, and what we plan to do next." },
      ],
    },
    {
      kind: "jobs",
      heading: "Start with a smaller job",
      intro: "You do not have to sign up for monthly work. These three stand on their own.",
      items: [
        { title: "SEO audit", text: "A ranked fix list your developer can use.", path: "/services/seo-audit/", price: "audit" },
        { title: "AI chatbot", text: "It answers common questions from your own pages and passes hard ones to you.", path: "/services/ai-chatbot-development/" },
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
