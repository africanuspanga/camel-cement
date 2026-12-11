import { sendGAEvent } from "@next/third-parties/google";

const GA_ENABLED = Boolean(process.env.NEXT_PUBLIC_GA_ID);
const COLLECT_ENDPOINT = "/api/analytics";

/**
 * Conversion events, sent to two places:
 *
 * 1. GA4 (property G-TJG6KE2W0Z). Mark `generate_lead`, `click_to_call` and
 *    `click_whatsapp` as Key events in GA4 Admin to report them as conversions.
 *    Names follow GA4's recommended events where one exists (`generate_lead`,
 *    `add_to_cart`), so GA's standard reports pick them up.
 * 2. Our own collector (/api/analytics), which feeds Admin → Analytics, so the
 *    marketing team sees visits and enquiries without a Google login.
 */
export type AnalyticsEvent =
  | "generate_lead"
  | "add_to_cart"
  | "click_to_call"
  | "click_whatsapp"
  | "click_email";

interface CollectPayload {
  type: AnalyticsEvent | "pageview";
  path: string;
  referrer?: string;
  utm?: { source?: string; medium?: string; campaign?: string };
  form?: string;
}

/** Fire-and-forget. A beacon survives the page unloading (a tel: or wa.me tap). */
function collect(payload: CollectPayload): void {
  if (window.location.pathname.startsWith("/admin")) return;
  const body = JSON.stringify(payload);
  try {
    // A string body goes as text/plain, which needs no CORS preflight.
    if (navigator.sendBeacon?.(COLLECT_ENDPOINT, body)) return;
  } catch {
    // Fall through to fetch.
  }
  fetch(COLLECT_ENDPOINT, {
    method: "POST",
    body,
    keepalive: true,
    headers: { "content-type": "text/plain" },
  }).catch(() => {});
}

/** Never throws: analytics must never break a form. */
export function trackEvent(
  name: AnalyticsEvent,
  params: Record<string, string | number | object[]> = {}
): void {
  if (typeof window === "undefined") return;
  try {
    if (GA_ENABLED) sendGAEvent("event", name, params);
  } catch {
    // Ignore: a blocked or failed analytics call is not the visitor's problem.
  }
  try {
    collect({
      type: name,
      path: window.location.pathname,
      form: typeof params.form === "string" ? params.form : undefined,
    });
  } catch {
    // Same as above.
  }
}

/**
 * One page view. The referrer and UTM tags are sent with the landing page
 * only: client-side navigation keeps `document.referrer` at the original
 * external site, which would otherwise credit every later page to it.
 */
export function trackPageView(path: string, isLanding: boolean): void {
  if (typeof window === "undefined") return;
  try {
    const query = new URLSearchParams(window.location.search);
    collect({
      type: "pageview",
      path,
      ...(isLanding
        ? {
            referrer: document.referrer || undefined,
            utm: {
              source: query.get("utm_source") ?? undefined,
              medium: query.get("utm_medium") ?? undefined,
              campaign: query.get("utm_campaign") ?? undefined,
            },
          }
        : {}),
    });
  } catch {
    // Ignore.
  }
}
