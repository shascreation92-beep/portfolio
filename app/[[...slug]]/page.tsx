import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { PageView } from "@/components/PageView";
import { isPreview, site, siteUrl } from "@/config/site";
import { localeOf, pageAt, pages, versionsOf } from "@/content/registry";
import { pathToSlug, slugToPath } from "@/lib/paths";

export const dynamicParams = false;

interface Props {
  params: Promise<{ slug?: string[] }>;
}

export const generateStaticParams = () => pages.map((page) => ({ slug: pathToSlug(page.path) }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const page = pageAt(slugToPath((await params).slug));
  if (!page) return {};
  return {
    metadataBase: new URL(siteUrl),
    title: page.title,
    description: page.description,
    alternates: { canonical: page.path, languages: versionsOf(page) },
    robots: isPreview ? { index: false, follow: false } : { index: true, follow: true, "max-image-preview": "large" },
    openGraph: {
      type: page.article ? "article" : "website",
      siteName: site.name,
      title: page.title,
      description: page.description,
      url: page.path,
      images: [{ url: "/share.png", width: 1200, height: 630, alt: `${site.name}: You run it. We grow it. SEO, Ads, Websites and AI Automation for Growing Businesses` }],
    },
    twitter: { card: "summary_large_image" },
  };
}

export default async function ContentPage({ params }: Props) {
  const page = pageAt(slugToPath((await params).slug));
  if (!page) notFound();
  return <PageView page={page} locale={localeOf(page)} />;
}
