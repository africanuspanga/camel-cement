import { sendGAEvent } from "@next/third-parties/google";

const GA_ENABLED = Boolean(process.env.NEXT_PUBLIC_GA_ID);

/**
 * Conversion events for GA4 (property G-TJG6KE2W0Z). Mark `generate_lead`,
 * `click_to_call` and `click_whatsapp` as Key events in GA4 Admin to report
 * them as conversions.
 *
 * Event names follow GA4's recommended events where one exists
 * (`generate_lead`, `add_to_cart`), so GA's standard reports pick them up.
 */
export type AnalyticsEvent =
  | "generate_lead"
  | "add_to_cart"
  | "click_to_call"
  | "click_whatsapp"
  | "click_email";

/** No-op without a GA ID (local dev), and never throws: analytics must never break a form. */
export function trackEvent(
  name: AnalyticsEvent,
  params: Record<string, string | number | object[]> = {}
): void {
  if (!GA_ENABLED || typeof window === "undefined") return;
  try {
    sendGAEvent("event", name, params);
  } catch {
    // Ignore: a blocked or failed analytics call is not the visitor's problem.
  }
}
