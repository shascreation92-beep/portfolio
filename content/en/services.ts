import type { IconName } from "@/components/Icon";

export interface ServiceCard {
  id: string;
  icon: IconName;
  title: string;
  text: string;
  points: string[];
  tools: string[];
}

/** The six service lines from the earlier site. Home shows a short card for each, About shows the details. */
export const serviceLines: ServiceCard[] = [
  {
    id: "search",
    icon: "search",
    title: "Search, AEO and GEO",
    text: "SEO for Google, plus the page work that helps ChatGPT, Perplexity and AI Overviews find and quote you.",
    points: [
      "On-page content built around topics and questions",
      "Technical SEO, schema markup and Core Web Vitals",
      "Mentions on other sites through digital PR, never paid links",
      "AEO and GEO for AI Overviews and Perplexity",
      "Local SEO and Google Business Profile",
    ],
    tools: ["Ahrefs", "SEMrush", "Screaming Frog", "Schema.org", "Google Search Console", "SurferSEO"],
  },
  {
    id: "ads",
    icon: "megaphone",
    title: "Google Ads, Meta Ads and leads",
    text: "Search, Shopping, Facebook and Instagram campaigns, with tracking that shows which ads bring customers.",
    points: [
      "Google Search, Performance Max and Shopping campaigns",
      "Facebook and Instagram retargeting and lookalike audiences",
      "Lead generation for B2B and B2C",
      "Landing pages and conversion fixes",
      "A weekly report on return on ad spend and cost per customer",
    ],
    tools: ["Google Ads", "Meta Ads Manager", "GA4", "Hotjar", "Apollo.io", "LinkedIn Sales Navigator"],
  },
  {
    id: "web",
    icon: "bolt",
    title: "Websites and AI automation",
    text: "Fast websites, joined to automations that take repeat work off your team.",
    points: [
      "Custom React, Next.js and WordPress sites",
      "Automations with Zapier, Make, n8n and custom APIs",
      "New leads sent to your CRM, with an alert to the right person",
      "Layouts that are planned for the phone first",
    ],
    tools: ["React", "JavaScript", "WordPress", "n8n", "Python", "Zapier", "Cloudflare"],
  },
  {
    id: "content",
    icon: "pen",
    title: "Content writing",
    text: "Researched articles, landing pages and ad text, written for people first.",
    points: [
      "SEO articles and main topic pages",
      "Landing page copy",
      "Ad text and video scripts",
      "Email sequences and lead magnets",
      "Brand voice and style guides",
    ],
    tools: ["SurferSEO", "Grammarly Business", "Copyscape", "Clearscope", "Notion"],
  },
  {
    id: "assistants",
    icon: "people",
    title: "Virtual assistants and client handling",
    text: "Trained remote assistants for your inbox, calendar, customers and daily tasks.",
    points: [
      "Full-time or part-time virtual assistants",
      "Client handling and account support",
      "Email sorting and calendar management",
      "Support tickets in tools such as Zendesk and Intercom",
      "A daily report on the work done",
    ],
    tools: ["Slack", "ClickUp", "Asana", "Zendesk", "Trello", "Google Workspace"],
  },
  {
    id: "calling",
    icon: "phone",
    title: "Calling agents and data entry",
    text: "Trained agents for inbound and outbound calls, and people who keep your records clean.",
    points: [
      "Inbound and outbound calling agents",
      "Lead qualification and appointment setting",
      "Bulk data entry and cleaning",
      "Spreadsheet and record management",
    ],
    tools: ["ViciDial", "RingCentral", "Excel", "Google Sheets", "SQL"],
  },
];
