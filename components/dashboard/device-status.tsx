"use client"

import Link from "next/link"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { devices } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const statusColors = {
  online: "bg-success",
  offline: "bg-destructive",
  warning: "bg-warning",
}

export function DeviceStatus() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Device Status</CardTitle>
          <CardDescription>Real-time device health overview</CardDescription>
        </div>
        <Button variant="outline" size="sm" asChild>
          <Link href="/dashboard/devices">View all</Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-4">
          {devices.slice(0, 5).map((device) => (
            <div
              key={device.id}
              className="flex items-center justify-between rounded-lg border border-border bg-secondary/20 p-3"
            >
              <div className="flex items-center gap-3">
                <span
                  className={cn(
                    "h-2.5 w-2.5 rounded-full",
                    statusColors[device.status as keyof typeof statusColors]
                  )}
                />
                <div>
                  <div className="font-medium text-sm">{device.name}</div>
                  <div className="text-xs text-muted-foreground">
                    {device.location} &middot; {device.type}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="hidden sm:block w-24">
                  <div className="text-xs text-muted-foreground mb-1">CPU</div>
                  <Progress value={device.cpu} className="h-1.5" />
                </div>
                <div className="hidden sm:block w-24">
                  <div className="text-xs text-muted-foreground mb-1">Memory</div>
                  <Progress value={device.memory} className="h-1.5" />
                </div>
                <div className="text-xs text-muted-foreground text-right min-w-[60px]">
                  {device.uptime}
                </div>
              </div>
            </div>
          ))}
        </div>
      </CardContent>
    </Card>
  )
}
