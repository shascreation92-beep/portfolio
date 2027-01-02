---
status: live
topic: website
title: Core Web Vitals: Fix a Slow Site Step by Step
description: Core Web Vitals in plain English: what LCP, INP and CLS mean, the limits Google uses and the fixes that help most on Shopify and WordPress.
reviewed: 2027-01-01
h1: Core Web Vitals: how to fix a slow site
crumb: Core Web Vitals
sources:
- How the thresholds were defined, web.dev | https://web.dev/articles/defining-core-web-vitals-thresholds
- Core Web Vitals and Google Search, Google Search Central | https://developers.google.com/search/docs/appearance/core-web-vitals
related:
- /tools/website-speed-checker/
- /services/technical-seo/
- /services/website-maintenance/
---
Core Web Vitals are three Google measures of how a page feels: how fast the main part shows, how fast it reacts to a tap and how much it jumps. Fix the biggest picture first, then the scripts you do not need.

## The three numbers

| Measure | What it tells you | Good | Poor |
|---|---|---|---|
| LCP | When the main picture or text shows | 2.5 s or less | More than 4 s |
| INP | How fast the page reacts to a tap | 200 ms or less | More than 500 ms |
| CLS | How much the page moves while loading | 0.1 or less | More than 0.25 |

Google looks at the 75th percentile of real visits. In other words, three out of four visits should be good.

## Test scores and real visits are different things

Lighthouse gives a score from 0 to 100 for one test on one simulated phone. Core Web Vitals come from real Chrome visitors over 28 days. A page can score 60 in the test and still be good for real people, or the other way round. Judge by the real visits. Use the test to find the cause.

Small sites often have no real visitor data. Then test on a normal phone with mobile data.

## Fix the main picture first (LCP)

1. Find the largest thing on the first screen. Usually it is the top picture or the heading
2. Save the picture at the size it is shown, as WebP or AVIF
3. Do not lazy-load it. Lazy loading is for pictures further down
4. Remove sliders. Visitors wait for five pictures and see one
5. If the server takes more than about a second to answer, look at hosting and caching

## Then the scripts (INP)

Every chat box, pop-up, heatmap and tracker runs on the visitor's phone. List them and ask who still uses each one. On Shopify, an app you removed can leave code in the theme. On WordPress, a page builder plus ten plugins is the usual cause.

## Then the jumping (CLS)

- Give every picture and video a width and height
- Keep room for banners, cookie notices and review stars before they load
- Load fonts so that the text does not change size late

## What it does for your ranking

Google says it uses these measures in ranking, and also that good numbers do not promise a top position. A fast page with a poor answer still loses. Fix speed because people leave slow pages, and take any ranking gain as a bonus.

## Common questions

### How long until Search Console shows the change?
Up to 28 days, because the report looks at the last 28 days of visits. Measure with a test on the day of the fix and check the report a month later.

### Do I need a score of 100?
No. Good real visitor numbers are the goal. The last ten points often cost more than they bring in.

### Can an app fix my speed?
Be careful. Some only delay scripts until the test is over. Removing what you do not need is free and works better.
