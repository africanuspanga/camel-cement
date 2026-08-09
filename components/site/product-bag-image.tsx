import Image from "next/image";
import { PackageIcon } from "lucide-react";
import { cn } from "@/lib/utils";
import type { Product } from "@/lib/products";

/**
 * Product bag photography, with a neutral placeholder for products whose
 * artwork has not been supplied yet (currently OPC 42.5N). The placeholder is
 * square so the height-driven `h-* w-auto` sizing used at every call site
 * still resolves to a sensible width.
 */
export function ProductBagImage({
  product,
  width,
  height,
  className,
  priority = false,
}: {
  product: Product;
  width: number;
  height: number;
  className?: string;
  priority?: boolean;
}) {
  const alt = `Camel Cement ${product.friendlyName} ${product.grade} ${product.bagSize} bag`;

  if (product.image) {
    return (
      <Image
        src={product.image}
        alt={alt}
        width={width}
        height={height}
        priority={priority}
        className={className}
      />
    );
  }

  return (
    <div
      role="img"
      aria-label={`${alt} — photography coming soon`}
      className={cn(
        "flex aspect-square items-center justify-center rounded-2xl border border-dashed border-concrete-300 bg-white",
        className
      )}
    >
      <PackageIcon
        className="size-1/3 text-concrete-300"
        aria-hidden="true"
      />
    </div>
  );
}
