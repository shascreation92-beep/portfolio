import type { Page } from "../types";

const ahrefs = { label: "Ahrefs: SEO pricing, 439 people polled, updated August 2024", url: "https://ahrefs.com/blog/seo-pricing" };
const calculator = <a href="/tools/lead-generation-roi-calculator/">free calculator</a>;

const seoCost: Page = {
  path: "/guides/seo-pricing/",
  parent: "/guides/",
  lang: "en",
  title: "SEO Pricing: What Agencies Charge and Why - Nexven SEO",
  description: "What SEO costs by month, hour and project, from a survey of 439 providers. See what moves the price and how to compare two quotes fairly.",
  h1: "SEO pricing: what agencies charge and why",
  crumb: "SEO pricing",
  answer: (
    <p>
      Most SEO providers in a survey of 439 charge $2,000 a month or less. Agencies averaged about $3,200 a month and freelancers about $1,350. These are
      other people&rsquo;s prices, not ours. What you should pay depends on the work your site needs and what a new customer is worth.
    </p>
  ),
  form: "site-review",
  article: { checked: "2026-12-31", sources: [ahrefs, { label: "Google: Do you need an SEO?", url: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo" }] },
  blocks: [
    {
      kind: "table",
      heading: "What the survey found",
      intro: "Ahrefs asked SEO providers what they charge. The figures are in US dollars. People reported their own prices, so read them as a rough guide.",
      head: ["Way of paying", "How many use it", "Most common price"],
      rows: [
        ["By the month", "78.2%", "$501 to $1,000 (20.4% of answers)"],
        ["By the project", "48.9%", "$2,501 to $5,000 (21.2% of answers)"],
        ["By the hour", "34.8%", "$75 to $100 (24% of answers)"],
      ],
    },
    {
      kind: "table",
      heading: "Agency or freelancer",
      head: ["Average in the survey", "Agency", "Freelancer"],
      rows: [
        ["Each month", "$3,209", "About $1,349"],
        ["Each hour", "About $99", "About $72"],
      ],
      after: (
        <p>
          An average hides a lot. A few large contracts pull it up, which is why the average agency price is far above the most common price.
        </p>
      ),
    },
    {
      kind: "prose",
      heading: "What moves the price",
      body: (
        <>
          <h3>Size of the site</h3>
          <p>Fifty pages can be read by a person. Fifty thousand need tools, rules and tests.</p>
          <h3>Who makes the changes</h3>
          <p>A list of advice is cheap. Fixing the theme, writing the pages and testing them is where the hours go.</p>
          <h3>How strong the others are</h3>
          <p>If the sites above you publish every week and are named in the press, you need more work and more time.</p>
          <h3>Experience</h3>
          <p>In the same survey, people with five to ten years of work charged about $3,650 a month on average. Beginners charged about $1,540.</p>
        </>
      ),
    },
    {
      kind: "table",
      heading: "What a budget can buy",
      intro: "This is our own view and not survey data. We think in hours, because hours are what you pay for.",
      head: ["Hours a month", "What fits", "What does not"],
      rows: [
        ["2 to 5", "A check, small fixes and advice", "New pages every week"],
        ["10 to 15", "Fixes, one or two good pages and a report", "A large store with many categories"],
        ["30 and more", "Technical work, content and outreach at the same time", "Nothing, if the hours are real. Ask for a task list"],
      ],
    },
    {
      kind: "steps",
      heading: "How to compare two quotes",
      steps: [
        { title: "Ask for the tasks", text: "What will be done in month one, two and three? Write both lists side by side." },
        { title: "Ask for the hours", text: "Divide the price by the hours. A very low result means a tool does the work." },
        { title: "Take out the padding", text: "Reports from tools, submissions to directories and link packages are not worth a fee." },
        { title: "Check what is extra", text: "Writing, developer time, tools and tax." },
        { title: "Do the sums", text: "How many new customers pay for the month? If the answer sounds impossible, wait or choose a smaller job." },
      ],
    },
    {
      kind: "prose",
      heading: "Common questions",
      body: (
        <>
          <h3>Why is cheap SEO risky?</h3>
          <p>
            Low prices are not bad by themselves. The risk is bought links and copied pages, because they can harm the site after the contract ends. Ask how
            links are earned.
          </p>
          <h3>Should I pay only for results?</h3>
          <p>
            It sounds fair, but it rewards easy wins such as ranking for your own name. Nobody controls Google, so pay for work you can check.
          </p>
          <h3>How long do I need to pay?</h3>
          <p>
            Some jobs end, such as an audit or a clean-up. Monthly work makes sense while there are pages to write and problems to fix. Ask every three
            months whether it still does.
          </p>
          <p>
            Local firm? Read <a href="/guides/local-seo-pricing/">local SEO pricing</a>. Comparing agencies? Use our{" "}
            <a href="/guides/how-to-choose-an-seo-agency/">nine questions</a>. You can also see <a href="/pricing/">how we price our own work</a>.
          </p>
        </>
      ),
    },
  ],
};

const localCost: Page = {
  path: "/guides/local-seo-pricing/",
  parent: "/guides/",
  lang: "en",
  title: "Local SEO Pricing: What It Costs a Small Firm - Nexven SEO",
  description: "Published prices for local SEO, what you can do yourself for free, what a monthly fee should include and how to tell if it pays for your firm.",
  h1: "Local SEO pricing for small firms",
  crumb: "Local SEO pricing",
  answer: (
    <p>
      In one survey of 250 US marketing and sales professionals, most businesses paid between $100 and $3,000 a month for local SEO. The range is wide
      because some pay for a tool and others for real work. A single location with little competition may need a one-time fix, not a contract.
    </p>
  ),
  form: "site-review",
  article: {
    checked: "2026-12-31",
    sources: [
      { label: "WebFX: Local SEO pricing, survey of 250 US professionals", url: "https://www.webfx.com/local-seo-pricing.html" },
      ahrefs,
      { label: "Google Business Profile Help: Local ranking", url: "https://support.google.com/business/answer/7091" },
      { label: "Google Business Profile Help: Rules for profiles", url: "https://support.google.com/business/answer/3038177" },
    ],
  },
  blocks: [
    {
      kind: "table",
      heading: "Published prices",
      intro: "These come from other companies. WebFX sells local SEO, so it has an interest in the subject. None of these are our prices.",
      head: ["Source", "What it says"],
      rows: [
        ["WebFX survey, all providers", "$100 to $3,000 a month for 72% of businesses"],
        ["WebFX survey, agencies", "$501 to $3,000 a month"],
        ["WebFX survey, freelancers", "$100 to $1,500 a month"],
        ["Ahrefs survey, SEO providers with local clients", "About $1,557 a month on average"],
        ["Ahrefs survey, SEO providers with clients worldwide", "About $3,474 a month on average"],
      ],
    },
    {
      kind: "table",
      heading: "What you can do for free",
      head: ["Job", "Time", "Hard?"],
      rows: [
        ["Claim and complete your Google profile", "An afternoon", "No. Google charges nothing for a profile"],
        ["Send every customer your review link", "A minute each", "No, but somebody has to remember"],
        ["Take photos of real jobs", "A few minutes a week", "No"],
        ["Correct your name, address and phone in the main directories", "A day, once", "Dull more than hard"],
        ["Write a page for each main service", "Half a day per page", "Harder. You know the job, and writing is work"],
        ["Fix a slow or broken site", "It depends", "Often needs a developer"],
      ],
      after: (
        <p>
          Our free <a href="/tools/google-business-profile-audit/">profile audit</a> shows you where to begin.
        </p>
      ),
    },
    {
      kind: "table",
      heading: "One-time fix or monthly work?",
      head: ["Your situation", "What we would buy"],
      rows: [
        ["One location, a wrong profile and few rivals", "A one-time fix"],
        ["One location in a big city with strong rivals", "A fix first, then a few months of pages and reviews"],
        ["Several branches", "Monthly work, because details change all the time"],
        ["No time to ask for reviews or answer them", "Monthly care, or an automatic request after each job"],
        ["You need calls this week", "Ads. Local SEO will not be that fast"],
      ],
    },
    {
      kind: "prose",
      heading: "What a monthly fee should include",
      body: (
        <>
          <p>Ask for a list with things you can see, such as:</p>
          <ul>
            <li>Changes made to the profile, with dates</li>
            <li>New or improved service pages, with links</li>
            <li>Reviews received and replies sent</li>
            <li>Listings corrected</li>
            <li>Calls, direction requests and forms from the profile and the site</li>
          </ul>
          <p>
            Do not pay for promised map positions, bought reviews or fifty town pages with the same text. Google says nobody can pay for a better local
            ranking, and it strictly prohibits rewards for reviews.
          </p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "Does it pay for your firm?",
      body: (
        <>
          <p>
            An example, not a client result: a job leaves you $300, and one in three callers books. One extra call is worth $100. If local SEO costs $600 a
            month, you need six extra calls a month to break even.
          </p>
          <p>Put your own numbers into our {calculator}. Count only calls you would not have had anyway.</p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "Common questions",
      body: (
        <>
          <h3>Is local SEO cheaper than normal SEO?</h3>
          <p>Often. You compete with firms near you and not with the whole country, so fewer pages can be enough.</p>
          <h3>Do I pay for each town?</h3>
          <p>You should pay for work, not for town names. A town deserves its own page when you have something real to say about your work there.</p>
          <h3>What if I stop?</h3>
          <p>Your profile, pages and reviews stay. New rivals and old information wear them down slowly. Make sure you own every account.</p>
          <p>
            See what we include in <a href="/services/local-seo/">local SEO</a>, or read <a href="/guides/seo-pricing/">SEO pricing</a> for the wider picture.
          </p>
        </>
      ),
    },
  ],
};

const adsCost: Page = {
  path: "/guides/google-ads-management-pricing/",
  parent: "/guides/",
  lang: "en",
  title: "Google Ads Management Pricing Explained - Nexven SEO",
  description: "Flat fee, percentage or hourly? What agencies charge to manage Google Ads, which model suits your budget and what to ask before you sign.",
  h1: "Google Ads management pricing",
  crumb: "Google Ads management pricing",
  answer: (
    <p>
      You pay two bills: the clicks, which go to Google, and the management fee, which goes to the agency. A flat monthly fee was the most common model in
      a 2021 survey of 883 agencies and freelancers. Guides often name 10% to 20% of ad spend. Small budgets usually hit a minimum fee.
    </p>
  ),
  form: "site-review",
  article: {
    checked: "2026-12-31",
    sources: [
      { label: "Lunio: Agencies pricing survey 2021, 883 answers", url: "https://www.lunio.ai/blog/ppc-agencies-pricing-survey" },
      { label: "WordStream: PPC agency pricing, updated August 2026", url: "https://www.wordstream.com/blog/ws/2015/07/15/ppc-agency-pricing" },
      { label: "OuterBox: PPC management prices", url: "https://www.outerboxdesign.com/ppc-management" },
      { label: "Google Ads Help: About average daily budgets", url: "https://support.google.com/google-ads/answer/6385083" },
    ],
  },
  blocks: [
    {
      kind: "table",
      heading: "Published numbers",
      intro: "The survey is from 2021, so prices have probably moved. None of these are our prices.",
      head: ["Source", "What it says"],
      rows: [
        ["Lunio survey: most common model", "A fixed monthly fee, whatever the ad spend (35% of agencies)"],
        ["Lunio survey: percentage of ad spend", "Used by 21%. Most of them charged 6% to 10%"],
        ["Lunio survey: monthly fees", "52% charged under $1,001. 13% charged over $4,000"],
        ["WordStream", "Most reports put the average fee at around 10% to 20% of ad spend"],
        ["OuterBox, one US agency", "From around $900 a month for up to about $2,000 of ad spend"],
      ],
    },
    {
      kind: "table",
      heading: "The ways to pay, compared",
      head: ["Model", "Good for you when", "Watch out for"],
      rows: [
        ["Flat fee", "You want a bill you can plan", "The same fee for less and less work. Ask for a monthly task list"],
        ["Percentage of spend", "Your budget is large and changes often", "The agency earns more when you spend more, even if you should not"],
        ["Flat fee plus percentage", "Your account is growing", "Two numbers to check"],
        ["Hourly", "You need a check or a one-time repair", "No limit, unless you set one"],
        ["Per lead or sale", "Rarely, and only with a clear definition", "Many cheap leads that never buy"],
      ],
    },
    {
      kind: "prose",
      heading: "Small budgets need a second look",
      body: (
        <>
          <p>
            An example: you spend $500 on clicks and $500 on management. Half of your money buys no visits. The ads have to work twice as well to pay for
            both.
          </p>
          <p>With a small budget you have three better choices:</p>
          <ul>
            <li>Pay once for a good setup and check it yourself each week.</li>
            <li>Advertise one service in one area, so each lead teaches you something.</li>
            <li>Save up and start later with a budget that can bring enough leads to judge.</li>
          </ul>
          <p>Our {calculator} counts both bills together. Use it before you sign.</p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "What the fee should cover",
      body: (
        <ul>
          <li>Tracking for calls, forms and orders, checked before the first ad runs</li>
          <li>Search terms read every week, with bad ones blocked</li>
          <li>New ad text to compare</li>
          <li>Budgets moved between campaigns</li>
          <li>A report that shows cost per lead or sale, next to your own numbers</li>
          <li>Somebody who answers when you ask why</li>
        </ul>
      ),
    },
    {
      kind: "steps",
      heading: "Ask before you sign",
      steps: [
        { title: "Whose account is it?", text: "It should be yours, with the agency as a manager. Otherwise you lose the history when you leave." },
        { title: "Who pays Google?", text: "Pay Google directly from your own card. Then nobody can hide a markup in the ad bill." },
        { title: "Is there a setup fee?", text: "It can be fair, because the first month has the most work. Ask what it buys." },
        { title: "How long am I tied in?", text: "A month's notice is easy to live with. A year is a lot to ask from a stranger." },
        { title: "What is not included?", text: "Landing pages, pictures and call tracking often cost extra." },
      ],
    },
    {
      kind: "prose",
      heading: "Common questions",
      body: (
        <>
          <h3>Can I run Google Ads myself?</h3>
          <p>Yes, with a small and simple account. Plan an hour or two a week. The usual mistakes are broad searches and tracking that counts the wrong thing.</p>
          <h3>Can I be charged more than my daily budget?</h3>
          <p>
            On one day, yes. For most campaigns, Google may spend up to twice your average daily budget on a day, and up to 30.4 times that average in a
            month.
          </p>
          <h3>Is SEO cheaper?</h3>
          <p>
            It can be later, and it is slower. Read <a href="/guides/google-ads-vs-seo/">Google Ads vs SEO</a>, or see what our{" "}
            <a href="/services/google-ads-management/">Google Ads service</a> includes.
          </p>
        </>
      ),
    },
  ],
};

export const priceGuides = [seoCost, localCost, adsCost];
