import type { Metadata } from "next";

import { SimpleBarChart, type SimpleBarPoint } from "@/components/admin/charts";
import { KpiCard } from "@/components/admin/kpi-card";
import { PageHeader } from "@/components/admin/page-header";
import { RangeSelect } from "@/components/admin/range-select";
import { TrafficSection } from "@/components/admin/traffic-section";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { humaniseStatus } from "@/lib/admin/format";
import { countSince, sinceIso, type ServerSupabase } from "@/lib/admin/queries";
import { loadTraffic, type TrafficReport } from "@/lib/admin/traffic";
import { createClient } from "@/lib/supabase/server";

export const metadata: Metadata = {
  title: "Analytics",
};

const cardClass = "gap-4 rounded-2xl border-concrete-200 bg-white shadow-none";

async function loadCalculators(supabase: ServerSupabase, days: number) {
  const since = sinceIso(days);
  const [count, typesRes, productRes] = await Promise.all([
    countSince(supabase, "calculator_sessions", since),
    supabase
      .from("calculator_sessions")
      .select("calculator_type")
      .gte("created_at", since)
      .limit(2000),
    supabase
      .from("calculator_sessions")
      .select("recommended_product")
      .gte("created_at", since)
      .not("recommended_product", "is", null)
      .limit(2000),
  ]);

  const typeMap = new Map<string, number>();
  for (const row of typesRes.data ?? []) {
    const key = humaniseStatus(row.calculator_type as string);
    typeMap.set(key, (typeMap.get(key) ?? 0) + 1);
  }
  const byType: SimpleBarPoint[] = [...typeMap.entries()]
    .map(([name, value]) => ({ name, value }))
    .sort((a, b) => b.value - a.value);

  const productMap = new Map<string, number>();
  for (const row of productRes.data ?? []) {
    const key = row.recommended_product as string;
    productMap.set(key, (productMap.get(key) ?? 0) + 1);
  }
  const topProduct =
    [...productMap.entries()].sort((a, b) => b[1] - a[1])[0]?.[0] ?? null;

  return { count, byType, topProduct };
}

export default async function AnalyticsPage({
  searchParams,
}: {
  searchParams: Promise<{ range?: string }>;
}) {
  const { range } = await searchParams;
  const days = range === "7" ? 7 : range === "90" ? 90 : 30;

  const supabase = await createClient();
  const [traffic, calculators] = supabase
    ? await Promise.all([loadTraffic(supabase, days), loadCalculators(supabase, days)])
    : [
        { status: "error" } as TrafficReport,
        { count: 0, byType: [] as SimpleBarPoint[], topProduct: null as string | null },
      ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Website analytics"
        description={`Visits, pages, traffic sources and enquiries from camelcement.com over the last ${days} days.`}
      >
        <RangeSelect />
      </PageHeader>

      {traffic.status === "ok" ? (
        <TrafficSection report={traffic} days={days} />
      ) : (
        <Card className={cardClass}>
          <CardHeader>
            <CardTitle className="text-base">
              {traffic.status === "not-installed"
                ? "Website traffic reporting is not switched on yet"
                : "Traffic figures could not be loaded"}
            </CardTitle>
            <CardDescription className="max-w-2xl">
              {traffic.status === "not-installed" ? (
                <>
                  The database needs one update before visits can be counted.
                  Ask your developer to apply{" "}
                  <code className="font-mono text-foreground">
                    supabase/migrations/0005_web_analytics.sql
                  </code>
                  . Counting starts as soon as it is applied and the site is
                  deployed.
                </>
              ) : (
                "Try again in a minute. If this keeps happening, ask your developer to check the server logs."
              )}
            </CardDescription>
          </CardHeader>
        </Card>
      )}

      {/* ── Calculators ── */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-foreground">Calculators</h2>
        <div className="grid gap-4 xl:grid-cols-3">
          <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-1">
            <KpiCard
              compact
              label="Calculator sessions"
              value={calculators.count}
            />
            <KpiCard
              compact
              label="Most recommended product"
              value={calculators.topProduct ?? "—"}
            />
          </div>
          <Card className={`${cardClass} xl:col-span-2`}>
            <CardHeader>
              <CardTitle className="text-base">Calculator use by type</CardTitle>
              <CardDescription>Which estimators visitors reach for most.</CardDescription>
            </CardHeader>
            <CardContent>
              <SimpleBarChart
                data={calculators.byType}
                emptyMessage="Calculator sessions will break down by project type here."
              />
            </CardContent>
          </Card>
        </div>
      </section>
    </div>
  );
}
