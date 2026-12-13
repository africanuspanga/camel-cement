import Link from "next/link";
import { ProductBagImage } from "@/components/site/product-bag-image";
import { Button } from "@/components/ui/button";
import { AddToCartButton } from "@/components/cart/add-to-cart";
import { formatTzs } from "@/lib/cart/pricing";
import type { Product } from "@/lib/products";
import { ArrowRightIcon, CalculatorIcon } from "lucide-react";

/**
 * "ORDINARY PORTLAND CEMENT" → "Ordinary Portland cement". Display only.
 * Portland is a place name (the stone it resembles), so it keeps its capital.
 */
function sentenceCase(value: string) {
  const lower = value.toLowerCase().replace(/\bportland\b/g, "Portland");
  return lower.charAt(0).toUpperCase() + lower.slice(1);
}

/** "Road stabilisation, paving…" → "road stabilisation, paving…", to follow "Best for". */
function lowerFirst(value: string) {
  return value.charAt(0).toLowerCase() + value.slice(1);
}

export function ProductCard({
  product,
  priority = false,
  priceTzs,
  headingLevel = "h3",
}: {
  product: Product;
  priority?: boolean;
  /** Omit (or pass null) while prices are switched off in the admin. */
  priceTzs?: number | null;
  /** "h2" where the grid sits straight under the page h1 (e.g. /products). */
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-lg border border-concrete-200 bg-white shadow-card transition-shadow duration-200 hover:shadow-raised">
      {/* The bag sits in its own colour, taken from the artwork. This replaces
          the identity strip that used to run along the top of the card: seven
          products now read as seven products rather than seven white boxes
          separated by a hairline. A flat tint, not a gradient: a pastel wash
          fading to white is the look every generated landing page has. */}
      <div
        className="flex flex-col px-6 pb-6 pt-4"
        style={{
          backgroundColor: `color-mix(in oklab, ${product.color} 9%, white)`,
        }}
      >
        {/* Strength class, set large. It is the first thing an engineer or a
            fundi looks for, and the one thing that should be readable from
            across a room. It sits in its own row rather than floating over the
            stage, so it cannot collide with the bag at narrow column widths. */}
        <span
          aria-hidden="true"
          className="self-end text-2xl font-extrabold tabular-nums leading-none tracking-tight"
          style={{ color: product.color }}
        >
          {product.grade}
        </span>
        <div className="flex justify-center">
          <ProductBagImage
            product={product}
            width={280}
            height={280}
            priority={priority}
            className="h-40 w-auto object-contain drop-shadow-[0_16px_18px_rgba(20,31,23,0.18)] md:h-48"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="text-sm font-medium text-concrete-600">
          {sentenceCase(product.eyebrow)}
        </p>
        <Heading className="text-h3 text-concrete-950">
          <Link
            href={`/products/${product.slug}`}
            className="after:absolute after:inset-0"
          >
            {product.friendlyName}
          </Link>
        </Heading>
        <p className="text-sm leading-relaxed text-concrete-800">
          {product.description}
        </p>

        {/* The full application line, run in after a green label. Chips with
            a "+3 more" overflow pill hid most of it, and long applications
            (Ngamia's) broke out of the pill shape. */}
        <p className="text-sm leading-relaxed text-concrete-700">
          <span className="font-semibold text-camel-green-700">Best for</span>{" "}
          {lowerFirst(product.bestFor)}
        </p>

        <div className="relative z-10 mt-auto space-y-3.5 border-t border-concrete-100 pt-4">
          {/* Prices are switched off in the admin while cement prices move
              daily; the card then goes straight to the action. */}
          {priceTzs != null ? (
            <p className="text-xl font-bold tabular-nums leading-none text-concrete-950">
              {formatTzs(priceTzs)}
              <span className="ml-1.5 text-xs font-medium text-concrete-600">
                per {product.bagSize}
              </span>
            </p>
          ) : null}
          {/* One primary action. "View Details" and "Calculate" step back to
              text links — two competing pills is what made the card read as a
              template rather than a shopfront. The links carry py-2.5 with a
              matching negative margin: ~41px tap targets, unchanged layout. */}
          <AddToCartButton slug={product.slug} size="sm" className="h-11 w-full" />
          <div className="flex items-center justify-between gap-3">
            <Button
              asChild
              variant="link"
              className="-my-2.5 h-auto p-0 py-2.5 text-sm font-bold text-camel-green-700 hover:text-camel-green-800"
            >
              <Link href={`/products/${product.slug}`}>
                View Details
                <ArrowRightIcon
                  aria-hidden="true"
                  className="transition-transform duration-[140ms] group-hover:translate-x-0.5"
                />
              </Link>
            </Button>
            <Link
              href={`/calculator?product=${product.slug}`}
              className="-my-2.5 inline-flex items-center gap-1.5 py-2.5 text-sm font-semibold text-concrete-700 transition-colors hover:text-camel-black"
            >
              <CalculatorIcon className="size-4" aria-hidden="true" />
              Calculate
            </Link>
          </div>
        </div>
      </div>
    </article>
  );
}
