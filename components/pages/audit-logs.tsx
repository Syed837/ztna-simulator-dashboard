"use client"

import { AuditTable } from "@/components/tables/audit-table"
import { Card } from "@/components/ui/card"

export function AuditLogs() {
  return (
    <div className="space-y-6">
      <Card className="border-border">
        <AuditTable />
      </Card>
    </div>
  )
}
