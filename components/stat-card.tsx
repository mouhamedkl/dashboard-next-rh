import { Card, CardContent } from "@/components/ui/card"
import type { LucideIcon } from "lucide-react"

interface StatCardProps {
  label: string
  value: string | number
  icon: LucideIcon
  change?: string
  changeType?: "positive" | "negative"
}

export function StatCard({ label, value, icon: Icon, change, changeType = "positive" }: StatCardProps) {
  return (
    <Card className="bg-card">
      <CardContent className="pt-6">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-muted-foreground">{label}</p>
            <p className="text-2xl font-bold text-foreground mt-2">{value}</p>
            {change && (
              <p className={`text-xs mt-1 ${changeType === "positive" ? "text-green-600" : "text-red-600"}`}>
                {change}
              </p>
            )}
          </div>
          <div className="bg-primary/10 p-3 rounded-lg">
            <Icon className="w-6 h-6 text-primary" />
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
