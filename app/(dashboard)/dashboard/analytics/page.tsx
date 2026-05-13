"use client"

import { useState } from "react"
import { 
  TrendingUp, 
  TrendingDown, 
  BarChart3, 
  PieChart, 
  Calendar,
  Download
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  AreaChart,
  Area,
  BarChart,
  Bar,
  PieChart as RechartsPieChart,
  Pie,
  Cell,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { infrastructureUsage } from "@/lib/mock-data"

const pieData = [
  { name: "Compute", value: 45, color: "oklch(0.75 0.15 165)" },
  { name: "Storage", value: 25, color: "oklch(0.65 0.12 180)" },
  { name: "Network", value: 15, color: "oklch(0.55 0.1 200)" },
  { name: "AI/ML", value: 15, color: "oklch(0.8 0.1 140)" },
]

const performanceData = [
  { name: "Mon", latency: 45, throughput: 2400 },
  { name: "Tue", latency: 52, throughput: 2200 },
  { name: "Wed", latency: 38, throughput: 2800 },
  { name: "Thu", latency: 40, throughput: 2600 },
  { name: "Fri", latency: 35, throughput: 3000 },
  { name: "Sat", latency: 42, throughput: 2100 },
  { name: "Sun", latency: 48, throughput: 1900 },
]

const kpis = [
  { label: "API Requests", value: "2.4M", change: "+12.5%", trend: "up" },
  { label: "Avg Latency", value: "42ms", change: "-8.3%", trend: "down" },
  { label: "Error Rate", value: "0.02%", change: "-15%", trend: "down" },
  { label: "Data Processed", value: "847 TB", change: "+23.1%", trend: "up" },
]

export default function AnalyticsPage() {
  const [timeRange, setTimeRange] = useState("7d")

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Analytics</h1>
          <p className="text-muted-foreground">
            Performance metrics and usage insights
          </p>
        </div>
        <div className="flex gap-2">
          <Select value={timeRange} onValueChange={setTimeRange}>
            <SelectTrigger className="w-40">
              <Calendar className="mr-2 h-4 w-4" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="24h">Last 24 hours</SelectItem>
              <SelectItem value="7d">Last 7 days</SelectItem>
              <SelectItem value="30d">Last 30 days</SelectItem>
              <SelectItem value="90d">Last 90 days</SelectItem>
            </SelectContent>
          </Select>
          <Button variant="outline">
            <Download className="mr-2 h-4 w-4" />
            Export
          </Button>
        </div>
      </div>

      {/* KPI Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((kpi) => (
          <Card key={kpi.label}>
            <CardContent className="p-4">
              <div className="text-sm text-muted-foreground">{kpi.label}</div>
              <div className="mt-2 flex items-baseline justify-between">
                <span className="text-2xl font-bold">{kpi.value}</span>
                <span className={`flex items-center text-sm ${
                  (kpi.label === "Avg Latency" || kpi.label === "Error Rate")
                    ? (kpi.trend === "down" ? "text-success" : "text-destructive")
                    : (kpi.trend === "up" ? "text-success" : "text-destructive")
                }`}>
                  {kpi.trend === "up" ? (
                    <TrendingUp className="mr-1 h-4 w-4" />
                  ) : (
                    <TrendingDown className="mr-1 h-4 w-4" />
                  )}
                  {kpi.change}
                </span>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Charts Row */}
      <div className="grid gap-6 lg:grid-cols-2">
        {/* Resource Usage */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <BarChart3 className="h-5 w-5" />
              Resource Usage Trends
            </CardTitle>
            <CardDescription>Compute, storage, and network over time</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={infrastructureUsage}>
                  <defs>
                    <linearGradient id="colorComputeAn" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="oklch(0.75 0.15 165)" stopOpacity={0.3} />
                      <stop offset="95%" stopColor="oklch(0.75 0.15 165)" stopOpacity={0} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.01 240)" />
                  <XAxis dataKey="name" stroke="oklch(0.6 0 0)" fontSize={12} />
                  <YAxis stroke="oklch(0.6 0 0)" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(0.14 0.01 240)",
                      border: "1px solid oklch(0.25 0.01 240)",
                      borderRadius: "8px",
                    }}
                  />
                  <Legend />
                  <Area
                    type="monotone"
                    dataKey="compute"
                    name="Compute"
                    stroke="oklch(0.75 0.15 165)"
                    fillOpacity={1}
                    fill="url(#colorComputeAn)"
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Resource Distribution */}
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <PieChart className="h-5 w-5" />
              Resource Distribution
            </CardTitle>
            <CardDescription>Breakdown by resource type</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="h-[300px]">
              <ResponsiveContainer width="100%" height="100%">
                <RechartsPieChart>
                  <Pie
                    data={pieData}
                    cx="50%"
                    cy="50%"
                    innerRadius={60}
                    outerRadius={100}
                    paddingAngle={4}
                    dataKey="value"
                    label={({ name, value }) => `${name}: ${value}%`}
                    labelLine={false}
                  >
                    {pieData.map((entry, index) => (
                      <Cell key={`cell-${index}`} fill={entry.color} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      backgroundColor: "oklch(0.14 0.01 240)",
                      border: "1px solid oklch(0.25 0.01 240)",
                      borderRadius: "8px",
                    }}
                  />
                </RechartsPieChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Performance Chart */}
      <Card>
        <CardHeader>
          <CardTitle>Performance Metrics</CardTitle>
          <CardDescription>Latency and throughput over the past week</CardDescription>
        </CardHeader>
        <CardContent>
          <div className="h-[300px]">
            <ResponsiveContainer width="100%" height="100%">
              <BarChart data={performanceData}>
                <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.01 240)" />
                <XAxis dataKey="name" stroke="oklch(0.6 0 0)" fontSize={12} />
                <YAxis yAxisId="left" stroke="oklch(0.6 0 0)" fontSize={12} />
                <YAxis yAxisId="right" orientation="right" stroke="oklch(0.6 0 0)" fontSize={12} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: "oklch(0.14 0.01 240)",
                    border: "1px solid oklch(0.25 0.01 240)",
                    borderRadius: "8px",
                  }}
                />
                <Legend />
                <Bar yAxisId="left" dataKey="latency" name="Latency (ms)" fill="oklch(0.75 0.15 165)" radius={[4, 4, 0, 0]} />
                <Bar yAxisId="right" dataKey="throughput" name="Throughput" fill="oklch(0.65 0.12 180)" radius={[4, 4, 0, 0]} />
              </BarChart>
            </ResponsiveContainer>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
