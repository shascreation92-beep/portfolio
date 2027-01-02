/**
 * The one place for the brand name and the domain.
 * Faizan chose this domain on 31 December 2026. It was free that day. Register it, then set domainRegistered to true.
 * If it changes, change it here and nowhere else.
 */
export const site = {
  name: "Nexven SEO",
  domain: "nexvenseo.com",
  domainRegistered: false,
  summary: "Nexven SEO helps online stores get found and does white label SEO for agencies. We also run ads, build websites, write content and provide remote staff.",
} as const;

export const siteUrl = `https://${site.domain}`;

export const absoluteUrl = (path: string) => `${siteUrl}${path}`;

/**
 * "preview" shows sample blocks and "to confirm" notes, and blocks search engines.
 * Anything else counts as production, so a missing setting can never expose a sample.
 */
export const isPreview = process.env.SITE_ENV === "preview";
