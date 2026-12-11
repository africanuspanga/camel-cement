import type { RankedRow } from "@/lib/admin/traffic";
import { formatNumber } from "@/lib/admin/format";

/**
 * A ranked breakdown: label, a thin bar scaled to the top row, and the
 * figure. Used for pages, sources, countries and the like.
 */
export function RankedList({
  rows,
  unit,
  empty,
  limit = 8,
  showShare = false,
}: {
  rows: RankedRow[];
  unit: string;
  empty: string;
  limit?: number;
  showShare?: boolean;
}) {
  const shown = rows.slice(0, limit);
  if (shown.length === 0) {
    return <p className="py-6 text-sm text-muted-foreground">{empty}</p>;
  }
  const top = Math.max(...shown.map((r) => r.value), 1);
  const total = rows.reduce((sum, r) => sum + r.value, 0) || 1;

  return (
    <div>
      <div className="flex justify-between pb-2 text-xs text-muted-foreground">
        <span className="sr-only">Name</span>
        <span className="ml-auto">{unit}</span>
      </div>
      <ul className="space-y-3">
        {shown.map((row) => (
          <li key={row.label}>
            <div className="flex items-baseline justify-between gap-4 text-sm">
              <span className="min-w-0 truncate font-medium text-foreground" title={row.label}>
                {row.label}
                {row.detail ? (
                  <span className="ml-2 font-normal text-muted-foreground">{row.detail}</span>
                ) : null}
              </span>
              <span className="shrink-0 tabular-nums text-foreground">
                {formatNumber(row.value)}
                {showShare ? (
                  <span className="ml-2 inline-block w-10 text-right text-muted-foreground">
                    {Math.round((row.value / total) * 100)}%
                  </span>
                ) : null}
              </span>
            </div>
            <div className="mt-1.5 h-1.5 rounded-full bg-concrete-100">
              <div
                className="h-full rounded-full bg-camel-yellow-500"
                style={{ width: `${Math.max((row.value / top) * 100, 2)}%` }}
              />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
