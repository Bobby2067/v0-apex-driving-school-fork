import type React from "react"
import { cn } from "@/lib/cn"

interface GlassCardProps {
  children: React.ReactNode
  variant?: "dark" | "light"
  className?: string
  as?: "div" | "article" | "section"
  hover?: boolean
}

export function GlassCard({
  children,
  variant = "light",
  className,
  as: Component = "div",
  hover = false,
}: GlassCardProps) {
  return (
    <Component
      className={cn(
        variant === "dark"
          ? "bg-white/10 backdrop-blur-xl border border-white/15 shadow-lg rounded-2xl"
          : "bg-card/80 backdrop-blur-md border border-border shadow-sm rounded-2xl",
        hover && "card-hover cursor-pointer",
        className,
      )}
    >
      {children}
    </Component>
  )
}
