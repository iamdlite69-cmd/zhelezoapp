"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { 
  ShoppingCart, 
  Search, 
  Filter,
  Cpu,
  Server,
  HardDrive,
  Zap,
  Radio,
  Check,
  Clock
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription, CardFooter } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog"
import { marketplaceItems } from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import { useTranslations, useLocale, localize } from "@/lib/use-i18n"
import { Label } from "@/components/ui/label"

const typeIcons: Record<string, React.ElementType> = {
  Desktop: Server,
  Laptop: Cpu,
  Tablet: Radio,
  Drone: Zap,
  BioKit: HardDrive,
}

export default function MarketplacePage() {
  const t = useTranslations()
  const locale = useLocale()
  const [searchQuery, setSearchQuery] = useState("")
  const [typeFilter, setTypeFilter] = useState("all")
  const [selectedItem, setSelectedItem] = useState<typeof marketplaceItems[0] | null>(null)
  const [rentDuration, setRentDuration] = useState("1")

  const filteredItems = marketplaceItems.filter((item) => {
    const matchesSearch = localize(item.name, locale).toLowerCase().includes(searchQuery.toLowerCase())
    const matchesType = typeFilter === "all" || item.type === typeFilter
    return matchesSearch && matchesType
  })

  const calculateCost = (price: number) => {
    return price
  }

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div>
        <h1 className="text-2xl font-bold tracking-tight">{t.marketplacePage.title}</h1>
        <p className="text-muted-foreground">
          {t.marketplacePage.description}
        </p>
      </div>

      {/* Filters */}
      <Card>
        <CardContent className="p-4">
          <div className="flex flex-col gap-4 sm:flex-row">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <Input
                placeholder={t.marketplacePage.searchPlaceholder}
                className="pl-10"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
              />
            </div>
            <Select value={typeFilter} onValueChange={setTypeFilter}>
              <SelectTrigger className="w-full sm:w-40">
                <Filter className="mr-2 h-4 w-4" />
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="all">{t.marketplacePage.allTypes}</SelectItem>
                <SelectItem value="Desktop">Desktop</SelectItem>
                <SelectItem value="Laptop">Laptop</SelectItem>
                <SelectItem value="Tablet">Tablet</SelectItem>
                <SelectItem value="Drone">Drone</SelectItem>
                <SelectItem value="BioKit">BioKit</SelectItem>
              </SelectContent>
            </Select>
          </div>
        </CardContent>
      </Card>

      {/* Resource Grid */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filteredItems.map((item, index) => {
          const Icon = typeIcons[item.type] || Server
          
          return (
            <motion.div
              key={item.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: index * 0.05 }}
            >
              <Card className={cn(
                "relative overflow-hidden transition-all hover:border-primary/50",
                !item.available && "opacity-60"
              )}>
                {!item.available && (
                  <div className="absolute inset-0 z-10 flex items-center justify-center bg-background/80">
                    <div className="flex items-center gap-2 rounded-full bg-muted px-4 py-2 text-sm">
                      <Clock className="h-4 w-4" />
                      {t.marketplacePage.currentlyUnavailable}
                    </div>
                  </div>
                )}
                <CardHeader className="pb-2">
                  <div className="flex items-start justify-between">
                    <div className="flex items-center gap-3">
                      <img src={item.image} alt={typeof item.name === 'string' ? item.name : localize(item.name, locale)} className="h-12 w-12 rounded-xl object-cover" />
                      <div>
                        <CardTitle className="text-base">{localize(item.name, locale)}</CardTitle>
                        <p className="text-xs text-primary">{item.type}</p>
                        <p className="text-xs text-muted-foreground">{localize(item.provider, locale)}</p>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <p className="text-sm text-muted-foreground">{localize(item.specs, locale)}</p>
                  <div className="flex items-baseline gap-1">
                    <span className="text-3xl font-bold text-primary">
                      {item.price.toLocaleString("ru-RU")} ₽
                    </span>
                  </div>
                  <p className="text-xs text-muted-foreground">{t.marketplacePage.priceDisclaimer}</p>
                </CardContent>
                <CardFooter>
                  <Button 
                    className="w-full" 
                    disabled={!item.available}
                    onClick={() => setSelectedItem(item)}
                  >
                    <ShoppingCart className="mr-2 h-4 w-4" />
                    {t.marketplacePage.rentNow}
                  </Button>
                </CardFooter>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Rent Dialog */}
      <Dialog open={!!selectedItem} onOpenChange={() => setSelectedItem(null)}>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t.marketplacePage.rentResource}</DialogTitle>
            <DialogDescription>
              {t.marketplacePage.configureRental} {localize(selectedItem?.name ?? "", locale)}
            </DialogDescription>
          </DialogHeader>
          {selectedItem && (
            <div className="space-y-4 py-4">
              <div className="rounded-lg border border-border bg-secondary/20 p-4">
                <div className="flex items-center gap-3">
                  {(() => {
                    const Icon = typeIcons[selectedItem.type] || Server
                    return (
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/20">
                        <Icon className="h-5 w-5 text-primary" />
                      </div>
                    )
                  })()}
                  <div>
                    <div className="font-medium">{localize(selectedItem.name, locale)}</div>
                    <div className="text-sm text-muted-foreground">{localize(selectedItem.specs, locale)}</div>
                  </div>
                </div>
              </div>
              
              <div>
                <Label>{t.marketplacePage.rentalDuration}</Label>
                <Select value={rentDuration} onValueChange={setRentDuration}>
                  <SelectTrigger className="mt-2">
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="1">1 {t.marketplacePage.hoursLabel}</SelectItem>
                    <SelectItem value="4">4 {t.marketplacePage.hoursLabel}</SelectItem>
                    <SelectItem value="8">8 {t.marketplacePage.hoursLabel}</SelectItem>
                    <SelectItem value="24">24 {t.marketplacePage.hoursLabel}</SelectItem>
                    <SelectItem value="168">1 week</SelectItem>
                  </SelectContent>
                </Select>
              </div>

              <div className="rounded-lg border border-border p-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">{t.marketplacePage.unitPrice}</span>
                  <span>{selectedItem.price.toLocaleString("ru-RU")} ₽</span>
                </div>
                <div className="flex items-center justify-between mt-2">
                  <span className="text-muted-foreground">{t.marketplacePage.duration}</span>
                  <span>{rentDuration} {t.marketplacePage.hoursLabel}</span>
                </div>
                <div className="border-t border-border my-3" />
                <div className="flex items-center justify-between font-medium">
                  <span>{t.marketplacePage.total}</span>
                  <span className="text-xl text-primary">
                    {calculateCost(selectedItem.price).toLocaleString("ru-RU")} ₽
                  </span>
                </div>
                <p className="text-xs text-muted-foreground mt-2">{t.marketplacePage.priceDisclaimer}</p>
              </div>
            </div>
          )}
          <DialogFooter>
            <Button variant="outline" onClick={() => setSelectedItem(null)}>
              {t.marketplacePage.cancel}
            </Button>
            <Button onClick={() => setSelectedItem(null)}>
              <Check className="mr-2 h-4 w-4" />
              {t.marketplacePage.confirmRental}
            </Button>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </div>
  )
}
