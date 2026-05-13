"use client"

import { useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { motion, AnimatePresence } from "framer-motion"
import {
  LayoutDashboard,
  Monitor,
  Radio,
  Brain,
  Server,
  ShoppingCart,
  BarChart3,
  CreditCard,
  Bell,
  FolderKanban,
  Users,
  Settings,
  HelpCircle,
  MessageSquare,
  Book,
  Package,
  ChevronLeft,
  ChevronRight,
} from "lucide-react"
import { Logo } from "@/components/logo"
import { cn } from "@/lib/utils"
import { Button } from "@/components/ui/button"
import { useTranslations } from "@/lib/use-i18n"

export function Sidebar() {
  const t = useTranslations()
  const pathname = usePathname()
  const [collapsed, setCollapsed] = useState(false)

  const navigation = [
    { name: t.dashboard.overview, href: "/dashboard", icon: LayoutDashboard },
    { name: t.dashboard.devices, href: "/dashboard/devices", icon: Monitor },
    { name: t.dashboard.inventory, href: "/dashboard/inventory", icon: Package },
    { name: t.dashboard.iot, href: "/dashboard/iot", icon: Radio },
    { name: t.dashboard.aiAgents, href: "/dashboard/ai-agents", icon: Brain },
    { name: t.dashboard.infrastructure, href: "/dashboard/infrastructure", icon: Server },
    { name: t.dashboard.marketplace, href: "/dashboard/marketplace", icon: ShoppingCart },
    { name: t.dashboard.analytics, href: "/dashboard/analytics", icon: BarChart3 },
    { name: t.dashboard.billing, href: "/dashboard/billing", icon: CreditCard },
    { name: t.dashboard.alerts, href: "/dashboard/alerts", icon: Bell },
    { name: t.dashboard.projects, href: "/dashboard/projects", icon: FolderKanban },
    { name: t.dashboard.team, href: "/dashboard/team", icon: Users },
  ]

  const secondaryNav = [
    { name: t.dashboard.docs, href: "/docs", icon: Book },
    { name: t.dashboard.support, href: "/dashboard/support", icon: MessageSquare },
    { name: t.dashboard.settings, href: "/dashboard/settings", icon: Settings },
    { name: t.dashboard.help, href: "/help", icon: HelpCircle },
  ]

  return (
    <aside
      className={cn(
        "fixed inset-y-0 left-0 z-50 flex flex-col border-r border-sidebar-border bg-sidebar transition-all duration-300",
        collapsed ? "w-16" : "w-64"
      )}
    >
      {/* Logo */}
      <div className="flex h-16 items-center justify-between border-b border-sidebar-border px-4">
        <Link href="/dashboard">
          <Logo size="sm" showText={!collapsed} />
        </Link>
        <Button
          variant="ghost"
          size="icon"
          className="h-8 w-8"
          onClick={() => setCollapsed(!collapsed)}
        >
          {collapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <ChevronLeft className="h-4 w-4" />
          )}
        </Button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto py-4">
        <ul className="space-y-1 px-2">
          {navigation.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-primary"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                  )}
                >
                  <item.icon className={cn("h-5 w-5 shrink-0", isActive && "text-sidebar-primary")} />
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        className="truncate"
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                  {isActive && (
                    <motion.div
                      layoutId="activeIndicator"
                      className="absolute left-0 h-8 w-1 rounded-r-full bg-sidebar-primary"
                    />
                  )}
                </Link>
              </li>
            )
          })}
        </ul>

        {/* Divider */}
        <div className="my-4 border-t border-sidebar-border" />

        {/* Secondary Navigation */}
        <ul className="space-y-1 px-2">
          {secondaryNav.map((item) => {
            const isActive = pathname === item.href
            return (
              <li key={item.name}>
                <Link
                  href={item.href}
                  className={cn(
                    "flex items-center gap-3 rounded-lg px-3 py-2 text-sm transition-all",
                    isActive
                      ? "bg-sidebar-accent text-sidebar-foreground"
                      : "text-sidebar-foreground/70 hover:bg-sidebar-accent hover:text-sidebar-foreground"
                  )}
                >
                  <item.icon className="h-5 w-5 shrink-0" />
                  <AnimatePresence>
                    {!collapsed && (
                      <motion.span
                        initial={{ opacity: 0, width: 0 }}
                        animate={{ opacity: 1, width: "auto" }}
                        exit={{ opacity: 0, width: 0 }}
                        className="truncate"
                      >
                        {item.name}
                      </motion.span>
                    )}
                  </AnimatePresence>
                </Link>
              </li>
            )
          })}
        </ul>
      </nav>

      {/* User Profile */}
      <div className="border-t border-sidebar-border p-4">
        <div className={cn("flex items-center gap-3", collapsed && "justify-center")}>
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-primary/20 text-sm font-medium text-primary">
            АП
          </div>
          <AnimatePresence>
            {!collapsed && (
              <motion.div
                initial={{ opacity: 0, width: 0 }}
                animate={{ opacity: 1, width: "auto" }}
                exit={{ opacity: 0, width: 0 }}
                className="overflow-hidden"
              >
                <div className="text-sm font-medium truncate">Анна Петрова</div>
                <div className="text-xs text-sidebar-foreground/70 truncate">
                  Администратор
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </aside>
  )
}
