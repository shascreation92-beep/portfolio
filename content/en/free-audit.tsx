import type { Page } from "../types";

export const freeAudit: Page = {
  path: "/free-seo-audit/",
  lang: "en",
  title: "Free SEO Audit and AI Visibility Check - Nexven SEO",
  description: "Send your site and a few questions your buyers ask. A person checks the site, looks at who AI tools name and emails you what to fix first.",
  h1: "Free SEO audit and AI visibility check",
  crumb: "Free SEO audit",
  answer: (
    <p>
      Send us your address and a few questions your buyers ask. A person looks at your site and at who Google, ChatGPT and Perplexity name. You get the
      first three things to fix, by email.
    </p>
  ),
  form: "ai-visibility",
  formFirst: true,
  blocks: [
    {
      kind: "table",
      heading: "What you get for free, and what you do not",
      head: ["Part", "Free check", "Paid audit"],
      rows: [
        ["Can Google read your main pages?", "Yes, your main pages", "Every page type"],
        ["Titles, headings and page text", "Three examples", "A full list, in order of value"],
        ["Who AI tools name for your questions", "Your questions, asked once", "A longer list, asked several times"],
        ["Search Console data", "No, we do not ask for access", "Yes, with your permission"],
        ["Instructions for a developer", "No", "Yes"],
      ],
    },
    {
      kind: "steps",
      heading: "How it works",
      steps: [
        { title: "You send the form", text: "Your site, your email and the questions. No phone number needed." },
        { title: "We look at the site by hand", text: "We open your main pages on a phone and read the code behind them." },
        { title: "We ask your questions", text: "We note who gets named and which pages the answers link to. Answers change from day to day, so this is a snapshot." },
        { title: "You get an email", text: "Three fixes, in plain words. You can do them yourself." },
      ],
    },
    {
      kind: "related",
      heading: "Want an answer right now?",
      paths: [
        { label: "SEO checker", path: "/tools/seo-checker/" },
        { label: "Shopify SEO audit", path: "/tools/shopify-seo-audit/" },
        { label: "Local SEO audit", path: "/tools/local-seo-audit/" },
        { label: "SEO audit service", path: "/services/seo-audit/" },
      ],
    },
    {
      kind: "faq",
      heading: "Common questions",
      items: [
        { q: "Why is it free?", a: "Some people who get it hire us later. Most do not, and that is fine. You owe us nothing." },
        { q: "Will you call me?", a: "No. We do not ask for a phone number on this form, and we reply by email." },
        { q: "Can you check a competitor too?", a: "Name one in the form. We look at it next to yours and tell you the main difference." },
      ],
    },
  ],
};
