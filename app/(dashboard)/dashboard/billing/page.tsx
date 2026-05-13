"use client"

import { 
  CreditCard, 
  Download, 
  Plus, 
  Check,
  AlertCircle,
  Clock
} from "lucide-react"
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Progress } from "@/components/ui/progress"
import { billingHistory, pricingPlans } from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import { useTranslations, useLocale, localize } from "@/lib/use-i18n"

const currentPlan = pricingPlans[1] // Professional

const usageSummary = {
  insurance: { label: "Страхование", used: 156, limit: 200, unit: "ед." },
  devices: { label: "Устройства", used: 450, limit: 1000, unit: "шт." },
  maintenance: { label: "Обслуживание", used: 2.4, limit: 5, unit: "выезда" },
  aiAgents: { label: "AI агенты", used: 18, limit: 25, unit: "агента" },
}

export default function BillingPage() {
  const t = useTranslations()
  const locale = useLocale()

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold tracking-tight">{t.billing.title}</h1>
          <p className="text-muted-foreground">
            {t.billing.description}
          </p>
        </div>
        <Button variant="outline">
          <CreditCard className="mr-2 h-4 w-4" />
          {t.billing.paymentMethods}
        </Button>
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        {/* Current Plan */}
        <div className="lg:col-span-2 space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle>{t.billing.currentPlan}</CardTitle>
                  <CardDescription>{t.billing.activeSubscription}</CardDescription>
                </div>
                <span className="rounded-full bg-primary/10 px-3 py-1 text-sm font-medium text-primary">
                  {localize(currentPlan.name, locale)}
                </span>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              <div className="flex items-baseline gap-2">
                {currentPlan.price !== null ? (
                  <>
                    <span className="text-4xl font-bold">{currentPlan.price.toLocaleString("ru-RU")} ₽</span>
                    <span className="text-muted-foreground">по плану</span>
                  </>
                ) : (
                  <span className="text-4xl font-bold">По запросу</span>
                )}
              </div>
              
              <div className="grid gap-4 sm:grid-cols-2">
                {Object.entries(usageSummary).map(([key, usage]) => (
                  <div key={key} className="rounded-lg border border-border p-4">
                    <div className="flex justify-between text-sm mb-2">
                      <span className="text-muted-foreground">{usage.label}</span>
                      <span>{usage.used} / {usage.limit} {usage.unit}</span>
                    </div>
                    <Progress value={(usage.used / usage.limit) * 100} className="h-2" />
                  </div>
                ))}
              </div>

              <div className="flex gap-3">
                <Button>{t.billing.upgrade}</Button>
                <Button variant="outline">{t.billing.viewDetails}</Button>
              </div>
            </CardContent>
          </Card>

          {/* Billing History */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <div>
                <CardTitle>{t.billing.billingHistory}</CardTitle>
                <CardDescription>{t.billing.recentInvoices}</CardDescription>
              </div>
              <Button variant="outline" size="sm">
                <Download className="mr-2 h-4 w-4" />
                {t.billing.exportAll}
              </Button>
            </CardHeader>
            <CardContent>
              <div className="space-y-3">
                {billingHistory.map((invoice) => (
                  <div
                    key={invoice.id}
                    className="flex items-center justify-between rounded-lg border border-border p-4"
                  >
                    <div className="flex items-center gap-4">
                      <div className={cn(
                        "flex h-10 w-10 items-center justify-center rounded-full",
                        invoice.status === "paid" ? "bg-success/10" : "bg-warning/10"
                      )}>
                        {invoice.status === "paid" ? (
                          <Check className="h-5 w-5 text-success" />
                        ) : (
                          <Clock className="h-5 w-5 text-warning" />
                        )}
                      </div>
                      <div>
                        <div className="font-medium">{invoice.description}</div>
                        <div className="text-sm text-muted-foreground">
                          {new Date(invoice.date).toLocaleDateString(locale, {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          })}
                        </div>
                      </div>
                    </div>
                    <div className="flex items-center gap-4">
                      <div className="text-right">
                        <div className="font-medium">{invoice.amount.toLocaleString("ru-RU")} ₽</div>
                        <div className={cn(
                          "text-sm capitalize",
                          invoice.status === "paid" ? "text-success" : "text-warning"
                        )}>
                          {invoice.status}
                        </div>
                      </div>
                      <Button variant="ghost" size="icon">
                        <Download className="h-4 w-4" />
                      </Button>
                    </div>
                  </div>
                ))}
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Sidebar */}
        <div className="space-y-6">
          {/* Next Invoice */}
          <Card>
            <CardHeader>
              <CardTitle className="text-base">{t.billing.nextInvoice}</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-3xl font-bold">5 240 ₽</div>
              <p className="text-sm text-muted-foreground mt-1">
                {new Date("2024-05-01").toLocaleDateString(locale, {
                  year: "numeric",
                  month: "long",
                  day: "numeric",
                })}
              </p>
              <div className="mt-4 rounded-lg bg-secondary/50 p-3">
                <div className="flex items-center gap-2 text-sm">
                  <AlertCircle className="h-4 w-4 text-primary" />
                  <span>{t.billing.autoPay}</span>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Payment Methods */}
          <Card>
            <CardHeader className="flex flex-row items-center justify-between">
              <CardTitle className="text-base">{t.billing.paymentMethods}</CardTitle>
              <Button variant="ghost" size="icon">
                <Plus className="h-4 w-4" />
              </Button>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex items-center gap-3 rounded-lg border border-primary/50 bg-primary/5 p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded bg-secondary">
                  <CreditCard className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{t.billing.visaEnding}</div>
                  <div className="text-xs text-muted-foreground">{t.billing.expires} 12/25</div>
                </div>
                <span className="text-xs text-primary">{t.billing.default}</span>
              </div>
              <div className="flex items-center gap-3 rounded-lg border border-border p-3">
                <div className="flex h-10 w-10 items-center justify-center rounded bg-secondary">
                  <CreditCard className="h-5 w-5" />
                </div>
                <div className="flex-1">
                  <div className="text-sm font-medium">{t.billing.mastercardEnding}</div>
                  <div className="text-xs text-muted-foreground">{t.billing.expires} 03/26</div>
                </div>
              </div>
            </CardContent>
          </Card>

          {/* Need Help */}
          <Card>
            <CardContent className="p-4">
              <h3 className="font-medium mb-2">{t.billing.needHelp}</h3>
              <p className="text-sm text-muted-foreground mb-4">
                {t.billing.supportContact}
              </p>
              <Button variant="outline" className="w-full">
                {t.dashboard.support}
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  )
}
