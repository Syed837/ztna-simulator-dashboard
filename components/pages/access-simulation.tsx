"use client"

import { useState } from "react"
import { Card } from "@/components/ui/card"
import { SimulationForm } from "@/components/forms/simulation-form"
import { SimulationResult } from "@/components/results/simulation-result"

interface SimulationData {
  userName: string
  userRole: string
  deviceName: string
  deviceTrustScore: number
  serviceRequested: string
}

export function AccessSimulation() {
  const [result, setResult] = useState<any>(null)

  const handleSimulate = (data: SimulationData) => {
    // Simple decision logic based on trust score
    const trustThreshold = 70
    const allowed = data.deviceTrustScore >= trustThreshold

    setResult({
      trustScore: data.deviceTrustScore,
      matchedPolicy: `Policy-${data.userRole.toUpperCase()}`,
      decision: allowed ? "ALLOW" : "DENY",
      reason: allowed
        ? `Device trust score (${data.deviceTrustScore}%) exceeds threshold`
        : `Device trust score (${data.deviceTrustScore}%) below threshold (${trustThreshold}%)`,
      timestamp: new Date().toISOString(),
      requestData: data,
    })
  }

  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <Card className="border-border">
        <div className="p-6">
          <h3 className="text-lg font-semibold text-card-foreground mb-4">Access Request</h3>
          <SimulationForm onSimulate={handleSimulate} />
        </div>
      </Card>

      {result && <SimulationResult result={result} />}
    </div>
  )
}
