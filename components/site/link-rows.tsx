import Link from "next/link";
import { ArrowRightIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export interface LinkRowItem {
  title: string;
  href: string;
  body?: string;
  /** Action label under the body, e.g. "Explore Products". */
  cta?: string;
}

/**
 * Navigation counterpart to `FeatureRows`: a list of places to go, set as an
 * index rather than a grid of boxes.
 *
 * It replaces the last two places the site still used the retired card
 * ("white box, pale rounded-square icon chip, bold title, grey paragraph") —
 * the Resources hub and a product's next steps. Each row is the whole link,
 * ruled with a grey hairline where `FeatureRows` uses green, so a list you
 * can click never looks like a list you only read.
 */
export function LinkRows({
  items,
  columns = 3,
  className,
}: {
  items: LinkRowItem[];
  columns?: 2 | 3 | 5;
  className?: string;
}) {
  return (
    <ul
      className={cn(
        "grid gap-x-8",
        columns === 2 && "sm:grid-cols-2",
        columns === 3 && "sm:grid-cols-2 lg:grid-cols-3",
        columns === 5 && "sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5",
        className
      )}
    >
      {items.map((item) => (
        <li key={item.title} className="border-t border-concrete-200">
          <Link
            href={item.href}
            className="group flex h-full flex-col gap-2 py-5 outline-none focus-visible:ring-2 focus-visible:ring-camel-black focus-visible:ring-offset-4"
          >
            <span className="flex items-start justify-between gap-4">
              <span className="text-lg font-bold text-balance text-concrete-950 decoration-camel-yellow-500 decoration-2 underline-offset-[6px] group-hover:underline">
                {item.title}
              </span>
              {item.cta ? null : (
                <ArrowRightIcon
                  aria-hidden="true"
                  className="mt-1 size-5 shrink-0 text-concrete-500 transition-[color,transform] duration-150 group-hover:translate-x-0.5 group-hover:text-camel-black"
                />
              )}
            </span>
            {item.body ? (
              <span className="text-[15px] leading-relaxed text-concrete-700">
                {item.body}
              </span>
            ) : null}
            {item.cta ? (
              <span className="mt-auto flex items-center gap-1.5 pt-1 text-sm font-bold text-camel-black">
                {item.cta}
                <ArrowRightIcon
                  aria-hidden="true"
                  className="size-4 transition-transform duration-150 group-hover:translate-x-0.5"
                />
              </span>
            ) : null}
          </Link>
        </li>
      ))}
    </ul>
  );
}
