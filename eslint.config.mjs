import next from "eslint-config-next/core-web-vitals";
import ts from "eslint-config-next/typescript";

const config = [...next, ...ts, {
  // Pages are plain HTML that works without JavaScript, so links are normal links.
  rules: { "@next/next/no-html-link-for-pages": "off" },
}, { ignores: [".next/**", "next-env.d.ts"] }];
export default config;
