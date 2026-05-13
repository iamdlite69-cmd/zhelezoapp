"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  FolderKanban, 
  Plus, 
  MoreHorizontal,
  Users,
  Monitor,
  DollarSign,
  Play,
  Pause,
  Settings,
  Trash2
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
import { Textarea } from "@/components/ui/textarea"
import { projects } from "@/lib/mock-data"
import { cn } from "@/lib/utils"

const statusColors = {
  active: "bg-success",
  paused: "bg-warning",
  archived: "bg-muted-foreground",
}

const statusLabels: Record<string, string> = {
  active: "Активный",
  paused: "Приостановлен",
  archived: "Архивный",
}

export default function ProjectsPage() {
  const [isCreateDialogOpen, setIsCreateDialogOpen] = useState(false)

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">Проекты</h1>
          <p className="text-muted-foreground">
            Управляйте рабочими пространствами и командными проектами
          </p>
        </div>
        <Dialog open={isCreateDialogOpen} onOpenChange={setIsCreateDialogOpen}>
          <DialogTrigger asChild>
            <Button className="glow">
              <Plus className="mr-2 h-4 w-4" />
              Новый проект
            </Button>
          </DialogTrigger>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Создать новый проект</DialogTitle>
              <DialogDescription>
                Настройте новое рабочее пространство для команды
              </DialogDescription>
            </DialogHeader>
            <div className="space-y-4 py-4">
              <div>
                <Label htmlFor="project-name">Название проекта</Label>
                <Input id="project-name" placeholder="Например, Климатические исследования" className="mt-2" />
              </div>
              <div>
                <Label htmlFor="description">Описание</Label>
                <Textarea 
                  id="description" 
                  placeholder="Опишите ваш проект..." 
                  className="mt-2" 
                />
              </div>
              <div>
                <Label htmlFor="budget">Бюджет (₽)</Label>
                <Input 
                  id="budget" 
                  type="number" 
                  placeholder="10000" 
                  className="mt-2" 
                />
              </div>
            </div>
            <DialogFooter>
              <Button variant="outline" onClick={() => setIsCreateDialogOpen(false)}>
                Отмена
              </Button>
              <Button onClick={() => setIsCreateDialogOpen(false)}>
                Создать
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
              <FolderKanban className="h-4 w-4" />
              Всего проектов
            </div>
            <div className="text-2xl font-bold">{projects.length}</div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-success">
              <Play className="h-4 w-4" />
              Активные проекты
            </div>
            <div className="text-2xl font-bold text-success">
              {projects.filter((p) => p.status === "active").length}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <Monitor className="h-4 w-4" />
              Всего устройств
            </div>
            <div className="text-2xl font-bold">
              {projects.reduce((sum, p) => sum + p.devices, 0)}
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="p-4">
            <div className="flex items-center gap-2 text-sm text-muted-foreground">
              <DollarSign className="h-4 w-4" />
              Общий бюджет
            </div>
            <div className="text-2xl font-bold">
              {projects.reduce((sum, p) => sum + p.budget, 0).toLocaleString("ru-RU")} ₽
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Project Grid */}
      <div className="grid gap-4 sm:grid-cols-2">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: index * 0.05 }}
          >
            <Card className="hover:border-primary/50 transition-colors">
              <CardHeader className="flex flex-row items-start justify-between pb-2">
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary/20">
                    <FolderKanban className="h-6 w-6 text-primary" />
                  </div>
                  <div>
                    <CardTitle className="text-base">{project.name}</CardTitle>
                    <div className="flex items-center gap-2 mt-1">
                      <span
                        className={cn(
                          "h-2 w-2 rounded-full",
                          statusColors[project.status as keyof typeof statusColors]
                        )}
                      />
                      <span className="text-xs text-muted-foreground">
                        {statusLabels[project.status] || project.status}
                      </span>
                    </div>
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
                      {project.status === "active" ? (
                        <>
                          <Pause className="mr-2 h-4 w-4" />
                          Пауза
                        </>
                      ) : (
                        <>
                          <Play className="mr-2 h-4 w-4" />
                          Возобновить
                        </>
                      )}
                    </DropdownMenuItem>
                    <DropdownMenuItem>
                      <Settings className="mr-2 h-4 w-4" />
                      Настройки
                    </DropdownMenuItem>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem className="text-destructive">
                      <Trash2 className="mr-2 h-4 w-4" />
                      Архивировать
                    </DropdownMenuItem>
                  </DropdownMenuContent>
                </DropdownMenu>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="grid grid-cols-3 gap-4 text-center">
                  <div className="rounded-lg bg-secondary/50 p-3">
                    <div className="flex items-center justify-center gap-1 text-sm">
                      <Users className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{project.members}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">Участников</div>
                  </div>
                  <div className="rounded-lg bg-secondary/50 p-3">
                    <div className="flex items-center justify-center gap-1 text-sm">
                      <Monitor className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">{project.devices}</span>
                    </div>
                    <div className="text-xs text-muted-foreground">Устройств</div>
                  </div>
                  <div className="rounded-lg bg-secondary/50 p-3">
                    <div className="flex items-center justify-center gap-1 text-sm">
                      <DollarSign className="h-4 w-4 text-muted-foreground" />
                      <span className="font-medium">
                        {Math.round(project.budget / 1000)}K ₽
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground">Бюджет</div>
                  </div>
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-muted-foreground">Использовано бюджета</span>
                    <span>
                      {project.spent.toLocaleString("ru-RU")} ₽ / {project.budget.toLocaleString("ru-RU")} ₽
                    </span>
                  </div>
                  <Progress 
                    value={(project.spent / project.budget) * 100} 
                    className={cn(
                      "h-2",
                      (project.spent / project.budget) > 0.9 && "[&>div]:bg-destructive"
                    )}
                  />
                </div>
              </CardContent>
            </Card>
          </motion.div>
        ))}
      </div>
    </div>
  )
}
