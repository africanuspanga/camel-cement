import { cache } from "react";
import { createPublicClient } from "@/lib/supabase/public";
import { PRICE_PER_BAG_TZS } from "@/lib/cart/pricing";
import { products } from "@/lib/products";

/** Price per 50 kg bag for every product slug. */
export type ProductPrices = Record<string, number>;

type PriceSetting = { amount: number; showPrices: boolean };

/**
 * The `cement_price_tzs` site setting: the fallback bag price plus the
 * "show prices" switch staff flip in Admin → Products. The switch lives inside
 * this setting's JSON because the public read policy (migration 0003) already
 * covers this key, so no migration is needed.
 *
 * Prices stay hidden unless `show_prices` is explicitly true. Cement prices in
 * Tanzania move daily (client request, December 2026), so a missing value, a
 * failed read or no Supabase at all all mean "hidden".
 */
const getPriceSetting = cache(async (): Promise<PriceSetting> => {
  const fallback: PriceSetting = { amount: PRICE_PER_BAG_TZS, showPrices: false };
  try {
    const supabase = createPublicClient();
    if (!supabase) return fallback;
    const { data } = await supabase
      .from("site_settings")
      .select("value")
      .eq("key", "cement_price_tzs")
      .maybeSingle();
    const value = (data?.value ?? null) as {
      amount?: number;
      show_prices?: boolean;
    } | null;
    const amount = Number(value?.amount);
    return {
      amount: Number.isFinite(amount) && amount > 0 ? amount : PRICE_PER_BAG_TZS,
      showPrices: value?.show_prices === true,
    };
  } catch {
    return fallback;
  }
});

/** Live fallback bag price (admin-editable). Deduplicated per render. */
export const getBagPriceTzs = cache(
  async (): Promise<number> => (await getPriceSetting()).amount
);

/** Whether the public site shows prices at all. */
export const getPricesVisible = cache(
  async (): Promise<boolean> => (await getPriceSetting()).showPrices
);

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

/**
 * What public pages should render: the per-product prices when staff have
 * prices switched on, or null when they are hidden. Every public surface reads
 * this, never `getProductPricesTzs()` directly, so one switch hides them all.
 */
export const getPublicPrices = cache(
  async (): Promise<ProductPrices | null> =>
    (await getPricesVisible()) ? getProductPricesTzs() : null
);
