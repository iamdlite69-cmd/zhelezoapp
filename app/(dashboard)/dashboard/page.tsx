import { StatsCards } from "@/components/dashboard/stats-cards"
import { UsageChart } from "@/components/dashboard/usage-chart"
import { DeviceStatus } from "@/components/dashboard/device-status"
import { ActivityFeed } from "@/components/dashboard/activity-feed"
import { AIAgentsWidget } from "@/components/dashboard/ai-agents-widget"

export default function DashboardPage() {
  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">Панель управления</h1>
        <p className="text-muted-foreground">
          Обзор инфраструктуры и операций с AI агентами
        </p>
      </div>

      {/* Stats Cards */}
      <StatsCards />

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-3">
        <div className="lg:col-span-2">
          <UsageChart />
        </div>
        <div>
          <ActivityFeed />
        </div>
      </div>

      {/* Device & AI Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        <DeviceStatus />
        <AIAgentsWidget />
      </div>
    </div>
  )
}
