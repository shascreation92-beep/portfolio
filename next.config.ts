import type { NextConfig } from "next";
import { site } from "./config/site";

const securityHeaders = [
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
  { key: "Content-Security-Policy", value: "frame-ancestors 'none'; base-uri 'self'; form-action 'self'; object-src 'none'" },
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
