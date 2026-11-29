import Link from "next/link";
import { ProductBagImage } from "@/components/site/product-bag-image";
import { Button } from "@/components/ui/button";
import { AddToCartButton } from "@/components/cart/add-to-cart";
import { PRICE_PER_BAG_TZS, formatTzs } from "@/lib/cart/pricing";
import type { Product } from "@/lib/products";
import { ArrowRightIcon, CalculatorIcon } from "lucide-react";

/**
 * `bestFor` is authored as a sentence ("Columns, walls, paving slabs and
 * plastering"). Buyers scan for the one application that matches their job, so
 * the card breaks it into chips rather than making them read a line of prose.
 */
function applicationChips(bestFor: string, limit = 3) {
  const parts = bestFor
    .replace(/\.$/, "")
    .split(/,\s*|\s+and\s+/)
    .map((part) => part.trim())
    .filter(Boolean);
  return { shown: parts.slice(0, limit), extra: Math.max(0, parts.length - limit) };
}

export function ProductCard({
  product,
  priority = false,
  priceTzs = PRICE_PER_BAG_TZS,
  headingLevel = "h3",
}: {
  product: Product;
  priority?: boolean;
  priceTzs?: number;
  /** "h2" where the grid sits straight under the page h1 (e.g. /products). */
  headingLevel?: "h2" | "h3";
}) {
  const Heading = headingLevel;
  const { shown, extra } = applicationChips(product.bestFor);

  return (
    <article className="group relative flex flex-col overflow-hidden rounded-lg border border-concrete-200 bg-white shadow-card transition-all duration-[220ms] hover:-translate-y-[3px] hover:shadow-raised">
      {/* The bag sits in its own colour, taken from the artwork. This replaces
          the identity strip that used to run along the top of the card: seven
          products now read as seven products rather than seven white boxes
          separated by a hairline. */}
      <div
        className="flex flex-col px-6 pb-6 pt-4"
        style={{
          background: `linear-gradient(155deg, color-mix(in oklab, ${product.color} 16%, white), color-mix(in oklab, ${product.color} 4%, white))`,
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
            className="h-40 w-auto object-contain drop-shadow-[0_16px_18px_rgba(20,31,23,0.18)] transition-transform duration-[220ms] group-hover:scale-[1.03] md:h-48"
          />
        </div>
      </div>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <p className="text-[0.6875rem] font-bold uppercase tracking-[0.09em] text-concrete-600">
          {product.eyebrow}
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

        <ul className="flex flex-wrap gap-1.5" aria-label="Best for">
          {shown.map((use) => (
            <li
              key={use}
              className="rounded-full bg-camel-green-50 px-2.5 py-1 text-xs font-semibold capitalize text-camel-green-700"
            >
              {use}
            </li>
          ))}
          {extra > 0 ? (
            <li className="rounded-full bg-concrete-100 px-2.5 py-1 text-xs font-semibold text-concrete-700">
              +{extra} more
            </li>
          ) : null}
        </ul>

        <div className="relative z-10 mt-auto space-y-3.5 border-t border-concrete-100 pt-4">
          <div className="flex items-end justify-between gap-3">
            <p className="text-xl font-extrabold tabular-nums leading-none text-concrete-950">
              {formatTzs(priceTzs)}
              <span className="ml-1.5 text-xs font-medium text-concrete-600">
                per {product.bagSize}
              </span>
            </p>
          </div>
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
