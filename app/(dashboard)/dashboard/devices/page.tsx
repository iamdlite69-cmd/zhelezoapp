"use client"

import { useState } from "react"
import { useTranslations } from "@/lib/use-i18n"
import { motion } from "framer-motion"
import { 
  Search, 
  Plus, 
  Filter, 
  MoreHorizontal, 
  Monitor,
  Server,
  Radio,
  Cpu,
  RefreshCw,
  Power,
  Settings,
  Trash2
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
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
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { devices } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const typeIcons = {
  compute: Server,
  edge: Cpu,
  gateway: Radio,
  sensor: Radio,
  specialized: Monitor,
}

const statusColors = {
  online: "bg-success",
  offline: "bg-destructive",
  warning: "bg-warning",
}

export default function DevicesPage() {
  const t = useTranslations()
  const [searchQuery, setSearchQuery] = useState("")
  const [statusFilter, setStatusFilter] = useState("all")
  const [isAddDialogOpen, setIsAddDialogOpen] = useState(false)

  const filteredDevices = devices.filter((device) => {
    const matchesSearch = device.name.toLowerCase().includes(searchQuery.toLowerCase())
    const matchesStatus = statusFilter === "all" || device.status === statusFilter
    return matchesSearch && matchesStatus
  })

  const stats = {
    total: devices.length,
    online: devices.filter((d) => d.status === "online").length,
    offline: devices.filter((d) => d.status === "offline").length,
    warning: devices.filter((d) => d.status === "warning").length,
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t.devices.title}</h1>
          <p className="text-muted-foreground">
            {t.devices.description}
          </p>
        </div>
        <Dialog open={isAddDialogOpen} onOpenChange={setIsAddDialogOpen}>
          <DialogTrigger asChild>
            <Button className="glow">
              <Plus className="mr-2 h-4 w-4" />
              {t.devices.addDevice}
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>{t.devices.addNewDevice}</DialogTitle>
              <DialogDescription>
                {t.devices.addDeviceDescription}
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="device-name">{t.devices.deviceName}</Label>
                <Input id="device-name" placeholder="e.g., GPU Кластер Альфа" className="mt-2" />
              </div>
              <div>
                <Label htmlFor="device-type">{t.devices.deviceType}</Label>
                <Select>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder={t.devices.searchPlaceholder} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="compute">Compute</SelectItem>
                    <SelectItem value="edge">Edge</SelectItem>
                    <SelectItem value="gateway">Gateway</SelectItem>
                    <SelectItem value="sensor">Sensor</SelectItem>
                    <SelectItem value="specialized">Specialized</SelectItem>
                  </SelectContent>
                </Select>
              </div>
              <div>
                <Label htmlFor="location">{t.devices.location}</Label>
                <Select>
                  <SelectTrigger className="mt-2">
                    <SelectValue placeholder={t.devices.searchPlaceholder} />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="moscow">Москва</SelectItem>
                    <SelectItem value="spb">Санкт-Петербург</SelectItem>
                    <SelectItem value="kazan">Казань</SelectItem>
                    <SelectItem value="novosibirsk">Новосибирск</SelectItem>
                    <SelectItem value="ekaterinburg">Екатеринбург</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsAddDialogOpen(false)}>
                {t.devices.cancel}
              </Button>
              <Button onClick={() => setIsAddDialogOpen(false)}>
                {t.devices.addNewDevice}
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 sm:grid-cols-4">
        {[
          { label: "Всего устройств", value: stats.total, color: "text-foreground" },
          { label: "Онлайн", value: stats.online, color: "text-success" },
          { label: "Офлайн", value: stats.offline, color: "text-destructive" },
          { label: "Предупреждения", value: stats.warning, color: "text-warning" },
        ].map((stat) => (
          <Card key={stat.label}>
            <CardContent className="p-4">
              <div className="text-sm text-muted-foreground">{stat.label}</div>
              <div className={cn("text-2xl font-bold", stat.color)}>{stat.value}</div>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={t.devices.searchPlaceholder}
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={statusFilter} onValueChange={setStatusFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.devices.allStatus}</SelectItem>
                <SelectItem value="online">{t.devices.online}</SelectItem>
                <SelectItem value="offline">{t.devices.offline}</SelectItem>
                <SelectItem value="warning">{t.devices.warning}</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Device List */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredDevices.map((device, index) => {
          const Icon = typeIcons[device.type as keyof typeof typeIcons] || Monitor
          return (
            <motion.div
              key={device.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className="group hover:border-primary/50 transition-colors">
                <CardHeader className="flex flex-row items-center justify-between pb-2">
                  <div className="flex items-center gap-3">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    <div>
                      <CardTitle className="text-base">{device.name}</CardTitle>
                      <p className="text-xs text-muted-foreground">
                        {device.location} &middot; {device.type}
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
                        <RefreshCw className="mr-2 h-4 w-4" />
                        Restart
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Settings className="mr-2 h-4 w-4" />
                        Configure
                      </DropdownMenuItem>
                      <DropdownMenuItem>
                        <Power className="mr-2 h-4 w-4" />
                        Power Off
                      </DropdownMenuItem>
                      <DropdownMenuSeparator />
                      <DropdownMenuItem className="text-destructive">
                        <Trash2 className="mr-2 h-4 w-4" />
                        Remove
                      </DropdownMenuItem>
                    </DropdownMenuContent>
                  </DropdownMenu>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center gap-2 mb-4">
                    <span
                      className={cn(
                        "h-2 w-2 rounded-full",
                        statusColors[device.status as keyof typeof statusColors]
                      )}
                    />
                    <span className="text-sm capitalize">{device.status}</span>
                    <span className="text-xs text-muted-foreground ml-auto">
                      Uptime: {device.uptime}
                    </span>
                  </div>
                  <div className="space-y-3">
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">CPU</span>
                        <span>{device.cpu}%</span>
                      </div>
                      <Progress value={device.cpu} className="h-1.5" />
                    </div>
                    <div>
                      <div className="flex justify-between text-xs mb-1">
                        <span className="text-muted-foreground">Memory</span>
                        <span>{device.memory}%</span>
                      </div>
                      <Progress value={device.memory} className="h-1.5" />
                    </div>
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
