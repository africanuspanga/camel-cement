import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge does not know about the custom typography utilities declared
 * in `app/globals.css` (.text-h2, .text-lead, .text-eyebrow …). Left to guess,
 * it files them under `text-color` and then drops them whenever a real colour
 * class appears in the same call — so `cn("text-h2", "text-concrete-950")`
 * silently rendered every section heading at body size.
 *
 * Declaring them as their own class group keeps size/tracking/transform and
 * colour independent, which is what the markup has always assumed.
 */
const twMerge = extendTailwindMerge<"camel-type">({
  extend: {
    classGroups: {
      "camel-type": [
        {
          text: [
            "display-xl",
            "display",
            "h1",
            "h2",
            "h3",
            "lead",
            "eyebrow",
            "label",
          ],
        },
      ],
    },
  },
});

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
