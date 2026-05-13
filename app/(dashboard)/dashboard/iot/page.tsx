"use client"

import { useState, useEffect } from "react"
import { motion } from "framer-motion"
import { 
  Thermometer, 
  Droplets, 
  Wind, 
  Sun, 
  Gauge, 
  Leaf,
  RefreshCw,
  AlertTriangle,
  CheckCircle,
  XCircle
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { iotSensors } from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  ResponsiveContainer,
  Tooltip,
} from "recharts"

const sensorIcons: Record<string, React.ElementType> = {
  "Temperature Sensor A1": Thermometer,
  "Humidity Monitor B3": Droplets,
  "CO2 Detector Lab-1": Wind,
  "Pressure Gauge P7": Gauge,
  "Light Intensity L2": Sun,
  "Soil Moisture S4": Leaf,
}

const statusConfig = {
  normal: { icon: CheckCircle, color: "text-success", bg: "bg-success/10" },
  warning: { icon: AlertTriangle, color: "text-warning", bg: "bg-warning/10" },
  critical: { icon: XCircle, color: "text-destructive", bg: "bg-destructive/10" },
}

// Generate fake time series data
const generateTimeSeriesData = () => {
  return Array.from({ length: 24 }, (_, i) => ({
    time: `${i}:00`,
    value: Math.random() * 30 + 15,
  }))
}

export default function IoTPage() {
  const [sensors, setSensors] = useState(iotSensors)
  const [selectedSensor, setSelectedSensor] = useState(iotSensors[0])
  const [chartData, setChartData] = useState(generateTimeSeriesData())
  const [isRefreshing, setIsRefreshing] = useState(false)

  // Simulate real-time updates
  useEffect(() => {
    const interval = setInterval(() => {
      setSensors((prev) =>
        prev.map((sensor) => ({
          ...sensor,
          value: sensor.value + (Math.random() - 0.5) * 2,
          lastUpdate: `${Math.floor(Math.random() * 10)}s ago`,
        }))
      )
    }, 3000)

    return () => clearInterval(interval)
  }, [])

  const handleRefresh = () => {
    setIsRefreshing(true)
    setChartData(generateTimeSeriesData())
    setTimeout(() => setIsRefreshing(false), 1000)
  }

  const stats = {
    total: sensors.length,
    normal: sensors.filter((s) => s.status === "normal").length,
    warning: sensors.filter((s) => s.status === "warning").length,
    critical: sensors.filter((s) => s.status === "critical").length,
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">IoT Sensor Network</h1>
          <p className="text-muted-foreground">
            Real-time environmental monitoring and sensor data
          </p>
        </div>
        <Button variant="outline" onClick={handleRefresh} disabled={isRefreshing}>
          <RefreshCw className={cn("mr-2 h-4 w-4", isRefreshing && "animate-spin")} />
          Refresh
        </Button>
      </div>

      {/* Status Overview */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Total Sensors</div>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card className="border-success/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-success">
              <CheckCircle className="h-4 w-4" />
              Normal
            </div>
            <div className="text-2xl font-bold text-success">{stats.normal}</div>
          </CardContent>
        </Card>
        <Card className="border-warning/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-warning">
              <AlertTriangle className="h-4 w-4" />
              Warning
            </div>
            <div className="text-2xl font-bold text-warning">{stats.warning}</div>
          </CardContent>
        </Card>
        <Card className="border-destructive/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-destructive">
              <XCircle className="h-4 w-4" />
              Critical
            </div>
            <div className="text-2xl font-bold text-destructive">{stats.critical}</div>
          </CardContent>
        </Card>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Sensor Grid */}
        <div className="lg:col-span-2">
          <Card>
            <CardHeader>
              <CardTitle>Sensor Readings</CardTitle>
              <CardDescription>Live data from all connected sensors</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-4 sm:grid-cols-2">
                {sensors.map((sensor, index) => {
                  const Icon = sensorIcons[sensor.name] || Gauge
                  const status = statusConfig[sensor.status as keyof typeof statusConfig]
                  const StatusIcon = status.icon

                  return (
                    <motion.div
                      key={sensor.id}
                      initial={{ opacity: 0, scale: 0.95 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                      onClick={() => setSelectedSensor(sensor)}
                      className={cn(
                        "cursor-pointer rounded-lg border p-4 transition-all hover:border-primary/50",
                        selectedSensor.id === sensor.id && "border-primary bg-primary/5"
                      )}
                    >
                      <div className="flex items-start justify-between">
                        <div className="flex items-center gap-3">
                          <div className={cn("flex h-10 w-10 items-center justify-center rounded-lg", status.bg)}>
                            <Icon className={cn("h-5 w-5", status.color)} />
                          </div>
                          <div>
                            <div className="font-medium text-sm">{sensor.name}</div>
                            <div className="text-xs text-muted-foreground">
                              Updated {sensor.lastUpdate}
                            </div>
                          </div>
                        </div>
                        <StatusIcon className={cn("h-4 w-4", status.color)} />
                      </div>
                      <div className="mt-4">
                        <motion.div
                          key={sensor.value}
                          initial={{ opacity: 0.5 }}
                          animate={{ opacity: 1 }}
                          className="text-3xl font-bold"
                        >
                          {typeof sensor.value === "number" 
                            ? sensor.value.toFixed(1) 
                            : sensor.value}
                          <span className="text-lg text-muted-foreground ml-1">
                            {sensor.unit}
                          </span>
                        </motion.div>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sensor Detail */}
        <div>
          <Card>
            <CardHeader>
              <CardTitle>{selectedSensor.name}</CardTitle>
              <CardDescription>24-hour trend data</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="h-[200px] mb-4">
                <ResponsiveContainer width="100%" height="100%">
                  <LineChart data={chartData}>
                    <XAxis 
                      dataKey="time" 
                      stroke="oklch(0.6 0 0)" 
                      fontSize={10}
                      tickLine={false}
                    />
                    <YAxis 
                      stroke="oklch(0.6 0 0)" 
                      fontSize={10}
                      tickLine={false}
                      axisLine={false}
                    />
                    <Tooltip
                      contentStyle={{
                        backgroundColor: "oklch(0.14 0.01 240)",
                        border: "1px solid oklch(0.25 0.01 240)",
                        borderRadius: "8px",
                      }}
                    />
                    <Line
                      type="monotone"
                      dataKey="value"
                      stroke="oklch(0.75 0.15 165)"
                      strokeWidth={2}
                      dot={false}
                    />
                  </LineChart>
                </ResponsiveContainer>
              </div>
              <div className="space-y-3">
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Current</span>
                  <span className="font-medium">
                    {typeof selectedSensor.value === "number" 
                      ? selectedSensor.value.toFixed(1) 
                      : selectedSensor.value} {selectedSensor.unit}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Status</span>
                  <span className={cn(
                    "capitalize font-medium",
                    statusConfig[selectedSensor.status as keyof typeof statusConfig].color
                  )}>
                    {selectedSensor.status}
                  </span>
                </div>
                <div className="flex justify-between text-sm">
                  <span className="text-muted-foreground">Last Update</span>
                  <span>{selectedSensor.lastUpdate}</span>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
