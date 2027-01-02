import type { NextConfig } from "next";
import { analyticsId } from "./config/analytics";
import { site } from "./config/site";

// Scripts, pictures and data come from this site only. Google joins the list when an analytics ID is set.
// Next.js writes small scripts into each static page, which is why inline scripts stay allowed.
const google = analyticsId ? " https://*.googletagmanager.com https://*.google-analytics.com https://*.analytics.google.com" : "";
const contentSecurityPolicy = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${process.env.NODE_ENV === "development" ? " 'unsafe-eval'" : ""}${google}`,
  "style-src 'self' 'unsafe-inline'",
  `img-src 'self' data: blob:${google}`,
  `connect-src 'self'${google}`,
  "frame-ancestors 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "object-src 'none'",
].join("; ");

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Content-Security-Policy", value: contentSecurityPolicy },
  { key: "Cross-Origin-Opener-Policy", value: "same-origin" },
  { key: "Strict-Transport-Security", value: "max-age=31536000" },
];

const config: NextConfig = {
  trailingSlash: true,
  poweredByHeader: false,
  images: { formats: ["image/webp"], minimumCacheTTL: 31_536_000 },
  // The root layout sits in a dynamic segment so each language can set <html lang>.
  // Next.js documents this flag as the way to give that setup one 404 page.
  // Two workers keep the build inside the process and memory limits of shared hosting.
  experimental: { globalNotFound: true, cpus: 2 },
  // The guides are read from text files, which the packed server would otherwise leave out.
  outputFileTracingIncludes: { "/*": ["./content/en/texts/**/*"] },
  redirects: async () => [
    { source: "/:path*", has: [{ type: "host", value: `www.${site.domain}` }], destination: `https://${site.domain}/:path*`, permanent: true },
  ],
  headers: async () => [{ source: "/:path*", headers: securityHeaders }],
};

export default config;
