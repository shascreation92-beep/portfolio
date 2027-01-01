import { PriceSentence } from "@/components/gates";
import type { Page } from "../types";
import { questions as q } from "./questions";

export const aiSearch: Page = {
  path: "/services/ai-search-optimization/",
  parent: "/services/",
  lang: "en",
  title: "AI Search Optimization Services (AEO) - Nexven SEO",
  description: "AI search optimization services: we track which brands AI tools name for your buyers' questions, then improve your pages. See scope and limits.",
  h1: "Answer engine optimization: get named in AI answers",
  crumb: "Answer engine optimization",
  answer: (
    <p>
      An answer engine optimization agency helps AI tools understand and name your business. We track what Google, ChatGPT, Gemini and Perplexity say to
      your buyers, then improve your pages. It suits stores and service brands.
      <PriceSentence id="ai-search" currency="usd">
        {(price) => `It costs ${price}.`}
      </PriceSentence>
    </p>
  ),
  form: "ai-visibility",
  service: { id: "ai-search", name: "Answer engine optimization", area: "United States and United Kingdom", currency: "usd" },
  glance: {
    title: "At a glance",
    rows: [
      { label: "For", value: "Brands whose buyers ask AI tools for advice" },
      { label: "We track", value: "20 to 50 buyer questions, once a month" },
      { label: "Tools", value: "Google, ChatGPT, Gemini and Perplexity" },
      { label: "You see", value: "Who was named, for which question, on which date" },
      { label: "We cannot promise", value: "A place in any answer" },
    ],
  },
  blocks: [
    {
      kind: "prose",
      heading: "What it means in plain words",
      body: (
        <>
          <p>
            People used to get ten links. Now many get one written answer that names a few brands. Answer engine optimization, or AEO, is the work of
            making it easier for those tools to find you, understand you and quote you.
          </p>
          <p>
            Most of it is good SEO. Google says that its AI features need no special files or markup, and that the usual search basics apply. So we do not
            sell secret code for AI. We work on two things: pages that answer the question, and mentions of you on sites that people trust.
          </p>
        </>
      ),
    },
    {
      kind: "table",
      heading: "What we track each month",
      head: ["What", "How", "What it tells you"],
      rows: [
        ["Buyer questions", "We agree on 20 to 50 questions people ask before they buy", "Whether you appear when it counts"],
        ["Who is named", "We ask each question in each tool and log the brands", "Who you are up against in AI answers"],
        ["Sources", "We save the pages each answer links to, where the tool shows them", "Which sites are worth being mentioned on"],
        ["Accuracy", "We read what the tools say about you", "Old prices, wrong services or mixed-up names"],
        ["Search data", "We check clicks and impressions for the same topics", "Whether the work also helps in normal search"],
      ],
      after: (
        <p>
          Answers change from one person and one day to the next. We record the question, the tool and the date, so you can repeat the check and see for
          yourself.
        </p>
      ),
    },
    {
      kind: "scope",
      heading: "What the service covers",
      included: [
        "A list of buyer questions, agreed with you",
        "A monthly check in four tools, with a dated log",
        "Rewrites of pages that should answer a question and do not",
        "New answer pages where you have a gap",
        "The same name, description and facts across your own profiles",
        "A plan for earning mentions on sites the answers already use",
        "A report on what changed",
      ],
      excluded: [
        "Paid mentions, fake reviews or fake forum accounts",
        "Special AI files sold as a shortcut",
        "Control over what any AI tool says",
        "Ads inside AI tools",
        "Fixes for a slow or broken site, which belong in SEO work",
        "A promise that you will be named",
      ],
    },
    {
      kind: "steps",
      heading: "How the work runs",
      steps: [
        { when: "Week 1", title: "Agree on the questions", text: "We start from what your buyers ask in calls, emails and search. You remove the ones that do not matter." },
        { when: "Week 2", title: "First check", text: "We run every question and log who is named and which pages are used. This is your starting point." },
        { when: "Weeks 3 and 4", title: "Fix your own pages first", text: "Clear answers near the top, facts that agree with each other, and prices where you can show them." },
        { when: "Month 2", title: "Fill the gaps", text: "New pages for questions you never answered. We also list the sites and communities worth your time." },
        { when: "Every month", title: "Check again and adjust", text: "We use the same questions, so the comparison is fair. We drop what does nothing." },
      ],
    },
    {
      kind: "prose",
      heading: "What makes a page easy to quote",
      body: (
        <>
          <p>There is no official recipe. These habits help a human reader, and they also give a machine something clear to use:</p>
          <ul>
            <li>The answer comes first, in 40 to 60 words. The detail follows.</li>
            <li>Prices, limits and dates are written down.</li>
            <li>Comparisons sit in a table.</li>
            <li>There is something of your own on the page, such as a test, a photo or a number you measured.</li>
            <li>The page says who wrote it and when the facts were checked.</li>
          </ul>
          <p>Treat this as common practice. It is not a proven ranking rule, and we will not present it to you as one.</p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "Mentions on other sites",
      body: (
        <>
          <p>
            AI answers often lean on reviews, forums, videos and list articles. You cannot write those yourself, and pretending to be a customer can
            destroy trust in a day. You can take part openly.
          </p>
          <ul>
            <li>Answer questions in communities under your own name, and say where you work.</li>
            <li>Ask real customers for reviews on the sites your market reads.</li>
            <li>Offer writers something useful to cite, such as your own data.</li>
            <li>Keep your name, services and prices the same everywhere.</li>
          </ul>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "What the monthly report looks like",
      body: (
        <>
          <p>
            You get a table with one row for each question. It shows the tools, the brands named, the page used as a source and the change since last
            month. Under the table, we write what we think happened and what we will do next.
          </p>
          <p>
            We also show the questions where nothing changed. A report that only has good news is an advert.
          </p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "What we cannot promise",
      body: (
        <>
          <p>
            No agency can put you in an AI answer on demand. The tools change, and two people can ask the same question and get different names. Anyone
            who sells you first place is guessing.
          </p>
          <p>
            We can promise the checks, the page work and an honest log. If your site has bigger problems, such as pages Google cannot reach, we will tell
            you to start with <a href="/services/seo-audit/">an audit</a> or <a href="/services/shopify-seo/">Shopify SEO</a>. AEO on a broken site is
            wasted money.
          </p>
        </>
      ),
    },
    {
      kind: "prices",
      heading: "Price",
      ids: ["ai-search", "audit"],
      currency: "both",
      after: <p>Fees for paid AI tools you use yourself are not part of the price.</p>,
    },
    { kind: "proof", heading: "Client results", samples: ["case-2"] },
    {
      kind: "faq",
      heading: "Questions about AI search",
      items: [q.aeoWhat, q.geoWhat, q.seoAeoGeo, q.whyCompetitor, q.aiGuarantee, q.aeoCost, q.seoDead],
    },
  ],
};
