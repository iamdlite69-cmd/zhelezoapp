"use client"

import { motion } from "framer-motion"
import { 
  Monitor, 
  Brain, 
  Cpu, 
  CheckCircle, 
  Database, 
  AlertTriangle 
} from "lucide-react"
import { Card, CardContent } from "@/components/ui/card"
import { stats } from "@/lib/mock-data"

const statItems = [
  {
    label: "Устройств онлайн",
    value: stats.devicesOnline.toLocaleString('ru-RU'),
    icon: Monitor,
    change: "+12%",
    changeType: "positive" as const,
  },
  {
    label: "AI агентов активно",
    value: stats.aiAgentsActive.toString(),
    icon: Brain,
    change: "+5",
    changeType: "positive" as const,
  },
  {
    label: "Вычисления",
    value: stats.computeUsed,
    icon: Cpu,
    change: "+23%",
    changeType: "neutral" as const,
  },
  {
    label: "Аптайм системы",
    value: `${stats.uptimePercent}%`,
    icon: CheckCircle,
    change: "SLA соблюден",
    changeType: "positive" as const,
  },
  {
    label: "Обработано данных",
    value: stats.dataProcessed,
    icon: Database,
    change: "За месяц",
    changeType: "neutral" as const,
  },
  {
    label: "Оповещений закрыто",
    value: stats.alertsResolved.toString(),
    icon: AlertTriangle,
    change: "-8%",
    changeType: "positive" as const,
  },
]

export function StatsCards() {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6">
      {statItems.map((stat, index) => (
        <motion.div
          key={stat.label}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.3, delay: index * 0.05 }}
        >
          <Card className="relative overflow-hidden">
            <CardContent className="p-4">
              <div className="flex items-center justify-between">
                <stat.icon className="h-5 w-5 text-primary" />
                <span
                  className={`text-xs ${
                    stat.changeType === "positive"
                      ? "text-success"
                      : stat.changeType === "negative"
                      ? "text-destructive"
                      : "text-muted-foreground"
                  }`}
                >
                  {stat.change}
                </span>
              </div>
              <div className="mt-3">
                <div className="text-2xl font-bold">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </div>
              {/* Decorative gradient */}
              <div className="absolute -bottom-4 -right-4 h-16 w-16 rounded-full bg-primary/10 blur-xl" />
            </CardContent>
          </Card>
        </motion.div>
      ))}
    </div>
  )
}
