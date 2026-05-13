"use client"

import { useState } from "react"
import { Wrench, RefreshCcw, ArrowRight } from "lucide-react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { inventoryItems } from "@/lib/mock-data"
import { useTranslations } from "@/lib/use-i18n"
import { cn } from "@/lib/utils"

const statusStyles: Record<string, string> = {
  online: "bg-emerald-500/10 text-emerald-500",
  warning: "bg-amber-500/10 text-amber-500",
  offline: "bg-red-500/10 text-red-500",
  active: "bg-emerald-500/10 text-emerald-500",
}

export default function InventoryPage() {
  const t = useTranslations()
  const [items, setItems] = useState(inventoryItems)

  const updateItem = (id: string, changes: Partial<typeof inventoryItems[number]>) => {
    setItems((current) => current.map((item) => item.id === id ? { ...item, ...changes } : item))
  }

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t.inventoryPage.title}</h1>
        <p className="text-muted-foreground mt-2">{t.inventoryPage.description}</p>
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        {items.map((item) => (
          <Card key={item.id} className="overflow-hidden">
            <CardHeader>
              <div className="flex items-start justify-between gap-4">
                <div>
                  <CardTitle>{item.name}</CardTitle>
                  <CardDescription>
                    {item.employee} · {item.role}
                  </CardDescription>
                </div>
                <span className={cn(
                  "rounded-full px-3 py-1 text-xs font-semibold",
                  statusStyles[item.status] ?? "bg-muted text-foreground"
                )}>
                  {item.status}
                </span>
              </div>
            </CardHeader>

            <CardContent className="grid gap-3 sm:grid-cols-2">
              <div>
                <p className="text-sm text-muted-foreground">{t.inventoryPage.state}</p>
                <p className="font-medium">{item.state}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{t.inventoryPage.location}</p>
                <p className="font-medium">{item.location}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{t.inventoryPage.warranty}</p>
                <p className="font-medium">{item.warranty}</p>
              </div>
              <div>
                <p className="text-sm text-muted-foreground">{t.inventoryPage.maintenance}</p>
                <p className="font-medium">{item.maintenance}</p>
              </div>
              <div className="sm:col-span-2">
                <p className="text-sm text-muted-foreground">{t.inventoryPage.service}</p>
                <p className="font-medium">{item.service}</p>
              </div>
            </CardContent>

            <div className="flex flex-col gap-2 border-t border-border p-4 sm:flex-row sm:items-center sm:justify-between">
              <div className="flex flex-wrap gap-2">
                <Button variant="outline" size="sm" onClick={() => updateItem(item.id, { state: "maintenance", status: "warning" })}>
                  <Wrench className="mr-2 h-4 w-4" />
                  {t.inventoryPage.requestMaintenance}
                </Button>
                <Button variant="outline" size="sm" onClick={() => updateItem(item.id, { state: "recycled", status: "offline" })}>
                  <RefreshCcw className="mr-2 h-4 w-4" />
                  {t.inventoryPage.recycle}
                </Button>
              </div>
              <Button variant="secondary" size="sm" onClick={() => updateItem(item.id, { employee: "Не назначен", role: "Ожидает" })}>
                <ArrowRight className="mr-2 h-4 w-4" />
                {t.inventoryPage.unassign}
              </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  )
}
