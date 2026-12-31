import type { Page } from "../types";
import { mapsGuide, shopifyChecklist } from "./checklists";
import { priceGuides } from "./price-guides";

const shopifyLinks = (
  <>
    <a href="/services/shopify-seo/">Shopify SEO for US stores</a> or <a href="/uk/shopify-seo-agency/">Shopify SEO for UK stores</a>
  </>
);

const isShopifyGood: Page = {
  path: "/guides/is-shopify-good-for-seo/",
  parent: "/guides/",
  lang: "en",
  title: "Is Shopify Good for SEO? Limits and Fixes - Nexven SEO",
  description: "Yes, Shopify is good for SEO for most stores. See what it does for you, the four real limits, what to fix first and when another platform fits better.",
  h1: "Is Shopify good for SEO?",
  crumb: "Is Shopify good for SEO?",
  answer: (
    <p>
      Yes, Shopify is good for SEO for most stores. It handles the technical basics for you. The limits are fixed URL folders, filter pages, repeated
      product addresses and apps that slow the site. You can work around all four, and weak page text usually costs more traffic than any of them.
    </p>
  ),
  form: "store-review",
  article: {
    checked: "2026-12-30",
    sources: [
      { label: "Shopify Help Center: SEO overview", url: "https://help.shopify.com/en/manual/promoting-marketing/seo/seo-overview" },
      { label: "Shopify Help Center: Editing robots.txt.liquid", url: "https://help.shopify.com/en/manual/promoting-marketing/seo/editing-robots-txt" },
      { label: "Shopify Help Center: Improving your store speed", url: "https://help.shopify.com/en/manual/online-store/os/store-speed/improving-speed" },
      { label: "Google: Managing crawling of faceted navigation URLs", url: "https://developers.google.com/crawling/docs/faceted-navigation" },
      { label: "Google: URL structure for e-commerce sites", url: "https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites" },
    ],
  },
  blocks: [
    {
      kind: "table",
      heading: "What Shopify does for you, and what it leaves to you",
      head: ["Job", "Who does it"],
      rows: [
        ["Canonical tags, which tell Google the main version of a page", "Shopify adds them"],
        ["Sitemap and robots.txt", "Shopify creates both"],
        ["SSL, so the address starts with https", "On by default"],
        ["Basic product markup", "Included in Shopify themes, says Shopify"],
        ["Page titles and descriptions", "You can edit them. The defaults are rarely good enough"],
        ["Image descriptions", "You write them"],
        ["Redirects after you delete or move a page", "You check and add them"],
        ["Text on collection pages", "You write it"],
        ["Which filters deserve their own page", "You decide"],
      ],
    },
    {
      kind: "prose",
      heading: "Limit 1: the URL folders are fixed",
      body: (
        <>
          <p>
            Every product sits under /products/ and every collection under /collections/. Pages and blog posts have their own folders too. You can change
            the last part of the address, but you cannot remove the folder.
          </p>
          <p>
            This looks untidy and matters very little. Google can read the address either way. The real risk comes when you move from another platform,
            because nearly every address changes. Map the old addresses to the new ones and add redirects before you switch.
          </p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "Limit 2: filters can create too many pages",
      body: (
        <>
          <p>
            When a shopper filters by size and color, the address changes. A few filters can make thousands of combinations. Google can spend its time on
            those and reach your important pages later.
          </p>
          <p>
            Shopify&rsquo;s default robots.txt already blocks sorted collections and collections that combine several tags. Check what your own filters do.
            Open a collection, click two filters and look at the address. Then look in Search Console under Pages to see whether Google has found
            addresses like it.
          </p>
          <p>
            You can edit the rules in a file called robots.txt.liquid. Shopify calls this an unsupported customization and warns that a mistake can cost you
            all your traffic. Get help if you have not done it before.
          </p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "Limit 3: one product, two addresses",
      body: (
        <>
          <p>
            In some themes, a link from a collection leads to a longer address that has the collection name in it. The same product also lives at its short
            address. The canonical tag points Google to the short one, so this is rarely a disaster.
          </p>
          <p>
            It is still worth fixing. Google recommends using the same address in your links, your sitemap and your canonical tags. Hover over a product
            in a collection. If the address contains both /collections/ and /products/, ask your developer to change the link in the product card.
          </p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "Limit 4: apps add weight",
      body: (
        <>
          <p>
            Shopify lists installed apps, the theme and other added code as the three biggest factors in store speed. It also says that removing an app does
            not always remove its code from your theme.
          </p>
          <p>
            Go through your app list twice a year. Remove what you do not use, then check the theme for leftovers. Our guide to{" "}
            <a href="/guides/best-shopify-seo-apps/">Shopify SEO apps</a> shows how to test an app before you keep it.
          </p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "What usually holds a store back",
      body: (
        <>
          <p>Platform limits get the blame, but the common causes are simpler:</p>
          <ul>
            <li>Collections have a title and a grid, with nothing to read.</li>
            <li>Product text is copied from the supplier, so many shops have the same page.</li>
            <li>There is no page for things people search for, such as a product type in a certain size or material.</li>
            <li>Shipping, returns and sizing are hidden in a policy page.</li>
            <li>No other site mentions the store.</li>
          </ul>
          <p>Changing platform fixes none of these. You would bring the same problems with you and add a migration.</p>
        </>
      ),
    },
    {
      kind: "steps",
      heading: "What to fix first",
      steps: [
        { when: "Today", title: "Set up Search Console", text: "Add your store and submit the sitemap. Its address is your domain followed by /sitemap.xml." },
        { when: "This week", title: "Write titles for your top 10 pages", text: "Say what the page sells. Shopify suggests staying under 60 characters." },
        { when: "This month", title: "Add text to your best collections", text: "Two short paragraphs and a few answered questions are enough to begin with." },
        { when: "Next", title: "Check redirects and old apps", text: "Search Console shows pages that lead to errors. Send each one to the closest live page." },
      ],
    },
    {
      kind: "table",
      heading: "When another platform may suit you better",
      head: ["Your situation", "Our view"],
      rows: [
        ["You sell products and want little technical work", "Shopify fits well"],
        ["You publish far more articles than products", "WordPress has a stronger editor for that"],
        ["You need full control of every address and server rule", "An open platform gives you that, with more upkeep"],
        ["You have low traffic on Shopify and want to switch for SEO", "Fix the pages first. A switch alone will rarely help"],
      ],
    },
    {
      kind: "prose",
      heading: "Common questions",
      body: (
        <>
          <h3>Is Shopify better than WordPress for SEO?</h3>
          <p>Neither wins on its own. Shopify needs less upkeep. WordPress gives you more control. The quality of your pages decides more than the platform.</p>
          <h3>Do I need an SEO app?</h3>
          <p>Most stores need one or none. Titles, descriptions and redirects are built in.</p>
          <h3>How long until a new store shows in Google?</h3>
          <p>
            Shopify says that Google usually indexes changes within 48 to 72 hours, and that nobody can force it. Showing up for searches that bring buyers
            takes much longer.
          </p>
          <p>Want someone to look at your store? See {shopifyLinks}.</p>
        </>
      ),
    },
  ],
};

const bestApps: Page = {
  path: "/guides/best-shopify-seo-apps/",
  parent: "/guides/",
  lang: "en",
  title: "Best Shopify SEO Apps: Which Ones You Need - Nexven SEO",
  description: "Most Shopify stores need one SEO app or none. Compare four apps on listed features and prices, see what Shopify already does and learn how to test speed.",
  h1: "Best Shopify SEO apps: which ones you need",
  crumb: "Best Shopify SEO apps",
  answer: (
    <p>
      Most Shopify stores need one SEO app or none. Shopify already handles titles, descriptions, redirects and the sitemap. Pay for an app when it saves
      you hours on images, bulk edits or product markup. Yoast SEO suits writing help, and TinySEO suits large image libraries.
    </p>
  ),
  form: "store-review",
  article: {
    checked: "2026-12-30",
    sources: [
      { label: "Shopify App Store: Yoast SEO", url: "https://apps.shopify.com/yoast-seo" },
      { label: "Shopify App Store: SearchPie", url: "https://apps.shopify.com/seo-booster" },
      { label: "Shopify App Store: Avada AI SEO Visibility", url: "https://apps.shopify.com/avada-seo-suite" },
      { label: "Shopify App Store: TinySEO", url: "https://apps.shopify.com/smart-image-optimizer" },
      { label: "Shopify Help Center: SEO overview", url: "https://help.shopify.com/en/manual/promoting-marketing/seo/seo-overview" },
      { label: "Shopify Help Center: Improving your store speed", url: "https://help.shopify.com/en/manual/online-store/os/store-speed/improving-speed" },
      { label: "Shopify developer docs: Storefront performance", url: "https://shopify.dev/docs/apps/build/performance/storefront" },
      { label: "Google: AI features and your website", url: "https://developers.google.com/search/docs/appearance/ai-features" },
      { label: "Google: Spam policies", url: "https://developers.google.com/search/docs/essentials/spam-policies" },
    ],
  },
  blocks: [
    {
      kind: "prose",
      heading: "How we made this list",
      body: (
        <p>
          We read each app&rsquo;s listing in the Shopify App Store and compared it with what Shopify already does. We have not installed these apps for this
          article or measured their speed, so we do not rank them on speed. Nobody paid to be here, and the links are not affiliate links. Further down, we
          show how to test an app on your own store.
        </p>
      ),
    },
    {
      kind: "table",
      heading: "Do you need an app at all?",
      head: ["Job", "Built into Shopify?", "Is an app worth it?"],
      rows: [
        ["Edit a title or description", "Yes", "Only for hundreds of products at once"],
        ["Add a redirect", "Yes", "Only if you delete products often"],
        ["Sitemap and canonical tags", "Yes, automatic", "No"],
        ["Image descriptions", "Yes, one by one", "Useful for large catalogs. Check what it writes"],
        ["Make images smaller", "Partly. Shopify serves resized images in themes that support it", "Useful if you upload very large photos"],
        ["Product markup", "Included in Shopify themes, says Shopify", "Only if a test shows something is missing"],
        ["Write collection text", "No", "An app can draft. You still need to know your customers"],
        ["Find what people search for", "No", "Use Search Console first. It is free"],
      ],
    },
    {
      kind: "table",
      heading: "Four apps compared",
      intro: "Features and prices come from each app's listing. We used copies saved between October and December 2026. Prices change, so check the listing before you install.",
      head: ["App", "What the listing offers", "Listed price", "Consider it if"],
      rows: [
        ["Yoast SEO", "Writing guidance, title and description suggestions, product markup", "$19 or $45 a month, with a 14-day trial", "You write your own product text and want a checklist beside it"],
        ["TinySEO, formerly TinyIMG", "Image compression, image descriptions, redirects for broken links, markup", "Free to install with 50 images a month, then $14 to $49 a month", "You have thousands of heavy images"],
        ["Avada AI SEO Visibility", "Page audits, image tools, meta tags, basic markup", "Free plan, then $34.95 or $99 a month", "You want to try several tools on a free plan first"],
        ["SearchPie", "Markup, bulk titles, image compression, broken link alerts", "Free plan, then $39 or $99 a month", "You need bulk edits. Read the warning below first"],
      ],
    },
    {
      kind: "prose",
      heading: "Be careful with backlinks sold inside an app",
      body: (
        <p>
          SearchPie&rsquo;s paid plans list &ldquo;backlink submissions&rdquo; as a feature. We have not checked where those links go. Google&rsquo;s spam
          policies name low-quality directory links and automated link building as link spam. Our advice is to leave a feature like that switched off,
          whichever app offers it.
        </p>
      ),
    },
    {
      kind: "table",
      heading: "Pick by problem",
      head: ["Your problem", "What we would do"],
      rows: [
        ["New store, under 50 products", "Install nothing. Write titles and text by hand"],
        ["Photos of 5 MB each", "Resize them before upload, or try an image app for one month"],
        ["2,000 products with no image descriptions", "Use an app for a first draft, then correct your best sellers"],
        ["Many deleted products", "Export the errors from Search Console and import redirects in Shopify"],
        ["Traffic fell after a new theme", "Check titles, markup and redirects. An app will hide the cause"],
        ["Pages feel slow", "Remove apps before you add one that promises speed"],
      ],
    },
    {
      kind: "steps",
      heading: "How to test an app on your store",
      intro: "Shopify asks app developers to measure speed with the mobile score in Google's PageSpeed Insights. You can use the same method. It takes about an hour.",
      steps: [
        { when: "Before", title: "Measure three pages", text: "Test your home page, one collection and one product on mobile. Run each test five times, because scores move between runs, and note the average." },
        { when: "Install", title: "Turn on only what you need", text: "Switch off chat bubbles, badges and extra scripts. Set the app up the way you would really use it." },
        { when: "After", title: "Measure the same pages again", text: "Shopify gives the home page a weight of 17%, the product page 40% and the collection page 43%. If the result drops by several points, ask whether the app is worth it." },
        { when: "If you remove it", title: "Check that it is really gone", text: "Shopify warns that uninstalling does not always remove the code from your theme. Ask the developer for removal steps." },
      ],
    },
    {
      kind: "prose",
      heading: "What no app will do",
      body: (
        <>
          <ul>
            <li>Know why customers choose one of your products over another</li>
            <li>Decide which collections your store should have</li>
            <li>Take a photo that answers a question</li>
            <li>Get a respected site to mention you</li>
          </ul>
          <p>
            A green score in an app means the app&rsquo;s own checks passed. Google does not see that score. Judge the work by clicks in Search Console and
            by orders.
          </p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "Common questions",
      body: (
        <>
          <h3>Can two SEO apps run together?</h3>
          <p>It is a bad idea. Both may add product markup or change titles, and Google can receive two different answers for one page.</p>
          <h3>Will an SEO app slow my store?</h3>
          <p>
            It can, if it loads scripts on the pages shoppers see. An app that only works in your admin should have little effect. The test above will tell
            you.
          </p>
          <h3>Do I need llms.txt?</h3>
          <p>Some apps create this file for AI tools. Google says its AI features do not need it. It should not be your reason to buy an app.</p>
          <p>
            Still not sure what Shopify covers? Read <a href="/guides/is-shopify-good-for-seo/">Is Shopify good for SEO?</a> If you want someone to do the work,
            see {shopifyLinks}.
          </p>
        </>
      ),
    },
  ],
};

const chooseAgency: Page = {
  path: "/guides/how-to-choose-an-seo-agency/",
  parent: "/guides/",
  lang: "en",
  title: "How to Choose an SEO Agency: 9 Questions - Nexven SEO",
  description: "Nine questions to ask an SEO agency, what a good answer sounds like and seven warning signs. Includes when you should not hire one, ours included.",
  h1: "How to choose an SEO agency",
  crumb: "How to choose an SEO agency",
  answer: (
    <p>
      Choose the agency that can explain what it will do to your site next month, shows work you can check and leaves every account in your name. Walk
      away from promised rankings, secret methods and link packages. Start with a small paid job before you sign for a year.
    </p>
  ),
  form: "site-review",
  article: {
    checked: "2026-12-31",
    sources: [
      { label: "Google: Do you need an SEO?", url: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo" },
      { label: "Google: Spam policies", url: "https://developers.google.com/search/docs/essentials/spam-policies" },
      { label: "Ahrefs: SEO pricing survey of 439 providers", url: "https://ahrefs.com/blog/seo-pricing" },
    ],
  },
  blocks: [
    {
      kind: "prose",
      heading: "Read this first",
      body: (
        <p>
          We are an SEO agency, so we gain if you hire one. We wrote this list so that you can use it against us too. Ask us the same nine questions.
        </p>
      ),
    },
    {
      kind: "table",
      heading: "Do you need an agency at all?",
      head: ["Your situation", "Our view"],
      rows: [
        ["New site, few pages, more time than money", "Do the basics yourself first. Search Console is free"],
        ["You need customers this month", "SEO is too slow for that. Look at ads or direct contact"],
        ["You have a developer and no plan", "Buy one audit, not a monthly contract"],
        ["You have demand, many pages and nobody to do the work", "An agency or a freelancer makes sense"],
        ["You plan a redesign or a new platform", "Bring in SEO help before the work starts. Google gives the same advice"],
      ],
    },
    {
      kind: "table",
      heading: "Nine questions to ask",
      intro: "Send these by email before a call. The way an agency answers in writing tells you a lot.",
      head: ["Ask", "A good answer", "A weak answer"],
      rows: [
        ["What would you do on my site in the first month?", "Three or four named tasks, after a look at your site", "A list of services that fits any site"],
        ["Can I see work you did, and can I check it?", "A live site, a sample audit or a client you may call", "Charts with the name and dates removed"],
        ["Who does the work?", "A name, a role and where they are", "Our expert team"],
        ["Which results will we look at?", "Enquiries, orders and clicks from Search Console", "A score from a tool, or a count of links"],
        ["How do you get links?", "Real mentions, with examples. No payments for links", "A number of links each month"],
        ["What do you need from us?", "Access, answers and somebody who can approve changes", "Nothing, leave it to us"],
        ["Who owns the accounts, the content and the data?", "You do, from the first day", "We hold them for you"],
        ["How do we stop?", "A notice period and a handover, in writing", "A long contract with a fee to leave"],
        ["What could go wrong?", "One or two honest risks for your site", "Nothing can go wrong"],
      ],
    },
    {
      kind: "prose",
      heading: "Seven warning signs",
      body: (
        <>
          <ul>
            <li>A promised first place. Google says no one can guarantee a number one ranking.</li>
            <li>A &ldquo;special relationship&rdquo; with Google. Google tells you to be careful with that claim.</li>
            <li>Packages with a fixed number of links. Buying links to rank breaks Google&rsquo;s spam policies.</li>
            <li>A bad report about your site that arrives by email when you did not ask for one.</li>
            <li>Methods they will not explain.</li>
            <li>Pages for fifty towns, all with the same text.</li>
            <li>They ask for full control of Search Console before you have agreed on anything. Read access is enough for a first check.</li>
          </ul>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "What it costs",
      body: (
        <>
          <p>
            In the Ahrefs survey of 439 SEO providers, updated in August 2024, the most common price for a one-time project was $2,501 to $5,000. That is
            what other providers said they charge. It is not our price, and it is not a rule.
          </p>
          <p>
            Compare hours and tasks, not totals. A low price often means a report from a tool and little work on your pages. A high price can mean good
            work or a big office. The nine questions show you which.
          </p>
        </>
      ),
    },
    {
      kind: "steps",
      heading: "A safe way to start",
      steps: [
        { when: "Week 1", title: "Write down one goal", text: "For example, more enquiries for one service. Leave rankings out of it." },
        { when: "Week 2", title: "Ask three providers", text: "Send the nine questions. Drop anyone who avoids the one about links." },
        { when: "Then", title: "Buy one small job", text: "An audit or one page. You learn how they work, and you keep the result if you stop." },
        { when: "After that", title: "Agree monthly work", text: "With a task list, a notice period and accounts in your name." },
        { when: "Every three months", title: "Ask what changed", text: "Compare with the same months last year, because most trades have seasons." },
      ],
    },
    {
      kind: "prose",
      heading: "Common questions",
      body: (
        <>
          <h3>Is a freelancer better than an agency?</h3>
          <p>
            A good freelancer costs less and you talk to the person who does the work. An agency can cover writing, code and holidays. For a small site,
            the person matters more than the size of the firm.
          </p>
          <h3>How long until I can judge the work?</h3>
          <p>Judge the tasks after one month and the direction after a few. Sales usually take longer. If nothing was changed on your site, do not wait.</p>
          <h3>Should the agency be in my country?</h3>
          <p>It helps with local habits and call times. For store and technical work it matters less. Ask who writes for your market.</p>
          <p>
            Want to start small? See our <a href="/services/seo-audit/">SEO audit</a>. Not sure SEO comes first? Read{" "}
            <a href="/guides/google-ads-vs-seo/">Google Ads or SEO</a>.
          </p>
        </>
      ),
    },
  ],
};

const adsOrSeo: Page = {
  path: "/guides/google-ads-vs-seo/",
  parent: "/guides/",
  lang: "en",
  title: "Google Ads vs SEO: Which One First? - Nexven SEO",
  description: "Google Ads or SEO first? Compare speed, cost and risk, see which fits your situation and work out what one lead is worth before you spend.",
  h1: "Google Ads vs SEO: which one first?",
  crumb: "Google Ads vs SEO",
  answer: (
    <p>
      Start with Google Ads if you need enquiries now and know what a customer is worth. Start with SEO if you can wait some months and people already
      search for what you sell. If you can afford both, use ads to learn which searches bring buyers, then write pages for those.
    </p>
  ),
  form: "site-review",
  article: {
    checked: "2026-12-31",
    sources: [
      { label: "Google: Do you need an SEO?", url: "https://developers.google.com/search/docs/fundamentals/do-i-need-seo" },
      { label: "Google Ads Help: About average daily budgets", url: "https://support.google.com/google-ads/answer/6385083" },
      { label: "Google Ads Help: About Quality Score", url: "https://support.google.com/google-ads/answer/6167118" },
      { label: "Google Business Profile Help: Local ranking", url: "https://support.google.com/business/answer/7091" },
    ],
  },
  blocks: [
    {
      kind: "table",
      heading: "The short comparison",
      head: ["Question", "Google Ads", "SEO"],
      rows: [
        ["How soon do visits come?", "Often on the first day", "Usually after some months"],
        ["What do you pay for?", "Each click, plus the work", "The work. Clicks are free"],
        ["What happens when you stop?", "Visits stop at once", "Visits fade slowly"],
        ["Who controls the place?", "Your bid, your ad and your page, in an auction", "Google decides. Nobody can buy it"],
        ["Can you test an offer fast?", "Yes, in days or weeks", "No"],
        ["Main risk", "Paying for searches that never buy", "Months of work on the wrong pages"],
      ],
    },
    {
      kind: "table",
      heading: "Pick by situation",
      head: ["If this is you", "Start with"],
      rows: [
        ["Empty calendar next week", "Google Ads, one service, one area"],
        ["Local firm with an unfinished Google profile", "The profile. It is free to have, and Google says nobody can pay for a better local ranking"],
        ["Store with hundreds of products and thin category pages", "SEO, starting with the categories"],
        ["New product that nobody searches for yet", "Neither. Try social ads or direct contact"],
        ["A click costs more than you can earn from it", "SEO, or a different offer"],
        ["Your site is slow or unclear", "Fix the site. Both need it"],
      ],
    },
    {
      kind: "prose",
      heading: "Work out what a lead is worth",
      body: (
        <>
          <p>You need two numbers: the profit from one customer, and how many enquiries turn into customers.</p>
          <p>
            An example, not a client result: a customer leaves you $400, and one in five enquiries buys. One lead is worth up to $80. If one in twenty
            clicks becomes a lead, a click may cost up to $4. If clicks in your trade cost $15, ads will lose money until the page or the offer gets
            better.
          </p>
          <p>
            Put your own numbers into our <a href="/tools/lead-generation-roi-calculator/">free calculator</a>. It asks for no email address.
          </p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "Three things people get wrong",
      body: (
        <>
          <h3>&ldquo;Ads will lift my SEO&rdquo;</h3>
          <p>They will not. Google says advertising has no effect on your place in its normal results.</p>
          <h3>&ldquo;My daily budget is a hard limit&rdquo;</h3>
          <p>
            It is an average. For most campaigns, Google may spend up to twice that on one day. The monthly limit is 30.4 times the daily average. A
            daily budget of $20 can mean $40 on a busy day and about $608 in a month.
          </p>
          <h3>&ldquo;SEO is free&rdquo;</h3>
          <p>The clicks are. The writing, the fixes and the waiting are not.</p>
        </>
      ),
    },
    {
      kind: "steps",
      heading: "How to use both",
      steps: [
        { when: "Month 1", title: "Fix tracking and the main page", text: "Calls, forms and orders counted once." },
        { when: "Months 1 to 3", title: "Run a narrow search campaign", text: "One service or product group. Note which searches bring real buyers." },
        { when: "From month 2", title: "Write pages for those searches", text: "Now you know the words that sell, instead of guessing." },
        { when: "Later", title: "Compare each search", text: "Where you already rank well, test a lower bid and see if total sales hold." },
      ],
    },
    {
      kind: "prose",
      heading: "Common questions",
      body: (
        <>
          <h3>Which one is cheaper?</h3>
          <p>
            It depends on the click price in your trade and on how strong the sites above you are. Ads cost less to start. SEO can cost less per customer
            later, if it works.
          </p>
          <h3>Can a small firm do both?</h3>
          <p>Yes, but a small budget split in two often teaches you nothing. Do one well first.</p>
          <h3>What about Facebook and Instagram?</h3>
          <p>
            They reach people who are not searching. They suit products people want when they see them. See{" "}
            <a href="/services/facebook-instagram-ads/">Facebook and Instagram ads</a>.
          </p>
          <p>
            Ready for help? See <a href="/services/google-ads-management/">Google Ads</a>, <a href="/services/local-seo/">local SEO</a> or{" "}
            <a href="/services/shopify-seo/">Shopify SEO</a>.
          </p>
        </>
      ),
    },
  ],
};

const shopifyGuides = [shopifyChecklist, isShopifyGood, bestApps];
const buyerGuides = [chooseAgency, adsOrSeo];

export const articles = [...shopifyGuides, ...buyerGuides, ...priceGuides, mapsGuide];

const guideLinks = (list: Page[]) => list.map((article) => ({ title: article.h1, text: article.description, path: article.path, icon: "answer" as const }));

export const guidesHub: Page = {
  path: "/guides/",
  lang: "en",
  title: "SEO, Ads and Shopify Guides - Nexven SEO",
  description: "Plain English guides about choosing an SEO agency, Google Ads, Shopify SEO and apps. Each one starts with the answer and lists its sources.",
  h1: "Guides",
  crumb: "Guides",
  answer: <p>Short, plain guides for store owners and agencies. Each one starts with the answer, lists its sources and says when the facts were checked.</p>,
  blocks: [
    {
      kind: "links",
      heading: "Before you spend money",
      items: [
        ...guideLinks(buyerGuides),
        {
          title: "Free tools",
          text: "Check a page, audit your Google Business Profile or work out what a lead may cost. No email needed.",
          path: "/tools/",
          icon: "chart",
        },
      ],
    },
    { kind: "links", heading: "What it costs", items: guideLinks(priceGuides) },
    { kind: "links", heading: "Local search", items: guideLinks([mapsGuide]) },
    { kind: "links", heading: "Shopify SEO", items: guideLinks(shopifyGuides) },
    {
      kind: "prose",
      heading: "How we write them",
      body: (
        <>
          <p>We link to the official source where there is one. If we have not tested something, the guide says so.</p>
          <p>
            Have a question we should answer? <a href="/contact/">Send it to us</a>.
          </p>
        </>
      ),
    },
  ],
};
