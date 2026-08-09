"use server";

import { z } from "zod";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";
import { createClient } from "@/lib/supabase/server";
import { regions } from "@/lib/site";

const profileSchema = z.object({
  fullName: z.string().trim().min(2, "Enter your full name").max(120),
  company: z.string().trim().max(120).optional().or(z.literal("")),
  phone: z
    .string()
    .trim()
    .min(7, "Enter a valid phone number")
    .max(30, "Enter a valid phone number"),
  fulfilment: z.enum(["delivery", "collection"]),
  region: z.string().trim().max(60).optional().or(z.literal("")),
  district: z.string().trim().max(60).optional().or(z.literal("")),
  siteAddress: z.string().trim().max(300).optional().or(z.literal("")),
});

export type CustomerProfileInput = z.infer<typeof profileSchema>;

const blank = (value: string | undefined) =>
  value && value.length > 0 ? value : null;

/** Saves the signed-in customer's default order details. */
export async function saveCustomerProfile(
  input: CustomerProfileInput
): Promise<{ ok: boolean; error?: string }> {
  const parsed = profileSchema.safeParse(input);
  if (!parsed.success) {
    return {
      ok: false,
      error: parsed.error.issues[0]?.message ?? "Please check your details.",
    };
  }

  const data = parsed.data;
  if (data.region && !regions.includes(data.region)) {
    return { ok: false, error: "Select a valid region." };
  }

  const supabase = await createClient();
  if (!supabase) return { ok: false, error: "Accounts are not available yet." };

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return { ok: false, error: "You are signed out. Sign in again." };

  const { error } = await supabase.from("customer_profiles").upsert({
    id: user.id,
    email: user.email ?? null,
    full_name: data.fullName,
    company: blank(data.company),
    phone: data.phone,
    default_fulfilment: data.fulfilment,
    default_region: blank(data.region),
    default_district: blank(data.district),
    default_site_address: blank(data.siteAddress),
  });

  if (error) {
    console.error("saveCustomerProfile:", error.message);
    return { ok: false, error: "Could not save your details. Please try again." };
  }

  revalidatePath("/account");
  return { ok: true };
}

/** Ends the customer session and returns to the account page. */
export async function signOutCustomer(): Promise<void> {
  const supabase = await createClient();
  if (supabase) await supabase.auth.signOut();
  redirect("/account");
}
