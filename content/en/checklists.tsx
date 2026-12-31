import type { Page } from "../types";

export const mapsGuide: Page = {
  path: "/guides/how-to-rank-on-google-maps/",
  parent: "/guides/",
  lang: "en",
  title: "How to Rank on Google Maps: What You Can Change - Nexven SEO",
  description: "Google names three things that decide local results. See which ones you can change, what to do in the first month and which tricks to avoid.",
  h1: "How to rank on Google Maps",
  crumb: "How to rank on Google Maps",
  answer: (
    <p>
      Complete your Google Business Profile, choose the right main category, collect honest reviews and back it all up with a clear website. Google ranks
      local results by relevance, distance and how well known you are. You can work on the first and the last. You cannot change the distance, and nobody
      can sell you a better place.
    </p>
  ),
  form: "site-review",
  article: {
    checked: "2026-12-31",
    sources: [
      { label: "Google Business Profile Help: Local ranking", url: "https://support.google.com/business/answer/7091" },
      { label: "Google Business Profile Help: Rules for profiles", url: "https://support.google.com/business/answer/3038177" },
      { label: "Google Business Profile Help: Reviews", url: "https://support.google.com/business/answer/3474122" },
      { label: "Google: Spam policies", url: "https://developers.google.com/search/docs/essentials/spam-policies" },
    ],
  },
  blocks: [
    {
      kind: "table",
      heading: "What you can and cannot change",
      head: ["Factor", "In plain words", "Your part"],
      rows: [
        ["Relevance", "Does the profile match the search?", "Category, services, hours and a page for each service on your site"],
        ["Distance", "How far is the business from the person?", "None, unless you really open another branch"],
        ["Prominence", "How well known is the business?", "Reviews, listings and mentions, on and off the web"],
      ],
    },
    {
      kind: "prose",
      heading: "Why you see yourself first and customers do not",
      body: (
        <>
          <p>
            You search from your office, so the distance is zero. A customer five miles away gets another map. Do not judge your place from your own phone.
          </p>
          <p>
            Ask a few customers in other parts of town to search for your service and send you a picture. It is rough, free and more honest than your own
            screen. Then look at calls and direction requests in your profile, because those pay the bills.
          </p>
        </>
      ),
    },
    {
      kind: "steps",
      heading: "The first month",
      steps: [
        { when: "Day 1", title: "Check the rules", text: "Real name, real address, one profile per location. Fix these before anything else." },
        { when: "Day 2", title: "Choose the main category", text: "Pick the one that describes most of your income. Look at the firms that show up now and see which one they use." },
        { when: "Week 1", title: "Fill in everything", text: "Services, hours, holidays, phone and website. Google says complete and accurate profiles are more likely to show up." },
        { when: "Week 2", title: "Ask for reviews", text: "Every customer, the same short message, with the link from your profile. No gifts and no discounts." },
        { when: "Week 3", title: "Write your best service page", text: "What you do, where, what changes the price and how fast you can come. Add photos of that kind of job." },
        { when: "Week 4", title: "Correct your listings", text: "The same name, address and phone number in the directories your customers use." },
      ],
    },
    {
      kind: "prose",
      heading: "Reviews without trouble",
      body: (
        <>
          <p>
            Google says that more reviews and good ratings can help local ranking. It also strictly prohibits free or cheaper goods in exchange for
            reviews. That includes a reward for changing or deleting a bad one.
          </p>
          <p>
            Do not ask only the happy customers. Send the request to everyone, on the day the job ends. A few critical reviews with calm answers look more
            real than fifty perfect ones.
          </p>
        </>
      ),
    },
    {
      kind: "table",
      heading: "Tricks to leave alone",
      head: ["Trick", "Why not"],
      rows: [
        ["Adding keywords to the business name", "Against Google's rules. The profile can be suspended"],
        ["A virtual office in a better part of town", "Not allowed. You must really work there"],
        ["Bought or traded reviews", "Fake content under Google's rules, and customers notice"],
        ["Fifty town pages with one text", "Google calls these doorway pages. They are spam"],
        ["Paying people to click on your profile", "Fake interest. You pay for nothing and take a risk"],
      ],
    },
    {
      kind: "prose",
      heading: "Common questions",
      body: (
        <>
          <h3>How long does it take?</h3>
          <p>Corrections can show within days. Rising above strong firms takes months of reviews and good pages, and it may not happen for every search.</p>
          <h3>Do Google Ads help my place on the map?</h3>
          <p>Ads can show in a marked spot of their own. They do not lift your normal place.</p>
          <h3>Do posts help?</h3>
          <p>They help people who are already looking at you. We would not count on them for ranking.</p>
          <p>
            Start with our free <a href="/tools/google-business-profile-audit/">profile audit</a>. If you want the work done for you, see{" "}
            <a href="/services/local-seo/">local SEO</a> and <a href="/guides/local-seo-pricing/">what it costs</a>.
          </p>
        </>
      ),
    },
  ],
};

export const shopifyChecklist: Page = {
  path: "/guides/shopify-seo-checklist/",
  parent: "/guides/",
  lang: "en",
  title: "Shopify SEO Checklist: 20 Jobs in Order - Nexven SEO",
  description: "A Shopify SEO checklist in the order that pays: setup, collections, products, technical checks and monthly care. Each job says where to click.",
  h1: "Shopify SEO checklist: 20 jobs in order",
  crumb: "Shopify SEO checklist",
  answer: (
    <p>
      Start with Search Console, then write proper titles and text for your five best collections. Do products next and technical details after that. Most
      stores do it the other way round and spend weeks on small warnings while their main pages say nothing.
    </p>
  ),
  form: "store-review",
  article: {
    checked: "2026-12-31",
    sources: [
      { label: "Shopify Help Center: SEO overview", url: "https://help.shopify.com/en/manual/promoting-marketing/seo/seo-overview" },
      { label: "Shopify Help Center: Improving your store speed", url: "https://help.shopify.com/en/manual/online-store/os/store-speed/improving-speed" },
      { label: "Google: URL structure for e-commerce sites", url: "https://developers.google.com/search/docs/specialty/ecommerce/designing-a-url-structure-for-ecommerce-sites" },
      { label: "Google: Managing crawling of faceted navigation URLs", url: "https://developers.google.com/crawling/docs/faceted-navigation" },
    ],
  },
  blocks: [
    {
      kind: "table",
      heading: "Setup: jobs 1 to 4",
      head: ["Job", "How"],
      rows: [
        ["1. Open Search Console", "Add your domain and submit /sitemap.xml. Shopify makes the file for you"],
        ["2. Remove the store password", "A store with a password page cannot be found. Look under Online Store, Preferences"],
        ["3. Use one main domain", "Under Settings, Domains, pick one and let the others redirect to it"],
        ["4. Write the home page title", "What you sell and for whom, not only the brand name"],
      ],
    },
    {
      kind: "table",
      heading: "Collections: jobs 5 to 9",
      intro: "People search for kinds of products more often than for one item. That makes collections your most useful pages.",
      head: ["Job", "How"],
      rows: [
        ["5. List your five best collections", "Best by profit, not by number of products"],
        ["6. Name them the way buyers search", "Oak side tables, not The Nordic Edit"],
        ["7. Write a title and description for each", "In the search engine listing box at the bottom of the collection"],
        ["8. Add useful text", "Sizes, materials, how to choose, delivery. Two short paragraphs are a good start"],
        ["9. Link them to each other", "From the menu, from related collections and from guides"],
      ],
    },
    {
      kind: "table",
      heading: "Products: jobs 10 to 14",
      head: ["Job", "How"],
      rows: [
        ["10. Rewrite the supplier's text", "Begin with the ten products that sell best"],
        ["11. Answer the questions you get by email", "Size, fit, care, delivery time and returns"],
        ["12. Describe the pictures", "Click the image and add alt text that says what it shows"],
        ["13. Keep sold-out products that will return", "Say when, and link to something similar. Do not delete the page"],
        ["14. Redirect products that are gone", "To the closest product or collection, not to the home page"],
      ],
    },
    {
      kind: "table",
      heading: "Technical checks: jobs 15 to 18",
      head: ["Job", "How"],
      rows: [
        ["15. Look at your product links", "If a link holds both /collections/ and /products/, ask your developer to use the short one"],
        ["16. Test your filters", "Click two filters and look at the address. Check in Search Console whether Google collects such pages"],
        ["17. Remove unused apps", "Then look for code they left in the theme. Shopify says it does not always go with the app"],
        ["18. Test product markup", "Put one product into Google's Rich Results Test. Two sets of markup often mean one app too many"],
      ],
    },
    {
      kind: "table",
      heading: "Every month: jobs 19 and 20",
      head: ["Job", "How"],
      rows: [
        ["19. Read Search Console for 20 minutes", "Which searches show your pages without clicks? Improve that title first"],
        ["20. Improve one collection", "One good page a month beats twelve half-finished ones"],
      ],
    },
    {
      kind: "prose",
      heading: "What is not on the list",
      body: (
        <ul>
          <li>Changing the /products/ and /collections/ folders. Shopify does not allow it, and it matters little.</li>
          <li>Keywords in a meta keywords tag. Google does not use it.</li>
          <li>Daily blog posts. One guide that answers a buying question is worth more.</li>
          <li>Paid links. They break Google&rsquo;s spam policies.</li>
        </ul>
      ),
    },
    {
      kind: "prose",
      heading: "Common questions",
      body: (
        <>
          <h3>How long does the list take?</h3>
          <p>Setup takes an evening. Collections and best sellers take a few weeks beside your normal work, because the writing is the slow part.</p>
          <h3>Can an app do this for me?</h3>
          <p>
            Some of it, such as alt text drafts and bulk titles. It cannot know why customers choose you. See{" "}
            <a href="/guides/best-shopify-seo-apps/">which SEO apps you need</a>.
          </p>
          <h3>What should I check first?</h3>
          <p>
            Run your best collection through our free <a href="/tools/seo-checker/">SEO checker</a>. For the platform&rsquo;s limits, read{" "}
            <a href="/guides/is-shopify-good-for-seo/">Is Shopify good for SEO?</a> If you want it done for you, see{" "}
            <a href="/services/shopify-seo/">Shopify SEO for US stores</a> or <a href="/uk/shopify-seo-agency/">for UK stores</a>.
          </p>
        </>
      ),
    },
  ],
};
