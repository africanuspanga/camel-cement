"use client";

import { useEffect } from "react";
import { trackEvent } from "@/lib/analytics";

/**
 * Records taps on phone, WhatsApp and email links anywhere on the site, the
 * main ways Tanzanian buyers actually get in touch. One delegated listener
 * instead of wiring every link by hand, so new links are tracked for free.
 */
export function ContactClickTracker() {
  useEffect(() => {
    function onClick(event: MouseEvent) {
      const target = event.target as Element | null;
      const link = target?.closest?.("a[href]") as HTMLAnchorElement | null;
      if (!link) return;

      const href = link.getAttribute("href") ?? "";
      const params = { link_page: window.location.pathname };

      if (href.startsWith("tel:")) trackEvent("click_to_call", params);
      else if (href.startsWith("mailto:")) trackEvent("click_email", params);
      else if (/^https:\/\/(wa\.me|api\.whatsapp\.com)\//.test(href))
        trackEvent("click_whatsapp", params);
    }

    document.addEventListener("click", onClick, { capture: true });
    return () =>
      document.removeEventListener("click", onClick, { capture: true });
  }, []);

  return null;
}
