import type { Page } from "../types";

export const leadCalculator: Page = {
  path: "/tools/lead-generation-roi-calculator/",
  lang: "en",
  title: "Lead Generation ROI Calculator - Pipelvo",
  description: "Free lead generation ROI calculator. Enter your spend, leads, close rate and profit to see cost per lead and the most a lead may cost you.",
  h1: "Lead generation ROI calculator",
  crumb: "Lead generation ROI calculator",
  answer: (
    <p>
      Put in what you spend, how many leads you get and what a customer leaves you. You see what a lead costs, the most it may cost and whether the
      month made money. No email needed, and your numbers stay in your browser.
    </p>
  ),
  form: "site-review",
  secondLink: { label: "Use the calculator", path: "#calculator" },
  blocks: [
    {
      kind: "calculator",
      heading: "Your numbers for one month",
      intro: "The numbers in the boxes are an example, not a benchmark. Replace them with your own. Any currency works, as long as you use one.",
    },
    {
      kind: "table",
      heading: "How each number is worked out",
      head: ["Result", "Sum"],
      rows: [
        ["Cost per lead", "(Ad spend + fees) ÷ leads"],
        ["Most a lead may cost", "Share of leads that buy × profit per customer"],
        ["New customers", "Leads × share of leads that buy"],
        ["Cost per customer", "(Ad spend + fees) ÷ new customers"],
        ["Back for each 1 spent", "New customers × profit per customer ÷ (ad spend + fees)"],
        ["Left after marketing", "New customers × profit per customer − (ad spend + fees)"],
      ],
    },
    {
      kind: "prose",
      heading: "How to fill it in honestly",
      body: (
        <>
          <h3>Use profit, not the invoice</h3>
          <p>If a job is billed at 1,000 and costs you 600 in labor and materials, the profit is 400. Using 1,000 makes bad marketing look good.</p>
          <h3>Count only real leads</h3>
          <p>Leave out spam, job seekers and people outside your area. If you cannot tell them apart today, that is the first thing to fix.</p>
          <h3>Mind the delay</h3>
          <p>If customers take two months to decide, this month&rsquo;s sales come from older leads. Use a three-month average.</p>
          <h3>Repeat orders</h3>
          <p>If customers come back, use the profit from their first year. Write down that you did, so nobody compares it with a first-order number later.</p>
        </>
      ),
    },
    {
      kind: "table",
      heading: "What to do with the result",
      head: ["What you see", "What to look at first"],
      rows: [
        ["A lead costs more than it may cost", <span key="a">Searches and audience. See <a href="/services/google-ads-management/">Google Ads</a></span>],
        ["Leads are cheap and few buy", <span key="b">Lead quality and reply time. See <a href="/services/lead-generation/">lead generation</a></span>],
        ["Leads wait for an answer", <span key="c">An instant reply and an alert. See <a href="/services/ai-automation/">AI automation</a></span>],
        ["It pays, but you depend on ads", <span key="d">A second source, such as <a href="/services/local-seo/">local SEO</a></span>],
      ],
    },
    {
      kind: "faq",
      heading: "Common questions",
      items: [
        { q: "What is a good cost per lead?", a: "One that is well below the most a lead may cost you. That number is different for every firm, so a trade average tells you little." },
        { q: "What is the difference between ROI and return on ad spend?", a: "Return on ad spend compares sales with the ad bill. This calculator compares profit with everything you spend on marketing, so it is stricter." },
        { q: "Do you save my numbers?", a: "No. The sums run on your own device and nothing is sent to us." },
      ],
    },
  ],
};
