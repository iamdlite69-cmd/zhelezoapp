"use client"

import { cn } from "@/lib/utils"

interface LogoProps {
  className?: string
  size?: "sm" | "md" | "lg"
  showText?: boolean
}

export function Logo({ className, size = "md", showText = true }: LogoProps) {
  const sizes = {
    sm: { icon: "w-6 h-6", text: "text-lg" },
    md: { icon: "w-8 h-8", text: "text-xl" },
    lg: { icon: "w-12 h-12", text: "text-3xl" },
  }

  return (
    <div className={cn("flex items-center gap-2", className)}>
      <div className={cn("relative", sizes[size].icon)}>
        {/* Stylized Iron/Hardware Logo */}
        <svg
          viewBox="0 0 40 40"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          className="w-full h-full"
        >
          {/* Outer hexagon */}
          <path
            d="M20 2L35.32 11V29L20 38L4.68 29V11L20 2Z"
            className="fill-primary/20 stroke-primary"
            strokeWidth="1.5"
          />
          {/* Inner structure - represents hardware/circuit */}
          <path
            d="M20 8L28.66 13V23L20 28L11.34 23V13L20 8Z"
            className="fill-primary/40 stroke-primary"
            strokeWidth="1"
          />
          {/* Center node */}
          <circle cx="20" cy="18" r="4" className="fill-primary" />
          {/* Connection lines */}
          <line x1="20" y1="14" x2="20" y2="8" className="stroke-primary" strokeWidth="1.5" />
          <line x1="23.5" y1="16" x2="28" y2="13" className="stroke-primary" strokeWidth="1.5" />
          <line x1="16.5" y1="16" x2="12" y2="13" className="stroke-primary" strokeWidth="1.5" />
          {/* Bottom pulse indicator */}
          <path
            d="M14 32L17 32L19 28L21 36L23 32L26 32"
            className="stroke-primary"
            strokeWidth="1.5"
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>
      </div>
      {showText && (
        <span className={cn("font-bold tracking-tight", sizes[size].text)}>
          <span className="text-foreground">ZHELEZО</span>
          <span className="text-primary">APP</span>
        </span>
      )}
    </div>
  )
}
