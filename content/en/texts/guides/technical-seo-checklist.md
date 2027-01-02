---
status: live
topic: seo
title: Technical SEO Checklist With 20 Checks
description: Twenty technical SEO checks in order of damage, from blocked pages to slow pictures. Each one says where to look and what good looks like.
reviewed: 2027-01-01
h1: Technical SEO checklist
sources:
- Search Essentials, Google Search Central | https://developers.google.com/search/docs/essentials
- Consolidate duplicate URLs, Google Search Central | https://developers.google.com/search/docs/crawling-indexing/consolidate-duplicate-urls
related:
- /tools/seo-checker/
- /services/technical-seo/
- /guides/core-web-vitals/
---
Work from the top. The first six checks can hide a whole site, the next eight cost you visits, and the last six make a good site a bit better.

## Can hide the whole site

| Check | Where to look | Good |
|---|---|---|
| noindex | Page code, Search Console | Only on pages you want hidden |
| robots.txt | yoursite.com/robots.txt | No single slash under Disallow |
| Server errors | Crawl stats in Search Console | Almost none |
| One main address | Type all four versions | All lead to one |
| https | Browser | Valid, with a redirect from http |
| Text without scripts | View the page source | Main text is in it |

## Cost you visits

| Check | Where to look | Good |
|---|---|---|
| Canonical | Page code | Points to itself on main pages |
| Duplicates | Search Console, Pages report | Filters and tags do not fill the index |
| Redirect chains | Crawler | One step |
| Broken links inside the site | Crawler | None |
| Titles | Crawler | One of its own for each page |
| Sitemap | Search Console | Only pages you want found |
| Orphan pages | Compare the sitemap with a crawl | Every page has a link |
| Phone layout | Your phone | Same text as on desktop |

## Make a good site better

- Product, article or business code that matches the page
- Pictures in the right size, with useful alt text
- Main content within 2.5 seconds on a phone
- hreflang, if you have several countries or languages
- Short, readable addresses for new pages. Leave old ones alone
- A 404 page that helps people go on

## Common questions

### Is technical SEO enough to rank?
No. It removes obstacles. After that, the best answer and a good name decide.

### How often should I run this list?
After each large change, and every three months for a store. A small site can do it twice a year.

### Should I fix every warning?
No. Ask which page it affects and what it costs you. Many warnings are only opinions of the tool.
