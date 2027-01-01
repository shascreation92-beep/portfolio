import { isPreview } from "@/config/site";
import { added } from "@/content/en/catalog";
import { countryTexts, industryTexts, textPages } from "@/content/en/texts";
import { draftPaths } from "@/content/en/draft-paths";

const drafts = new Set<string>([
  ...Object.values(added).filter((service) => service.status === "draft").map((service) => service.path),
  ...textPages.filter((page) => page.draft).map((page) => page.path),
  ...draftPaths,
  // A list page without one live entry has nothing to show.
  ...(industryTexts.every((page) => page.draft) ? ["/industries/"] : []),
  ...(countryTexts.every((page) => page.draft) ? ["/locations/"] : []),
]);

export const isDraftPath = (href: string) => drafts.has(href.split("#")[0]);

/** Drafts exist in the preview only, so the live site shows no link to them. */
export const isVisiblePath = (href: string) => isPreview || !isDraftPath(href);
