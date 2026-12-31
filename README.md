# Pipelvo website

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

`npm run launch-check` lists the facts and server settings that are still missing.

## Where to change things

| What | Where |
| --- | --- |
| Domain and site name | `config/site.ts` |
| Phone, email, prices, team, confirmed promises | `config/facts.ts` |
| Page text | `content/en/` |
| Services added after launch, the menu and the "What is going wrong?" links | `content/en/catalog.ts` |
| Sample content | `content/samples.ts` |
| Form fields and rules | `lib/forms.ts` |

## The Guka font

Headings, the menu, buttons and intro text use Guka. It is a paid Fontfabric font and this repository is public, so never commit its file.

1. Take the variable WOFF2 file from the web license download.
2. Save it as `fonts/private/guka.woff2` on the machine that builds the site. Git ignores that folder.
3. Run `npm run build`. The first line says which font was used.

Without the file, the build uses Hepta Slab, a free font with a similar shape. Small text uses Inter.

## Put a draft service live

A service with `status: "draft"` in `content/en/catalog.ts` shows in the preview only. The live menu, sitemap, forms and links leave it out.

1. Set `status` to `"live"`.
2. To show its price, set `priceConfirmed` to `true`. Until then the page says "Get a quote".
3. Fill in its open answers in `config/facts.ts`. Open answers stay hidden on the live site, and `npm run launch-check` lists them.
4. Run `npm run build`.

Smaller services without a page are in `extras` in the same file and use the same `status`.

## Forms

A valid form is saved first, then emailed, then sent to the CRM if one is set. The visitor only sees a success message when the save and the email both worked. A CRM failure is logged and marked in the saved record.

Leads are saved as one JSON record per line in `LEADS_DIR/leads.jsonl`, and subscribers in `LEADS_DIR/subscribers.jsonl`.

Copy `.env.example` and fill it in on the server. Never commit the real values.

## Free tools

`/tools/seo-checker/` reads one page for the visitor through `app/api/seo-check/`. `lib/safe-fetch.ts` refuses private networks, bare IP addresses and other ports, also after a redirect. Keep those rules when you change it. The other two tools send nothing.

## Hosting

The SEO checker needs outgoing access to ports 80 and 443. It does not use a proxy.


The host needs:

- A running Node process (`npm start`). A static-only host cannot receive the forms.
- A disk that survives restarts, for `LEADS_DIR`. Keep it outside the web folder and back it up.
- HTTPS and a proxy that adds the visitor's address to `X-Forwarded-For`. Without that header all visitors share one spam limit of eight sends in ten minutes, and the SEO checker has the same limit of its own.
- One process. The spam limit is held in memory, so several processes would each count separately.

## Add a language

1. Copy `content/en/` to `content/fr/` and translate it. Page paths start with `/fr/`, and `lang` is `fr`.
2. Add the new locale to `content/registry.ts`.
3. Give pages that are true translations the same `versions.group`, so hreflang links them.

Nothing for a new language shows until step 2.
