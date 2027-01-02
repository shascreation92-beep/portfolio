---
status: live
topic: seo
title: Schema Markup: What to Add and What to Skip
description: Which schema markup is worth adding in 2027, which types no longer show in Google and how to test yours. With a free generator.
reviewed: 2027-01-01
h1: Schema markup for small websites
sources:
- Introduction to structured data, Google Search Central | https://developers.google.com/search/docs/appearance/structured-data/intro-structured-data
- FAQ structured data, status note, Google Search Central | https://developers.google.com/search/docs/appearance/structured-data/faqpage
related:
- /tools/schema-generator/
- /services/technical-seo/
- /guides/e-e-a-t/
---
Schema markup is code that tells machines what a page shows, such as a price or an address. Add it for products, your business, articles and breadcrumbs. Skip the rest until you have a reason.

## What is worth adding

| Your page | Type | What it can do in Google |
|---|---|---|
| Product | Product with an offer | Price and stock in results |
| Contact or location page | LocalBusiness | Helps Google confirm your details |
| Company home page | Organization | Logo and company details |
| Guide or news | Article | Better title, picture and date |
| Any deeper page | BreadcrumbList | A readable path instead of an address |
| Event or job | Event, JobPosting | Special listings, if you meet the rules |

## What to skip

- **FAQ.** Google stopped showing FAQ results in May 2026. Questions on the page still help readers
- **Review stars for your own company.** Google does not show them for reviews a business publishes about itself
- **Speakable, HowTo and other types without a display.** They cost time and bring nothing visible

## How to add it

1. Look at the page code first. Shopify themes and WordPress plugins often add it already
2. Make the code with our [generator](/tools/schema-generator/), or let your plugin do it
3. Put it on the page it describes
4. Test it in Google's Rich Results Test
5. Watch the reports in Search Console

Use only facts a visitor can see on the page. Hidden or false details can lead to a manual action.

## Does it help with AI answers?

Google says structured data is not required for its AI features. Keep it correct because it prevents mistakes about prices and names, and not because it gets you quoted.

## Common questions

### JSON-LD or microdata?
JSON-LD. Google recommends it where possible, and it is easier to change because it sits apart from the text.

### Will I rank higher?
Not because of the code alone. It can make your result more useful, and that may bring more clicks.

### My page has two product blocks. Is that bad?
It can be, if they disagree about the price or stock. Turn one off, usually the one from an old app.
