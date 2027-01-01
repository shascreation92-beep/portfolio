import { Answer, Claim, PriceSentence } from "@/components/gates";
import { answers, claims } from "@/config/facts";
import type { Page } from "../types";
import { questions as q } from "./questions";

export const whiteLabel: Page = {
  path: "/services/white-label-seo/",
  parent: "/services/",
  lang: "en",
  title: "White Label SEO Services for Agencies - Nexven SEO",
  description: "White label SEO services for agencies. We do the audits, content, fixes and reports under your name. See the scope, turnaround and partner prices.",
  h1: "White label SEO for agencies",
  crumb: "White label SEO",
  answer: (
    <p>
      White label SEO services let your agency sell SEO without hiring an SEO team. We do the audits, content, fixes and reports, and your name goes on
      them. They suit web, ads and design agencies.
      <PriceSentence id="white-label" currency="usd">
        {(price) => `Prices start ${price}.`}
      </PriceSentence>
    </p>
  ),
  form: "partner-prices",
  service: { id: "white-label", name: "White label SEO services", area: "United States and United Kingdom", currency: "usd" },
  glance: {
    title: "At a glance",
    rows: [
      { label: "For", value: "Web, ads, design and marketing agencies" },
      { label: "Your client sees", value: "Your name, your logo and your report" },
      { label: "You talk to", value: "The people doing the work" },
      { label: "Best first step", value: "One client site, as a test" },
      { label: "Turnaround", ready: Boolean(answers.whiteLabelTurnaround), value: <Answer id="whiteLabelTurnaround">{(value) => value}</Answer> },
    ],
  },
  blocks: [
    {
      kind: "scope",
      heading: "What we deliver under your name",
      included: [
        "Site audits with a ranked fix list",
        "Keyword and page plans you can show to the client",
        "Titles, descriptions, headings and internal links",
        "Page and article text, ready for your review",
        "Technical fixes on Shopify and WordPress",
        "A monthly report with your logo and colors",
        "Notes in plain English for your client calls",
      ],
      excluded: [
        "Calls or emails with your client, unless you ask for them",
        "Paid links or private blog networks",
        "Ad management and ad spend",
        "Design work outside SEO pages",
        "Sales calls to win new clients for you",
        "Ranking promises, in our words or in yours",
      ],
    },
    {
      kind: "prose",
      heading: "How your clients stay yours",
      ready: claims.neverContactsAgencyClients,
      body: (
        <Claim id="neverContactsAgencyClients">
          <p>We never contact your client unless you ask us to, and the contract says so.</p>
          <ul>
            <li>Files, reports and shared sheets carry your brand. Ours is not in the footer or the file details.</li>
            <li>We use logins you create for us, so you can close them on any day.</li>
            <li>We do not name your clients in our own marketing.</li>
            <li>If one of your clients finds us and gets in touch, we send them back to you.</li>
          </ul>
        </Claim>
      ),
    },
    {
      kind: "table",
      heading: "Who does what",
      intro: "Most trouble between agencies and partners comes from work nobody owned. This is the split we start from.",
      head: ["Job", "Your agency", "Nexven SEO"],
      rows: [
        ["Client relationship", "Owns it", "Stays out of sight"],
        ["Goals and budget", "Agrees them with the client", "Says what is realistic"],
        ["Audit and plan", "Reviews and presents", "Writes"],
        ["Content", "Approves tone and facts", "Researches, writes and edits"],
        ["Technical fixes", "Gives access", "Makes them or writes the brief"],
        ["Monthly report", "Sends and explains it", "Prepares it, with notes for the call"],
      ],
    },
    {
      kind: "steps",
      heading: "How a partnership starts",
      steps: [
        { when: "Day 1", title: "Tell us about one client", text: "Send the site, the goal and what you have already promised. We tell you if we are the wrong fit." },
        { when: "Week 1", title: "Audit and plan", text: "We check the site and write a plan in your template. You change what you like before the client sees it." },
        { when: "Weeks 2 to 4", title: "First month of work", text: "Fixes first, then the first pages. You see each piece before it is published." },
        { when: "End of month 1", title: "Report and review", text: "You get the client report. Then we talk about what was slow or unclear and correct it." },
        { when: "Month 2 onward", title: "Add clients at your pace", text: "Bring the next site when the first one runs well. You do not have to commit to a number of clients." },
      ],
    },
    {
      kind: "prices",
      heading: "Partner prices",
      intro: "You set the price your client pays. We never see it, and we never publish yours.",
      ids: ["white-label", "audit", "product-upload"],
      currency: "both",
      after: <p>The price for each site depends on its size and how much writing it needs. We quote per site, so you can work out your margin before you sell.</p>,
    },
    {
      kind: "prose",
      heading: "Work out your margin first",
      body: (
        <>
          <p>
            Reselling is not free money. Someone in your agency has to check the work, talk to the client and handle questions. Count those hours before
            you set your price.
          </p>
          <p>
            Use this sum: your client price, minus our price, minus your hours at your real hourly cost. If little is left, raise the price or offer a
            smaller package. Taking on a client at no margin only hurts later, when they need more of your time.
          </p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "What the report shows",
      body: (
        <>
          <p>The report is short enough to read on a phone. It has five parts:</p>
          <ul>
            <li>What we did this month, with links to each page</li>
            <li>Search Console clicks and impressions, compared with last month and last year where the data exists</li>
            <li>Pages that went up and pages that went down, with a likely reason</li>
            <li>Leads or sales, if the client tracks them</li>
            <li>What happens next month</li>
          </ul>
          <p>Bad months are shown as bad months. Your client will find out anyway, and it is better if they hear it from you with a plan.</p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "Before you choose any SEO partner",
      body: (
        <>
          <p>Your name is on this work, so check it the way you would check a new hire.</p>
          <ul>
            <li>Ask for a sample report and read it as if you were the client.</li>
            <li>Ask where links come from. If there is a price list for links, walk away.</li>
            <li>Ask who writes the content and who checks the facts.</li>
            <li>Ask what happens to access and files when you stop.</li>
            <li>Give them one small paid job before you hand over a client.</li>
          </ul>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "Selling AI search as part of SEO",
      body: (
        <p>
          Clients now ask why ChatGPT names a competitor. We can add a monthly check of the questions their buyers ask, under your name. It shows who gets
          named and what we plan to change. Read how we do it on the <a href="/services/ai-search-optimization/">answer engine optimization</a> page.
        </p>
      ),
    },
    { kind: "proof", heading: "Sample report and partner reviews", samples: ["agency-report", "agency-review"] },
    {
      kind: "faq",
      heading: "Questions from agencies",
      items: [q.whiteLabelWhat, q.contactClient, q.whiteLabelCost, q.whiteLabelWorth, q.whiteLabelSpeed, q.nda, q.report],
    },
  ],
};
