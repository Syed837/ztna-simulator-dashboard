"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

const mockData = [
  {
    id: 1,
    user: "alice.johnson@corp.com",
    device: "LAPTOP-ALICE-001",
    service: "ssh",
    trustScore: 92,
    decision: "ALLOW",
    timestamp: "2025-01-09 14:32:15",
  },
  {
    id: 2,
    user: "bob.smith@corp.com",
    device: "DESKTOP-BOB-002",
    service: "http",
    trustScore: 58,
    decision: "DENY",
    timestamp: "2025-01-09 14:28:42",
  },
  {
    id: 3,
    user: "carol.white@corp.com",
    device: "LAPTOP-CAROL-003",
    service: "db",
    trustScore: 88,
    decision: "ALLOW",
    timestamp: "2025-01-09 14:25:09",
  },
  {
    id: 4,
    user: "david.brown@corp.com",
    device: "MOBILE-DAVID-001",
    service: "http",
    trustScore: 45,
    decision: "DENY",
    timestamp: "2025-01-09 14:21:33",
  },
  {
    id: 5,
    user: "eve.davis@corp.com",
    device: "LAPTOP-EVE-005",
    service: "ssh",
    trustScore: 95,
    decision: "ALLOW",
    timestamp: "2025-01-09 14:18:47",
  },
]

export function RecentDecisionsTable() {
  return (
    <Card className="border-border">
      <div className="p-6">
        <h3 className="font-semibold text-card-foreground mb-4">Recent Access Decisions</h3>
        <div className="overflow-x-auto">
          <table className="w-full text-sm">
            <thead>
              <tr className="border-b border-border">
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">User</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Device</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Service</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Trust Score</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Decision</th>
                <th className="text-left py-3 px-4 text-muted-foreground font-medium">Timestamp</th>
              </tr>
            </thead>
            <tbody>
              {mockData.map((row) => (
                <tr key={row.id} className="border-b border-border/50 hover:bg-secondary/30">
                  <td className="py-3 px-4 text-card-foreground">{row.user}</td>
                  <td className="py-3 px-4 text-card-foreground font-mono text-xs">{row.device}</td>
                  <td className="py-3 px-4 text-card-foreground uppercase font-medium">{row.service}</td>
                  <td className="py-3 px-4 text-card-foreground font-medium">{row.trustScore}%</td>
                  <td className="py-3 px-4">
                    <Badge
                      className={
                        row.decision === "ALLOW"
                          ? "bg-success text-success-foreground"
                          : "bg-destructive text-destructive-foreground"
                      }
                    >
                      {row.decision}
                    </Badge>
                  </td>
                  <td className="py-3 px-4 text-muted-foreground text-xs">{row.timestamp}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </Card>
  )
}
