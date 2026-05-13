"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Brain, 
  Play, 
  Pause, 
  Square,
  Plus,
  MoreHorizontal,
  TrendingUp,
  Activity,
  Clock,
  Zap,
  Settings,
  Trash2,
  Copy
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { aiAgents } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const statusConfig = {
  running: { color: "bg-success", textColor: "text-success", icon: Play },
  idle: { color: "bg-muted-foreground", textColor: "text-muted-foreground", icon: Pause },
  paused: { color: "bg-warning", textColor: "text-warning", icon: Pause },
}

const modelTemplates = [
  { id: "transformer", name: "Transformer v3", type: "NLP", description: "Text classification & generation" },
  { id: "autoencoder", name: "Autoencoder XL", type: "Anomaly", description: "Anomaly detection & compression" },
  { id: "rl-agent", name: "RL Agent 2", type: "Optimization", description: "Resource optimization & scheduling" },
  { id: "cnn-resnet", name: "CNN ResNet", type: "Vision", description: "Image classification & detection" },
  { id: "whisper", name: "Whisper FT", type: "Audio", description: "Speech recognition & transcription" },
]

export default function AIAgentsPage() {
  const [isDeployDialogOpen, setIsDeployDialogOpen] = useState(false)
  const [agents, setAgents] = useState(aiAgents)

  const handleToggleAgent = (id: string) => {
    setAgents((prev) =>
      prev.map((agent) =>
        agent.id === id
          ? {
              ...agent,
              status: agent.status === "running" ? "paused" : "running",
            }
          : agent
      )
    )
  }

  const stats = {
    total: agents.length,
    running: agents.filter((a) => a.status === "running").length,
    totalTasks: agents.reduce((sum, a) => sum + a.tasks, 0),
    avgAccuracy: (agents.reduce((sum, a) => sum + a.accuracy, 0) / agents.length).toFixed(1),
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">AI Agent Management</h1>
          <p className="text-muted-foreground">
            Deploy and orchestrate AI models across your infrastructure
          </p>
        </div>
        <Dialog open={isDeployDialogOpen} onOpenChange={setIsDeployDialogOpen}>
          <DialogTrigger asChild>
            <Button className="glow">
              <Plus className="mr-2 h-4 w-4" />
              Deploy Agent
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-2xl">
            <DialogHeader>
              <DialogTitle>Deploy New AI Agent</DialogTitle>
              <DialogDescription>
                Choose a model template and configure your agent
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="agent-name">Agent Name</Label>
                <Input id="agent-name" placeholder="e.g., Quality Inspector" className="mt-2" />
              </div>
              <div>
                <Label>Model Template</Label>
                <div className="mt-2 grid gap-3 sm:grid-cols-2">
                  {modelTemplates.map((template) => (
                    <div
                      key={template.id}
                      className="cursor-pointer rounded-lg border border-border p-3 transition-all hover:border-primary/50 hover:bg-primary/5"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-medium text-sm">{template.name}</span>
                        <span className="text-xs text-primary bg-primary/10 px-2 py-0.5 rounded">
                          {template.type}
                        </span>
                      </div>
                      <p className="mt-1 text-xs text-muted-foreground">
                        {template.description}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <Label>Target Device</Label>
                  <Select>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select device" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="gpu-alpha">GPU Cluster Alpha</SelectItem>
                      <SelectItem value="edge-berlin">Edge Node Berlin</SelectItem>
                      <SelectItem value="training-pod">AI Training Pod</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <div>
                  <Label>Resource Allocation</Label>
                  <Select>
                    <SelectTrigger className="mt-2">
                      <SelectValue placeholder="Select allocation" />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="auto">Auto (Recommended)</SelectItem>
                      <SelectItem value="small">Small (2 vCPU, 4GB)</SelectItem>
                      <SelectItem value="medium">Medium (4 vCPU, 8GB)</SelectItem>
                      <SelectItem value="large">Large (8 vCPU, 16GB)</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsDeployDialogOpen(false)}>
                Cancel
              </Button>
              <Button onClick={() => setIsDeployDialogOpen(false)}>
                Deploy Agent
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats */}
      <div className="grid gap-4 sm:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Brain className="h-4 w-4" />
              Total Agents
            </div>
            <div className="text-2xl font-bold">{stats.total}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-success">
              <Activity className="h-4 w-4" />
              Running
            </div>
            <div className="text-2xl font-bold text-success">{stats.running}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Clock className="h-4 w-4" />
              Total Tasks
            </div>
            <div className="text-2xl font-bold">{stats.totalTasks.toLocaleString()}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <TrendingUp className="h-4 w-4" />
              Avg. Accuracy
            </div>
            <div className="text-2xl font-bold text-primary">{stats.avgAccuracy}%</div>
          </CardContent>
        </Card>
      </div>

      {/* Agent Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {agents.map((agent, index) => {
          const status = statusConfig[agent.status as keyof typeof statusConfig]
          return (
            <motion.div
              key={agent.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="group hover:border-primary/50 transition-colors">
                <CardHeader className="flex flex-row items-start justify-between pb-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20">
                      <Brain className="h-6 w-6 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{agent.name}</CardTitle>
                      <p className="text-xs text-muted-foreground font-mono">
                        {agent.model}
                      </p>
                    </div>
                  </div>
                  <DropdownMenu>
                    <DropdownMenuTrigger asChild>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="h-4 w-4" />
                      </Button>
                    </DropdownMenuTrigger>
                    <DropdownMenuContent align="end">
                      <DropdownMenuItem>
                        <Copy className="mr-2 h-4 w-4" />
                        Duplicate
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        Configure
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Delete
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <span className={cn("h-2 w-2 rounded-full", status.color)} />
                      <span className={cn("text-sm capitalize", status.textColor)}>
                        {agent.status}
                      </span>
                    </div>
                    <Button
                      size="sm"
                      variant="outline"
                      className="h-8"
                      onClick={() => handleToggleAgent(agent.id)}
                    >
                      {agent.status === "running" ? (
                        <>
                          <Pause className="mr-1 h-3 w-3" />
                          Pause
                        </>
                      ) : (
                        <>
                          <Play className="mr-1 h-3 w-3" />
                          Start
                        </>
                      )}
                    </Button>
                  </div>

                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">Tasks Completed</div>
                      <div className="text-lg font-semibold">{agent.tasks.toLocaleString()}</div>
                    </div>
                    <div>
                      <div className="text-xs text-muted-foreground mb-1">Accuracy</div>
                      <div className="text-lg font-semibold text-primary">{agent.accuracy}%</div>
                    </div>
                  </div>

                  <div>
                    <div className="flex justify-between text-xs mb-1">
                      <span className="text-muted-foreground">Performance</span>
                      <span>{agent.accuracy}%</span>
                    </div>
                    <Progress value={agent.accuracy} className="h-1.5" />
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
