"use client"

import { motion } from "framer-motion"
import { 
  Monitor, 
  Brain, 
  Radio, 
  ShoppingCart, 
  TrendingUp, 
  Shield 
} from "lucide-react"
import { features } from "@/lib/mock-data"
import { useLocale, useTranslations, localize } from "@/lib/use-i18n"

const iconMap: Record<string, React.ElementType> = {
  Monitor,
  Brain,
  Radio,
  ShoppingCart,
  TrendingUp,
  Shield,
}

export function Features() {
  const t = useTranslations()
  const locale = useLocale()
  return (
    <section id="features" className="relative py-24">
      {/* Background accent */}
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
            {t.features.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {t.features.subtitle}
          </p>
        </motion.div>

        <div className="mt-16 grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature, index) => {
            const Icon = iconMap[feature.icon]
            return (
              <motion.div
                key={localize(feature.title, locale)}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="group relative overflow-hidden rounded-xl border border-border bg-card p-6 transition-all hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
              >
                <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-lg bg-primary/10 text-primary transition-colors group-hover:bg-primary/20">
                  <Icon className="h-6 w-6" />
                </div>
                <h3 className="mb-2 text-lg font-semibold">{localize(feature.title, locale)}</h3>
                <p className="text-sm text-muted-foreground">
                  {localize(feature.description, locale)}
                </p>
                {/* Hover glow effect */}
                <div className="pointer-events-none absolute -inset-px rounded-xl opacity-0 transition-opacity group-hover:opacity-100">
                  <div className="absolute inset-0 rounded-xl bg-gradient-to-r from-primary/10 via-transparent to-primary/10" />
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
