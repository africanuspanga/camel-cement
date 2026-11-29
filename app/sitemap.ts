import type { MetadataRoute } from "next";
import { products } from "@/lib/products";
import { articles } from "@/lib/articles";
import { site } from "@/lib/site";
import { createPublicClient } from "@/lib/supabase/public";

// Vacancies come from the database; createVacancy/setVacancyPublished also
// refresh this file immediately (lib/admin/revalidate.ts).
export const revalidate = 3600;

/**
 * Only pages meant to be found in search. Cart and account are noindex, so
 * they are left out. `lastModified` is only set where we know a real date:
 * a date that changes on every build teaches Google to ignore it.
 */
const STATIC_PATHS = [
  "/",
  "/about",
  "/products",
  "/products/finder",
  "/calculator",
  "/quality",
  "/sustainability",
  "/projects",
  "/dealers",
  "/resources",
  "/news",
  "/gallery",
  "/careers",
  "/contact",
  "/request-quote",
  "/order",
  "/faq",
  "/privacy",
  "/terms",
];

async function vacancyEntries(): Promise<MetadataRoute.Sitemap> {
  const supabase = createPublicClient();
  if (!supabase) return [];
  const { data, error } = await supabase
    .from("vacancies")
    .select("slug, posted_at")
    .eq("published", true);
  if (error || !data) return [];
  return data.map((row) => ({
    url: `${site.url}/careers/${row.slug}`,
    ...(row.posted_at ? { lastModified: new Date(row.posted_at) } : {}),
  }));
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticEntries = STATIC_PATHS.map((path) => ({
    url: path === "/" ? site.url : `${site.url}${path}`,
  }));

  const productEntries = products.map((product) => ({
    url: `${site.url}/products/${product.slug}`,
  }));

  const articleEntries = articles.map((article) => ({
    url: `${site.url}/news/${article.slug}`,
    lastModified: new Date(article.publishedAt),
  }));

  return [
    ...staticEntries,
    ...productEntries,
    ...articleEntries,
    ...(await vacancyEntries()),
  ];
}
