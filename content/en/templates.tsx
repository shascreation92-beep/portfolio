import type { Page } from "../types";

const files: { title: string; file: string; text: string; use: { label: string; path: string } }[] = [
  { title: "Shopify product sheet", file: "shopify-product-sample", text: "The columns of a product import, with one example that has two colors.", use: { label: "How to upload products", path: "/guides/shopify-product-upload/" } },
  { title: "Redirect map", file: "redirect-map", text: "Old address, new address and how much each one matters.", use: { label: "Shopify migration and SEO", path: "/guides/shopify-migration-seo/" } },
  { title: "SEO audit report", file: "seo-audit-report", text: "One line per problem, with the fix, the owner and the hours.", use: { label: "How to write an audit report", path: "/guides/seo-audit-report-template/" } },
  { title: "Content brief", file: "content-brief", text: "What a writer needs to know before the first sentence.", use: { label: "How to write a brief", path: "/guides/seo-content-brief-template/" } },
  { title: "Keyword map", file: "keyword-map", text: "One main search for each page, so your pages do not compete.", use: { label: "Keyword cannibalization", path: "/guides/keyword-cannibalization/" } },
  { title: "AI mentions tracker", file: "ai-mentions-tracker", text: "Who ChatGPT, Perplexity and Google name for your questions.", use: { label: "How to track AI answers", path: "/guides/track-ai-overviews/" } },
  { title: "14-day lead follow-up", file: "lead-follow-up-14-days", text: "Seven contacts in two weeks, with the words and when to stop.", use: { label: "How to use it", path: "/guides/lead-follow-up-template/" } },
  { title: "Reply time log", file: "reply-time-log", text: "Measure how long new leads wait for you.", use: { label: "Speed to lead", path: "/guides/speed-to-lead/" } },
  { title: "CRM field map", file: "crm-field-map", text: "What moves to the new CRM, what changes and what stays behind.", use: { label: "CRM migration checklist", path: "/guides/crm-migration-checklist/" } },
  { title: "30-day social calendar", file: "social-calendar-30-days", text: "Thirty rows and five kinds of post that do not need a sale.", use: { label: "Social media management", path: "/services/social-media-management/" } },
];

export const templates: Page = {
  path: "/tools/templates/",
  parent: "/tools/",
  lang: "en",
  title: "Free SEO, Shopify and Lead Templates - Nexven SEO",
  description: "Ten free CSV templates for Shopify, SEO, content, leads, CRM moves and social media. Open them in Excel or Google Sheets. No email needed.",
  h1: "Free templates",
  crumb: "Templates",
  answer: <p>Ten plain sheets you can open in Excel or Google Sheets. Each has one or two example lines. Delete those and fill in your own. No email needed.</p>,
  form: "site-review",
  blocks: [
    { kind: "downloads", heading: "Pick a template", items: files.map((item) => ({ ...item, file: `/templates/${item.file}.csv` })) },
    {
      kind: "prose",
      heading: "How to open them",
      body: (
        <ul>
          <li>Google Sheets: choose File, Import, Upload, and pick the file</li>
          <li>Excel: open the file, then save it as a workbook so your colors and column widths stay</li>
          <li>Shopify: keep the product sheet as CSV. Import one or two products as drafts before the whole list</li>
        </ul>
      ),
    },
  ],
};
