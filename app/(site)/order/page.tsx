import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Section, Eyebrow } from "@/components/site/section";
import { OrderForm } from "@/components/forms/order-form";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = pageMetadata({
  title: "Order Camel Cement | Prepare Your Cement Order",
  description:
    "Select Camel Cement products and quantities, provide the delivery or collection details and submit the order for price and availability confirmation.",
  path: "/order",
});

/** Signed-in customers get their saved defaults prefilled server-side. */
async function getSavedDetails() {
  const supabase = await createClient();
  if (!supabase) return null;

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) return null;

  const { data } = await supabase
    .from("customer_profiles")
    .select(
      "full_name, company, phone, email, default_fulfilment, default_region, default_district, default_site_address"
    )
    .eq("id", user.id)
    .maybeSingle();
  if (!data) return null;

  return {
    fullName: data.full_name ?? "",
    company: data.company ?? "",
    phone: data.phone ?? "",
    email: data.email ?? user.email ?? "",
    fulfilment:
      data.default_fulfilment === "collection"
        ? ("collection" as const)
        : ("delivery" as const),
    region: data.default_region ?? "",
    district: data.default_district ?? "",
    siteAddress: data.default_site_address ?? "",
  };
}

export default async function OrderPage() {
  const savedDetails = await getSavedDetails();

  return (
    <>
      <Section surface="deep" className="py-14 md:py-20">
        <div className="container-site">
          <Eyebrow onDark>ORDER CEMENT</Eyebrow>
          <h1 className="mt-4 max-w-3xl text-h1 text-balance text-white">
            Prepare Your Cement Order
          </h1>
          <p className="mt-5 max-w-2xl text-lead text-white/76">
            Select products and quantities, provide the delivery or collection
            details and submit the order for price and availability
            confirmation.
          </p>
        </div>
      </Section>

      <Section surface="canvas">
        <div className="container-site">
          <OrderForm savedDetails={savedDetails} />
        </div>
      </Section>
    </>
  );
}
