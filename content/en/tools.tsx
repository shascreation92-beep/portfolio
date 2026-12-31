import type { Page } from "../types";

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

export const tools = [seoChecker, profileCheck, leadCalculator];

export const toolsHub: Page = {
  path: "/tools/",
  lang: "en",
  title: "Free SEO and Marketing Tools - Nexven SEO",
  description: "Three free tools: check a page for SEO problems, audit your Google Business Profile and work out what a lead may cost. No email needed.",
  h1: "Free tools",
  crumb: "Free tools",
  answer: <p>Three small tools we would want ourselves. They ask for no email address and save nothing.</p>,
  blocks: [
    {
      kind: "links",
      heading: "Pick a tool",
      items: [
        { title: "SEO checker", text: "Read one page and see what to fix first.", path: seoChecker.path, icon: "search" },
        { title: "Google Business Profile audit", text: "Twelve questions, with a fix for each problem.", path: profileCheck.path, icon: "shield" },
        { title: "Lead generation ROI calculator", text: "See what a lead costs you and the most it may cost.", path: leadCalculator.path, icon: "chart" },
      ],
    },
  ],
};
