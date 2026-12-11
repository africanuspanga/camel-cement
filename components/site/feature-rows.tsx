import { cn } from "@/lib/utils";

export interface FeatureRowItem {
  title: string;
  body: string;
}

/**
 * Editorial replacement for the bordered "icon chip in a rounded square, bold
 * title, grey paragraph" card that this site used in nineteen places.
 *
 * Two problems with that card. It is the single most template-looking block on
 * the web, and it is the same component the holding company uses — so it made
 * Camel Cement look both generated and like Amsons. Both complaints came back
 * from the client in the August 2026 review.
 *
 * The replacement carries no box, no shadow and no icon chip: a green rule, a
 * set number, and the words. Losing the box also fixes the ragged-bottom
 * problem, because rows no longer stretch to a shared grid height.
 *
 * No icons either (December 2026). A different line icon beside every number
 * (a heart-handshake for "Customer Focus", a lightbulb for "Innovation") is the
 * same generated-template tell in a smaller size, and says nothing the heading
 * doesn't.
 */
export function FeatureRows({
  items,
  columns = 4,
  numbered = true,
  onDark = false,
  className,
}: {
  items: FeatureRowItem[];
  columns?: 2 | 3 | 4;
  numbered?: boolean;
  onDark?: boolean;
  className?: string;
}) {
  return (
    <ol
      className={cn(
        "grid gap-x-8 gap-y-9",
        columns === 2 && "sm:grid-cols-2",
        columns === 3 && "sm:grid-cols-2 lg:grid-cols-3",
        columns === 4 && "sm:grid-cols-2 lg:grid-cols-4",
        className
      )}
    >
      {items.map((item, index) => (
        <li
          key={item.title}
          className={cn(
            "border-t-2 pt-4",
            onDark ? "border-camel-green-300" : "border-camel-green-500"
          )}
        >
          {numbered ? (
            <span
              className={cn(
                "block text-label tabular-nums",
                onDark ? "text-white/55" : "text-concrete-500"
              )}
            >
              {String(index + 1).padStart(2, "0")}
            </span>
          ) : null}
          <h3
            className={cn(
              "text-lg font-bold text-balance",
              numbered && "mt-3",
              onDark ? "text-white" : "text-concrete-950"
            )}
          >
            {item.title}
          </h3>
          <p
            className={cn(
              "mt-2 text-[15px] leading-relaxed",
              onDark ? "text-white/76" : "text-concrete-800"
            )}
          >
            {item.body}
          </p>
        </li>
      ))}
    </ol>
  );
}
