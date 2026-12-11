import { createHmac } from "node:crypto";

/**
 * Server side of the first-party website analytics (see
 * supabase/migrations/0005_web_analytics.sql for what is stored and why).
 * The browser side is `trackPageView` / `trackEvent` in lib/analytics.ts.
 * Server only: import it from route handlers, never from client components.
 */

export const TRACKED_EVENTS = [
  "pageview",
  "generate_lead",
  "add_to_cart",
  "click_to_call",
  "click_whatsapp",
  "click_email",
] as const;

export type TrackedEvent = (typeof TRACKED_EVENTS)[number];

/**
 * Record only from the production deployment. Previews, local builds and
 * `next dev` all point at the same live database, and their visits would
 * otherwise land in the client's figures. Set ANALYTICS_COLLECT=1 to test
 * collection deliberately.
 */
export function isCollecting(): boolean {
  return (
    process.env.VERCEL_ENV === "production" ||
    process.env.ANALYTICS_COLLECT === "1"
  );
}

/** Crawlers and automation that `userAgent().isBot` does not catch. */
const EXTRA_BOTS =
  /bot|crawl|spider|slurp|headless|lighthouse|pagespeed|preview|python|curl|wget|httpclient|phantom|selenium|puppeteer|playwright|screenshot/i;

export function isAutomated(ua: string, isBot: boolean): boolean {
  return !ua || isBot || EXTRA_BOTS.test(ua);
}

const EXCLUDED_PREFIXES = ["/admin", "/api", "/auth", "/_next"];

/** "/products/ngamia-42-5n/" → "/products/ngamia-42-5n"; null if not tracked. */
export function normalisePath(path: string): string | null {
  const clean = path.split(/[?#]/)[0].slice(0, 200);
  if (!clean.startsWith("/")) return null;
  if (EXCLUDED_PREFIXES.some((p) => clean === p || clean.startsWith(`${p}/`)))
    return null;
  return clean.length > 1 ? clean.replace(/\/+$/, "") : clean;
}

const OWN_HOSTS = /(^|\.)camelcement\.com$/;

/**
 * Host of an external referrer ("www.google.com" → "google.com"), or null for
 * internal navigation, our own domain and anything unparseable.
 */
export function referrerHost(referrer: string | undefined, requestHost: string | null) {
  if (!referrer) return null;
  try {
    const host = new URL(referrer).hostname.toLowerCase().replace(/^www\./, "");
    const own = (requestHost ?? "").toLowerCase().split(":")[0].replace(/^www\./, "");
    if (!host || host === own || OWN_HOSTS.test(host)) return null;
    return host.slice(0, 120);
  } catch {
    return null;
  }
}

/** Visitor timezone for "one visitor per day" and the dashboard's days. */
const dayFormat = new Intl.DateTimeFormat("en-CA", {
  timeZone: "Africa/Dar_es_Salaam",
});

/**
 * Anonymous visitor id: a keyed hash of today's date, the IP address and the
 * browser string. Neither the IP nor the browser string is stored, and the
 * date in the hash changes the id every day, so it cannot be used to follow a
 * person over time or be reversed into an address.
 */
export function visitorId(ip: string, ua: string): string | null {
  const key =
    process.env.ANALYTICS_SALT ?? process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!key) return null;
  return createHmac("sha256", key)
    .update(`${dayFormat.format(new Date())}|${ip}|${ua}`)
    .digest("hex")
    .slice(0, 32);
}

export function deviceType(type: string | undefined): string {
  if (!type) return "desktop";
  if (type === "mobile" || type === "tablet") return type;
  return "other";
}

/** "Mobile Safari" → "Safari", "Mac OS" → "macOS": one name per product. */
export function browserName(name: string | undefined): string | null {
  if (!name) return null;
  return name.replace(/^Mobile /, "").replace(/ WebView$/, "").slice(0, 40);
}

export function osName(name: string | undefined): string | null {
  if (!name) return null;
  if (name === "Mac OS") return "macOS";
  return name.slice(0, 40);
}

export function countryCode(value: string | null): string | null {
  return value && /^[A-Z]{2}$/.test(value) ? value : null;
}

/** utm_source=Facebook → "facebook". Empty strings become null. */
export function utmValue(value: string | undefined, lowercase = true) {
  const trimmed = value?.trim().slice(0, 100);
  if (!trimmed) return null;
  return lowercase ? trimmed.toLowerCase() : trimmed;
}
