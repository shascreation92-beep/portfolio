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

Before each pull request: `npm test && npm run typecheck && npm run lint && npm run build`.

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

`/tools/seo-checker/` reads one page for the visitor through `app/api/seo-check/`. `lib/safe-fetch.ts` refuses private networks, bare IP addresses and other ports, also after a redirect. Keep those rules when you change it. `/tools/website-speed-checker/` asks Google's PageSpeed Insights through `app/api/speed-check/`. It needs a free key in `PAGESPEED_API_KEY`. When the key works, remove the tool from `content/en/draft-paths.ts`.

The other tools run in the browser and send nothing. Calculators are in `lib/calculators.ts`, code generators in `lib/generators.ts` and the sheets to download in `public/templates/`.

## Guides, industry pages and country pages

Each one is a text file in `content/en/texts/`. Copy an existing file to add a page. The lines at the top set the title, description, sources and related pages. `status: draft` shows the page in the preview only. Change it to `status: live` to put it on the live site, and every list and link follows. `needs` says what a draft is waiting for.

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

`deploy/` holds the setup for an Ubuntu server:

1. Install Node.js 22 or newer, then run `deploy/setup.sh` as root. It adds a user, a service on port 3100 and an nginx site, and leaves other sites alone.
2. Fill in `/etc/nexven-seo.env`.
3. Run `/srv/nexven-seo/source/deploy/deploy.sh`. Run it again for every update. Add a branch name to use one other than `main`.

`deploy.sh` builds and tries the new version next to the running one. It also makes every picture size in advance, so no visitor waits for one. If the build, the launch check, the mail login or the start fails, the live site stays as it was. If the new version fails after the switch, the old one comes back.

Leads are in `/var/lib/nexven-seo/leads`. Back that folder up. Run one process only, because the spam limit is held in memory.

## Add a language

1. Copy `content/en/` to `content/fr/` and translate it. Page paths start with `/fr/`, and `lang` is `fr`.
2. Add the new locale to `content/registry.ts`.
3. Give pages that are true translations the same `versions.group`, so hreflang links them.

Nothing for a new language shows until step 2.
