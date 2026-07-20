"use client"

import { Card } from "@/components/ui/card"
import { Badge } from "@/components/ui/badge"

interface SimulationResultProps {
  result: any
}

export function SimulationResult({ result }: SimulationResultProps) {
  const isAllowed = result.decision === "ALLOW"

  return (
    <Card
      className={`border-border ${isAllowed ? "border-success/20 bg-success/5" : "border-destructive/20 bg-destructive/5"}`}
    >
      <div className="p-6">
        <h3 className="text-lg font-semibold text-card-foreground mb-6">Decision Result</h3>

        <div className="space-y-4">
          <div>
            <p className="text-sm text-muted-foreground mb-2">Trust Score</p>
            <div className="flex items-end gap-3">
              <div className="text-3xl font-bold text-card-foreground">{result.trustScore}%</div>
              <div className="flex-1 bg-secondary rounded-full h-3">
                <div
                  className={`h-3 rounded-full transition-all ${isAllowed ? "bg-success" : "bg-destructive"}`}
                  style={{ width: `${result.trustScore}%` }}
                ></div>
              </div>
            </div>
          </div>

          <div className="pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground mb-2">Matched Policy</p>
            <p className="text-card-foreground font-mono">{result.matchedPolicy}</p>
          </div>

          <div className="pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground mb-2">Decision</p>
            <Badge
              className={`text-lg px-4 py-2 ${isAllowed ? "bg-success text-success-foreground" : "bg-destructive text-destructive-foreground"}`}
            >
              {result.decision}
            </Badge>
          </div>

          <div className="pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground mb-2">Reason</p>
            <p className="text-card-foreground">{result.reason}</p>
          </div>

          <div className="pt-4 border-t border-border">
            <p className="text-sm text-muted-foreground mb-2">Timestamp</p>
            <p className="text-xs text-muted-foreground font-mono">{new Date(result.timestamp).toLocaleString()}</p>
          </div>
        </div>
      </div>
    </Card>
  )
}
