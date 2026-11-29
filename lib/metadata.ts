import type { Metadata } from "next";
import { site } from "@/lib/site";

export interface ShareImage {
  /** Path under /public, resolved against `metadataBase` (the production origin). */
  url: string;
  width?: number;
  height?: number;
  alt: string;
}

/** 1200×630 site-wide share image, used when a page has no image of its own. */
export const DEFAULT_SHARE_IMAGE: ShareImage = {
  url: "/og/default.jpg",
  width: 1200,
  height: 630,
  alt: "Camel Cement. Building Stronger. Together.",
};

interface PageMetadataInput {
  /** Page title. " | Camel Cement" is added unless the title already names the brand. */
  title: string;
  description: string;
  /** Canonical path for this page, e.g. "/products". No query string. */
  path: string;
  image?: ShareImage;
  /** Set for news stories and guides. */
  article?: { publishedTime: string; section?: string };
  /** Keep the page out of search results (cart, account). Links are still followed. */
  noIndex?: boolean;
}

/** The title exactly as it appears in the browser tab and search results. */
export function fullTitle(title: string): string {
  return title.includes(site.name) ? title : `${title} | ${site.name}`;
}

/**
 * Complete metadata for a public page: title, description, canonical URL,
 * Open Graph and Twitter cards with a share image.
 *
 * Next.js merges metadata *shallowly*: a page that sets `openGraph` replaces
 * the root layout's entire `openGraph` object. Building the whole block here,
 * every time, means no page can silently lose its share image or URL.
 */
export function pageMetadata({
  title,
  description,
  path,
  image = DEFAULT_SHARE_IMAGE,
  article,
  noIndex = false,
}: PageMetadataInput): Metadata {
  const resolvedTitle = fullTitle(title);
  const shared = {
    url: path,
    title: resolvedTitle,
    description,
    siteName: site.name,
    locale: "en_TZ",
    images: [image],
  };

  return {
    title: { absolute: resolvedTitle },
    description,
    alternates: { canonical: path },
    openGraph: article
      ? {
          ...shared,
          type: "article",
          publishedTime: article.publishedTime,
          section: article.section,
        }
      : { ...shared, type: "website" },
    twitter: {
      card: "summary_large_image",
      title: resolvedTitle,
      description,
      images: [image.url],
    },
    ...(noIndex ? { robots: { index: false, follow: true } } : {}),
  };
}
