import { KpiCard } from "@/components/admin/kpi-card";
import { RankedList } from "@/components/admin/ranked-list";
import { TrafficChart } from "@/components/admin/traffic-chart";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { formatNumber } from "@/lib/admin/format";
import {
  formatDuration,
  percentChange,
  pointChange,
  type TrafficReport,
} from "@/lib/admin/traffic";

const cardClass = "gap-4 rounded-2xl border-concrete-200 bg-white shadow-none";

/** Admin → Analytics: the website traffic report. */
export function TrafficSection({
  report,
  days,
}: {
  report: Extract<TrafficReport, { status: "ok" }>;
  days: number;
}) {
  const { current, previous } = report;
  const hint = `vs previous ${days} days`;
  const hasPrevious = previous.visits > 0;
  const isEmpty = current.pageviews === 0 && previous.pageviews === 0;

  const visitors = percentChange(current.visitors, previous.visitors);
  const pageviews = percentChange(current.pageviews, previous.pageviews);
  const contact = percentChange(current.contactActions, previous.contactActions);
  const bounce = pointChange(current.bounceRate, previous.bounceRate, hasPrevious);

  return (
    <div className="space-y-6">
      <p className="flex items-center gap-2 text-sm text-muted-foreground">
        <span
          className={
            report.live > 0
              ? "size-2 rounded-full bg-camel-green-500"
              : "size-2 rounded-full bg-concrete-300"
          }
          aria-hidden
        />
        {report.live === 1
          ? "1 person on the site in the last 30 minutes"
          : `${formatNumber(report.live)} people on the site in the last 30 minutes`}
      </p>

      {isEmpty ? (
        <p className="rounded-2xl border border-concrete-200 bg-concrete-50 px-5 py-4 text-sm text-concrete-800">
          No visits recorded yet. Only the live website is counted, so figures
          start once this update is deployed and people visit camelcement.com.
        </p>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <KpiCard
          label="Visitors"
          value={current.visitors}
          delta={visitors.delta}
          trend={visitors.trend}
          hint={hint}
        />
        <KpiCard
          label="Page views"
          value={current.pageviews}
          delta={pageviews.delta}
          trend={pageviews.trend}
          hint={hint}
        />
        <KpiCard
          label="Contact actions"
          value={current.contactActions}
          delta={contact.delta}
          trend={contact.trend}
          hint={hint}
        />
        <KpiCard
          label="Bounce rate"
          value={`${Math.round(current.bounceRate)}%`}
          delta={bounce.delta}
          trend={bounce.trend}
          hint={hint}
        />
      </div>

      <div className="grid gap-4 sm:grid-cols-3">
        <KpiCard compact label="Visits" value={current.visits} />
        <KpiCard
          compact
          label="Pages per visit"
          value={current.pagesPerVisit.toFixed(1)}
        />
        <KpiCard
          compact
          label="Average visit length"
          value={formatDuration(current.avgSeconds)}
        />
      </div>

      <Card className={cardClass}>
        <CardHeader>
          <CardTitle className="text-base">Visitors and page views by day</CardTitle>
          <CardDescription>Days in Tanzania time.</CardDescription>
        </CardHeader>
        <CardContent>
          <TrafficChart data={report.daily} />
        </CardContent>
      </Card>

      <div className="grid gap-4 xl:grid-cols-2">
        <Card className={cardClass}>
          <CardHeader>
            <CardTitle className="text-base">Most visited pages</CardTitle>
          </CardHeader>
          <CardContent>
            <RankedList
              rows={report.pages}
              unit="Page views"
              limit={10}
              empty="Pages will be listed here once people visit."
            />
          </CardContent>
        </Card>
        <Card className={cardClass}>
          <CardHeader>
            <CardTitle className="text-base">Where visitors come from</CardTitle>
            <CardDescription>
              The site or app a visit started from. Direct covers typed
              addresses, bookmarks and most links opened inside apps.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RankedList
              rows={report.sources}
              unit="Visits"
              limit={10}
              showShare
              empty="Traffic sources will be listed here once people visit."
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className={cardClass}>
          <CardHeader>
            <CardTitle className="text-base">Product pages</CardTitle>
            <CardDescription>Which cements people look at.</CardDescription>
          </CardHeader>
          <CardContent>
            <RankedList
              rows={report.products}
              unit="Page views"
              empty="Product page views will be listed here."
            />
          </CardContent>
        </Card>
        <Card className={cardClass}>
          <CardHeader>
            <CardTitle className="text-base">Countries</CardTitle>
          </CardHeader>
          <CardContent>
            <RankedList
              rows={report.countries}
              unit="Visitors"
              showShare
              empty="Visitor countries will be listed here."
            />
          </CardContent>
        </Card>
        <Card className={cardClass}>
          <CardHeader>
            <CardTitle className="text-base">Devices and browsers</CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <RankedList
              rows={report.devices}
              unit="Visitors"
              showShare
              empty="Devices will be listed here."
            />
            <RankedList
              rows={report.browsers}
              unit="Visitors"
              limit={5}
              empty="Browsers will be listed here."
            />
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-4 xl:grid-cols-3">
        <Card className={`${cardClass} xl:col-span-2`}>
          <CardHeader>
            <CardTitle className="text-base">Contact actions</CardTitle>
            <CardDescription>
              Taps on the phone number, WhatsApp and email links, and forms
              sent from the website.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-concrete-200 text-left text-xs text-muted-foreground">
                  <th scope="col" className="pb-2 font-medium">
                    Action
                  </th>
                  <th scope="col" className="pb-2 text-right font-medium">
                    Last {days} days
                  </th>
                  <th scope="col" className="pb-2 text-right font-medium">
                    Previous {days} days
                  </th>
                </tr>
              </thead>
              <tbody>
                {report.actions.map((action) => (
                  <tr key={action.label} className="border-b border-concrete-100 last:border-0">
                    <th scope="row" className="py-2.5 text-left font-medium text-foreground">
                      {action.label}
                    </th>
                    <td className="py-2.5 text-right tabular-nums text-foreground">
                      {formatNumber(action.current)}
                    </td>
                    <td className="py-2.5 text-right tabular-nums text-muted-foreground">
                      {formatNumber(action.previous)}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </CardContent>
        </Card>
        <Card className={cardClass}>
          <CardHeader>
            <CardTitle className="text-base">Campaigns</CardTitle>
            <CardDescription>
              Links tagged with utm_campaign, for example in adverts and
              social posts.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <RankedList
              rows={report.campaigns}
              unit="Visits"
              empty="No tagged campaign links have been used in this period."
            />
          </CardContent>
        </Card>
      </div>

      <p className="max-w-3xl text-xs leading-relaxed text-muted-foreground">
        Counted on the live website only, without cookies. A visitor is one
        device on one day; a visit ends after 30 minutes without activity.
        Search engines and other bots are left out. Google Analytics keeps
        running alongside for deeper analysis.
      </p>
    </div>
  );
}
