import { notFound } from "next/navigation"
import LandingPage from "../page"
import { locales, type Locale } from "@/lib/i18n"

export const dynamicParams = false

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }))
}

export default async function LocalizedLandingPage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params

  if (!locales.includes(locale as Locale)) {
    notFound()
  }

  return <LandingPage />
}
