import type { Locale, Page } from "./types";
import { en } from "./en";
import { isVisiblePath } from "@/lib/visible";

/**
 * Drafts are built for the preview only.
 *
 * To add a language: create content/<code>/ with the same shape as content/en/, use paths that
 * start with /<code>/, and add it here. Routes, sitemap, hreflang and <html lang> follow from it.
 * Publish only text that a native speaker has checked.
 */
export const locales: Record<string, Locale> = { en };

export const pages: Page[] = Object.values(locales).flatMap((locale) => locale.pages).filter((page) => isVisiblePath(page.path));

const byPath = new Map(pages.map((page) => [page.path, page]));
if (byPath.size !== pages.length) throw new Error("Two pages share one address");

export const pageAt = (path: string) => byPath.get(path);

export const localeOf = (page: Page) => Object.values(locales).find((locale) => locale.pages.includes(page))!;

/** hreflang entries for a page, or undefined when it has no other version. */
export function versionsOf(page: Page): Record<string, string> | undefined {
  if (!page.versions) return undefined;
  const { group } = page.versions;
  const entries: Record<string, string> = {};
  for (const other of pages) {
    if (other.versions?.group !== group) continue;
    entries[other.versions.hreflang] = other.path;
    if (other.versions.isDefault) entries["x-default"] = other.path;
  }
  return entries;
}
