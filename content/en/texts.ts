import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import { parseTextFile, type TextFile } from "../../lib/markdown.ts";
import { parseResult, type Result } from "../../lib/result.ts";

/**
 * Guides, industry pages and country pages are text files in content/en/texts.
 * "status: draft" keeps a page in the preview. Change it to "status: live" once you have read the page and agree with it.
 */
export const guideTopics = {
  cost: "What it costs",
  choose: "Choosing who to hire",
  local: "Local search",
  shopify: "Shopify and online stores",
  seo: "SEO how-to",
  ai: "AI search",
  leads: "Leads and follow-up",
  automation: "AI and automation",
  crm: "CRM",
  website: "Websites",
  measure: "Measuring and reporting",
} as const;

export type GuideTopic = keyof typeof guideTopics;
export type TextKind = "guides" | "industries" | "countries";

export interface TextPage extends Omit<TextFile, "fields"> {
  kind: TextKind;
  path: string;
  draft: boolean;
  title: string;
  description: string;
  h1: string;
  crumb: string;
  form: string;
  checked: string;
  /** The day the founder read the full text. Remove the line when you change what a guide says, until it is read again. */
  reviewed?: string;
  topic?: GuideTopic;
  /** Extra line under the title of a draft: what it needs before it can go live. */
  needs?: string;
  hreflang?: string;
  /** Industry pages: a real client result, or null while there is none to show. */
  result?: Result | null;
  sources: { label: string; url: string }[];
  related: string[];
}

const root = path.join(process.cwd(), "content/en/texts");

function load(kind: TextKind, file: string): TextPage {
  const name = `${kind}/${file}`;
  try {
    const { fields, intro, sections } = parseTextFile(readFileSync(path.join(root, kind, file), "utf8"));
    const text = (key: string, fallback?: string) => {
      const value = fields[key] ?? fallback;
      if (typeof value !== "string") throw new Error(`"${key}" is missing`);
      return value;
    };
    const list = (key: string) => {
      const value = fields[key] ?? [];
      if (typeof value === "string") throw new Error(`"${key}" must be a list`);
      return value;
    };
    const status = text("status");
    if (status !== "draft" && status !== "live") throw new Error(`status is "${status}"`);
    const topic = fields.topic as GuideTopic | undefined;
    if (kind === "guides" && !(topic && topic in guideTopics)) throw new Error(`topic is "${topic}"`);
    const h1 = text("h1");
    return {
      kind,
      path: text("path", `/${kind}/${file.replace(/\.md$/, "")}/`),
      draft: status === "draft",
      title: `${text("title")} - Nexven SEO`,
      description: text("description"),
      h1,
      crumb: text("crumb", h1),
      form: text("form", "site-review"),
      checked: text("checked", "2027-01-01"),
      reviewed: fields.reviewed as string | undefined,
      topic,
      needs: fields.needs as string | undefined,
      hreflang: fields.hreflang as string | undefined,
      sources: list("sources").map((line) => {
        const [label, url] = line.split(" | ");
        if (!/^https:\/\//.test(url ?? "")) throw new Error(`Source without an address: ${line}`);
        return { label, url };
      }),
      related: list("related"),
      result: fields.result ? (parseResult(list("result"), [intro, ...sections.map(({ body }) => body)].join("\n")) ?? null) : undefined,
      intro,
      sections,
    };
  } catch (error) {
    throw new Error(`content/en/texts/${name}: ${(error as Error).message}`);
  }
}

const loadAll = (kind: TextKind) =>
  readdirSync(path.join(root, kind))
    .filter((file) => file.endsWith(".md"))
    .sort()
    .map((file) => load(kind, file));

export const guideTexts = loadAll("guides");
export const industryTexts = loadAll("industries");
export const countryTexts = loadAll("countries");
export const textPages = [...guideTexts, ...industryTexts, ...countryTexts];
