import type { MetadataRoute } from "next";
import { absoluteUrl } from "@/config/site";
import { pages, versionsOf } from "@/content/registry";

export const dynamic = "force-static";

export default function sitemap(): MetadataRoute.Sitemap {
  return pages.map((page) => {
    const versions = versionsOf(page);
    return {
      url: absoluteUrl(page.path),
      ...(page.article && { lastModified: page.article.checked }),
      ...(versions && {
        alternates: { languages: Object.fromEntries(Object.entries(versions).map(([code, path]) => [code, absoluteUrl(path)])) },
      }),
    };
  });
}
