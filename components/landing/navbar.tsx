"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname, useRouter } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import { Menu, X } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Logo } from "@/components/logo"
import { useTranslations } from "@/lib/use-i18n"
import { locales } from "@/lib/i18n"

const navLinks = [
  { href: "#features", key: "features" },
  { href: "#pricing", key: "pricing" },
  { href: "#how-it-works", key: "howItWorks" },
  { href: "/docs", key: "docs" },
] as const

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const router = useRouter()
  const pathname = usePathname()
  const t = useTranslations()
  const locale = pathname?.split("/")[1] === "en" ? "en" : "ru"

  return (
    <header className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center">
          <Logo size="md" />
        </Link>

        {/* Desktop Navigation */}
        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-muted-foreground transition-colors hover:text-foreground"
            >
              {t.navbar[link.key]}
            </Link>
          ))}
        </div>

        <div className="hidden items-center gap-3 md:flex">
          <Button variant="ghost" asChild>
            <Link href="/signin">{t.navbar.signIn}</Link>
          </Button>
          <Button asChild className="glow-sm">
            <Link href="/signup">{t.navbar.getStarted}</Link>
          </Button>
          <div className="flex items-center gap-2 rounded-full border border-border bg-card px-2 py-1">
            {locales.map((localeOption) => (
              <button
                key={localeOption}
                type="button"
                className={localeOption === locale ? "rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground" : "rounded-full px-3 py-1 text-sm text-muted-foreground hover:bg-primary/10"}
                onClick={() => {
                  const currentPath = pathname?.replace(/^\/(ru|en)/, "") || "/"
                  router.push(`/${localeOption}${currentPath}`)
                }}
              >
                {localeOption.toUpperCase()}
              </button>
            ))}
          </div>
        </div>

        {/* Mobile Menu Button */}
        <button
          className="md:hidden"
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Меню"
        >
          {isOpen ? (
            <X className="h-6 w-6" />
          ) : (
            <Menu className="h-6 w-6" />
          )}
        </button>
      </nav>

      {/* Mobile Navigation */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="border-b border-border bg-background md:hidden"
          >
            <div className="flex flex-col gap-4 px-4 py-6">
              {navLinks.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                  onClick={() => setIsOpen(false)}
                >
                  {t.navbar[link.key]}
                </Link>
              ))}
              <div className="flex flex-col gap-2 pt-4">
                <Button variant="ghost" asChild>
                  <Link href="/signin">{t.navbar.signIn}</Link>
                </Button>
                <Button asChild>
                  <Link href="/signup">{t.navbar.getStarted}</Link>
                </Button>
                <div className="mt-2 flex items-center gap-2 rounded-full border border-border bg-card px-2 py-1">
                  {locales.map((localeOption) => (
                    <button
                      key={localeOption}
                      type="button"
                      className={localeOption === locale ? "rounded-full bg-primary px-3 py-1 text-sm font-semibold text-primary-foreground" : "rounded-full px-3 py-1 text-sm text-muted-foreground hover:bg-primary/10"}
                      onClick={() => {
                        const currentPath = pathname?.replace(/^\/(ru|en)/, "") || "/"
                        router.push(`/${localeOption}${currentPath}`)
                      }}
                    >
                      {localeOption.toUpperCase()}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
