"use client";

import * as React from "react";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import {
  FieldLabel,
  fieldInputClass,
  fieldSelectTriggerClass,
  fieldTextareaClass,
} from "@/components/forms/field";
import { saveCustomerProfile } from "@/lib/account/actions";
import { regions } from "@/lib/site";

export interface CustomerDetails {
  fullName: string;
  company: string;
  phone: string;
  fulfilment: "delivery" | "collection";
  region: string;
  district: string;
  siteAddress: string;
}

/**
 * The customer's default order details. Saved once here, then prefilled on
 * every future order so repeat buyers never retype them.
 */
export function AccountDetailsForm({ initial }: { initial: CustomerDetails }) {
  const [form, setForm] = React.useState<CustomerDetails>(initial);
  const [pending, startTransition] = React.useTransition();

  const update = <K extends keyof CustomerDetails>(
    key: K,
    value: CustomerDetails[K]
  ) => setForm((current) => ({ ...current, [key]: value }));

  const submit = (event: React.FormEvent) => {
    event.preventDefault();
    startTransition(async () => {
      const result = await saveCustomerProfile(form);
      if (result.ok) {
        toast.success("Details saved", {
          description: "We will use these on your next order.",
        });
      } else {
        toast.error("Could not save", { description: result.error });
      }
    });
  };

  return (
    <form onSubmit={submit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <div className="space-y-1.5">
          <FieldLabel htmlFor="acc-name" required>
            Full name
          </FieldLabel>
          <Input
            id="acc-name"
            required
            autoComplete="name"
            value={form.fullName}
            onChange={(e) => update("fullName", e.target.value)}
            className={fieldInputClass}
          />
        </div>
        <div className="space-y-1.5">
          <FieldLabel htmlFor="acc-company">Company</FieldLabel>
          <Input
            id="acc-company"
            autoComplete="organization"
            value={form.company}
            onChange={(e) => update("company", e.target.value)}
            className={fieldInputClass}
          />
        </div>
        <div className="space-y-1.5">
          <FieldLabel htmlFor="acc-phone" required>
            Phone
          </FieldLabel>
          <Input
            id="acc-phone"
            required
            inputMode="tel"
            autoComplete="tel"
            value={form.phone}
            onChange={(e) => update("phone", e.target.value)}
            className={fieldInputClass}
          />
        </div>
        <div className="space-y-1.5">
          <FieldLabel htmlFor="acc-fulfilment">Usual fulfilment</FieldLabel>
          <Select
            value={form.fulfilment}
            onValueChange={(value) =>
              update("fulfilment", value as CustomerDetails["fulfilment"])
            }
          >
            <SelectTrigger id="acc-fulfilment" className={fieldSelectTriggerClass}>
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="delivery">Delivery</SelectItem>
              <SelectItem value="collection">Collection</SelectItem>
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <FieldLabel htmlFor="acc-region">Region</FieldLabel>
          <Select
            value={form.region}
            onValueChange={(value) => update("region", value)}
          >
            <SelectTrigger id="acc-region" className={fieldSelectTriggerClass}>
              <SelectValue placeholder="Select region" />
            </SelectTrigger>
            <SelectContent>
              {regions.map((region) => (
                <SelectItem key={region} value={region}>
                  {region}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>
        <div className="space-y-1.5">
          <FieldLabel htmlFor="acc-district">District</FieldLabel>
          <Input
            id="acc-district"
            value={form.district}
            onChange={(e) => update("district", e.target.value)}
            className={fieldInputClass}
          />
        </div>
      </div>

      <div className="space-y-1.5">
        <FieldLabel htmlFor="acc-address">Usual delivery address</FieldLabel>
        <Textarea
          id="acc-address"
          value={form.siteAddress}
          onChange={(e) => update("siteAddress", e.target.value)}
          className={fieldTextareaClass}
        />
      </div>

      <Button
        type="submit"
        disabled={pending}
        className="h-12 rounded-full bg-camel-green-700 px-7 font-bold text-white hover:bg-camel-green-800"
      >
        {pending ? "Saving..." : "Save my details"}
      </Button>
    </form>
  );
}
