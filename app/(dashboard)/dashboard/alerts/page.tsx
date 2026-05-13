"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { 
  Bell, 
  AlertTriangle, 
  AlertCircle, 
  CheckCircle, 
  Info,
  X,
  Filter,
  Check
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
import { alerts } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const alertConfig = {
  critical: { icon: AlertCircle, color: "text-destructive", bg: "bg-destructive/10", border: "border-destructive/30" },
  warning: { icon: AlertTriangle, color: "text-warning", bg: "bg-warning/10", border: "border-warning/30" },
  info: { icon: Info, color: "text-primary", bg: "bg-primary/10", border: "border-primary/30" },
  success: { icon: CheckCircle, color: "text-success", bg: "bg-success/10", border: "border-success/30" },
}

export default function AlertsPage() {
  const [alertList, setAlertList] = useState(alerts)
  const [typeFilter, setTypeFilter] = useState("all")
  const [statusFilter, setStatusFilter] = useState("all")

  const filteredAlerts = alertList.filter((alert) => {
    const matchesType = typeFilter === "all" || alert.type === typeFilter
    const matchesStatus = 
      statusFilter === "all" || 
      (statusFilter === "active" && !alert.resolved) ||
      (statusFilter === "resolved" && alert.resolved)
    return matchesType && matchesStatus
  })

  const handleResolve = (id: number) => {
    setAlertList((prev) =>
      prev.map((alert) =>
        alert.id === id ? { ...alert, resolved: true } : alert
      )
    )
  }

  const handleDismiss = (id: number) => {
    setAlertList((prev) => prev.filter((alert) => alert.id !== id))
  }

  const stats = {
    total: alertList.length,
    active: alertList.filter((a) => !a.resolved).length,
    critical: alertList.filter((a) => a.type === "critical" && !a.resolved).length,
    warning: alertList.filter((a) => a.type === "warning" && !a.resolved).length,
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Alerts & Notifications</h1>
          <p className="text-muted-foreground">
            Monitor and manage system alerts
          </p>
        </div>
        <Button
          variant="outline"
          onClick={() => setAlertList((prev) => prev.map((a) => ({ ...a, resolved: true })))}
        >
          <Check className="mr-2 h-4 w-4" />
          Resolve All
        </Button>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Bell className="h-4 w-4" />
              Total Alerts
            </div>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="text-sm text-muted-foreground">Active</div>
            <div className="text-2xl font-bold text-warning">{stats.active}</div>
          </CardContent>
        </Card>
        <Card className="border-destructive/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-destructive">
              <AlertCircle className="h-4 w-4" />
              Critical
            </div>
            <div className="text-2xl font-bold text-destructive">{stats.critical}</div>
          </CardContent>
        </Card>
        <Card className="border-warning/30">
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-warning">
              <AlertTriangle className="h-4 w-4" />
              Warnings
            </div>
            <div className="text-2xl font-bold text-warning">{stats.warning}</div>
          </CardContent>
        </Card>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue placeholder="Type" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Types</SelectItem>
                <SelectItem value="critical">Critical</SelectItem>
                <SelectItem value="warning">Warning</SelectItem>
                <SelectItem value="info">Info</SelectItem>
                <SelectItem value="success">Success</SelectItem>
              </SelectContent>
            </Select>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <SelectValue placeholder="Status" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">All Status</SelectItem>
                <SelectItem value="active">Active</SelectItem>
                <SelectItem value="resolved">Resolved</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Alert List */}
      <Card>
        <CardHeader>
          <CardTitle>Alert List</CardTitle>
          <CardDescription>
            {filteredAlerts.length} alert{filteredAlerts.length !== 1 && "s"} found
          </CardDescription>
        </CardHeader>
        <CardContent>
          <AnimatePresence mode="popLayout">
            {filteredAlerts.length === 0 ? (
              <div className="flex flex-col items-center justify-center py-12 text-center">
                <CheckCircle className="h-12 w-12 text-success mb-4" />
                <h3 className="font-medium">All clear!</h3>
                <p className="text-sm text-muted-foreground">
                  No alerts match your current filters
                </p>
              </div>
            ) : (
              <div className="space-y-3">
                {filteredAlerts.map((alert) => {
                  const config = alertConfig[alert.type as keyof typeof alertConfig]
                  const Icon = config.icon

                  return (
                    <motion.div
                      key={alert.id}
                      layout
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, x: -100 }}
                      className={cn(
                        "flex items-start gap-4 rounded-lg border p-4 transition-all",
                        config.border,
                        alert.resolved && "opacity-60"
                      )}
                    >
                      <div className={cn("flex h-10 w-10 items-center justify-center rounded-full", config.bg)}>
                        <Icon className={cn("h-5 w-5", config.color)} />
                      </div>
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <span className="font-medium">{alert.title}</span>
                          {alert.resolved && (
                            <span className="rounded-full bg-success/10 px-2 py-0.5 text-xs text-success">
                              Resolved
                            </span>
                          )}
                        </div>
                        <p className="text-sm text-muted-foreground">
                          {alert.device} &middot; {alert.time}
                        </p>
                      </div>
                      <div className="flex items-center gap-2">
                        {!alert.resolved && (
                          <Button
                            variant="outline"
                            size="sm"
                            onClick={() => handleResolve(alert.id)}
                          >
                            <Check className="mr-1 h-3 w-3" />
                            Resolve
                          </Button>
                        )}
                        <Button
                          variant="ghost"
                          size="icon"
                          className="h-8 w-8"
                          onClick={() => handleDismiss(alert.id)}
                        >
                          <X className="h-4 w-4" />
                        </Button>
                      </div>
                    </motion.div>
                  )
                })}
              </div>
            )}
          </AnimatePresence>
        </CardContent>
      </Card>
    </div>
  )
}
