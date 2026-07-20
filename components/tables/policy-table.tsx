"use client"

import { Badge } from "@/components/ui/badge"

const mockPolicies = [
  {
    id: 1,
    name: "Engineering-SSH-Access",
    userRole: "Engineer",
    deviceTrustLevel: 80,
    service: "ssh",
    action: "allow",
  },
  {
    id: 2,
    name: "Contractor-HTTP-Only",
    userRole: "Contractor",
    deviceTrustLevel: 60,
    service: "http",
    action: "allow",
  },
  {
    id: 3,
    name: "Guest-Deny-DB",
    userRole: "Guest",
    deviceTrustLevel: 0,
    service: "db",
    action: "deny",
  },
  {
    id: 4,
    name: "Admin-Full-Access",
    userRole: "Admin",
    deviceTrustLevel: 90,
    service: "ssh",
    action: "allow",
  },
]

export function PolicyTable() {
  return (
    <div className="p-6">
      <div className="overflow-x-auto">
        <table className="w-full text-sm">
          <thead>
            <tr className="border-b border-border">
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Policy Name</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">User Role</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Min Trust Level</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Service</th>
              <th className="text-left py-3 px-4 text-muted-foreground font-medium">Action</th>
            </tr>
          </thead>
          <tbody>
            {mockPolicies.map((policy) => (
              <tr key={policy.id} className="border-b border-border/50 hover:bg-secondary/30">
                <td className="py-3 px-4 text-card-foreground font-medium">{policy.name}</td>
                <td className="py-3 px-4 text-card-foreground">{policy.userRole}</td>
                <td className="py-3 px-4 text-card-foreground">{policy.deviceTrustLevel}%</td>
                <td className="py-3 px-4 text-card-foreground uppercase font-medium">{policy.service}</td>
                <td className="py-3 px-4">
                  <Badge
                    className={
                      policy.action === "allow"
                        ? "bg-success text-success-foreground"
                        : "bg-destructive text-destructive-foreground"
                    }
                  >
                    {policy.action.toUpperCase()}
                  </Badge>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
