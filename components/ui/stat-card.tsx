"use client"

interface StatCardProps {
  label: string
  value: string
  trend?: string
  color?: "default" | "success" | "destructive"
}

export function StatCard({ label, value, trend, color = "default" }: StatCardProps) {
  const getColorClasses = () => {
    switch (color) {
      case "success":
        return "border-success/20 bg-success/5"
      case "destructive":
        return "border-destructive/20 bg-destructive/5"
      default:
        return "border-primary/20 bg-primary/5"
    }
  }

  const getTrendColor = () => {
    if (!trend) return "text-muted-foreground"
    return trend.startsWith("+") ? "text-success" : "text-destructive"
  }

  return (
    <div className={`bg-card border rounded-lg p-6 ${getColorClasses()}`}>
      <p className="text-sm font-medium text-muted-foreground mb-2">{label}</p>
      <div className="flex items-end justify-between">
        <h3 className="text-3xl font-bold text-card-foreground">{value}</h3>
        {trend && <p className={`text-sm font-medium ${getTrendColor()}`}>{trend}</p>}
      </div>
    </div>
  )
}
