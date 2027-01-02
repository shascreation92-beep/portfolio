/**
 * Pages written in code that are still drafts. Remove a line to put the page on the live site.
 * The speed checker cannot answer without a PageSpeed Insights key, so it goes live by itself
 * with the first build that has PAGESPEED_API_KEY set.
 */
export const draftPaths: string[] = process.env.PAGESPEED_API_KEY ? [] : ["/tools/website-speed-checker/"];
