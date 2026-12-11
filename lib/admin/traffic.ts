// Website traffic for the admin dashboard, read through the staff-only
// web_analytics_report() function (supabase/migrations/0005_web_analytics.sql).
// Server only: import from Server Components.
import type { ServerSupabase } from "@/lib/admin/queries";
import { getProduct, LEGACY_PRODUCT_SLUGS } from "@/lib/products";

const TIME_ZONE = "Africa/Dar_es_Salaam";
const DAY_MS = 86_400_000;

interface PeriodTotals {
  visitors: number;
  visits: number;
  pageviews: number;
  bounces: number;
  avg_seconds: number;
}

interface RawReport {
  current: Partial<PeriodTotals>;
  previous: Partial<PeriodTotals>;
  daily: { day: string; visitors: number; pageviews: number }[];
  pages: { path: string; pageviews: number; visitors: number }[];
  products: { path: string; pageviews: number; visitors: number }[];
  sources: { source: string | null; visits: number }[];
  campaigns: {
    campaign: string;
    source: string | null;
    medium: string | null;
    visits: number;
  }[];
  countries: { country: string | null; visitors: number }[];
  devices: { device: string | null; visitors: number }[];
  browsers: { browser: string | null; visitors: number }[];
  events: { event: string; form: string; current: number; previous: number }[];
  live_visitors: number;
}

export interface RankedRow {
  label: string;
  detail?: string;
  value: number;
}

export interface DailyTraffic {
  date: string;
  label: string;
  visitors: number;
  pageviews: number;
}

export interface ActionRow {
  label: string;
  current: number;
  previous: number;
}

export interface Totals {
  visitors: number;
  visits: number;
  pageviews: number;
  bounceRate: number;
  avgSeconds: number;
  pagesPerVisit: number;
  contactActions: number;
}

export type TrafficReport =
  | {
      status: "ok";
      current: Totals;
      previous: Totals;
      daily: DailyTraffic[];
      pages: RankedRow[];
      products: RankedRow[];
      sources: RankedRow[];
      campaigns: RankedRow[];
      countries: RankedRow[];
      devices: RankedRow[];
      browsers: RankedRow[];
      actions: ActionRow[];
      live: number;
    }
  | { status: "not-installed" }
  | { status: "error" };

// ── Labels ────────────────────────────────────────────────────────────

/** Referrer hosts and utm_source values grouped under one readable name. */
const SOURCE_RULES: [RegExp, string][] = [
  [/(^|\.)google\.|googlequicksearchbox|^google$/, "Google"],
  [/(^|\.)bing\.com$|^bing$/, "Bing"],
  [/(^|\.)facebook\.com$|^fb$|^facebook$|(^|\.)fb\.me$/, "Facebook"],
  [/(^|\.)instagram\.com$|^ig$|^instagram$/, "Instagram"],
  [/whatsapp|^wa\.me$/, "WhatsApp"],
  [/(^|\.)tiktok\.com$|^tiktok$/, "TikTok"],
  [/(^|\.)linkedin\.com$|^lnkd\.in$|^linkedin$/, "LinkedIn"],
  [/^t\.co$|(^|\.)twitter\.com$|(^|\.)x\.com$|^twitter$|^x$/, "X (Twitter)"],
  [/(^|\.)youtube\.com$|^youtu\.be$|^youtube$/, "YouTube"],
  [/chatgpt\.com$|chat\.openai\.com$|^chatgpt/, "ChatGPT"],
  [/perplexity/, "Perplexity"],
  [/duckduckgo/, "DuckDuckGo"],
  [/(^|\.)yahoo\./, "Yahoo"],
];

export function sourceLabel(source: string | null): string {
  if (!source) return "Direct or unknown";
  const value = source.toLowerCase();
  for (const [pattern, label] of SOURCE_RULES) {
    if (pattern.test(value)) return label;
  }
  return value;
}

const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

function countryLabel(code: string | null): string {
  if (!code) return "Unknown";
  try {
    return regionNames.of(code) ?? code;
  } catch {
    return code;
  }
}

const DEVICE_LABELS: Record<string, string> = {
  mobile: "Mobile",
  desktop: "Desktop",
  tablet: "Tablet",
  other: "Other",
};

function pageLabel(path: string): string {
  return path === "/" ? "Home" : path;
}

function productLabel(path: string): string {
  const slug = path.replace(/^\/products\//, "").split("/")[0];
  const product = getProduct(LEGACY_PRODUCT_SLUGS[slug] ?? slug);
  return product ? `${product.friendlyName} ${product.grade}` : path;
}

/** Conversion events in the order the marketing team reads them. */
const ACTIONS: { event: string; form?: string; label: string; contact: boolean }[] = [
  { event: "click_to_call", label: "Phone number taps", contact: true },
  { event: "click_whatsapp", label: "WhatsApp taps", contact: true },
  { event: "click_email", label: "Email address taps", contact: true },
  { event: "generate_lead", form: "contact", label: "Contact form sent", contact: true },
  { event: "generate_lead", form: "quote", label: "Quote requests sent", contact: true },
  { event: "generate_lead", form: "order", label: "Order requests sent", contact: true },
  { event: "add_to_cart", label: "Added to cart", contact: false },
  { event: "generate_lead", form: "job_application", label: "Job applications sent", contact: false },
  { event: "generate_lead", form: "talent_profile", label: "Talent pool sign-ups", contact: false },
];

// ── Shaping ───────────────────────────────────────────────────────────

const dayKey = new Intl.DateTimeFormat("en-CA", { timeZone: TIME_ZONE });
const dayLabel = new Intl.DateTimeFormat("en-GB", {
  timeZone: TIME_ZONE,
  day: "numeric",
  month: "short",
});

/** Start of the first day of an N-day window ending today, Dar es Salaam time. */
export function windowStart(days: number): Date {
  const today = dayKey.format(new Date());
  // Tanzania is UTC+3 all year (no daylight saving).
  const midnight = new Date(`${today}T00:00:00+03:00`).getTime();
  return new Date(midnight - (days - 1) * DAY_MS);
}

function merge(rows: RankedRow[]): RankedRow[] {
  const map = new Map<string, number>();
  for (const row of rows) map.set(row.label, (map.get(row.label) ?? 0) + row.value);
  return [...map.entries()]
    .map(([label, value]) => ({ label, value }))
    .sort((a, b) => b.value - a.value);
}

function totals(raw: Partial<PeriodTotals>, contactActions: number): Totals {
  const visits = Number(raw.visits ?? 0);
  const pageviews = Number(raw.pageviews ?? 0);
  return {
    visitors: Number(raw.visitors ?? 0),
    visits,
    pageviews,
    bounceRate: visits ? (Number(raw.bounces ?? 0) / visits) * 100 : 0,
    avgSeconds: Number(raw.avg_seconds ?? 0),
    pagesPerVisit: visits ? pageviews / visits : 0,
    contactActions,
  };
}

function shape(raw: RawReport, from: Date): TrafficReport {
  const daily = new Map(raw.daily.map((d) => [d.day, d]));
  const points: DailyTraffic[] = [];
  for (let t = from.getTime() + DAY_MS / 2; t <= Date.now() + DAY_MS / 2; t += DAY_MS) {
    const date = dayKey.format(new Date(t));
    if (points.at(-1)?.date === date) continue;
    const row = daily.get(date);
    points.push({
      date,
      label: dayLabel.format(new Date(t)),
      visitors: Number(row?.visitors ?? 0),
      pageviews: Number(row?.pageviews ?? 0),
    });
  }

  const actions = ACTIONS.map((action) => {
    const matches = raw.events.filter(
      (e) => e.event === action.event && (!action.form || e.form === action.form)
    );
    return {
      ...action,
      current: matches.reduce((sum, e) => sum + Number(e.current), 0),
      previous: matches.reduce((sum, e) => sum + Number(e.previous), 0),
    };
  });
  const contact = actions.filter((a) => a.contact);

  return {
    status: "ok",
    current: totals(raw.current, contact.reduce((s, a) => s + a.current, 0)),
    previous: totals(raw.previous, contact.reduce((s, a) => s + a.previous, 0)),
    daily: points,
    pages: raw.pages.map((p) => ({
      label: pageLabel(p.path),
      value: Number(p.pageviews),
      detail: `${Number(p.visitors)} visitors`,
    })),
    products: merge(
      raw.products.map((p) => ({ label: productLabel(p.path), value: Number(p.pageviews) }))
    ),
    sources: merge(
      raw.sources.map((s) => ({ label: sourceLabel(s.source), value: Number(s.visits) }))
    ).slice(0, 10),
    campaigns: raw.campaigns.map((c) => ({
      label: c.campaign,
      detail: [c.source, c.medium].filter(Boolean).join(" · ") || undefined,
      value: Number(c.visits),
    })),
    countries: raw.countries.map((c) => ({
      label: countryLabel(c.country),
      value: Number(c.visitors),
    })),
    devices: merge(
      raw.devices.map((d) => ({
        label: DEVICE_LABELS[d.device ?? "other"] ?? "Other",
        value: Number(d.visitors),
      }))
    ),
    browsers: raw.browsers.map((b) => ({
      label: b.browser ?? "Unknown",
      value: Number(b.visitors),
    })),
    actions: actions.map(({ label, current, previous }) => ({ label, current, previous })),
    live: Number(raw.live_visitors ?? 0),
  };
}

export async function loadTraffic(
  supabase: ServerSupabase,
  days: number
): Promise<TrafficReport> {
  const from = windowStart(days);
  const { data, error } = await supabase.rpc("web_analytics_report", {
    p_from: from.toISOString(),
    p_to: new Date().toISOString(),
  });
  if (error) {
    // PGRST202: function not in the schema cache, i.e. migration 0005 not applied.
    if (error.code === "PGRST202" || error.code === "42883") {
      return { status: "not-installed" };
    }
    console.error("[admin/traffic] report failed:", error.message);
    return { status: "error" };
  }
  return shape(data as RawReport, from);
}

// ── Formatting ────────────────────────────────────────────────────────

export function formatDuration(seconds: number): string {
  const s = Math.round(seconds);
  if (s < 60) return `${s}s`;
  const m = Math.floor(s / 60);
  return `${m}m ${String(s % 60).padStart(2, "0")}s`;
}

/** KPI delta in the same shape as countWithTrend() in lib/admin/queries.ts. */
export function percentChange(
  value: number,
  previous: number
): { delta: string; trend: "up" | "down" | "flat" } {
  if (previous === 0) {
    return value === 0 ? { delta: "—", trend: "flat" } : { delta: "New", trend: "up" };
  }
  const percent = Math.round(((value - previous) / previous) * 100);
  if (percent === 0) return { delta: "±0%", trend: "flat" };
  return {
    delta: `${percent > 0 ? "+" : "−"}${Math.abs(percent)}%`,
    trend: percent > 0 ? "up" : "down",
  };
}

/** Change in percentage points, for rates such as bounce rate. */
export function pointChange(
  value: number,
  previous: number,
  hasPrevious: boolean
): { delta: string; trend: "up" | "down" | "flat" } {
  if (!hasPrevious) return { delta: "—", trend: "flat" };
  const diff = Math.round(value - previous);
  if (diff === 0) return { delta: "±0 pts", trend: "flat" };
  return {
    delta: `${diff > 0 ? "+" : "−"}${Math.abs(diff)} pts`,
    trend: diff > 0 ? "up" : "down",
  };
}
