"use client";

import { Area, AreaChart, CartesianGrid, XAxis, YAxis } from "recharts";

import {
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
  type ChartConfig,
} from "@/components/ui/chart";
import type { DailyTraffic } from "@/lib/admin/traffic";

const config = {
  visitors: { label: "Visitors", color: "#231f20" },
  pageviews: { label: "Page views", color: "#949599" },
} satisfies ChartConfig;

/** Visitors (the line that matters, in black) over page views (grey). */
export function TrafficChart({ data }: { data: DailyTraffic[] }) {
  return (
    <ChartContainer config={config} className="aspect-auto h-72 w-full">
      <AreaChart data={data} margin={{ left: 0, right: 8, top: 8 }}>
        <CartesianGrid vertical={false} strokeDasharray="3 3" />
        <XAxis
          dataKey="label"
          tickLine={false}
          axisLine={false}
          tickMargin={8}
          minTickGap={28}
        />
        <YAxis tickLine={false} axisLine={false} width={36} allowDecimals={false} />
        <ChartTooltip content={<ChartTooltipContent indicator="line" />} />
        <Area
          dataKey="pageviews"
          type="monotone"
          stroke="#949599"
          strokeWidth={1.5}
          fill="#949599"
          fillOpacity={0.08}
        />
        <Area
          dataKey="visitors"
          type="monotone"
          stroke="#231f20"
          strokeWidth={2}
          fill="#231f20"
          fillOpacity={0.06}
        />
      </AreaChart>
    </ChartContainer>
  );
}
