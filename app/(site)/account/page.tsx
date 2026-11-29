import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";
import { Section, SectionHeading, Eyebrow } from "@/components/site/section";
import { SignInCard } from "@/components/account/sign-in-card";
import {
  AccountDetailsForm,
  type CustomerDetails,
} from "@/components/account/account-details-form";
import { ReorderButton } from "@/components/account/reorder-button";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { createClient } from "@/lib/supabase/server";
import { signOutCustomer } from "@/lib/account/actions";
import { formatBagsWeight } from "@/lib/cart/pricing";
import {
  ArrowRightIcon,
  ClipboardListIcon,
  LogOutIcon,
  PackageIcon,
} from "lucide-react";

export const metadata: Metadata = pageMetadata({
  title: "My Account | Camel Cement",
  description:
    "Save your delivery details, review past Camel Cement orders and reorder in one tap.",
  path: "/account",
  noIndex: true,
});

export const dynamic = "force-dynamic";

interface OrderRow {
  id: string;
  reference: string;
  status: string;
  total_bags: number;
  created_at: string;
  order_items: { product_slug: string; product_name: string; quantity_bags: number }[];
}

function formatDate(value: string): string {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return "";
  return date.toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

function statusLabel(status: string): string {
  return status.replace(/_/g, " ").replace(/\b\w/g, (c) => c.toUpperCase());
}

export default async function AccountPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const { error } = await searchParams;
  const supabase = await createClient();

  const {
    data: { user },
  } = (await supabase?.auth.getUser()) ?? { data: { user: null } };

  /* ── Signed out ── */
  if (!user || !supabase) {
    return (
      <>
        <Section surface="canvas" className="border-b border-concrete-200">
          <div className="container-site max-w-3xl space-y-5">
            <Eyebrow>MY ACCOUNT</Eyebrow>
            <h1 className="text-h1 text-balance text-concrete-950">
              Order Faster, Every Time
            </h1>
            <p className="text-lead text-concrete-800">
              Save your delivery details once, then reorder any past order in a
              single tap. No password needed.
            </p>
          </div>
        </Section>

        <Section surface="white">
          <div className="container-site max-w-lg">
            {error ? (
              <p
                role="alert"
                className="mb-5 rounded-xl border border-amber-300 bg-amber-50 px-4 py-3 text-sm font-semibold text-amber-900"
              >
                {error === "link"
                  ? "That sign-in link has expired or was already used. Request a new one below."
                  : "Accounts are unavailable right now. Please try again shortly."}
              </p>
            ) : null}
            <SignInCard />
          </div>
        </Section>
      </>
    );
  }

  /* ── Signed in ── */
  const { data: profile } = await supabase
    .from("customer_profiles")
    .select(
      "full_name, company, phone, default_fulfilment, default_region, default_district, default_site_address"
    )
    .eq("id", user.id)
    .maybeSingle();

  const { data: orderRows } = await supabase
    .from("orders")
    .select(
      "id, reference, status, total_bags, created_at, order_items (product_slug, product_name, quantity_bags)"
    )
    .eq("customer_id", user.id)
    .order("created_at", { ascending: false })
    .limit(20);

  const orders = (orderRows ?? []) as unknown as OrderRow[];

  const initial: CustomerDetails = {
    fullName: profile?.full_name ?? "",
    company: profile?.company ?? "",
    phone: profile?.phone ?? "",
    fulfilment:
      profile?.default_fulfilment === "collection" ? "collection" : "delivery",
    region: profile?.default_region ?? "",
    district: profile?.default_district ?? "",
    siteAddress: profile?.default_site_address ?? "",
  };

  return (
    <>
      <Section surface="canvas" className="border-b border-concrete-200">
        <div className="container-site">
          <div className="flex flex-wrap items-end justify-between gap-5">
            <div className="max-w-2xl space-y-4">
              <Eyebrow>MY ACCOUNT</Eyebrow>
              <h1 className="text-h1 text-balance text-concrete-950">
                {initial.fullName
                  ? `Welcome back, ${initial.fullName.split(" ")[0]}`
                  : "Welcome back"}
              </h1>
              <p className="text-lead text-concrete-800">
                Signed in as{" "}
                <span className="font-bold text-concrete-950">
                  {user.email}
                </span>
              </p>
            </div>
            <form action={signOutCustomer}>
              <Button
                type="submit"
                variant="outline"
                className="h-11 rounded-full border-concrete-300 font-bold text-concrete-800"
              >
                <LogOutIcon aria-hidden="true" />
                Sign out
              </Button>
            </form>
          </div>
        </div>
      </Section>

      {/* Saved details */}
      <Section surface="white">
        <div className="container-site grid items-start gap-10 lg:grid-cols-[340px_minmax(0,1fr)] lg:gap-14">
          <SectionHeading
            eyebrow="Your Details"
            heading="Saved for Your Next Order"
            body="We prefill these on the order form so you never type them twice. Update them any time."
          />
          <AccountDetailsForm initial={initial} />
        </div>
      </Section>

      {/* Order history */}
      <Section surface="canvas">
        <div className="container-site space-y-8">
          <SectionHeading
            eyebrow="Order History"
            heading="Your Past Orders"
            body="Tap Reorder to load any previous order back into your cart."
          />

          {orders.length === 0 ? (
            <div className="flex flex-col items-center gap-4 rounded-2xl border border-dashed border-concrete-300 bg-white px-8 py-16 text-center">
              <div className="flex size-14 items-center justify-center rounded-full bg-camel-green-50 text-camel-green-700">
                <ClipboardListIcon className="size-6" aria-hidden="true" />
              </div>
              <p className="max-w-md text-balance font-bold text-concrete-950">
                You have no orders yet. Orders you submit while signed in will
                appear here, ready to reorder.
              </p>
              <Button
                asChild
                className="h-12 rounded-full bg-camel-black px-6 font-bold text-white hover:bg-concrete-800"
              >
                <Link href="/products">
                  Browse Products
                  <ArrowRightIcon aria-hidden="true" />
                </Link>
              </Button>
            </div>
          ) : (
            <ul className="space-y-4">
              {orders.map((order) => (
                <li
                  key={order.id}
                  className="rounded-lg border border-concrete-200 bg-white p-6 shadow-[0_1px_2px_rgba(20,31,23,0.05)]"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div className="min-w-0 space-y-2">
                      <div className="flex flex-wrap items-center gap-2.5">
                        <p className="font-mono text-sm font-bold text-concrete-950">
                          {order.reference}
                        </p>
                        <Badge className="h-6 border-camel-yellow-200 bg-camel-yellow-50 px-2.5 font-bold text-camel-black">
                          {statusLabel(order.status)}
                        </Badge>
                      </div>
                      <p className="text-sm text-concrete-600">
                        {formatDate(order.created_at)} ·{" "}
                        {order.total_bags.toLocaleString("en-US")} bags ·{" "}
                        {formatBagsWeight(order.total_bags)}
                      </p>
                      <ul className="space-y-1 pt-1">
                        {order.order_items?.map((item) => (
                          <li
                            key={`${order.id}-${item.product_slug}`}
                            className="flex items-center gap-2 text-sm text-concrete-800"
                          >
                            <PackageIcon
                              className="size-3.5 shrink-0 text-camel-black"
                              aria-hidden="true"
                            />
                            {item.product_name} ·{" "}
                            <span className="tabular-nums">
                              {item.quantity_bags} bags
                            </span>
                          </li>
                        ))}
                      </ul>
                    </div>
                    <ReorderButton
                      reference={order.reference}
                      items={(order.order_items ?? []).map((item) => ({
                        slug: item.product_slug,
                        qty: item.quantity_bags,
                      }))}
                    />
                  </div>
                </li>
              ))}
            </ul>
          )}
        </div>
      </Section>
    </>
  );
}
