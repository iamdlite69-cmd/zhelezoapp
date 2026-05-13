"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { Check } from "lucide-react"
import { Button } from "@/components/ui/button"
import { pricingPlans } from "@/lib/mock-data"
import { cn } from "@/lib/utils"
import { useTranslations, useLocale, localize } from "@/lib/use-i18n"

export function Pricing() {
  const t = useTranslations()
  const locale = useLocale()
  return (
    <section id="pricing" className="relative py-24">
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-primary/5 to-transparent" />
      
      <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t.pricing.title.split(" ").slice(0, -1).join(" ")} <span className="text-gradient">{t.pricing.title.split(" ").slice(-1)}</span>
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {t.pricing.description}
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 lg:grid-cols-3">
          {pricingPlans.map((plan, index) => (
            <motion.div
              key={localize(plan.name, locale)}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className={cn(
                "relative rounded-2xl border p-8 transition-all",
                plan.highlighted
                  ? "border-primary bg-card shadow-xl shadow-primary/10 scale-105"
                  : "border-border bg-card/50 hover:border-primary/50"
              )}
            >
              {plan.highlighted && (
                <div className="absolute -top-4 left-1/2 -translate-x-1/2 rounded-full bg-primary px-4 py-1 text-sm font-medium text-primary-foreground">
                  Популярный
                </div>
              )}

              <div className="mb-6">
                <h3 className="text-xl font-semibold">{localize(plan.name, locale)}</h3>
                <p className="mt-2 text-sm text-muted-foreground">
                  {localize(plan.description, locale)}
                </p>
              </div>

              <div className="mb-6">
                {plan.price !== null ? (
                  <div className="flex items-baseline gap-2">
                    <span className="text-4xl font-bold">{plan.price.toLocaleString('ru-RU')} ₽</span>
                    <span className="text-muted-foreground">по плану</span>
                  </div>
                ) : (
                  <div className="text-4xl font-bold">По запросу</div>
                )}
              </div>

              <Button
                className={cn(
                  "w-full",
                  plan.highlighted ? "glow" : ""
                )}
                variant={plan.highlighted ? "default" : "outline"}
                asChild
              >
                <Link href="/signup">
                  {plan.price !== null ? t.pricing.startNow : t.pricing.contact}
                </Link>
              </Button>

              <ul className="mt-8 space-y-3">
                {plan.features.map((feature) => (
                  <li key={localize(feature, locale)} className="flex items-start gap-3">
                    <Check className="h-5 w-5 shrink-0 text-primary" />
                    <span className="text-sm text-muted-foreground">
                      {localize(feature, locale)}
                    </span>
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
