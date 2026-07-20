"use client"

import { Badge } from "@/components/ui/badge"

const mockAuditData = [
  {
    id: 1,
    timestamp: "2025-01-09 14:32:15",
    user: "alice.johnson@corp.com",
    device: "LAPTOP-ALICE-001",
    service: "ssh",
    trustScore: 92,
    decision: "ALLOW",
    reason: "Trust score exceeds threshold",
  },
  {
    id: 2,
    timestamp: "2025-01-09 14:28:42",
    user: "bob.smith@corp.com",
    device: "DESKTOP-BOB-002",
    service: "http",
    trustScore: 58,
    decision: "DENY",
    reason: "Trust score below policy threshold",
  },
  {
    id: 3,
    timestamp: "2025-01-09 14:25:09",
    user: "carol.white@corp.com",
    device: "LAPTOP-CAROL-003",
    service: "db",
    trustScore: 88,
    decision: "ALLOW",
    reason: "Policy matched, access granted",
  },
  {
    id: 4,
    timestamp: "2025-01-09 14:21:33",
    user: "david.brown@corp.com",
    device: "MOBILE-DAVID-001",
    service: "http",
    trustScore: 45,
    decision: "DENY",
    reason: "Device not in trusted network",
  },
  {
    id: 5,
    timestamp: "2025-01-09 14:18:47",
    user: "eve.davis@corp.com",
    device: "LAPTOP-EVE-005",
    service: "ssh",
    trustScore: 95,
    decision: "ALLOW",
    reason: "High trust score, admin verified",
  },
]

export function AuditTable() {
  return (
    <div className="p-6">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Timestamp</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">User</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Device</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Service</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Trust Score</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Decision</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Reason</th>
            </tr>
          </thead>
          <tbody>
            {mockAuditData.map((row) => (
              <tr key={row.id} className="border-b border-border/50 hover:bg-secondary/30">
                <td className="py-3 px-4 text-muted-foreground text-xs">{row.timestamp}</td>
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
                <td className="py-3 px-4 text-muted-foreground text-xs">{row.reason}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
