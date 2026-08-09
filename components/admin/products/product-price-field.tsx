"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { updateProductPrice } from "@/lib/admin/pricing-actions";
import { formatTzs } from "@/lib/cart/pricing";

/**
 * Per-product bag price. An empty field clears the product's own price and
 * falls it back to the site-wide default shown in the Bag price card.
 */
export function ProductPriceField({
  productId,
  name,
  price,
  fallbackPrice,
}: {
  productId: string;
  name: string;
  price: number | null;
  fallbackPrice: number;
}) {
  const [value, setValue] = useState(price === null ? "" : String(price));
  const [saved, setSaved] = useState(price);
  const [pending, startTransition] = useTransition();

  const trimmed = value.trim();
  const parsed = trimmed === "" ? null : Math.round(Number(trimmed));
  const valid = parsed === null || (Number.isFinite(parsed) && parsed > 0);
  const changed = valid && parsed !== saved;

  const save = () => {
    startTransition(async () => {
      const result = await updateProductPrice(productId, parsed);
      if (result.ok) {
        setSaved(parsed);
        toast.success(`${name} price updated`, {
          description:
            parsed === null
              ? `Now using the default ${formatTzs(fallbackPrice)} per bag.`
              : `Now ${formatTzs(parsed)} per 50 kg bag.`,
        });
      } else {
        toast.error("Could not update price", { description: result.error });
      }
    });
  };

  const inputId = `price-${productId}`;

  return (
    <form
      onSubmit={(event) => {
        event.preventDefault();
        if (changed && !pending) save();
      }}
      className="space-y-1.5"
    >
      <Label htmlFor={inputId} className="text-xs text-muted-foreground">
        Price per bag (TZS)
      </Label>
      <div className="flex items-center gap-2">
        <Input
          id={inputId}
          type="number"
          inputMode="numeric"
          min={500}
          max={1000000}
          step={100}
          value={value}
          placeholder={String(fallbackPrice)}
          onChange={(event) => setValue(event.target.value)}
          className="h-10 flex-1 tabular-nums"
        />
        <Button
          type="submit"
          size="sm"
          disabled={!changed || pending}
          className="h-10 shrink-0 rounded-full bg-camel-green-700 px-4 text-xs font-bold text-white hover:bg-camel-green-800"
        >
          {pending ? "Saving" : "Save"}
        </Button>
      </div>
      {saved === null ? (
        <p className="text-[11px] text-muted-foreground">
          Using the default price.
        </p>
      ) : null}
    </form>
  );
}
