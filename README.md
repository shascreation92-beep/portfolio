# Nexven SEO website

Next.js and TypeScript. Every page is built as static HTML. Two small server routes receive the forms, and one runs the SEO checker.

## Run it

Needs Node 22 or later.

```
npm ci
npm run dev            # preview mode on http://localhost:3000
npm run build:preview  # preview build: samples and "To confirm" notes show, search engines are blocked
npm run build          # production build
npm start              # serve the last build
```

## Tests

GitHub runs all of these on every pull request and every push to `main` (`.github/workflows/check.yml`). A red mark means something broke: do not merge.

```
npm run lint && npm run typecheck && npm test   # code and rules, a few seconds
npm run build && npm run test:site              # the finished site in a real browser
```

`test:site` starts the production build with a stand-in mail server and CRM, so no message leaves the computer. It sends every form, tries to break in to the forms and saved leads, opens every page on a phone-sized screen, runs the accessibility check, and uses the menu, filters, calculators and forms like a visitor. The first time, run `npx playwright install chromium`, or set `CHROME_PATH` to a Chrome you already have.

When you add or remove a page on purpose, run `npm run build && npm run test:addresses` and commit `tests/site/addresses.txt`. Never change a test only to make it pass.

## Preview and production

`SITE_ENV=preview` shows sample content and every missing fact. Anything else counts as production.

In production, samples and unconfirmed facts are left out. The build fails if one gets through:

- `components/Sample.tsx` stops the build when a sample is rendered.
- `scripts/check-output.mjs` reads the finished HTML and stops on samples, unconfirmed notes, the old brand name, banned words, broken links, and wrong titles, canonicals, hreflang or sitemap entries.

`npm run launch-check` lists what blocks the launch and what is optional.

## Where to change things

| What | Where |
| --- | --- |
| Domain and site name | `config/site.ts` |
| Phone, email, prices, team, confirmed promises | `config/facts.ts` |
| Page text | `content/en/` |
| Services added after launch, the menu and the "What is going wrong?" links | `content/en/catalog.ts` |
| Sample content | `content/samples.ts` |
| Form fields and rules | `lib/forms.ts` |
| Security headers | `next.config.ts` |

## Put a draft service live

A service with `status: "draft"` in `content/en/catalog.ts` shows in the preview only. The live menu, sitemap, forms and links leave it out.

1. Set `status` to `"live"`.
2. To show its price, set `priceConfirmed` to `true`. Until then the page says "Get a quote".
3. Fill in its open answers in `config/facts.ts`. Open answers stay hidden on the live site, and `npm run launch-check` lists them.
4. Run `npm run build`.

Smaller services without a page are in `extras` in the same file and use the same `status`.

## Forms

A valid form is saved first, then emailed, then sent to the CRM if one is set. The visitor only sees a success message when the save and the email both worked. A CRM failure is logged and marked in the saved record.

Leads are saved as one JSON record per line in `LEADS_DIR`, in one file for each day, and subscribers in `LEADS_DIR/subscribers.jsonl`. The server deletes a day once it is older than `leadRetentionMonths` in `config/facts.ts`, which the privacy policy also states. It checks at every start and once a day. Copies in the inbox, the CRM and backups need the same rule.

Copy `.env.example` and fill it in on the server. Never commit the real values.

## Free tools

`/tools/seo-checker/` reads one page for the visitor through `app/api/seo-check/`. `lib/safe-fetch.ts` refuses private networks, bare IP addresses and other ports, also after a redirect. Keep those rules when you change it. `/tools/website-speed-checker/` asks Google's PageSpeed Insights through `app/api/speed-check/`. It needs a free key in `PAGESPEED_API_KEY`. The tool goes live by itself with the first build that has the key, and stays off the live site without it.

The other tools run in the browser and send nothing. Calculators are in `lib/calculators.ts`, code generators in `lib/generators.ts` and the sheets to download in `public/templates/`.

## Guides, industry pages and country pages

Each one is a text file in `content/en/texts/`. Copy an existing file to add a page. The lines at the top set the title, description, sources and related pages. `status: draft` shows the page in the preview only. Change it to `status: live` to put it on the live site, and every list and link follows. `needs` says what a draft is waiting for. `reviewed` is the day the founder read the full text. It puts "Reviewed by" and the name from `config/facts.ts` on the page. When you change what a guide says, remove that line until the founder has read it again, and set `checked` to the day you checked the facts.

An industry page has an empty `result` list at the top. The preview shows it as a sample, and the live site shows nothing. To publish a real result, fill in all six lines and write `permission: yes` once the client has agreed in writing. Then change the sentences that say there is no result to show. The build stops on a half-filled result, a placeholder or a missing permission.

## Pictures

Every page has one picture in `images/`, listed in `content/images.ts`. The pictures there now are artwork drawn for this site, so they need no license. An earlier set of Pexels photos is in commit 3a3637c. For a stock photo, put the page it came from in `source`. Cards that link to a page show the same picture.

To replace one:

1. Save the new picture over the old file, with the same name. Use a wide picture (16:9), at least 1600 pixels across. For a `.jpg` or `.png`, also change the ending in `content/images.ts`.
2. In `content/images.ts`, write what the new picture shows in `alt`.

The site makes the small versions for phones itself.

## Motion

`lib/reveal.ts` moves cards and section headings into place once as they scroll into view. The first screen never moves. The button and card effects are in `app/globals.css`. All of it is off for visitors who ask for less motion.

## Hosting

The site needs one running Node process, a disk that survives restarts for the leads, and a mail server login. A static-only host cannot receive the forms. The SEO checker needs outgoing access to ports 80 and 443, without a proxy.

### Hostinger web hosting

Hostinger builds the site itself and runs it with Node.js. A failed build leaves the live version alone, and hPanel can go back to an earlier one.

1. In hPanel, add a website, choose to deploy from GitHub and pick this repository and the branch `main`. Every push to that branch goes live, so merge only what is approved.
2. Framework Next.js, Node.js 22 or 24, package manager npm, build command `build`.
3. Add the settings from `.env.example` with `SITE_ENV=production`. `LEADS_DIR` must be outside `hbuilds` and `public_html`, because both are replaced with every version. The site refuses to save there.
4. Add `UV_THREADPOOL_SIZE=2` and `NODE_OPTIONS=--v8-pool-size=2`, so the site uses fewer of the plan's processes.
5. After each deploy, run `node scripts/warm-images.mjs https://nexvenseo.com` from any computer. It makes every picture size, so no visitor waits for one.
6. Send a test lead, then deploy again and check that the lead is still in the folder. Hostinger does not say in writing that other folders are kept.

Hostinger stops the site when nobody visits and starts it with the next visit. Old form messages are therefore deleted at every start, and once a day while it runs. Spam limits are held in memory and start again with it. Back up the folder for leads.

## Add a language

1. Copy `content/en/` to `content/fr/` and translate it. Page paths start with `/fr/`, and `lang` is `fr`.
2. Add the new locale to `content/registry.ts`.
3. Give pages that are true translations the same `versions.group`, so hreflang links them.

Nothing for a new language shows until step 2.
