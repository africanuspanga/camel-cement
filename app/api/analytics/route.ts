import { after, NextResponse, userAgent, type NextRequest } from "next/server";
import { z } from "zod";

import { createAdminClient } from "@/lib/supabase/admin";
import { clientIp, rateLimit } from "@/lib/validation/rate-limit";
import {
  TRACKED_EVENTS,
  browserName,
  countryCode,
  deviceType,
  isAutomated,
  isCollecting,
  normalisePath,
  osName,
  referrerHost,
  utmValue,
  visitorId,
} from "@/lib/web-analytics";

export const runtime = "nodejs";

const payloadSchema = z.object({
  type: z.enum(TRACKED_EVENTS),
  path: z.string().max(300),
  referrer: z.string().max(1000).optional(),
  utm: z
    .object({
      source: z.string().max(200).optional(),
      medium: z.string().max(200).optional(),
      campaign: z.string().max(200).optional(),
    })
    .optional(),
  form: z.string().max(40).optional(),
});

const MAX_BODY_BYTES = 4096;

/**
 * Collector for the admin dashboard's website analytics. The browser sends one
 * beacon per page view and per conversion event.
 *
 * Always answers 204, whatever happens: an analytics failure must never show
 * up for a visitor, and a uniform answer gives a spammer nothing to learn from.
 * The write happens in `after()`, once the response has gone.
 */
export async function POST(request: NextRequest) {
  const noContent = new NextResponse(null, { status: 204 });
  if (!isCollecting()) return noContent;

  // Same-origin beacons only.
  const origin = request.headers.get("origin");
  const host = request.headers.get("host");
  if (origin) {
    try {
      if (new URL(origin).host !== host) return noContent;
    } catch {
      return noContent;
    }
  }

  const ua = request.headers.get("user-agent") ?? "";
  const agent = userAgent(request);
  if (isAutomated(ua, agent.isBot)) return noContent;

  const ip = clientIp(request);
  if (!rateLimit(`analytics:${ip}`, 120, 60_000)) return noContent;

  const length = Number(request.headers.get("content-length") ?? 0);
  if (length > MAX_BODY_BYTES) return noContent;

  let payload: z.infer<typeof payloadSchema>;
  try {
    const text = await request.text();
    if (text.length > MAX_BODY_BYTES) return noContent;
    payload = payloadSchema.parse(JSON.parse(text));
  } catch {
    return noContent;
  }

  const path = normalisePath(payload.path);
  const visitor = visitorId(ip, ua);
  if (!path || !visitor) return noContent;

  const row = {
    event: payload.type,
    path,
    visitor_id: visitor,
    properties: payload.form ? { form: payload.form } : {},
    referrer_host: referrerHost(payload.referrer, host),
    utm_source: utmValue(payload.utm?.source),
    utm_medium: utmValue(payload.utm?.medium),
    utm_campaign: utmValue(payload.utm?.campaign, false),
    country: countryCode(request.headers.get("x-vercel-ip-country")),
    device: deviceType(agent.device.type),
    browser: browserName(agent.browser.name),
    os: osName(agent.os.name),
  };

  after(async () => {
    const supabase = createAdminClient();
    if (!supabase) return;
    const { error } = await supabase.from("analytics_events").insert(row);
    if (error) console.error("[analytics] insert failed:", error.message);
  });

  return noContent;
}
