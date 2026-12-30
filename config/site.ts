/**
 * The one place for the brand name and the domain.
 * If the domain changes, change it here and nowhere else.
 */
export const site = {
  name: "Pipelvo",
  domain: "pipelvo.com",
  summary: "Pipelvo does SEO for online stores and white label SEO for agencies. We also run ads, build websites, write content and provide remote staff.",
} as const;

export const siteUrl = `https://${site.domain}`;

export const absoluteUrl = (path: string) => `${siteUrl}${path}`;

/**
 * "preview" shows sample blocks and "to confirm" notes, and blocks search engines.
 * Anything else counts as production, so a missing setting can never expose a sample.
 */
export const isPreview = process.env.SITE_ENV === "preview";
