"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  Server, 
  Cpu, 
  HardDrive, 
  Network, 
  Plus,
  Play,
  Loader2,
  CheckCircle,
  XCircle,
  Clock,
  ArrowRight
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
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
import { cn } from "@/lib/utils"

const deploymentSteps = [
  { id: 1, name: "Provisioning", description: "Allocating resources" },
  { id: 2, name: "Configuring", description: "Setting up environment" },
  { id: 3, name: "Deploying", description: "Installing services" },
  { id: 4, name: "Validating", description: "Running health checks" },
  { id: 5, name: "Complete", description: "Ready for use" },
]

const infrastructureResources = [
  { 
    id: "compute-1", 
    name: "Compute Cluster Москва", 
    type: "compute", 
    status: "running",
    cpu: { used: 156, total: 256 },
    memory: { used: 384, total: 512 },
    instances: 12,
    location: "Москва",
  },
  { 
    id: "storage-1", 
    name: "Storage Array Inno", 
    type: "storage", 
    status: "running",
    storage: { used: 12.4, total: 50 },
    iops: 15000,
    location: "Иннополис",
  },
  { 
    id: "network-1", 
    name: "Edge Fabric St. Petersburg", 
    type: "network", 
    status: "running",
    bandwidth: { used: 8.2, total: 10 },
    connections: 1247,
    location: "Санкт-Петербург",
  },
  { id: "compute-2", 
    name: "GPU Cluster ML", 
    type: "gpu", 
    status: "running",
    gpus: { used: 6, total: 8 },
    vram: { used: 320, total: 640 },
    location: "Казань",
  },
]

export default function InfrastructurePage() {
  const [isDeploying, setIsDeploying] = useState(false)
  const [deployStep, setDeployStep] = useState(0)
  const [isDeployDialogOpen, setIsDeployDialogOpen] = useState(false)

  const simulateDeployment = () => {
    setIsDeploying(true)
    setDeployStep(1)
    
    const interval = setInterval(() => {
      setDeployStep((prev) => {
        if (prev >= 5) {
          clearInterval(interval)
          setTimeout(() => {
            setIsDeploying(false)
            setDeployStep(0)
            setIsDeployDialogOpen(false)
          }, 1500)
          return prev
        }
        return prev + 1
      })
    }, 1500)
  }

  const typeIcons = {
    compute: Server,
    storage: HardDrive,
    network: Network,
    gpu: Cpu,
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Управляемая инфраструктура</h1>
          <p className="text-muted-foreground">
            Контролируйте физические активы, граничные узлы и оборудование на местах.
          </p>
        </div>
        <Dialog open={isDeployDialogOpen} onOpenChange={setIsDeployDialogOpen}>
          <DialogTrigger asChild>
            <Button className="glow">
              <Plus className="mr-2 h-4 w-4" />
              Развернуть актив
            </Button>
          </DialogTrigger>
          <DialogContent className="max-w-xl">
            <DialogHeader>
              <DialogTitle>Развернуть актив</DialogTitle>
              <DialogDescription>
                {isDeploying 
                  ? "Развертывание оборудования..." 
                  : "Настройка и размещение нового физического оборудования"}
              </DialogDescription>
            </DialogHeader>
            
            {!isDeploying ? (
              <>
                <div className="space-y-4 py-4">
                  <div>
                    <Label htmlFor="resource-name">Название оборудования</Label>
                    <Input id="resource-name" placeholder="например, Серверный шкаф 1" className="mt-2" />
                  </div>
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <Label>Тип оборудования</Label>
                      <Select>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Выберите тип" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="compute">Compute Rack</SelectItem>
                          <SelectItem value="storage">Storage Array</SelectItem>
                          <SelectItem value="network">Network Fabric</SelectItem>
                          <SelectItem value="gpu">GPU Cluster</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label>Локация</Label>
                      <Select>
                        <SelectTrigger className="mt-2">
                          <SelectValue placeholder="Выберите локацию" />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="moscow">Москва</SelectItem>
                          <SelectItem value="spb">Санкт-Петербург</SelectItem>
                          <SelectItem value="innopolis">Иннополис</SelectItem>
                          <SelectItem value="kazan">Казань</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                  <div>
                    <Label>Конфигурация</Label>
                    <Select>
                      <SelectTrigger className="mt-2">
                        <SelectValue placeholder="Выберите размер" />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="small">Small (4 vCPU, 16GB RAM)</SelectItem>
                        <SelectItem value="medium">Medium (8 vCPU, 32GB RAM)</SelectItem>
                        <SelectItem value="large">Large (16 vCPU, 64GB RAM)</SelectItem>
                        <SelectItem value="xlarge">XLarge (32 vCPU, 128GB RAM)</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setIsDeployDialogOpen(false)}>
                    Отмена
                  </Button>
                  <Button onClick={simulateDeployment}>
                    <Play className="mr-2 h-4 w-4" />
                    Начать развертывание
                  </Button>
                </DialogFooter>
              </>
            ) : (
              <div className="py-8">
                <div className="space-y-4">
                  {deploymentSteps.map((step) => {
                    const isComplete = deployStep > step.id
                    const isCurrent = deployStep === step.id
                    
                    return (
                      <motion.div
                        key={step.id}
                        initial={{ opacity: 0.5 }}
                        animate={{ opacity: isComplete || isCurrent ? 1 : 0.5 }}
                        className={cn(
                          "flex items-center gap-4 rounded-lg border p-4 transition-all",
                          isCurrent && "border-primary bg-primary/5",
                          isComplete && "border-success/30 bg-success/5"
                        )}
                      >
                        <div className="flex h-8 w-8 items-center justify-center rounded-full">
                          {isComplete ? (
                            <CheckCircle className="h-6 w-6 text-success" />
                          ) : isCurrent ? (
                            <Loader2 className="h-6 w-6 text-primary animate-spin" />
                          ) : (
                            <Clock className="h-6 w-6 text-muted-foreground" />
                          )}
                        </div>
                        <div className="flex-1">
                          <div className="font-medium">{step.name}</div>
                          <div className="text-sm text-muted-foreground">
                            {step.description}
                          </div>
                        </div>
                        {isCurrent && (
                          <div className="text-sm text-primary">In progress...</div>
                        )}
                      </motion.div>
                    )
                  })}
                </div>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>

      {/* Resource Overview */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Server className="h-4 w-4" />
              Compute Instances
            </div>
            <div className="text-2xl font-bold">24</div>
            <div className="text-xs text-success">+3 this week</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <HardDrive className="h-4 w-4" />
              Storage Used
            </div>
            <div className="text-2xl font-bold">12.4 TB</div>
            <div className="text-xs text-muted-foreground">of 50 TB</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Cpu className="h-4 w-4" />
              GPU Units
            </div>
            <div className="text-2xl font-bold">8</div>
            <div className="text-xs text-muted-foreground">6 in use</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Network className="h-4 w-4" />
              Network Bandwidth
            </div>
            <div className="text-2xl font-bold">8.2 Gbps</div>
            <div className="text-xs text-muted-foreground">of 10 Gbps</div>
          </CardContent>
        </Card>
      </div>

      {/* Resource Cards */}
      <div className="grid gap-4 sm:grid-cols-2">
        {infrastructureResources.map((resource, index) => {
          const Icon = typeIcons[resource.type as keyof typeof typeIcons]
          
          return (
            <motion.div
              key={resource.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="hover:border-primary/50 transition-colors">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{resource.name}</CardTitle>
                      <p className="text-xs text-muted-foreground">
                        {resource.region} &middot; {resource.type}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="h-2 w-2 rounded-full bg-success" />
                    <span className="text-sm text-success capitalize">
                      {resource.status}
                    </span>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  {resource.cpu && (
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">CPU</span>
                        <span>{resource.cpu.used} / {resource.cpu.total} vCPU</span>
                      </div>
                      <Progress 
                        value={(resource.cpu.used / resource.cpu.total) * 100} 
                        className="h-1.5" 
                      />
                    </div>
                  )}
                  {resource.memory && (
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Memory</span>
                        <span>{resource.memory.used} / {resource.memory.total} GB</span>
                      </div>
                      <Progress 
                        value={(resource.memory.used / resource.memory.total) * 100} 
                        className="h-1.5" 
                      />
                    </div>
                  )}
                  {resource.storage && (
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Storage</span>
                        <span>{resource.storage.used} / {resource.storage.total} TB</span>
                      </div>
                      <Progress 
                        value={(resource.storage.used / resource.storage.total) * 100} 
                        className="h-1.5" 
                      />
                    </div>
                  )}
                  {resource.bandwidth && (
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Bandwidth</span>
                        <span>{resource.bandwidth.used} / {resource.bandwidth.total} Gbps</span>
                      </div>
                      <Progress 
                        value={(resource.bandwidth.used / resource.bandwidth.total) * 100} 
                        className="h-1.5" 
                      />
                    </div>
                  )}
                  {resource.gpus && (
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">GPUs</span>
                        <span>{resource.gpus.used} / {resource.gpus.total} units</span>
                      </div>
                      <Progress 
                        value={(resource.gpus.used / resource.gpus.total) * 100} 
                        className="h-1.5" 
                      />
                    </div>
                  )}
                </CardContent>
              </Card>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}
