import { Answer, Claim, Pending } from "@/components/gates";
import { business, claims, contact, team, type ServiceId } from "@/config/facts";
import { isPreview, site } from "@/config/site";
import { priceIsVisible } from "@/lib/prices";
import { addedServiceIds } from "@/lib/forms";
import type { Page } from "../types";
import { questions as q } from "./questions";
import { serviceLines } from "./services";

const allServices: ServiceId[] = ["shopify-seo", "white-label", "audit", "ai-search", "product-upload"];

export const pricing: Page = {
  path: "/pricing/",
  lang: "en",
  title: "Shopify SEO and White Label SEO Prices - Nexven SEO",
  description: "Nexven SEO pricing for Shopify SEO, white label SEO, audits, answer engine optimization and product upload, in US dollars and pounds.",
  h1: "What each service costs",
  crumb: "Pricing",
  answer: allServices.every(priceIsVisible) ? (
    <p>
      Nexven SEO pricing is on this page, in US dollars and pounds. Monthly work has a starting price, because a store with 5,000 products needs more than
      one with 50. You always get the final price in writing before work starts.
    </p>
  ) : (
    <p>Nexven SEO pricing depends on the size of your site and the work it needs. You always get the final price in writing before work starts.</p>
  ),
  form: "plan",
  button: "Choose a plan",
  blocks: [
    { kind: "prices", heading: "Prices", ids: allServices, currency: "both" },
    {
      kind: "table",
      heading: "Which one do you need?",
      head: ["If this is you", "Start with"],
      rows: [
        ["You sell on Shopify in the USA and want more buyers from Google", <a key="us" href="/services/shopify-seo/">Shopify SEO, USA</a>],
        ["You sell on Shopify in the UK", <a key="uk" href="/uk/shopify-seo-agency/">Shopify SEO, UK</a>],
        ["You run an agency and clients ask for SEO", <a key="wl" href="/services/white-label-seo/">White label SEO</a>],
        ["You serve a local area and want more calls", <a key="local" href="/services/local-seo/">Local SEO</a>],
        ["You do not know what is wrong yet", <a key="audit" href="/services/seo-audit/">SEO audit</a>],
        ["AI tools name your competitors and not you", <a key="ai" href="/services/ai-search-optimization/">Answer engine optimization</a>],
        ["You have a sheet of products to add", <a key="up" href="/services/shopify-product-upload/">Shopify product upload</a>],
        ["You want ads, a website, content, assistants or calling agents", <a key="all" href="/services/">All services, quoted per job</a>],
      ],
    },
    {
      kind: "prose",
      heading: "What changes the price",
      body: (
        <ul>
          <li>The number of products, collections and languages</li>
          <li>How many pages need writing each month</li>
          <li>The state of the theme and how many old app scripts are in it</li>
          <li>Whether we make the theme changes or your developer does</li>
          <li>For uploads, how many options each product has and how clean the file is</li>
        </ul>
      ),
    },
    {
      kind: "prose",
      heading: "What is never in the price",
      body: (
        <ul>
          <li>Ad spend, which you pay straight to Google or Meta</li>
          <li>Shopify&rsquo;s own fees, themes and apps</li>
          <li>Photography and video</li>
          <li>Bank and currency conversion fees charged by your bank</li>
          <li>Paid links, because we do not buy them</li>
        </ul>
      ),
    },
    {
      kind: "prose",
      heading: "Contract basics",
      body: (
        <>
          <Claim id="clientOwnsAccounts">
            <p>You own the site, the accounts, the content and the data. Everything is in your name from the first day.</p>
          </Claim>
          <Answer id="noticePeriod">{(value) => <p>{value}</p>}</Answer>
          <p>Your contract lists the work, the price and the dates. If something is not in it, we ask you before we do it or charge for it.</p>
        </>
      ),
    },
    { kind: "services", heading: "Priced by quote", intro: "These jobs differ too much for one price. Tell us what you need, and we send the price in writing.", ids: [...addedServiceIds] },
    { kind: "faq", heading: "Questions about pricing", items: [q.report, q.ownership, q.cancel] },
  ],
};

export const work: Page = {
  path: "/work/",
  lang: "en",
  title: "Work and Case Studies - Nexven SEO",
  description: "Nexven SEO case studies. We only publish client results with written permission and data to back them up. Until then, see how we report our work.",
  h1: "Our work",
  crumb: "Work",
  answer: (
    <p>
      Nexven SEO case studies go here once a client agrees in writing and the numbers can be checked. We would rather show you a short page than fill it with
      claims you cannot verify.
    </p>
  ),
  form: "call",
  blocks: [
    { kind: "brands", heading: "Brands we’ve worked on", intro: "Work delivered through partner companies." },
    { kind: "proof", heading: "Client case studies", samples: ["case-1", "case-2", "logos", "numbers"] },
    {
      kind: "prose",
      heading: "An audit of our own site",
      ready: claims.ownSiteAuditPublic,
      body: (
        <Claim id="ownSiteAuditPublic">
          <p>
            Our first website looked modern and failed at the basics. We read the code in December 2026 and wrote down what was wrong. Then we rebuilt the
            site you are reading. These are the technical findings.
          </p>
          <table className="stack">
            <thead>
              <tr>
                <th scope="col">What we found</th>
                <th scope="col">Why it mattered</th>
                <th scope="col">What we changed</th>
              </tr>
            </thead>
            <tbody>
              {[
                ["Every page used an address with a # in it", "Google saw one page in place of six", "Each page has its own address"],
                ["Text was built in the browser", "The page was empty until scripts ran", "Full pages are ready before anyone asks for them"],
                ["One title and description for the whole site", "No page could stand for its own topic", "Each page has its own title, description and main heading"],
                ["The contact form showed success and sent nothing", "Every message was lost", "The form saves the message, emails us and says so if that fails"],
                ["Visitor locations were looked up through outside services", "A privacy risk with no notice", "Removed"],
                ["Moving particles and a glow followed the cursor", "Work for the phone and no use to the reader", "Removed"],
              ].map(([found, why, change]) => (
                <tr key={found}>
                  <td data-label="What we found">{found}</td>
                  <td data-label="Why it mattered">{why}</td>
                  <td data-label="What we changed">{change}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </Claim>
      ),
    },
    {
      kind: "table",
      heading: "What a case study needs before we publish it",
      head: ["Part", "What you will see"],
      rows: [
        ["The client", "A real name and a link, or no case study"],
        ["The problem", "What was wrong, in one or two sentences"],
        ["The work", "Three to five things we did, with dates"],
        ["The result", "A Search Console screenshot with the date range showing"],
        ["The limits", "What else changed in that time, such as a sale or a new product"],
        ["Permission", "The client agreed in writing"],
      ],
    },
  ],
};

export const about: Page = {
  path: "/about/",
  lang: "en",
  title: "About Nexven SEO: SEO for Stores and Agencies",
  description: "Nexven SEO is a small remote team that works for online stores and for agencies. Read what we do, how we work and what we will not do.",
  h1: "About Nexven SEO",
  crumb: "About",
  answer:
    claims.founderStory || isPreview ? (
      <Claim id="founderStory">
        <p>I am Faizan. I run a small team in Pakistan. We do SEO for online stores and for agencies abroad. We work remotely, and we say so.</p>
      </Claim>
    ) : (
      <p>
        {business.publicName && business.publicRole && `${site.name} is run by ${business.publicName}, ${business.publicRole}. `}
        This page says what we do, how we work and what we will not do.
      </p>
    ),
  form: "call",
  blocks: [
    {
      kind: "prose",
      heading: "What we do",
      body: (
        <>
          <p>{site.summary}</p>
          <p>
            SEO for online stores and agencies is our main work, and it has its own pages: <a href="/services/shopify-seo/">Shopify SEO</a>,{" "}
            <a href="/services/white-label-seo/">white label SEO</a>, <a href="/services/seo-audit/">audits</a>,{" "}
            <a href="/services/ai-search-optimization/">AI search</a> and <a href="/services/shopify-product-upload/">product upload</a>.
          </p>
        </>
      ),
    },
    {
      kind: "cards",
      heading: "All our services",
      id: "services",
      intro: "Use one service or several. We send the price in writing once we know the size of the job.",
      items: serviceLines,
    },
    {
      kind: "extras",
      heading: "Smaller jobs we can add",
      intro: "These go with a service above. They are too small to need a page of their own.",
      ids: ["ai-consulting", "writing-jobs"],
    },
    { kind: "services", heading: "More services", intro: "Each of these has its own page, with what is included and what is not.", ids: [...addedServiceIds] },
    {
      kind: "prose",
      heading: "Company details",
      ready: false,
      body: (
        <>
          <p>These come from your earlier site. They stay off the live site until you confirm them.</p>
          <ul>
            <li>Founded in 2021, starting with SEO</li>
            <li>2023: added Google Ads, Meta Ads and web development</li>
            <li>2024: added AI automation, AEO and GEO</li>
            <li>2026: added calling agents and virtual assistants</li>
          </ul>
          <Pending what="these dates" />
        </>
      ),
    },
    {
      kind: "prose",
      heading: "How we work",
      body: (
        <ul>
          <li>We put the final price in writing before work starts.</li>
          <li>We test theme changes on a copy before they go live.</li>
          <li>We say what we do not know. If a number is a guess, it is called a guess.</li>
          <li>We report bad months as well as good ones.</li>
          <li>We never buy links, write fake reviews or promise a position.</li>
        </ul>
      ),
    },
    {
      kind: "prose",
      heading: "Who is behind Nexven SEO",
      id: "founder",
      ready: Boolean(business.publicName),
      body: (
        <>
          <p>
            <strong>{business.publicName}</strong>, {business.publicRole}
            {business.city && `, based in ${business.city}, ${business.country.name}`}
          </p>
          {business.publicBio ? <p>{business.publicBio}</p> : <Pending what="two or three true sentences about your work, and since when you do it" />}
          <p>When a guide on this site says &ldquo;Reviewed by {business.publicName}&rdquo;, that means the full text was read before it went live.</p>
          {business.publicProfiles.length > 0 ? (
            <ul>
              {business.publicProfiles.map((profile) => (
                <li key={profile.url}>
                  <a href={profile.url} rel="me">
                    {profile.label}
                  </a>
                </li>
              ))}
            </ul>
          ) : (
            <Pending what="your LinkedIn address" />
          )}
        </>
      ),
    },
    {
      kind: "prose",
      heading: "The team",
      ready: team.length > 0,
      body:
        team.length > 0 ? (
          <ul className="team">
            {team.map((person) => (
              <li key={person.name}>
                <strong>{person.name}</strong>, {person.role}
                {person.linkedin && (
                  <>
                    {" "}
                    <a href={person.linkedin}>LinkedIn</a>
                  </>
                )}
              </li>
            ))}
          </ul>
        ) : (
          <>
            <p>We only show people who have agreed to be on this page.</p>
            <Pending what="team members who agreed to be shown" />
          </>
        ),
    },
    { kind: "proof", heading: "How a team profile will look", samples: ["person"] },
    { kind: "faq", heading: "Questions about us", items: [q.adsAndLeads, q.automation, q.remoteStaff, q.seoAeoGeo, q.specialists, q.teamPlace, q.whoWorks] },
  ],
};

export const contactPage: Page = {
  path: "/contact/",
  lang: "en",
  title: "Contact Nexven SEO About Your Store or Agency",
  description: "Contact Nexven SEO about SEO for your online store or white label SEO for your agency. Send a message and a person will read it.",
  h1: "Contact us",
  crumb: "Contact",
  answer: <p>Tell us about your site and what you want from it. A person reads every message. You do not need to prepare anything.</p>,
  form: "contact",
  glance: {
    title: contact.email || contact.phone || isPreview ? "Other ways to reach us" : "Good to know",
    rows: [
      { label: "Email", ready: Boolean(contact.email), value: contact.email ? <a href={`mailto:${contact.email}`}>{contact.email}</a> : <Pending what="business email" /> },
      { label: "Phone", ready: Boolean(contact.phone), value: contact.phone ? <a href={`tel:${contact.phone.replace(/[^+\d]/g, "")}`}>{contact.phone}</a> : <Pending what="phone number" /> },
      { label: "Languages", value: "We answer in English" },
      { label: "How we work", value: business.city ? `Remotely, based in ${business.city}, ${business.country.name}` : "Remotely" },
    ],
  },
  blocks: [],
};

const controller = business.registeredName && business.city ? `${business.registeredName}, ${business.city}` : null;

export const privacy: Page = {
  path: "/privacy/",
  lang: "en",
  title: "Privacy Policy - Nexven SEO",
  description: "What Nexven SEO collects when you use this website, why we collect it, who can see it and how to have it removed.",
  h1: "Privacy policy",
  crumb: "Privacy",
  legalDraft: true,
  answer: <p>We collect only what you send us in a form. We do not record your IP address in our lead files, and we do not sell your details to anyone.</p>,
  blocks: [
    {
      kind: "prose",
      heading: "Who is responsible",
      body: (
        <>
          <p>
            {controller ?? site.name} runs this website and decides how your details are used.
            {contact.email && (
              <>
                {" "}
                Write to <a href={`mailto:${contact.email}`}>{contact.email}</a> about anything on this page.
              </>
            )}
          </p>
          {!controller && <Pending what="registered business name and address" />} {!contact.email && <Pending what="privacy contact email" />}
        </>
      ),
    },
    {
      kind: "table",
      heading: "What we collect and why",
      head: ["When", "What", "Why", "Legal ground"],
      rows: [
        ["You send a form", "Your name, email, website and message, the page you were on and the time", "To answer your request", "Your consent, and steps you ask for before a contract"],
        ["You subscribe to guides", "Your email address and the time", "To email you when a guide is out", "Your consent"],
        ["You accept analytics", "Pages viewed, device type and rough location, through Google Analytics", "To see which pages are useful", "Your consent"],
        ["You use the SEO checker", "The page address you type in, for as long as the check runs. It is not saved", "To read that page for you", "Our legitimate interest in giving you the report you ask for"],
        ["You use any form or the SEO checker", "Your IP address, held in memory for up to 10 minutes and never written to a file by the website", "To stop spam and overuse", "Our legitimate interest in keeping them working"],
      ],
    },
    {
      kind: "prose",
      heading: "Cookies and analytics",
      body: (
        <p>
          The site works without cookies. If we use Google Analytics, it stays off until you accept it. We remember your choice in your browser. You can change
          it with the &ldquo;Cookie choices&rdquo; button in the footer, which appears whenever analytics is in use.
        </p>
      ),
    },
    {
      kind: "prose",
      heading: "Who can see your details",
      body: (
        <>
          <p>Our own team, and the companies that host this website, carry our email and store our client records. They may only use the details to provide that service to us.</p>
          <Pending what="names of the hosting, email and CRM companies" />
          <Claim id="teamInPakistan">
            <p>Our team works from Pakistan, so your details can be read there.</p>
          </Claim>
          <Pending what="legal safeguards for moving UK and EU personal data to Pakistan, from your lawyer" />
        </>
      ),
    },
    {
      kind: "prose",
      heading: "How long we keep it",
      body: (
        <>
          <Answer id="leadRetention">{(value) => <p>We keep form messages for {value} and then delete them.</p>}</Answer>
          <p>We keep your subscription until you ask us to remove you.</p>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "Your rights",
      body: (
        <p>
          You can ask for a copy of your details, ask us to correct or delete them, and withdraw your consent at any time. If you live in the UK or the EU,
          you can also complain to your data protection authority. In the UK, that is the <a href="https://ico.org.uk/">Information Commissioner&rsquo;s Office</a>.
        </p>
      ),
    },
  ],
};

export const terms: Page = {
  path: "/terms/",
  lang: "en",
  title: "Terms of Service - Nexven SEO",
  description: "The terms for using the Nexven SEO website and the basics that apply when you order work from us.",
  h1: "Terms of service",
  crumb: "Terms",
  legalDraft: true,
  answer: <p>These terms cover this website. If you order work from us, you also get a contract, and that contract comes first wherever the two differ.</p>,
  blocks: [
    {
      kind: "prose",
      heading: "Who we are",
      body: (
        <>
          <p>This website is run by {controller ?? site.name}.</p>
          {!controller && <Pending what="registered business name, address and registration number" />}
        </>
      ),
    },
    {
      kind: "prose",
      heading: "Forms on this site",
      body: <p>Sending a form is a request, not an order. You owe nothing until we have both agreed on the work and the price in writing.</p>,
    },
    {
      kind: "prose",
      heading: "Prices",
      body: <p>Prices on this site are starting points for typical work. Your written quote is the price that counts. It says whether tax applies.</p>,
    },
    {
      kind: "prose",
      heading: "No promised results",
      body: (
        <p>
          Search engines and AI tools are run by other companies and change without notice. We do not promise a position, a number of visitors, a mention in
          an AI answer or an income.
        </p>
      ),
    },
    {
      kind: "prose",
      heading: "Our content",
      body: (
        <p>
          You may quote short parts of our guides with a link to the page. Please do not republish whole pages. We check facts on the date shown, and they can
          change later. The guides are general information and not advice for your own case.
        </p>
      ),
    },
    {
      kind: "prose",
      heading: "Your access and data",
      body: (
        <>
          <p>Give us only the access a job needs, and remove it when the job ends. Keep your own backup of your site.</p>
          <Claim id="clientOwnsAccounts">
            <p>Your site, accounts and data stay yours.</p>
          </Claim>
        </>
      ),
    },
    {
      kind: "prose",
      heading: "Links to other sites",
      body: <p>We link to other sites when they help. We do not run them and cannot answer for what they publish.</p>,
    },
    {
      kind: "prose",
      heading: "Law and disputes",
      body: (
        <>
          <p>Please write to us first if something goes wrong. Most problems can be solved that way.</p>
          <Pending what="governing law, limits on liability and how disputes are settled, from your lawyer" />
        </>
      ),
    },
  ],
};
