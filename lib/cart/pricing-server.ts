import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/public";
import { PRICE_PER_BAG_TZS } from "@/lib/cart/pricing";
import { products } from "@/lib/products";

/** Price per 50 kg bag for every product slug. */
export type ProductPrices = Record<string, number>;

/**
 * Live bag price from site_settings (key: cement_price_tzs), admin-editable.
 * Deduplicated per render; falls back to the default when Supabase is unavailable.
 */
export const getBagPriceTzs = cache(async (): Promise<number> => {
  try {
    const supabase = createPublicClient();
    if (!supabase) return PRICE_PER_BAG_TZS;
    const { data } = await supabase
      .from("site_settings")
      .select("value")
      .eq("key", "cement_price_tzs")
      .maybeSingle();
    const amount = Number(
      (data?.value as { amount?: number } | null)?.amount
    );
    return Number.isFinite(amount) && amount > 0 ? amount : PRICE_PER_BAG_TZS;
  } catch {
    return PRICE_PER_BAG_TZS;
  }
});

/**
 * Per-product bag prices, keyed by slug. Each product uses its own
 * `products.price_tzs` when an admin has set one, and otherwise falls back to
 * the site-wide price. Safe before the pricing migration has been applied:
 * a missing column just leaves every product on the fallback.
 */
export const getProductPricesTzs = cache(async (): Promise<ProductPrices> => {
  const fallback = await getBagPriceTzs();
  const prices: ProductPrices = Object.fromEntries(
    products.map((product) => [product.slug, fallback])
  );

  try {
    const supabase = createPublicClient();
    if (!supabase) return prices;
    const { data, error } = await supabase
      .from("products")
      .select("slug, price_tzs");
    if (error || !data) return prices;

    for (const row of data) {
      const slug = row.slug as string;
      const amount = Number(row.price_tzs);
      if (slug in prices && Number.isFinite(amount) && amount > 0) {
        prices[slug] = amount;
      }
    }
    return prices;
  } catch {
    return prices;
  }
});

/** Convenience lookup with a guaranteed number result. */
export function priceFor(prices: ProductPrices, slug: string): number {
  return prices[slug] ?? PRICE_PER_BAG_TZS;
}
