"use client"

import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from "recharts"
import { Card } from "@/components/ui/card"

const data = [
  { time: "00:00", allowed: 320, denied: 18 },
  { time: "04:00", allowed: 380, denied: 22 },
  { time: "08:00", allowed: 520, denied: 35 },
  { time: "12:00", allowed: 780, denied: 45 },
  { time: "16:00", allowed: 890, denied: 52 },
  { time: "20:00", allowed: 720, denied: 38 },
  { time: "24:00", allowed: 650, denied: 28 },
]

export function TrendChart() {
  return (
    <Card className="border-border p-6">
      <h3 className="font-semibold text-card-foreground mb-4">Access Decisions Trend</h3>
      <ResponsiveContainer width="100%" height={300}>
        <LineChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0 0)" />
          <XAxis dataKey="time" stroke="oklch(0.65 0 0)" />
          <YAxis stroke="oklch(0.65 0 0)" />
          <Tooltip
            contentStyle={{
              backgroundColor: "oklch(0.17 0 0)",
              border: "1px solid oklch(0.25 0 0)",
              color: "oklch(0.98 0 0)",
              borderRadius: "8px",
            }}
          />
          <Legend />
          <Line
            type="monotone"
            dataKey="allowed"
            stroke="oklch(0.65 0.19 142)"
            name="Allowed"
            strokeWidth={2}
            dot={false}
          />
          <Line
            type="monotone"
            dataKey="denied"
            stroke="oklch(0.57 0.24 27)"
            name="Denied"
            strokeWidth={2}
            dot={false}
          />
        </LineChart>
      </ResponsiveContainer>
    </Card>
  )
}
