"use client"

import { usePathname } from "next/navigation"
import { translations, localize } from "./i18n"
import type { Locale } from "./i18n"

export function useLocale(): Locale {
  const pathname = usePathname()
  const locale = pathname?.split("/")[1]
  return locale === "en" ? "en" : "ru"
}

export function useTranslations() {
  const locale = useLocale()
  return translations[locale]
}

export { localize }
export type { Locale }
