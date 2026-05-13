"use client"

import { motion } from "framer-motion"
import { howItWorks } from "@/lib/mock-data"
import { useTranslations, useLocale, localize } from "@/lib/use-i18n"

export function HowItWorks() {
  const t = useTranslations()
  const locale = useLocale()
  return (
    <section id="how-it-works" className="relative py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center"
        >
          <h2 className="text-3xl font-bold tracking-tight sm:text-4xl">
            {t.howItWorks.title}
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-muted-foreground">
            {t.howItWorks.subtitle}
          </p>
        </motion.div>

        <div className="mt-16 relative">
          {/* Connection Line */}
          <div className="absolute left-1/2 top-0 hidden h-full w-px -translate-x-1/2 bg-gradient-to-b from-primary/50 via-primary to-primary/50 lg:block" />

          <div className="grid gap-12 lg:gap-0">
            {howItWorks.map((step, index) => (
              <motion.div
                key={step.step}
                initial={{ opacity: 0, x: index % 2 === 0 ? -20 : 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className={`relative flex flex-col lg:flex-row items-center gap-8 ${
                  index % 2 === 0 ? "lg:flex-row" : "lg:flex-row-reverse"
                }`}
              >
                {/* Content Card */}
                <div className={`flex-1 ${index % 2 === 0 ? "lg:text-right" : "lg:text-left"}`}>
                  <div className={`inline-block rounded-xl border border-border bg-card p-6 shadow-lg transition-all hover:border-primary/50 hover:shadow-primary/10 ${
                    index % 2 === 0 ? "lg:ml-auto" : "lg:mr-auto"
                  } max-w-md`}>
                    <h3 className="text-xl font-semibold">{localize(step.title, locale)}</h3>
                    <p className="mt-2 text-muted-foreground">{localize(step.description, locale)}</p>
                  </div>
                </div>

                {/* Step Number */}
                <div className="relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-4 border-background bg-primary text-2xl font-bold text-primary-foreground shadow-lg">
                  {step.step}
                </div>

                {/* Spacer for alignment */}
                <div className="flex-1 hidden lg:block" />
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
