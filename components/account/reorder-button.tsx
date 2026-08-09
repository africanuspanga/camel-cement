"use client";

import * as React from "react";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { useCart, type CartItem } from "@/lib/cart/cart-context";
import { RotateCcwIcon } from "lucide-react";

/**
 * Loads a past order back into the cart in one tap, then sends the customer
 * straight to the cart to adjust quantities and submit again.
 */
export function ReorderButton({
  items,
  reference,
}: {
  items: CartItem[];
  reference: string;
}) {
  const { replaceAll } = useCart();
  const router = useRouter();
  const [pending, setPending] = React.useState(false);

  const reorder = () => {
    if (items.length === 0) return;
    setPending(true);
    replaceAll(items);
    toast.success(`Order ${reference} loaded into your cart`, {
      description: "Adjust the quantities before you submit.",
    });
    router.push("/cart");
  };

  return (
    <Button
      type="button"
      onClick={reorder}
      disabled={pending || items.length === 0}
      className="h-11 rounded-full bg-camel-green-700 px-5 font-bold text-white hover:bg-camel-green-800"
    >
      <RotateCcwIcon aria-hidden="true" />
      {pending ? "Loading..." : "Reorder"}
    </Button>
  );
}
