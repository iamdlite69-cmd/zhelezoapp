"use client"

import Link from "next/link"
import { Brain, Play, Pause } from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { aiAgents } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const statusConfig = {
  running: { color: "bg-success", icon: Play },
  idle: { color: "bg-muted-foreground", icon: Pause },
  paused: { color: "bg-warning", icon: Pause },
}

export function AIAgentsWidget() {
  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>AI Agents</CardTitle>
          <CardDescription>Active AI model deployments</CardDescription>
        </div>
        <Button variant="outline" size="sm" asChild>
          <Link href="/dashboard/ai-agents">Manage</Link>
        </Button>
      </CardHeader>
      <CardContent>
        <div className="space-y-3">
          {aiAgents.slice(0, 4).map((agent) => {
            const status = statusConfig[agent.status as keyof typeof statusConfig]
            return (
              <div
                key={agent.id}
                className="flex items-center justify-between rounded-lg border border-border bg-secondary/20 p-3"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary/20">
                    <Brain className="h-5 w-5 text-primary" />
                  </div>
                  <div>
                    <div className="font-medium text-sm">{agent.name}</div>
                    <div className="text-xs text-muted-foreground">
                      {agent.model}
                    </div>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right hidden sm:block">
                    <div className="text-sm font-medium">{agent.tasks}</div>
                    <div className="text-xs text-muted-foreground">tasks</div>
                  </div>
                  <div className="text-right hidden sm:block">
                    <div className="text-sm font-medium text-primary">
                      {agent.accuracy}%
                    </div>
                    <div className="text-xs text-muted-foreground">accuracy</div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className={cn("h-2 w-2 rounded-full", status.color)} />
                    <span className="text-xs text-muted-foreground capitalize">
                      {agent.status}
                    </span>
                  </div>
                </div>
              </div>
            )
          })}
        </div>
      </CardContent>
    </Card>
  )
}
