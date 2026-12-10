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
- Contact: a form (install WPForms Lite or Contact Form 7 and drop its block in), WhatsApp link, phone, city and hours.
- Footer: WhatsApp, phone and LinkedIn links.

Also confirm: the founder name (**Faizan Cheena**), the About page photo, and `contact@vrankly.com`.

## How it maps to the old React site

| Old React page | WordPress |
|---|---|
| `#/` HomePage.jsx | `templates/front-page.html` (hero, channel marquee, services bento, process, why Vrankly, results, FAQ, call to action). No founder photo on the home page; it's on About. |
| `#/services` | Services page pattern |
| `#/portfolio` | Work page pattern |
| `#/about` + `#/team` | About page pattern (team is a slot) |
| `#/contact` | Contact page pattern + a form plugin |
| Navbar / Footer | `parts/header.html`, `parts/footer.html` |
| `portfolioData.js` | Content lives in the editor now |
| Admin CMS, visitor tracker, particles, cursor glow | Dropped: WordPress admin, Site Kit/GA4 and plain CSS replace them |

Old `#/about`-style URLs become `/about/`. If the old site was indexed, add 301s with a redirect plugin.

## Files

- `theme.json`: colors, fonts, spacing, button and block styles (the design system)
- `style.css`: theme header and the few styles theme.json can't express
- `functions.php`: loads the stylesheet, preloads fonts, registers pattern categories
- `templates/`, `parts/`: page layouts
- `patterns/`: every section, editable in the Site Editor
- `assets/fonts/`: Inter and Syne (SIL Open Font License), self-hosted, no Google Fonts request
