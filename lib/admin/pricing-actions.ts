"use server";

import { z } from "zod";
import { revalidatePricedPages } from "@/lib/admin/revalidate";
import { PRICE_PER_BAG_TZS } from "@/lib/cart/pricing";
import {
  requireStaff,
  writeAudit,
  type StaffContext,
} from "@/lib/admin/staff";

const priceSchema = z
  .number()
  .int("Price must be a whole number")
  .min(500, "Price looks too low")
  .max(1_000_000, "Price looks too high");

type StaffClient = StaffContext["supabase"];

/**
 * The stored `cement_price_tzs` value. It holds both the fallback price and
 * the `show_prices` switch, so each write spreads this first to keep the other.
 */
async function readPriceSetting(
  supabase: StaffClient
): Promise<Record<string, unknown>> {
  const { data } = await supabase
    .from("site_settings")
    .select("value")
    .eq("key", "cement_price_tzs")
    .maybeSingle();
  const value = data?.value;
  return value && typeof value === "object" && !Array.isArray(value)
    ? (value as Record<string, unknown>)
    : {};
}

/**
 * Shows or hides every price on the public site. Hidden, customers still add
 * bags to the cart and send order requests; the sales team quotes the price.
 */
export async function setPricesVisible(
  visible: boolean
): Promise<{ ok: boolean; error?: string }> {
  const guard = await requireStaff();
  if (!guard.ok) return { ok: false, error: guard.error };

  const { supabase, userId } = guard.ctx;
  const current = await readPriceSetting(supabase);
  const { error } = await supabase.from("site_settings").upsert({
    key: "cement_price_tzs",
    value: {
      amount: PRICE_PER_BAG_TZS,
      currency: "TZS",
      per: "50 kg bag",
      ...current,
      show_prices: visible,
    },
    description: "Retail price per 50 kg bag used by the online cart",
    updated_by: userId,
  });
  if (error) {
    console.error("setPricesVisible:", error.message);
    return { ok: false, error: "Could not save the setting. Please try again." };
  }

  await writeAudit(
    guard.ctx,
    visible ? "pricing.shown" : "pricing.hidden",
    "site_setting",
    "cement_price_tzs",
    { show_prices: visible }
  );

  revalidatePricedPages();
  return { ok: true };
}

/**
 * Sets the retail bag price for a single product. Pass null to clear it and
 * fall the product back to the site-wide default price.
 */
export async function updateProductPrice(
  productId: string,
  amount: number | null
): Promise<{ ok: boolean; error?: string }> {
  const guard = await requireStaff();
  if (!guard.ok) return { ok: false, error: guard.error };

  let value: number | null = null;
  if (amount !== null) {
    const parsed = priceSchema.safeParse(amount);
    if (!parsed.success) {
      return {
        ok: false,
        error: parsed.error.issues[0]?.message ?? "Invalid price",
      };
    }
    value = parsed.data;
  }

  const { supabase, userId } = guard.ctx;
  const { error } = await supabase
    .from("products")
    .update({ price_tzs: value })
    .eq("id", productId);

  if (error) {
    console.error("updateProductPrice:", error.message);
    return { ok: false, error: "Could not save the price. Please try again." };
  }

  await writeAudit(guard.ctx, "pricing.product_updated", "product", productId, {
    price_tzs: value,
    updated_by: userId,
  });

  revalidatePricedPages();
  return { ok: true };
}

/** Updates the fallback bag price used by any product without its own price. */
export async function updateBagPrice(
  amount: number
): Promise<{ ok: boolean; error?: string }> {
  const guard = await requireStaff();
  if (!guard.ok) return { ok: false, error: guard.error };

  const parsed = priceSchema.safeParse(amount);
  if (!parsed.success) {
    return { ok: false, error: parsed.error.issues[0]?.message ?? "Invalid price" };
  }

  const { supabase, userId } = guard.ctx;
  const current = await readPriceSetting(supabase);
  const { error } = await supabase.from("site_settings").upsert({
    key: "cement_price_tzs",
    value: { ...current, amount: parsed.data, currency: "TZS", per: "50 kg bag" },
    description: "Retail price per 50 kg bag used by the online cart",
    updated_by: userId,
  });
  if (error) {
    console.error("updateBagPrice:", error.message);
    return { ok: false, error: "Could not save the price. Please try again." };
  }

  await writeAudit(guard.ctx, "pricing.updated", "site_setting", "cement_price_tzs", {
    amount: parsed.data,
  });

  revalidatePricedPages();

  return { ok: true };
}
