import type { Metadata } from "next";
import { pageMetadata } from "@/lib/metadata";
import { Section, Eyebrow } from "@/components/site/section";
import { CartView } from "@/components/cart/cart-view";
import { getPublicPrices } from "@/lib/cart/pricing-server";
import { formatTzs } from "@/lib/cart/pricing";

export const metadata: Metadata = pageMetadata({
  title: "Your Cart | Camel Cement",
  description:
    "Review your Camel Cement order — bag quantities, estimated weight and subtotal — then submit it as an order request to our sales team.",
  path: "/cart",
  noIndex: true,
});

// Prerendered and served from the CDN; admin edits refresh it immediately
// (lib/admin/revalidate.ts). The 5-minute window is only a safety net.
export const revalidate = 300;

export default async function CartPage() {
  // Null while prices are switched off in Admin → Products.
  const prices = await getPublicPrices();
  const fromPrice = prices ? Math.min(...Object.values(prices)) : null;

  return (
    <>
      {/* Hero */}
      <Section surface="canvas" className="py-10 md:py-14 lg:py-16">
        <div className="container-site space-y-4">
          <div className="flex items-center gap-2.5">
            <span
              aria-hidden="true"
              className="h-1 w-8 rounded-full bg-camel-yellow-500"
            />
            <Eyebrow>Your Cart</Eyebrow>
          </div>
          <h1 className="text-h1 text-balance text-concrete-950">
            Your Cement Order
          </h1>
          <p className="max-w-2xl text-lead text-concrete-800">
            {fromPrice != null ? (
              <>
                Every Camel Cement grade is supplied in 50 kg bags, from{" "}
                <span className="font-bold tabular-nums text-concrete-950">
                  {formatTzs(fromPrice)}
                </span>{" "}
                per bag. Adjust your quantities below, then send us your order.
              </>
            ) : (
              <>
                Every Camel Cement grade is supplied in 50 kg bags. Adjust
                your quantities below, then send us your order and our sales
                team will confirm the price.
              </>
            )}
          </p>
        </div>
      </Section>

      <CartView prices={prices} />
    </>
  );
}
