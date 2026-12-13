"use client";

import { useState, useTransition } from "react";
import { toast } from "sonner";
import { EyeIcon, EyeOffIcon } from "lucide-react";
import { Switch } from "@/components/ui/switch";
import { Label } from "@/components/ui/label";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { setPricesVisible } from "@/lib/admin/pricing-actions";

/**
 * The one switch that shows or hides every price on the public website.
 * Hidden is the default: cement prices in Tanzania move daily, so the site
 * takes orders without prices and the sales team quotes each one.
 */
export function PriceVisibilityCard({ visible }: { visible: boolean }) {
  const [checked, setChecked] = useState(visible);
  const [pending, startTransition] = useTransition();

  const toggle = (next: boolean) => {
    setChecked(next);
    startTransition(async () => {
      const result = await setPricesVisible(next);
      if (result.ok) {
        toast.success(next ? "Prices are now shown" : "Prices are now hidden", {
          description: next
            ? "Product cards, product pages and the cart show prices again."
            : "Customers can still add bags to the cart and send orders.",
        });
      } else {
        setChecked(!next);
        toast.error("Could not change the setting", {
          description: result.error,
        });
      }
    });
  };

  const Icon = checked ? EyeIcon : EyeOffIcon;

  return (
    <Card>
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <Icon className="size-5 text-camel-black" aria-hidden="true" />
          Prices on the website
        </CardTitle>
        <CardDescription>
          {checked
            ? "Prices are shown on product cards, product pages and the cart."
            : "Prices are hidden. Customers can still add bags to the cart and send an order request; the sales team confirms the price."}
        </CardDescription>
      </CardHeader>
      <CardContent>
        <div className="flex items-center gap-3">
          <Switch
            id="show-prices"
            checked={checked}
            disabled={pending}
            onCheckedChange={toggle}
          />
          <Label htmlFor="show-prices" className="text-sm font-semibold">
            Show prices to customers
          </Label>
        </div>
      </CardContent>
    </Card>
  );
}
