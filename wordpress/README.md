# Vrankly WordPress theme

A WordPress block theme (Full Site Editing) for vrankly.com. Everything is editable in **Appearance → Editor**: no page builder, no theme plugin, no build step.

## Preview without installing

Open this link. It boots a throwaway WordPress in your browser, installs the theme from this branch and creates the pages:

https://playground.wordpress.net/?blueprint-url=https://raw.githubusercontent.com/shascreation92-beep/portfolio/redesign/wordpress-block-theme/wordpress/blueprint.json

Nothing is saved; close the tab to throw it away.

## Install on your WordPress site

1. Zip the theme folder: `cd wordpress && zip -r vrankly.zip vrankly`
2. WordPress admin → **Appearance → Themes → Add New → Upload Theme** → choose `vrankly.zip` → **Install** → **Activate**.
3. **Settings → Permalinks** → choose **Post name** → Save.
4. Create four pages. For each one: **Pages → Add New**, type the title, pick the matching starter pattern when WordPress offers it (or insert it from the **Vrankly pages** pattern category), then in the right sidebar set **Template → Page (full width, no title)** and publish.

   | Page title | Slug | Pattern |
   |---|---|---|
   | Services | `services` | Services page |
   | Work | `work` | Work page |
   | About | `about` | About page |
   | Contact | `contact` | Contact page |

5. The home page is built in automatically (`templates/front-page.html`). Leave **Settings → Reading** on "Your latest posts", or set a static front page; the theme's front page shows either way.
6. The header menu lists your published pages. To control the order or add links, edit the Navigation block in **Appearance → Editor → Patterns → Header**.

## Fill in before launch

Anything in a striped, dashed box marked **To fill in** is a slot for real data only you have. Replace or delete every one before going live:

- Home: your story with one real number; three results; one client quote.
- Work: results for Printly Club and Royal Rest Interiors (and the client's OK to be named); real case studies.
- About: team (real people, photos and LinkedIn links, with their consent) or delete the section.
- Contact: WhatsApp link, phone, city and hours. (The form is built in; see Leads below.)
- Growth audit: decide whether it is free or paid, then say so on the home page if you want to.
- Privacy policy: publish one under Settings → Privacy so the form's consent line links to it.
- Footer: WhatsApp, phone and LinkedIn links.

Also confirm: the founder name (**Faizan Cheena**), the About page photo, and `contact@vrankly.com`.

## Leads (built-in form)

The home hero and the Contact page carry a lead form. Nothing extra to install.

- Every submission is saved under **Leads** in wp-admin (private, never public) and emailed to the address in Settings → General → Administration Email Address.
- To send leads to GoHighLevel (or n8n, Make, Zapier), paste an **inbound webhook URL** into Settings → General → **Lead webhook URL**. Each lead is posted there as JSON: name, email, website, goal, service, message, page URL and `source: website`.
- WordPress email on many hosts lands in spam. Install an SMTP plugin (for example WP Mail SMTP) and send through your real mailbox.
- Spam protection with no CAPTCHA: a hidden honeypot field, a signed timestamp (forms sent in under 3 seconds are dropped), and a limit of 3 submissions per 10 minutes per visitor. IP addresses are never stored.
- Use the form anywhere with the shortcode `[vrankly_lead_form]`, or `[vrankly_lead_form variant="compact"]` for the short version.
- Developers: hook `vrankly_lead_received` to act on each lead, and filter `vrankly_lead_recipient` to change who gets the email.

## SEO, AEO and GEO

**Built into the theme**

- One `h1` per page with headings in order (h1 → h2 → h3), on every template and page pattern.
- Meta description, Open Graph and Twitter Card tags, plus a canonical link on the home page. These switch off on their own when Yoast, Rank Math, SEOPress, All in One SEO or The SEO Framework is active, so nothing is duplicated.
- Pages have an **Excerpt** field. Whatever you write there becomes that page's meta description.
- JSON-LD `Organization` (name, email, founder, services offered, logo from your Site Icon) and `WebSite` schema. These also switch off when an SEO plugin is active.
- `FAQPage` schema built from the FAQ blocks that are actually on the page, so it always matches what visitors see.
- An answer-first "What is Vrankly?" FAQ: a plain, quotable sentence that AI answer engines can lift.
- `/llms.txt`: a plain-text summary of the agency, its services and your pages for AI tools. It updates itself when you add pages or posts.
- No reviews, ratings or `aggregateRating` anywhere in the schema.
- Speed: one small deferred script (scroll animations, about 2 KB, skipped for visitors who prefer reduced motion), self-hosted and preloaded fonts (about 90 KB), and one stylesheet.
- Every image has alt text, and decorative icons are hidden from screen readers.
- WordPress core provides the sitemap at `/wp-sitemap.xml` (or your SEO plugin's sitemap once one is installed).

**What you still need to do**

1. Install **Rank Math** (free) or Yoast. Rank Math's free plan covers more schema types. Set titles and descriptions, and connect Search Console.
2. Upload a **Site Icon** (Appearance → Editor → Styles, or Settings → General). It becomes the favicon and the logo in the schema.
3. Write an excerpt for each page.
4. Add your real profiles (LinkedIn, Google Business Profile) as `sameAs`, either in your SEO plugin or with the `vrankly_schema_organization` filter.
5. Publish real case studies and blog posts. A theme makes a site easy to read for search engines; content and earned links are what make it rank.

**Honest limits**

- Since August 2023, Google only shows FAQ rich results for well-known government and health sites. The FAQ schema still helps search engines and AI tools read the page, but it won't add a dropdown in Google results.
- `llms.txt` is a proposed standard. Google says Google Search ignores it, and that it [neither helps nor harms](https://developers.google.com/search/docs/appearance/ai-features) rankings there. It's kept for other AI tools that may read it. Turn it off with `add_filter( 'vrankly_llms_txt', '__return_false' );`.

## How it maps to the old React site

| Old React page | WordPress |
|---|---|
| `#/` HomePage.jsx | `templates/front-page.html` (hero, channel marquee, services bento, process, why Vrankly, results, FAQ, call to action). No founder photo on the home page; it's on About. |
| `#/services` | Services page pattern |
| `#/portfolio` | Work page pattern |
| `#/about` + `#/team` | About page pattern (team is a slot) |
| `#/contact` | Contact page pattern with the built-in lead form |
| Navbar / Footer | `parts/header.html`, `parts/footer.html` |
| `portfolioData.js` | Content lives in the editor now |
| Admin CMS, visitor tracker, particles, cursor glow | Dropped: WordPress admin, Site Kit/GA4 and plain CSS replace them |

Old `#/about`-style URLs become `/about/`. If the old site was indexed, add 301s with a redirect plugin.

## Files

- `theme.json`: colors, fonts, spacing, button and block styles (the design system)
- `style.css`: theme header and the few styles theme.json can't express
- `functions.php`: loads the stylesheet and script, preloads fonts, registers pattern categories
- `inc/seo.php`: meta, Open Graph, schema and llms.txt
- `inc/leads.php`: lead form, Leads menu, email and webhook
- `assets/js/reveal.js`: scroll animations and the mobile contact bar
- `templates/`, `parts/`: page layouts
- `patterns/`: every section, editable in the Site Editor
- `assets/fonts/`: Inter and Syne (SIL Open Font License), self-hosted, no Google Fonts request
