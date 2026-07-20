"use client"

import { StatCard } from "@/components/ui/stat-card"
import { RecentDecisionsTable } from "@/components/tables/recent-decisions-table"
import { TrendChart } from "@/components/charts/trend-chart"

const mockStats = [{ label: "Total Requests", value: "8,432", trend: "+12%" }]

export function DashboardOverview() {
  return (
    <div className="space-y-8">
      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard label="Total Requests" value="8,432" trend="+12%" />
        <StatCard label="Allowed Requests" value="7,891" trend="+14%" color="success" />
        <StatCard label="Denied Requests" value="541" trend="-8%" color="destructive" />
        <StatCard label="Avg Trust Score" value="78.4%" trend="+2.3%" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        <div className="lg:col-span-2">
          <TrendChart />
        </div>
        <div className="bg-card border border-border rounded-lg p-6">
          <h3 className="font-semibold text-card-foreground mb-4">Decision Breakdown</h3>
          <div className="space-y-3">
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Allowed</span>
                <span className="text-card-foreground font-medium">93.6%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-success h-2 rounded-full" style={{ width: "93.6%" }}></div>
              </div>
            </div>
            <div>
              <div className="flex justify-between text-sm mb-1">
                <span className="text-muted-foreground">Denied</span>
                <span className="text-card-foreground font-medium">6.4%</span>
              </div>
              <div className="w-full bg-secondary rounded-full h-2">
                <div className="bg-destructive h-2 rounded-full" style={{ width: "6.4%" }}></div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Decisions */}
      <div>
        <RecentDecisionsTable />
      </div>
    </div>
  )
}
