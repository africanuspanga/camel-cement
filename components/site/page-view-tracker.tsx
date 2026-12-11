"use client";

import { useEffect } from "react";
import { usePathname } from "next/navigation";
import { trackPageView } from "@/lib/analytics";

// Module scope rather than a ref, so React's development double-run of
// effects cannot record the same page view twice.
let lastPath: string | null = null;

/**
 * Records a page view on first load and on every client-side navigation.
 * Reads only the pathname (no useSearchParams), so public pages stay static.
 */
export function PageViewTracker() {
  const pathname = usePathname();

  useEffect(() => {
    if (!pathname || pathname === lastPath) return;
    const isLanding = lastPath === null;
    lastPath = pathname;
    trackPageView(pathname, isLanding);
  }, [pathname]);

  return null;
}
