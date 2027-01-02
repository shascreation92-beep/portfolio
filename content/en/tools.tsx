import type { IconName } from "@/components/Icon";
import type { DirectoryCards, Page } from "../types";

export const leadCalculator: Page = {
  path: "/tools/lead-generation-roi-calculator/",
  parent: "/tools/",
  lang: "en",
  title: "Lead Generation ROI Calculator - Nexven SEO",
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

export const seoChecker: Page = {
  path: "/tools/seo-checker/",
  parent: "/tools/",
  lang: "en",
  title: "Free SEO Checker for One Page - Nexven SEO",
  description: "Check one page for noindex rules, titles, headings, canonical address, phone setup and more. Free, with no email needed and no made-up score.",
  h1: "Free SEO checker",
  crumb: "SEO checker",
  answer: (
    <p>
      Type in a page address. We read the page once and tell you what to fix first, what is worth a look and what is fine. You need no account and no
      email address. We do not save the address or the report.
    </p>
  ),
  form: "site-review",
  secondLink: { label: "Use the checker", path: "#checker" },
  blocks: [
    { kind: "seo-checker", heading: "Check a page", intro: "Start with your home page, then try the page that should bring you the most sales. It takes a few seconds." },
    {
      kind: "table",
      heading: "What it checks",
      head: ["Check", "Why it matters"],
      rows: [
        ["Answer code, https and redirects", "A page that does not load properly cannot rank"],
        ["Noindex and robots.txt", "One wrong line can hide a page from Google"],
        ["Title, description and main heading", "They tell people and Google what the page is about"],
        ["Canonical address", "It names the main version when a page has several addresses"],
        ["Phone setup and language", "Phones and screen readers depend on them"],
        ["Image alt text", "It helps people who cannot see the picture, and image search"],
        ["Words in the page code", "Text that loads only by script can be missed by some AI tools"],
        ["Structured data and sitemap", "They help machines read products, articles and new pages"],
      ],
    },
    {
      kind: "prose",
      heading: "What it cannot tell you",
      body: (
        <>
          <ul>
            <li>Whether the text answers what your buyers ask</li>
            <li>How strong your competitors are</li>
            <li>Who links to you</li>
            <li>How fast the page feels on a phone. Google&rsquo;s PageSpeed Insights measures that</li>
            <li>Problems on your other pages, because it reads one page at a time</li>
          </ul>
          <p>
            That is why we show no score out of 100. A page can pass every check here and still bring nobody. For the full picture, see our{" "}
            <a href="/services/seo-audit/">SEO audit</a>.
          </p>
        </>
      ),
    },
    {
      kind: "faq",
      heading: "Common questions",
      items: [
        { q: "Is it really free?", a: "Yes. There is no limit on the number of days, only a pause after several checks in ten minutes." },
        { q: "Can I check a competitor's page?", a: "Yes. The checker reads only what any visitor can see." },
        { q: "Why could you not read my page?", a: "Some sites block automatic visitors, and some answer too slowly. It does not have to mean that Google has the same problem. Search Console shows what Google sees." },
      ],
    },
  ],
};

export const profileCheck: Page = {
  path: "/tools/google-business-profile-audit/",
  parent: "/tools/",
  lang: "en",
  title: "Google Business Profile Audit: Free Checklist - Nexven SEO",
  description: "Audit your own Google Business Profile in about ten minutes. Answer 12 questions and get the fix for each problem, based on Google's own rules.",
  h1: "Google Business Profile audit",
  crumb: "Google Business Profile audit",
  answer: (
    <p>
      Open your profile next to this page and answer 12 questions. Each &ldquo;no&rdquo; shows you what to do. It takes about ten minutes, needs no
      login and sends us nothing.
    </p>
  ),
  form: "site-review",
  secondLink: { label: "Start the check", path: "#checker" },
  blocks: [
    {
      kind: "self-check",
      heading: "The 12 questions",
      intro: "Search for your business name on Google while you are signed in as the owner. The questions that can get a profile suspended come first.",
      items: [
        { id: "name", question: "Is the business name exactly the one on your sign and papers?", fix: "Take out services, towns and slogans. Google does not allow extra words in the name, and they put the profile at risk." },
        { id: "address", question: "Do you really work from the address on the profile?", fix: "PO boxes and virtual offices are not allowed. If you visit customers, hide the address and set a service area." },
        { id: "single", question: "Is there only one profile for each location?", fix: "Search for your old names, addresses and phone numbers on Maps. Ask Google to remove or merge the copies." },
        { id: "owner", question: "Is the main owner somebody in your company?", fix: "Claim the profile, or ask the current owner to pass it to you. Agencies should be managers, not owners. That includes us." },
        { id: "category", question: "Does the main category describe your main work exactly?", fix: "Pick the closest one, for example Emergency plumber and not Contractor, if that is most of your work. Add only a few extra categories." },
        { id: "services", question: "Are your real services listed?", fix: "Add each service you sell, with one or two plain sentences. Remove what you no longer do." },
        { id: "hours", question: "Are the hours right, including the next holiday?", fix: "Correct them today and add special hours. A customer at a closed door rarely comes back." },
        { id: "link", question: "Does the website link open the best page?", fix: "Link to the page for that location, if you have one. Test the link on a phone." },
        { id: "photos", question: "Are there photos of your own place, team or work from this year?", fix: "Add five to ten of your own. Show the front of the building, so people can find it." },
        { id: "reviews", question: "Do you ask every customer for a review in the same way?", fix: "Send everyone the link or QR code from your profile. Never offer a discount or a gift. Google strictly prohibits rewards for reviews." },
        { id: "replies", question: "Have you answered the reviews that need an answer?", fix: "Keep it short and polite. Say what you can do, and never share private details about the customer." },
        { id: "phone", question: "Is the phone number the same on your profile, your site and your listings?", fix: "Choose one number and correct the others. Call it once to make sure somebody answers." },
      ],
    },
    {
      kind: "steps",
      heading: "What to fix first",
      steps: [
        { when: "Today", title: "Name, address and copies", text: "These can cost you the whole profile. Change one thing at a time, because Google may ask you to verify again." },
        { when: "This week", title: "Category, services and hours", text: "They decide which searches fit and whether people turn up at the right time." },
        { when: "Every month", title: "Photos, replies and review requests", text: "Little and often. Put it in somebody's calendar." },
      ],
    },
    {
      kind: "prose",
      heading: "Where the rules come from",
      body: (
        <>
          <p>
            We used Google&rsquo;s own help pages: the <a href="https://support.google.com/business/answer/3038177">rules for business profiles</a>, the page on{" "}
            <a href="https://support.google.com/business/answer/7091">local ranking</a> and the page on{" "}
            <a href="https://support.google.com/business/answer/3474122">reviews</a>. We checked them on December 31, 2026.
          </p>
          <p>
            A complete profile does not promise a place on the map. Google also looks at how far you are from the person and how well known you are. Read{" "}
            <a href="/guides/how-to-rank-on-google-maps/">how to rank on Google Maps</a>, or let us{" "}
            <a href="/services/google-business-profile-optimization/">look after the profile</a>.
          </p>
        </>
      ),
    },
  ],
};

const noEmail = "No email needed, and your numbers stay in your browser.";

interface SumPage {
  id: string;
  slug: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  heading: string;
  intro: string;
  /** How the result is worked out. */
  sums: [result: string, sum: string][];
  advice: { title: string; text: string }[];
  next: { label: string; path: string }[];
  questions: { q: string; a: string }[];
}

const example = "The numbers in the boxes are an example, not a benchmark. Replace them with your own. Any currency works, as long as you use one.";

/** One layout for every calculator and generator. */
function toolPage(tool: SumPage): Page {
  return {
    path: `/tools/${tool.slug}/`,
    parent: "/tools/",
    lang: "en",
    title: `${tool.title} - Nexven SEO`,
    description: tool.description,
    h1: tool.h1,
    crumb: tool.h1,
    answer: <p>{tool.answer}</p>,
    form: "site-review",
    secondLink: { label: "Use the tool", path: "#tool" },
    blocks: [
      { kind: "tool", heading: tool.heading, intro: tool.intro, id: tool.id },
      ...(tool.sums.length > 0 ? [{ kind: "table" as const, heading: "How it is worked out", head: ["Result", "Sum"], rows: tool.sums }] : []),
      {
        kind: "prose",
        heading: "How to use it well",
        body: tool.advice.map((item) => (
          <div key={item.title}>
            <h3>{item.title}</h3>
            <p>{item.text}</p>
          </div>
        )),
      },
      { kind: "faq", heading: "Common questions", items: tool.questions },
      { kind: "related", heading: "Useful next", paths: tool.next },
    ],
  };
}

const sumPages: SumPage[] = [
  {
    id: "seo-roi",
    slug: "seo-roi-calculator",
    title: "SEO ROI Calculator: Does It Pay Off?",
    description: "Free SEO ROI calculator. See the profit of extra visits in the first year, the month that covers its cost and how many visits you need.",
    h1: "SEO ROI calculator",
    answer: `Put in what SEO costs you and the visits you hope for. You see whether the first year pays, and how many visits cover the bill. ${noEmail}`,
    heading: "Your numbers",
    intro: example,
    sums: [
      ["Profit per visit", "Share of visitors that buy × profit per order"],
      ["Visits in a month", "Hoped-for visits × month ÷ months until you reach them"],
      ["Visits that cover the cost", "SEO cost per month ÷ profit per visit"],
      ["Left after 12 months", "Profit of all extra visits − 12 × SEO cost"],
    ],
    advice: [
      { title: "Start with the visits that cover the cost", text: "If you need 5,000 extra visits a month and your whole market searches 2,000 times, no agency can make the sum work." },
      { title: "Count only new buyers", text: "People who search your brand name would have found you anyway. Leave them out." },
      { title: "Be slow on purpose", text: "Try 6, 9 and 15 months. If the plan only works at 6, it is a risky plan." },
    ],
    questions: [
      { q: "How do I calculate SEO ROI?", a: "Take the profit from the extra visits, subtract everything you paid for SEO, and divide the result by what you paid." },
      { q: "Why does the first year often lose money?", a: "You pay from month one, while visits grow later. Pages that rank can keep bringing visits after that, which is why the second year matters." },
      { q: "Is this a forecast?", a: "No. It shows what would happen with your guess. Nobody can promise the visits." },
    ],
    next: [{ label: "SEO pricing", path: "/guides/seo-pricing/" }, { label: "Shopify SEO", path: "/services/shopify-seo/" }, { label: "SEO cost calculator", path: "/tools/seo-cost-calculator/" }],
  },
  {
    id: "ppc-roi",
    slug: "ppc-roi-calculator",
    title: "PPC ROI Calculator With Break-Even ROAS",
    description: "Free PPC ROI calculator. See what is left after ads and fees, the return on ad spend you need and the most a click may cost.",
    h1: "PPC ROI calculator",
    answer: `See what your ads leave you after product costs and fees, and the return on ad spend you need to break even. ${noEmail}`,
    heading: "One month of ads",
    intro: example,
    sums: [
      ["Orders", "Ad spend ÷ cost per click × share of clicks that buy"],
      ["Return on ad spend", "Sales ÷ ad spend"],
      ["Return to break even", "(Ad spend + fees) ÷ (ad spend × margin)"],
      ["Most a click may cost", "Share of clicks that buy × order value × margin"],
      ["Left after ads and fees", "Sales × margin − ad spend − fees"],
    ],
    advice: [
      { title: "Use your real margin", text: "Take off the product, packing, delivery, payment fees and returns. This is the number most stores get wrong." },
      { title: "Look at new and returning buyers apart", text: "Ads for your own brand name look great because those people were coming anyway." },
      { title: "Change one number at a time", text: "See what a better product page does compared with a cheaper click. Often the page wins." },
    ],
    questions: [
      { q: "What is a good return on ad spend?", a: "One above your break-even number. A store with a 60% margin can live with a return that would ruin a store with 20%." },
      { q: "What is the difference between ROAS and ROI?", a: "ROAS compares sales with the ad bill. ROI compares profit with everything you spent, fees included." },
      { q: "Should I count repeat orders?", a: "Look at the first order on its own first. If you add later orders, write down how many and over what time." },
    ],
    next: [{ label: "Google Ads management", path: "/services/google-ads-management/" }, { label: "Google Shopping", path: "/services/google-shopping-ads/" }, { label: "Google Ads budget calculator", path: "/tools/google-ads-budget-calculator/" }],
  },
  {
    id: "google-ads-budget",
    slug: "google-ads-budget-calculator",
    title: "Google Ads Budget Calculator for Leads",
    description: "Free Google Ads budget calculator. Start from the customers you want and see the clicks, leads and daily budget that takes.",
    h1: "Google Ads budget calculator",
    answer: `Start with the customers you want. You see the leads, clicks and budget that takes, and whether a customer would still leave you a profit. ${noEmail}`,
    heading: "Work back from the customers you want",
    intro: example,
    sums: [
      ["Leads", "Customers ÷ share of leads that become customers"],
      ["Clicks", "Leads ÷ share of clicks that call or write"],
      ["Budget per month", "Clicks × cost per click"],
      ["Budget per day", "Budget per month ÷ 30.4"],
    ],
    advice: [
      { title: "Get the click price from Google", text: "Keyword Planner inside Google Ads shows a range for your words and your area. Use the high end." },
      { title: "Check that enough people search", text: "If the sum needs 1,500 clicks and your town searches 300 times a month, lower the goal or widen the area." },
      { title: "Leave room to learn", text: "The first weeks show which searches waste money. Do not judge the whole idea on ten clicks." },
    ],
    questions: [
      { q: "How much should I spend on Google Ads?", a: "Enough to get a useful number of clicks on your main searches, and less than what those customers bring in. This tool shows both sides." },
      { q: "Why 30.4 days?", a: "It is the average length of a month. Google uses the same number to turn a daily budget into a monthly limit." },
      { q: "Can Google spend more than my daily budget?", a: "On one day, yes. Over a month it stays at your daily budget times 30.4." },
    ],
    next: [{ label: "Google Ads management pricing", path: "/guides/google-ads-management-pricing/" }, { label: "Google Ads management", path: "/services/google-ads-management/" }, { label: "Lead generation ROI calculator", path: "/tools/lead-generation-roi-calculator/" }],
  },
  {
    id: "ai-automation-roi",
    slug: "ai-automation-roi-calculator",
    title: "AI Automation ROI Calculator",
    description: "Free AI automation ROI calculator. See the hours a task takes, what automating it could save and how long it takes to pay for itself.",
    h1: "AI automation ROI calculator",
    answer: `Pick one task your team repeats. You see what it costs today, what automation could save and when it pays for itself. ${noEmail}`,
    heading: "One repeat task",
    intro: example,
    sums: [
      ["Hours saved per month", "Minutes × times per week ÷ 60 × 52 ÷ 12 × share automated"],
      ["Worth per month", "Hours saved × cost of one hour"],
      ["Months to pay back", "Cost to build ÷ (worth per month − running costs)"],
    ],
    advice: [
      { title: "Time it with a clock", text: "People guess badly. Time the task ten times and use the middle value." },
      { title: "Keep the hard cases with people", text: "A share of 100% is almost never true. Start at 50 to 70 and change it after a month of real use." },
      { title: "Add the cost of mistakes", text: "If a wrong answer costs you a customer, leave a person in the last step and lower the share." },
    ],
    questions: [
      { q: "Which tasks pay back fastest?", a: "Short, dull tasks that happen many times a week and follow the same steps, such as copying a lead from a form to a CRM." },
      { q: "What running costs should I count?", a: "The automation tool, AI use, messages and somebody to fix it when an app changes." },
      { q: "Does this include faster replies to leads?", a: "No. It counts saved hours only. If quicker replies win more customers, that comes on top, but measure it before you count on it." },
    ],
    next: [{ label: "AI automation", path: "/services/ai-automation/" }, { label: "AI automation cost", path: "/guides/ai-automation-cost/" }, { label: "Workflows to automate first", path: "/guides/workflows-to-automate/" }],
  },
  {
    id: "website-cost",
    slug: "website-cost-calculator",
    title: "Website Cost Calculator by Hours",
    description: "Free website cost calculator. Work out the hours behind a quote, the cost to build and what the site costs over three years.",
    h1: "Website cost calculator",
    answer: `Turn a website quote into hours, so you can compare two offers fairly. You also see what the site costs over three years. ${noEmail}`,
    heading: "What you need built",
    intro: example,
    sums: [
      ["Hours", "Layouts × hours + pages × hours + extras"],
      ["Cost to build", "Hours × price per hour"],
      ["Three years", "Cost to build + 3 × running costs"],
    ],
    advice: [
      { title: "Count layouts, not pages", text: "Thirty service pages can share one layout. Design time follows layouts, and writing time follows pages." },
      { title: "Ask who writes the text", text: "Many quotes leave it out. If you write it yourself, set those hours to your own time." },
      { title: "Ask about old addresses", text: "If you have a site today, moving its addresses is work too. Skipping it can cost you search traffic." },
    ],
    questions: [
      { q: "Why do website quotes differ so much?", a: "They often describe different jobs. One includes text, photos and moving the old site, and the other does not." },
      { q: "What does a website cost to run?", a: "The domain, hosting, paid plugins or apps, and somebody to update it. Ask for all four in writing." },
      { q: "Is this your price?", a: "No. Use the hourly rate from any quote you have. Ask us if you want our price for your site." },
    ],
    next: [{ label: "What a website costs", path: "/guides/website-cost/" }, { label: "Web development", path: "/services/web-development/" }, { label: "Website redesign", path: "/services/website-redesign/" }],
  },
  {
    id: "seo-cost",
    slug: "seo-cost-calculator",
    title: "SEO Cost Calculator: Hours and Price",
    description: "Free SEO cost calculator. Turn a plan into hours and a monthly price, and see whether a quote you received leaves room for real work.",
    h1: "SEO cost calculator",
    answer: `List the work you want each month and see the hours and the price behind it. It helps you judge a quote. ${noEmail}`,
    heading: "The work you want each month",
    intro: example,
    sums: [
      ["Hours", "Improved pages × hours + new pages × hours + technical + reports"],
      ["Cost per month", "Hours × price per hour"],
      ["Share spent on pages", "Page hours ÷ all hours"],
    ],
    advice: [
      { title: "Ask each agency for the same list", text: "Number of pages, technical hours and reports. Without that, two prices cannot be compared." },
      { title: "Watch the share for reports", text: "If a third of the hours goes into reports and calls, you are paying to hear about work and not for work." },
      { title: "A small budget is fine", text: "Fix one group of pages at a time. It is better than a little of everything." },
    ],
    questions: [
      { q: "How much does SEO cost?", a: "It depends on the hours. Our guide to SEO pricing shows what others publish, with sources." },
      { q: "Why is one quote so cheap?", a: "Divide it by your hourly rate. If it leaves two hours a month, ask what can be done in that time." },
      { q: "Do I pay more in the first months?", a: "Often, because the technical fixes and the plan come first. Ask for the first three months apart." },
    ],
    next: [{ label: "SEO pricing", path: "/guides/seo-pricing/" }, { label: "SEO audit", path: "/services/seo-audit/" }, { label: "SEO ROI calculator", path: "/tools/seo-roi-calculator/" }],
  },
  {
    id: "schema",
    slug: "schema-generator",
    title: "Free Schema Generator (JSON-LD)",
    description: "Free schema markup generator. Fill in a short form and copy JSON-LD for a local business, company, product, article or breadcrumb trail.",
    h1: "Schema markup generator",
    answer: "Fill in the form and copy the JSON-LD code for your page. It covers the five types most small sites need. Nothing you type is sent to us.",
    heading: "Build the code",
    intro: "Pick a type first. Empty boxes are left out of the code.",
    sums: [],
    advice: [
      { title: "Paste it into that page only", text: "The code goes into the HTML of the page it describes. On Shopify, check first. Most themes already add product code, and two versions can disagree." },
      { title: "Never add what visitors cannot see", text: "Google can take action against pages that mark up hidden or untrue facts. We left reviews out of this tool for that reason." },
      { title: "Test it", text: "Use Google's Rich Results Test for the page, then watch the reports in Search Console." },
    ],
    questions: [
      { q: "Does schema improve my ranking?", a: "Google says it helps it understand a page and can make richer results possible. It does not promise a better position." },
      { q: "Why is there no FAQ type?", a: "Google stopped showing FAQ results in May 2026. Questions on the page still help readers, but the code brings nothing visible." },
      { q: "Can I use it on any platform?", a: "Yes, if you can add code to the page. In WordPress, an SEO plugin may already do it, so look at the page code first." },
    ],
    next: [{ label: "Schema markup guide", path: "/guides/schema-markup/" }, { label: "Technical SEO", path: "/services/technical-seo/" }, { label: "SEO checker", path: "/tools/seo-checker/" }],
  },
  {
    id: "meta-tags",
    slug: "meta-tag-generator",
    title: "Free Meta Tag Generator for SEO",
    description: "Free meta tag generator. Write a title and description, see their length and copy the code for search results and shared links.",
    h1: "Meta tag generator",
    answer: "Write a title and a description, check their length and copy the code. It also adds the tags for links shared on social networks. Nothing is sent to us.",
    heading: "Write the tags",
    intro: "One page at a time. Every page needs its own title and description.",
    sums: [],
    advice: [
      { title: "Say what the page is, then who you are", text: "Put the words a buyer would type first and the brand last." },
      { title: "Write the description for a person", text: "It does not lift your position, but it helps somebody choose your result. Name what they get and what makes it easy." },
      { title: "Skip the keywords tag", text: "Google has ignored it for years, so this tool does not make one." },
    ],
    questions: [
      { q: "How long should a title be?", a: "Around 50 to 60 characters usually fit. Google cuts by width, so a title full of wide letters fits fewer." },
      { q: "Why does Google show a different title?", a: "It sometimes takes the main heading or link text when it thinks they fit the search better. A clear, honest title makes that less likely." },
      { q: "Where do I put the code?", a: "Between the head tags of the page. Shopify and WordPress have boxes for the title and description, so you only need the text." },
    ],
    next: [{ label: "SEO checker", path: "/tools/seo-checker/" }, { label: "Shopify SEO checklist", path: "/guides/shopify-seo-checklist/" }, { label: "SEO audit", path: "/services/seo-audit/" }],
  },
  {
    id: "robots",
    slug: "robots-txt-generator",
    title: "Free Robots.txt Generator With AI Bots",
    description: "Free robots.txt generator. Block paths, choose what AI companies may use and add your sitemap, with a warning before you hide the site.",
    h1: "Robots.txt generator",
    answer: "Choose what crawlers should skip and copy the file. It includes the main AI crawlers and warns you before you hide the whole site. Nothing is sent to us.",
    heading: "Build the file",
    intro: "If you are not sure about a path, leave it out. An open page does less harm than a hidden one.",
    sums: [],
    advice: [
      { title: "Know what the file cannot do", text: "It asks crawlers not to visit. A blocked page can still show up in Google if other sites link to it. Use noindex to keep a page out." },
      { title: "Training and search are different bots", text: "GPTBot collects pages for training. OAI-SearchBot is for search in ChatGPT. You can block one and allow the other." },
      { title: "Put it in one place", text: "The file lives at yoursite.com/robots.txt. Each subdomain needs its own." },
    ],
    questions: [
      { q: "Should I block AI bots?", a: "If you want to be named in AI answers, leave the search bots open. Blocking the training bots is your choice and does not take you out of Google Search." },
      { q: "Does Google-Extended affect my ranking?", a: "No. Google says it does not influence Search. It controls use for its Gemini models." },
      { q: "Do all bots obey the file?", a: "No. The large companies say they do. Bad bots ignore it, and you stop those with a firewall." },
    ],
    next: [{ label: "Technical SEO", path: "/services/technical-seo/" }, { label: "ChatGPT visibility", path: "/guides/chatgpt-visibility/" }, { label: "Sitemap generator", path: "/tools/sitemap-generator/" }],
  },
  {
    id: "sitemap",
    slug: "sitemap-generator",
    title: "Free XML Sitemap Generator From a List",
    description: "Free sitemap generator. Paste your page addresses and copy a valid XML sitemap, with repeated and broken addresses caught for you.",
    h1: "XML sitemap generator",
    answer: "Paste a list of page addresses and copy a valid sitemap. It finds broken and repeated addresses. It does not crawl your site, and nothing is sent to us.",
    heading: "Paste your pages",
    intro: "Most platforms make a sitemap for you. Look at yoursite.com/sitemap.xml first.",
    sums: [],
    advice: [
      { title: "List only pages you want found", text: "Leave out redirects, error pages, cart pages and pages with noindex." },
      { title: "Be honest with dates", text: "Google uses the date only when it is right most of the time. Leave it empty if you do not track changes." },
      { title: "Tell Google once", text: "Upload the file, add it in Search Console and put its address in robots.txt." },
    ],
    questions: [
      { q: "Do I need a sitemap?", a: "A small site with good links between its pages can do without one. It helps with new, large or poorly linked sites." },
      { q: "How many pages can one sitemap hold?", a: "50,000 addresses or 50 MB. Bigger sites use several files and an index." },
      { q: "Will it get my pages indexed?", a: "It helps Google find them. Google still decides whether a page is worth keeping." },
    ],
    next: [{ label: "Robots.txt generator", path: "/tools/robots-txt-generator/" }, { label: "Technical SEO checklist", path: "/guides/technical-seo-checklist/" }, { label: "SEO checker", path: "/tools/seo-checker/" }],
  },
];

const shopifyAudit: Page = {
  path: "/tools/shopify-seo-audit/",
  parent: "/tools/",
  lang: "en",
  title: "Free Shopify SEO Audit: 14 Questions - Nexven SEO",
  description: "Audit your own Shopify store in about 15 minutes. Answer 14 questions about collections, products and theme, and get the fix for each problem.",
  h1: "Shopify SEO audit",
  crumb: "Shopify SEO audit",
  answer: <p>Open your store and your Shopify admin, then answer 14 questions. Each &ldquo;no&rdquo; shows the fix. It takes about 15 minutes, needs no login and sends us nothing.</p>,
  form: "store-review",
  secondLink: { label: "Start the check", path: "#checker" },
  blocks: [
    {
      kind: "self-check",
      heading: "The 14 questions",
      intro: "The problems that hide a whole store come first. Work from the top.",
      items: [
        { id: "password", question: "Can a stranger open your store without a password?", fix: "Remove the password page in the online store preferences. Search engines see only the password page while it is on." },
        { id: "console", question: "Is the store in Google Search Console?", fix: "Add your domain there and submit yourstore.com/sitemap.xml. Shopify makes that file for you." },
        { id: "domain", question: "Do all your addresses lead to one main domain?", fix: "Set a primary domain and switch on the redirect for the others, the myshopify address included." },
        { id: "found", question: "Does Google list your main collections?", fix: "Check each one with URL Inspection in Search Console. Read the reason Google gives before you change anything." },
        { id: "collections", question: "Is there one collection for each thing buyers search for?", fix: "Make a collection for a real search, such as oak dining tables, and not for every possible filter." },
        { id: "text", question: "Does each main collection have its own short text?", fix: "Write what is in it, who it suits and how to choose. Three honest sentences beat a long block of keywords." },
        { id: "titles", question: "Do collections and products have their own page titles?", fix: "Edit the search engine listing on each one. Start with the twenty that get the most visits." },
        { id: "copied", question: "Are your product texts your own?", fix: "Supplier texts are on many other stores. Rewrite the best sellers first, with sizes, materials and answers to real questions." },
        { id: "links", question: "Do product links in collections use the plain /products/ address?", fix: "Some themes add the collection to the address. Ask your developer to link to the plain address, so links point to one version." },
        { id: "tags", question: "Are tag and filter pages kept under control?", fix: "Look in Search Console for addresses with filters. Keep useful ones as real collections, and do not link to the rest." },
        { id: "gone", question: "Do deleted products redirect to something close?", fix: "Add a redirect under Navigation. Send people to the nearest product or collection, not to the home page." },
        { id: "schema", question: "Does one product code block show price and stock?", fix: "Test a product in the Rich Results Test. If the theme and an app both add code, switch one off." },
        { id: "speed", question: "Have you removed apps you no longer use?", fix: "Each app can add scripts to every page. Uninstall it, then check that its code is gone from the theme." },
        { id: "images", question: "Do main product pictures have a useful description?", fix: "Describe the picture for somebody who cannot see it. Leave keywords out unless they belong." },
      ],
    },
    {
      kind: "steps",
      heading: "What to fix first",
      steps: [
        { when: "Today", title: "Anything that hides pages", text: "Password, domain and indexing. Nothing else matters until Google can read the store." },
        { when: "This month", title: "Your five best collections", text: "Title, text, products in a sensible order and links from the home page." },
        { when: "After that", title: "Best sellers and old apps", text: "Rewrite copied texts and remove what slows the store down." },
      ],
    },
    { kind: "related", heading: "Useful next", paths: [{ label: "Shopify SEO checklist", path: "/guides/shopify-seo-checklist/" }, { label: "Shopify SEO", path: "/services/shopify-seo/" }, { label: "SEO checker", path: "/tools/seo-checker/" }] },
  ],
};

const localAudit: Page = {
  path: "/tools/local-seo-audit/",
  parent: "/tools/",
  lang: "en",
  title: "Free Local SEO Audit in 13 Questions - Nexven SEO",
  description: "Audit your own local SEO: website, service pages, listings, reviews and links. Answer 13 questions and get the fix for each problem.",
  h1: "Local SEO audit",
  crumb: "Local SEO audit",
  answer: <p>Answer 13 questions about your website, listings and reviews. Each &ldquo;no&rdquo; shows what to do. It takes about 15 minutes, needs no login and sends us nothing.</p>,
  form: "site-review",
  secondLink: { label: "Start the check", path: "#checker" },
  blocks: [
    {
      kind: "self-check",
      heading: "The 13 questions",
      intro: "This check covers everything around your Google profile. The profile itself has its own audit, linked below.",
      items: [
        { id: "profile", question: "Is your Google Business Profile verified and in your own account?", fix: "Claim it first. Without it you cannot show up on the map, whatever the website looks like." },
        { id: "contact", question: "Are your name, address and phone on every page of the site?", fix: "Put them in the footer as text, not as a picture. Use the same spelling as on your profile." },
        { id: "tap", question: "Can somebody on a phone call you with one tap?", fix: "Turn the number into a phone link and show it near the top." },
        { id: "services", question: "Does each main service have its own page?", fix: "One page that lists ten services rarely ranks for any. Start with the three that earn the most." },
        { id: "answers", question: "Do those pages say what it costs, how long it takes and where you work?", fix: "Add a price range, a time and the towns you cover. These are the questions people ask on the phone." },
        { id: "towns", question: "Do you avoid copies of one page with only the town changed?", fix: "Google calls these doorway pages. Keep a town page only if it has its own jobs, photos or details." },
        { id: "photos", question: "Does the site show your own people and work?", fix: "Replace stock photos. Ask for permission before you show a customer or their home." },
        { id: "nap", question: "Are your details right on Apple Maps, Bing and Yelp?", fix: "Claim each one and correct it. These three matter more than a hundred unknown directories." },
        { id: "old", question: "Have you removed old addresses and phone numbers from the web?", fix: "Search for the old number in quotes and fix what comes up, the biggest sites first." },
        { id: "reviews", question: "Did you get a new review in the last month?", fix: "Ask every customer the same way, soon after the job, with a direct link. No gifts and no picking." },
        { id: "links", question: "Do local groups, suppliers or the press link to you?", fix: "Ask where you already belong: your trade body, your supplier's dealer page, a club you support." },
        { id: "track", question: "Do you know how many calls and forms came from Google last month?", fix: "Count calls and forms in Google Analytics, and add a tracking tag to the link on your profile." },
        { id: "answer", question: "Does somebody answer or call back the same day?", fix: "Test it yourself from another phone. More calls do not help if nobody picks up." },
      ],
    },
    { kind: "related", heading: "Useful next", paths: [{ label: "Google Business Profile audit", path: "/tools/google-business-profile-audit/" }, { label: "How to rank on Google Maps", path: "/guides/how-to-rank-on-google-maps/" }, { label: "Local SEO", path: "/services/local-seo/" }] },
  ],
};

const speedChecker: Page = {
  path: "/tools/website-speed-checker/",
  parent: "/tools/",
  lang: "en",
  title: "Website Speed Checker for Phones - Nexven SEO",
  description: "Measure one page on a phone with Google PageSpeed Insights, and see what real visitors got. Free, in plain words, with no email needed.",
  h1: "Website speed checker",
  crumb: "Website speed checker",
  needs: "a free Google PageSpeed key on the server. Without it this tool cannot answer",
  answer: <p>Type in a page address. Google measures it on a phone, and we show the result in plain words: one test, and what real visitors got if Google has enough visits.</p>,
  form: "site-review",
  secondLink: { label: "Use the checker", path: "#checker" },
  blocks: [
    { kind: "speed-checker", heading: "Measure a page", intro: "Try the page that earns you the most, not only the home page. We send the address to Google and do not save it." },
    {
      kind: "table",
      heading: "What the numbers mean",
      head: ["Number", "Good", "Poor", "In plain words"],
      rows: [
        ["LCP", "2.5 seconds or less", "More than 4 seconds", "How long until the main picture or text shows"],
        ["INP", "200 ms or less", "More than 500 ms", "How fast the page reacts to a tap"],
        ["CLS", "0.1 or less", "More than 0.25", "How much things jump around while loading"],
      ],
      after: <p>The limits come from <a href="https://web.dev/articles/defining-core-web-vitals-thresholds">web.dev, by Google</a>.</p>,
    },
    { kind: "related", heading: "Useful next", paths: [{ label: "Core Web Vitals guide", path: "/guides/core-web-vitals/" }, { label: "Technical SEO", path: "/services/technical-seo/" }, { label: "SEO checker", path: "/tools/seo-checker/" }] },
  ],
};

const sums = sumPages.map(toolPage);
const [seoRoi, ppcRoi, adsBudget, automationRoi, websiteCost, seoCost, schema, meta, robots, sitemap] = sums;

export const tools = [seoChecker, shopifyAudit, localAudit, profileCheck, speedChecker, leadCalculator, ...sums];

const card = (page: Page, text: string, icon: IconName) => ({ title: page.h1, text, path: page.path, icon });

/** The last card on the guides and services pages. */
export const toolsCard: DirectoryCards["extra"] = {
  title: "Free tools",
  text: "Check your site or your numbers. No email needed",
  icon: "tool",
  path: "/tools/",
  count: tools.filter((tool) => tool.path !== "/tools/templates/").length,
  unit: "tools",
};

export const toolsHub: Page = {
  path: "/tools/",
  lang: "en",
  title: "Free SEO, Ads and Website Tools - Nexven SEO",
  description: "Free checks, calculators and generators for SEO, ads, leads and websites. They ask for no email address and do not save what you type.",
  h1: "Free tools",
  crumb: "Free tools",
  answer: <p>Checks, calculators and generators we would want ourselves. They ask for no email address and do not save what you type.</p>,
  blocks: [
    {
      kind: "links",
      plain: true,
      heading: "Check your site",
      items: [
        card(seoChecker, "Read one page and see what to fix first.", "search"),
        card(shopifyAudit, "Fourteen questions about your store, with a fix for each problem.", "bag"),
        card(localAudit, "Website, listings and reviews in thirteen questions.", "shield"),
        card(profileCheck, "Twelve questions about your profile on Google.", "answer"),
        card(speedChecker, "See how fast a page is on a phone, measured by Google.", "bolt"),
        { title: "Free SEO and AI visibility check", text: "A person looks at your site and at who AI tools name. By email.", path: "/free-seo-audit/", icon: "people" },
      ],
    },
    {
      kind: "links",
      plain: true,
      heading: "Do the sums",
      items: [
        card(leadCalculator, "See what a lead costs you and the most it may cost.", "chart"),
        card(seoRoi, "How many extra visits cover the cost of SEO.", "chart"),
        card(ppcRoi, "What ads leave you, and the return you need.", "chart"),
        card(adsBudget, "From the customers you want to a daily budget.", "megaphone"),
        card(automationRoi, "What a repeat task costs and when automation pays.", "bolt"),
        card(websiteCost, "The hours behind a website quote.", "layout"),
        card(seoCost, "The hours behind an SEO quote.", "search"),
      ],
    },
    {
      kind: "links",
      plain: true,
      heading: "Make the code",
      items: [
        card(schema, "JSON-LD for a business, product, article or breadcrumb.", "code"),
        card(meta, "Title, description and tags for shared links.", "tag"),
        card(robots, "Rules for search and AI crawlers.", "robot"),
        card(sitemap, "A valid sitemap from a list of addresses.", "copies"),
      ],
    },
    { kind: "links", plain: true, heading: "Take a template", items: [{ title: "Free templates", text: "Ten sheets for SEO, stores, leads and CRMs. Open them in Excel or Google Sheets.", path: "/tools/templates/", icon: "copies" }] },
  ],
};
