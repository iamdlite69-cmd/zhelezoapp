"use client"

import {
  Area,
  AreaChart,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { infrastructureUsage } from "@/lib/mock-data"

export function UsageChart() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Использование инфраструктуры</CardTitle>
        <CardDescription>Вычисления, хранилище и сеть по времени</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="h-[300px]">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart data={infrastructureUsage}>
              <defs>
                <linearGradient id="colorCompute" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.75 0.15 165)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.75 0.15 165)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorStorage" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.65 0.12 180)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.65 0.12 180)" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="colorNetwork" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="oklch(0.55 0.1 200)" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="oklch(0.55 0.1 200)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="oklch(0.25 0.01 240)" />
              <XAxis 
                dataKey="name" 
                stroke="oklch(0.6 0 0)" 
                fontSize={12}
                tickLine={false}
              />
              <YAxis 
                stroke="oklch(0.6 0 0)" 
                fontSize={12}
                tickLine={false}
                axisLine={false}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "oklch(0.14 0.01 240)",
                  border: "1px solid oklch(0.25 0.01 240)",
                  borderRadius: "8px",
                }}
                labelStyle={{ color: "oklch(0.95 0 0)" }}
              />
              <Legend />
              <Area
                type="monotone"
                dataKey="compute"
                name="Вычисления"
                stroke="oklch(0.75 0.15 165)"
                fillOpacity={1}
                fill="url(#colorCompute)"
              />
              <Area
                type="monotone"
                dataKey="storage"
                name="Хранилище"
                stroke="oklch(0.65 0.12 180)"
                fillOpacity={1}
                fill="url(#colorStorage)"
              />
              <Area
                type="monotone"
                dataKey="network"
                name="Сеть"
                stroke="oklch(0.55 0.1 200)"
                fillOpacity={1}
                fill="url(#colorNetwork)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </CardContent>
    </Card>
  )
}
