import { Parser } from "htmlparser2";
import { FetchError, safeFetch, type Fetched } from "./safe-fetch.ts";

export type Level = "fix" | "look" | "fine";

export interface Finding {
  level: Level;
  title: string;
  text: string;
}

export interface Report {
  url: string;
  findings: Finding[];
}

interface PageFacts {
  titles: string[];
  descriptions: string[];
  h1: string[];
  canonicals: string[];
  robots: string[];
  hasViewport: boolean;
  lang: string;
  images: number;
  imagesWithoutAlt: number;
  words: number;
  structuredData: string[];
}

const squash = (text: string) => text.replace(/\s+/g, " ").trim();

export function readPage(html: string): PageFacts {
  const facts: PageFacts = {
    titles: [], descriptions: [], h1: [], canonicals: [], robots: [], hasViewport: false, lang: "", images: 0, imagesWithoutAlt: 0, words: 0, structuredData: [],
  };
  let text = "";
  let title: string | null = null;
  let heading: string | null = null;
  let data: string | null = null;
  let hidden = 0;
  let svg = 0;
  const hiddenTags = new Set(["script", "style", "template", "noscript"]);

  const parser = new Parser({
    onopentag(name, attributes) {
      if (hiddenTags.has(name)) hidden++;
      if (name === "svg") svg++;
      if (name === "html") facts.lang = squash(attributes.lang ?? "");
      else if (name === "title" && svg === 0) title = "";
      else if (name === "h1") heading = "";
      else if (name === "script" && attributes.type?.toLowerCase() === "application/ld+json") data = "";
      else if (name === "link" && attributes.rel?.toLowerCase().split(/\s+/).includes("canonical")) facts.canonicals.push(attributes.href ?? "");
      else if (name === "img") {
        facts.images++;
        if (attributes.alt === undefined) facts.imagesWithoutAlt++;
        else if (heading !== null) heading += ` ${attributes.alt} `;
      } else if (name === "meta") {
        const key = attributes.name?.toLowerCase();
        if (key === "description") facts.descriptions.push(squash(attributes.content ?? ""));
        if (key === "robots" || key === "googlebot") facts.robots.push(attributes.content ?? "");
        if (key === "viewport") facts.hasViewport = true;
      }
    },
    ontext(piece) {
      if (data !== null) data += piece;
      else if (title !== null) title += piece;
      else if (hidden === 0 && svg === 0) {
        if (heading !== null) heading += piece;
        text += `${piece} `;
      }
    },
    onclosetag(name) {
      if (hiddenTags.has(name)) hidden = Math.max(0, hidden - 1);
      if (name === "svg") svg = Math.max(0, svg - 1);
      if (name === "title" && title !== null) {
        facts.titles.push(squash(title));
        title = null;
      }
      if (name === "h1" && heading !== null) {
        facts.h1.push(squash(heading));
        heading = null;
      }
      if (name === "script" && data !== null) {
        facts.structuredData.push(data);
        data = null;
      }
    },
  });
  parser.end(html);
  facts.words = text.match(/[\p{L}\p{N}]+/gu)?.length ?? 0;
  return facts;
}

/** The "name: value" lines of a robots.txt file. No regular expression on the whole line, because a stranger writes the file and could make one run for minutes. */
function* robotsLines(robots: string) {
  for (const raw of robots.split("\n")) {
    const line = raw.split("#", 1)[0];
    const colon = line.indexOf(":");
    if (colon > 0) yield { field: line.slice(0, colon).trim().toLowerCase(), value: line.slice(colon + 1).trim() };
  }
}

/** Follows Google's rules: the group for Googlebot, else the one for everybody. The longest match wins, and allow wins a tie. */
export function isBlockedByRobots(robots: string, path: string) {
  const groups: { agents: string[]; rules: { allow: boolean; path: string }[] }[] = [];
  let lastWasAgent = false;
  for (const { field, value } of robotsLines(robots)) {
    if (field === "user-agent") {
      if (!lastWasAgent) groups.push({ agents: [], rules: [] });
      groups.at(-1)!.agents.push(value.toLowerCase());
      lastWasAgent = true;
    } else if (field === "allow" || field === "disallow") {
      if (value) groups.at(-1)?.rules.push({ allow: field === "allow", path: value });
      lastWasAgent = false;
    }
  }
  const named = groups.filter((group) => group.agents.includes("googlebot"));
  const rules = (named.length > 0 ? named : groups.filter((group) => group.agents.includes("*"))).flatMap((group) => group.rules);
  const hits = rules.filter((rule) => matchesRule(rule.path, path));
  const longest = Math.max(0, ...hits.map((rule) => rule.path.length));
  return hits.length > 0 && !hits.some((rule) => rule.allow && rule.path.length === longest);
}

/** "*" stands for any text and "$" for the end. Written without a regular expression, because a stranger supplies the pattern. */
function matchesRule(pattern: string, path: string) {
  const toEnd = pattern.endsWith("$");
  const parts = (toEnd ? pattern.slice(0, -1) : pattern).split("*");
  if (!path.startsWith(parts[0])) return false;
  let position = parts[0].length;
  for (const part of parts.slice(1, -1)) {
    const found = path.indexOf(part, position);
    if (found < 0) return false;
    position = found + part.length;
  }
  if (parts.length === 1) return !toEnd || position === path.length;
  const last = parts.at(-1)!;
  return toEnd ? path.endsWith(last) && path.length - last.length >= position : path.indexOf(last, position) >= 0;
}

const isValidJson = (text: string) => {
  try {
    JSON.parse(text);
    return true;
  } catch {
    return false;
  }
};

const shorten = (text: string) => (text.length > 120 ? `${text.slice(0, 117)}...` : text);
const isHtml = (page: Fetched) => /html/i.test(String(page.headers["content-type"] ?? "html"));

function judge(page: Fetched, robots: Fetched | null, sitemapFound: boolean | null): Finding[] {
  const url = new URL(page.url);
  const facts = readPage(page.body);
  const findings: Finding[] = [];
  const add = (level: Level, title: string, text: string) => findings.push({ level, title, text });

  if (page.status !== 200) {
    add("fix", `The page answers with code ${page.status}`, "Search engines expect code 200 for a page that should show in results. The rest of this report describes the page we got back.");
  }
  if (!isHtml(page)) add("fix", "This is not a web page", "The address leads to a file. Try the address of a normal page.");

  if (url.protocol === "https:") add("fine", "The page uses https", "The connection is encrypted.");
  else add("fix", "The page does not use https", "Browsers mark it as not secure. Ask your host to switch on a certificate and send visitors from http to https.");

  const rules = [...facts.robots, String(page.headers["x-robots-tag"] ?? "")].join(",").toLowerCase().split(",");
  if (rules.some((rule) => /^\s*(googlebot\s*:\s*)?(noindex|none)\s*$/.test(rule))) {
    add("fix", "The page tells Google to stay out of results", "We found a noindex rule. If the page should be found, remove it. If it is there on purpose, you can ignore this.");
  } else add("fine", "No noindex rule", "Nothing on the page asks search engines to leave it out.");

  if (robots?.status === 200 && isBlockedByRobots(robots.body, `${url.pathname}${url.search}`)) {
    add("fix", "robots.txt blocks this page", "Google is asked not to read it, so it cannot see the text. Remove the rule if the page should be found.");
  } else if (robots) add("fine", "robots.txt does not block this page", robots.status === 200 ? "We read the file and found no rule against it." : "There is no robots.txt file, so nothing is blocked.");

  const [title] = facts.titles;
  if (!title) add("fix", "No page title", "The title is usually the blue line in Google. Say what the page offers in a few words.");
  else if (facts.titles.length > 1) add("look", "More than one title", `Keep one. The first is: ${shorten(title)}`);
  else if (title.length > 65) add("look", `The title is long (${title.length} characters)`, `Google may cut it. Put the important words first. Now: ${shorten(title)}`);
  else if (title.length < 15) add("look", `The title is short (${title.length} characters)`, `There may be room to say what you offer and for whom. Now: ${title}`);
  else add("fine", "The title has a good length", shorten(title));

  const [description] = facts.descriptions;
  if (!description) add("look", "No description", "Google then picks its own text from the page. A short description gives you a say. It does not change your ranking.");
  else if (description.length > 165) add("look", `The description is long (${description.length} characters)`, "Google often cuts it. Put the reason to click first.");
  else add("fine", "The page has a description", shorten(description));

  const headings = facts.h1.filter(Boolean);
  if (headings.length === 0) add("look", "No main heading (H1)", "A main heading tells visitors at once where they are. Use the words a buyer would use.");
  else if (headings.length > 1) add("look", `${headings.length} main headings (H1)`, "Google can handle this. One clear heading is easier for people. Check that the first one describes the page.");
  else add("fine", "One main heading (H1)", shorten(headings[0]));

  const [canonical] = facts.canonicals;
  if (facts.canonicals.length > 1) add("fix", "More than one canonical address", "Google may ignore all of them. Keep one. An app or plugin often adds the second.");
  else if (!canonical) add("look", "No canonical address", "This tag names the main version of a page. It matters most for stores, where one product can sit at several addresses.");
  else {
    let target: URL | null = null;
    try {
      target = new URL(canonical, url);
    } catch {
      // A broken address is reported below.
    }
    const same = target && target.host === url.host && target.pathname.replace(/\/$/, "") === url.pathname.replace(/\/$/, "");
    if (!target) add("fix", "The canonical address is broken", `It says: ${shorten(canonical)}`);
    else if (same) add("fine", "The canonical address points to this page", shorten(target.href));
    else add("look", "The canonical address points to another page", `Google will probably show that one instead: ${shorten(target.href)}`);
  }

  if (facts.hasViewport) add("fine", "The page is set up for phones", "It has a viewport tag. Open it on your own phone to be sure.");
  else add("fix", "The page is not set up for phones", "The viewport tag is missing, so phones show a tiny desktop page.");

  if (facts.lang) add("fine", "The page names its language", facts.lang.slice(0, 20));
  else add("look", "The page does not name its language", "Screen readers use this to choose the right voice. Ask your developer to add it to the html tag.");

  if (facts.imagesWithoutAlt > 0) add("look", `${facts.imagesWithoutAlt} of ${facts.images} images have no alt text`, "Describe pictures that carry meaning. Decorative ones should have an empty alt text.");
  else if (facts.images > 0) add("fine", "Every image has an alt attribute", "We cannot tell whether the words describe the pictures. Check your most important ones.");

  if (facts.words < 150) add("look", `Only ${facts.words} words in the page code`, "The page may be thin, or its text may load by script. Google can run scripts. Some AI tools read only the first code they get.");
  else add("fine", `${facts.words} words in the page code`, "There is text to read before any script runs. There is no ideal number.");

  const broken = facts.structuredData.filter((text) => !isValidJson(text)).length;
  if (broken > 0) add("fix", "Structured data with an error", "Google cannot read broken code. Test the page with Google's Rich Results Test.");
  else if (facts.structuredData.length > 0) add("fine", "Structured data can be read", "It is valid JSON. Check that it says only what visitors can see.");
  else add("look", "No JSON-LD structured data", "It is useful for products, articles and local businesses. It is not needed on every page.");

  if (sitemapFound === true) add("fine", "We found a sitemap", "Submit it in Search Console if you have not done so.");
  else if (sitemapFound === false) add("look", "No sitemap found", "We looked in robots.txt and at /sitemap.xml. Small sites can do without one. Stores should have one.");

  if (page.redirects > 1) add("look", `${page.redirects} redirects before the page`, "Link straight to the final address. Each stop costs time.");
  if (page.wait > 1500) add("look", `The server took ${(page.wait / 1000).toFixed(1)} seconds to answer`, "This is one test from our server. Try again, then ask your host if it stays slow.");

  const order: Level[] = ["fix", "look", "fine"];
  return findings.sort((a, b) => order.indexOf(a.level) - order.indexOf(b.level));
}

type FetchOptions = Omit<Parameters<typeof safeFetch>[1], "signal">;

export async function checkSite(address: string, options: FetchOptions & { orHttp?: boolean }): Promise<Report> {
  const read = (url: string) => safeFetch(url, { ...options, signal: AbortSignal.timeout(12_000) });
  const page = await read(address).catch((error) => {
    // Some small sites have no https at all. The report then says so.
    if (options.orHttp && error instanceof FetchError && error.problem === "unreachable") return read(address.replace(/^https:/, "http:"));
    throw error;
  });
  const signal = AbortSignal.timeout(6_000);
  const optional = (url: string) => safeFetch(url, { ...options, signal, maxBytes: 500_000 }).catch(() => null);

  const robots = await optional(new URL("/robots.txt", page.url).href);
  const listed = robots?.status === 200 ? [...robotsLines(robots.body)].find((line) => line.field === "sitemap" && line.value)?.value : undefined;
  let sitemapUrl = new URL("/sitemap.xml", page.url).href;
  if (listed && URL.canParse(listed, page.url)) sitemapUrl = new URL(listed, page.url).href;
  const sitemap = await optional(sitemapUrl);
  const sitemapFound = sitemap ? sitemap.status === 200 && /<(urlset|sitemapindex)\b/i.test(sitemap.body) : null;

  return { url: page.url, findings: judge(page, robots, sitemapFound) };
}
