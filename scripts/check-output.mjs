/**
 * Reads the built HTML and fails the build when something would go live that should not,
 * or when a page breaks a basic rule: title, description, H1, canonical, hreflang, links, words.
 */
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { added, catalog, extras } from "../content/en/catalog.ts";

const preview = process.env.SITE_ENV === "preview";
const root = ".next/server/app";
const domain = /domain: "([^"]+)"/.exec(readFileSync("config/site.ts", "utf8"))[1];
const origin = `https://${domain}`;
const problems = [];
const fail = (page, text) => problems.push(`${page}: ${text}`);

const decode = (text) =>
  text
    .replace(/&#x([0-9a-f]+);/gi, (_, code) => String.fromCodePoint(parseInt(code, 16)))
    .replace(/&quot;/g, '"')
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/&amp;/g, "&");
const textOf = (html) => decode(html.replace(/<(script|style)\b[\s\S]*?<\/\1>/g, " ").replace(/<!--.*?-->/g, "").replace(/<[^>]+>/g, " ")).replace(/\s+/g, " ").trim();
const all = (html, pattern) => [...html.matchAll(pattern)].map((match) => decode(match[1]));

const files = readdirSync(root, { recursive: true })
  .map(String)
  .filter((file) => file.endsWith(".html") && !path.basename(file).startsWith("_"));
const pages = new Map(
  files.map((file) => {
    const name = file.replace(/\.html$/, "").replaceAll(path.sep, "/");
    return [name === "index" ? "/" : `/${name}/`, readFileSync(path.join(root, file), "utf8")];
  }),
);
if (pages.size < 14) fail("site", `only ${pages.size} pages were built`);

const banned = [
  "seamless", "leverage", "unlock", "elevate", "empower", "robust", "cutting-edge", "game-changing", "supercharge", "comprehensive",
  "data-driven", "world-class", "dominat", "dominance", "transform", "high-converting", "end-to-end", "squad", "engineered", "architected",
  "high-performance", "ultra-fast", "sub-second", "zero-latency", "next-gen", "bespoke", "tailored", "exceptional", "flawless", "meticulous",
  "skyrocket", "modernize", "free up", "intelligent", "journey", "unleash", "harness", "holistic", "synergy", "landscape", "realm", "delve",
  "tapestry", "testament", "crucial", "pivotal", "ever-evolving", "fast-paced", "digital world", "we don't just", "not just", "guaranteed", "vrankly",
  "\u2014",
];

const read = (name) => (existsSync(path.join(root, name)) ? readFileSync(path.join(root, name), "utf8") : "");

const seen = { title: new Map(), description: new Map(), h1: new Map() };
const languages = new Map();

for (const [address, html] of pages) {
  const text = textOf(html);
  const body = textOf(html.slice(html.indexOf("<main")));
  const title = all(html, /<title>([^<]*)<\/title>/g);
  const description = all(html, /<meta name="description" content="([^"]*)"/g);
  const h1 = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/g)].map((match) => textOf(match[1]));
  const canonical = all(html, /<link rel="canonical" href="([^"]*)"/g);

  for (const [kind, values] of Object.entries({ title, description, h1 })) {
    if (values.length !== 1 || !values[0]) fail(address, `needs exactly one ${kind}, found ${values.length}`);
    else if (seen[kind].has(values[0])) fail(address, `${kind} is the same as on ${seen[kind].get(values[0])}`);
    else seen[kind].set(values[0], address);
  }
  if (title[0]?.length < 25) fail(address, `title has only ${title[0].length} characters`);
  if (title[0]?.length > 65) fail(address, `title has ${title[0].length} characters`);
  if (description[0]?.length > 160) fail(address, `description has ${description[0].length} characters`);
  if (canonical.length !== 1 || canonical[0] !== `${origin}${address}`) fail(address, `canonical is ${canonical.join(", ") || "missing"}`);

  languages.set(
    address,
    Object.fromEntries([...html.matchAll(/<link rel="alternate" hrefLang="([^"]+)" href="([^"]+)"/gi)].map((match) => [match[1], match[2]])),
  );

  const lower = `${text} ${title[0]} ${description[0]}`.toLowerCase().replaceAll("\u2019", "'");
  for (const word of banned) if (lower.includes(word)) fail(address, `uses "${word}"`);

  for (const json of html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)) {
    const data = JSON.stringify(JSON.parse(json[1]));
    if (/sample/i.test(data)) fail(address, "structured data mentions a sample");
    if (/aggregateRating|"Review"/.test(data)) fail(address, "structured data has a review or rating");
  }

  if (!preview) {
    if (/data-sample=|class="tag">Sample|class="pending"|\[SAMPLE\]/i.test(html)) fail(address, "a sample or unconfirmed item would go live");
    if (/name="robots" content="[^"]*noindex/.test(html)) fail(address, "is hidden from search engines");
  } else if (!/name="robots" content="noindex/.test(html)) fail(address, "preview page is not hidden from search engines");

  for (const href of all(html, /<a\b[^>]*\bhref="([^"]*)"/g)) {
    if (/^(https:|mailto:|tel:)/.test(href)) {
      if (new URL(href).pathname === "/" && /linkedin|github|twitter|x\.com|facebook|instagram/.test(href)) fail(address, `links to a network's home page: ${href}`);
      continue;
    }
    if (href.startsWith("/templates/")) {
      if (!existsSync(path.join("public", href))) fail(address, `missing file: ${href}`);
      continue;
    }
    const [target, anchor] = href.split("#");
    const targetHtml = target === "" ? html : pages.get(target);
    if (!targetHtml) fail(address, `broken link: ${href}`);
    else if (anchor && !targetHtml.includes(`id="${anchor}"`)) fail(address, `link to a missing part of a page: ${href}`);
  }

  const questions = (html.match(/<div class="body faq">([\s\S]*?)<\/section>/)?.[1].match(/<h3/g) ?? []).length;
  const isServicePage = /^\/(services|uk)\/./.test(address);
  if (preview && isServicePage && (questions < 5 || questions > 8)) fail(address, `has ${questions} FAQs`);
  if (preview && isServicePage) {
    const answer = textOf(html.match(/<div class="answer">([\s\S]*?)<\/div>/)?.[1] ?? "");
    const words = answer.split(" ").length;
    if (words > 50) fail(address, `the opening answer has ${words} words`);
    const service = Object.values(added).find((entry) => entry.path === address);
    if (!service && !/[$£]\d/.test(answer)) fail(address, "the opening answer has no price");
    // Prices of others and worked examples are written in the catalog on purpose. Our own unconfirmed price is not.
    if (service?.price && !service.priceConfirmed && (/[$£]\d/.test(body) || html.includes(service.price))) fail(address, "shows a price that is not confirmed");
  }
  if (process.argv.includes("--words")) console.log(String(body.split(" ").length).padStart(6), address);
}

for (const [address, versions] of languages) {
  const codes = Object.keys(versions);
  if (codes.length === 0) continue;
  if (!Object.values(versions).includes(`${origin}${address}`)) fail(address, "hreflang does not list the page itself");
  if (!codes.includes("x-default")) fail(address, "hreflang has no x-default");
  for (const url of Object.values(versions)) {
    const other = languages.get(url.replace(origin, ""));
    if (JSON.stringify(other) !== JSON.stringify(versions)) fail(address, `hreflang is not returned by ${url}`);
  }
}

const keywords = Object.values(catalog).flatMap((service) => service.keyword ?? []);
if (!preview) {
  for (const { status, title } of Object.values(extras)) {
    if (status === "live") continue;
    for (const [address, html] of pages) if (html.includes(`<h3>${title}</h3>`)) fail(address, `shows the draft section "${title}"`);
  }
}
if (new Set(keywords).size !== keywords.length) fail("catalog", "two services share one main keyword");

for (const service of Object.values(added)) {
  const { path: address, status } = service;
  const html = pages.get(address);
  const shown = preview || status === "live";
  if (Boolean(html) !== shown) fail(address, shown ? "page is missing" : "draft page was built for the live site");
  if (!shown) {
    for (const [other, source] of pages) if (source.includes(address)) fail(other, `mentions the draft ${address}`);
    if (read("sitemap.xml.body").includes(address)) fail("sitemap.xml", `lists the draft ${address}`);
    continue;
  }
  const main = (source) => source.slice(source.indexOf("<main"), source.indexOf("</main>"));
  const from = [...pages].filter(([other, source]) => other !== address && main(source).includes(`href="${address}"`));
  if (from.length < 2) fail(address, `gets links from ${from.length} pages, and needs 2`);
  const related = main(html).split("Related services").at(-1).match(/<h3><a href=/g)?.length ?? 0;
  if (related < 3) fail(address, `links to ${related} related services, and needs 3`);
}

const listed = all(read("sitemap.xml.body"), /<loc>([^<]*)<\/loc>/g);
for (const address of pages.keys()) if (!listed.includes(`${origin}${address}`)) fail("sitemap.xml", `${address} is missing`);
for (const url of listed) if (!pages.has(url.replace(origin, ""))) fail("sitemap.xml", `${url} does not exist`);
const robots = read("robots.txt.body");
if (preview ? !/Disallow: \/\s*$/m.test(robots) : !robots.includes(`Sitemap: ${origin}/sitemap.xml`)) fail("robots.txt", "has the wrong rules");

if (problems.length > 0) {
  console.error(`\n${problems.length} problem(s) in the built site:\n- ${problems.join("\n- ")}`);
  process.exit(1);
}
console.log(`\nChecked ${pages.size} pages: titles, descriptions, H1, canonicals, hreflang, links, sitemap, wording and samples.`);
