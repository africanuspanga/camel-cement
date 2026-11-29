import { revalidatePath } from "next/cache";

/**
 * Cache refreshers for admin writes.
 *
 * Public pages are prerendered and served from the CDN (they read through the
 * cookie-free client in `lib/supabase/public.ts`). Every admin action that
 * changes data shown on a public page must call the matching helper here, or
 * the change only appears after the page's `revalidate` window (5 minutes).
 */

/** Every public surface that renders a price. */
export function revalidatePricedPages() {
  revalidatePath("/");
  revalidatePath("/products");
  revalidatePath("/products/[slug]", "page");
  revalidatePath("/products/finder");
  revalidatePath("/cart");
  revalidatePath("/order");
  revalidatePath("/admin/products");
}

/** Careers listing, vacancy detail pages and the sitemap that lists them. */
export function revalidateCareersPages() {
  revalidatePath("/careers");
  revalidatePath("/careers/[slug]", "page");
  revalidatePath("/sitemap.xml");
  revalidatePath("/admin/careers");
}

/** Public dealer locator. */
export function revalidateDealerPages() {
  revalidatePath("/dealers");
  revalidatePath("/admin/dealers");
}
