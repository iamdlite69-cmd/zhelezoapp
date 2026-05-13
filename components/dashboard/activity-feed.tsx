"use client"

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { activityLog } from "@/lib/mock-data"

export function ActivityFeed() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Последняя активность</CardTitle>
        <CardDescription>События системы и действия пользователей</CardDescription>
      </CardHeader>
      <CardContent>
        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-3 top-0 bottom-0 w-px bg-border" />
          
          <div className="space-y-6">
            {activityLog.map((activity, index) => (
              <div key={activity.id} className="relative flex gap-4 pl-8">
                {/* Timeline dot */}
                <div className="absolute left-[9px] top-1 h-2 w-2 rounded-full bg-primary ring-4 ring-background" />
                
                <div className="flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-medium text-sm">{activity.action}</span>
                    <span className="text-xs text-muted-foreground whitespace-nowrap">
                      {activity.time}
                    </span>
                  </div>
                  <div className="mt-1 text-sm text-muted-foreground">
                    {activity.target}
                    {activity.user !== "Система" && (
                      <span> &middot; {activity.user}</span>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </CardContent>
    </Card>
  )
}
