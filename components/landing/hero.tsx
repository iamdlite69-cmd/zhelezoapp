"use client"

import Link from "next/link"
import { motion } from "framer-motion"
import { ArrowRight, Play } from "lucide-react"
import { Button } from "@/components/ui/button"
import { useTranslations } from "@/lib/use-i18n"

const partners = [
  "Т-Банк",
  "Яндекс",
  "Сколково",
  "Иннополис",
  "ФРИИ",
  "Студстартап",
]

export function Hero() {
  const t = useTranslations()

  return (
    <section className="relative min-h-screen overflow-hidden pt-16">
      {/* Background Grid Pattern */}
      <div className="absolute inset-0 grid-pattern opacity-30" />
      
      {/* Animated Glow Orbs */}
      <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-[128px]" />
      <div className="absolute bottom-1/4 right-1/4 h-64 w-64 rounded-full bg-primary/10 blur-[96px]" />

      <div className="relative mx-auto max-w-7xl px-4 py-24 sm:px-6 lg:px-8 lg:py-32">
        <div className="grid gap-12 lg:grid-cols-2 lg:gap-8">
          {/* Left Column - Text Content */}
          <div className="flex flex-col justify-center">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="mb-6"
            >
              <span className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-primary opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-primary" />
                </span>
                {t.hero.badge}
              </span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-6xl"
            >
              {t.hero.title}
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="mt-6 text-lg text-muted-foreground text-pretty sm:text-xl"
            >
              {t.hero.subtitle}
            </motion.p>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="mt-8 flex flex-wrap gap-4"
            >
              <Button size="lg" asChild className="glow">
                <Link href="/signup">
                  {t.hero.primaryAction}
                  <ArrowRight className="ml-2 h-4 w-4" />
                </Link>
              </Button>
              <Button size="lg" variant="outline" asChild>
                <Link href="#demo">
                  <Play className="mr-2 h-4 w-4" />
                  {t.hero.secondaryAction}
                </Link>
              </Button>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, delay: 0.4 }}
              className="mt-12"
            >
              <p className="mb-4 text-sm text-muted-foreground">
                {t.hero.partnersLabel}
              </p>
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                {partners.map((partner) => (
                  <span
                    key={partner}
                    className="text-lg font-semibold text-muted-foreground/60"
                  >
                    {partner}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Right Column - Visual */}
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="relative flex items-center justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-lg">
              {/* Dashboard Preview Card */}
              <div className="rounded-xl border border-border bg-card p-4 shadow-2xl">
                <div className="mb-4 flex items-center gap-2">
                  <div className="h-3 w-3 rounded-full bg-destructive/60" />
                  <div className="h-3 w-3 rounded-full bg-warning/60" />
                  <div className="h-3 w-3 rounded-full bg-success/60" />
                  <span className="ml-2 text-xs text-muted-foreground">
                    панель.железоапп.рф
                  </span>
                </div>
                
                {/* Fake Dashboard Content */}
                <div className="space-y-4">
                  {/* Stats Row */}
                  <div className="grid grid-cols-3 gap-3">
                    {[
                      { label: "Устройств", value: "12.8K" },
                      { label: "AI агентов", value: "342" },
                      { label: "Подключений", value: "1.2K" },
                    ].map((stat) => (
                      <div
                        key={stat.label}
                        className="rounded-lg bg-secondary/50 p-3"
                      >
                        <div className="text-xs text-muted-foreground">
                          {stat.label}
                        </div>
                        <div className="text-lg font-bold text-primary">
                          {stat.value}
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* Fake Chart */}
                  <div className="rounded-lg bg-secondary/30 p-4">
                    <div className="mb-2 text-xs text-muted-foreground">
                      Использование инфраструктуры
                    </div>
                    <div className="flex items-end gap-1 h-24">
                      {[40, 65, 45, 80, 55, 70, 90, 60, 75, 85, 50, 95].map(
                        (height, i) => (
                          <motion.div
                            key={i}
                            initial={{ height: 0 }}
                            animate={{ height: `${height}%` }}
                            transition={{ duration: 0.5, delay: 0.5 + i * 0.05 }}
                            className="flex-1 rounded-sm bg-primary/60"
                          />
                        )
                      )}
                    </div>
                  </div>

                  {/* Device List Preview */}
                  <div className="space-y-2">
                    {[
                      { name: "Агродрон DJI Matrice", status: "online" },
                      { name: "Полевой планшет Panasonic", status: "online" },
                      { name: "Биосканер NanoLab", status: "warning" },
                    ].map((device) => (
                      <div
                        key={device.name}
                        className="flex items-center justify-between rounded-lg bg-secondary/30 px-3 py-2"
                      >
                        <span className="text-sm">{device.name}</span>
                        <span
                          className={`h-2 w-2 rounded-full ${
                            device.status === "online"
                              ? "bg-success"
                              : "bg-warning"
                          }`}
                        />
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Floating Cards */}
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 0.8 }}
                className="absolute -left-8 top-1/4 rounded-lg border border-border bg-card p-3 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-primary/20 flex items-center justify-center">
                    <span className="text-primary text-xs font-bold">AI</span>
                  </div>
                  <div>
                    <div className="text-xs font-medium">Агент активен</div>
                    <div className="text-xs text-muted-foreground">
                      Предиктивное обслуживание
                    </div>
                  </div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5, delay: 1 }}
                className="absolute -right-4 bottom-1/4 rounded-lg border border-success/30 bg-card p-3 shadow-lg"
              >
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-success animate-pulse" />
                  <span className="text-xs text-success">
                    Все системы работают
                  </span>
                </div>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
