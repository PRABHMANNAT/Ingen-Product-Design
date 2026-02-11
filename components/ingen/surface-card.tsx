"use client"

import { cn } from "@/lib/utils"
import { forwardRef, type HTMLAttributes } from "react"

export interface SurfaceCardProps extends HTMLAttributes<HTMLDivElement> {
  variant?: "default" | "elevated" | "interactive" | "subtle"
  glow?: "none" | "blue" | "green" | "red" | "pink"
  noPadding?: boolean
}

export const SurfaceCard = forwardRef<HTMLDivElement, SurfaceCardProps>(
  ({ className, variant = "default", glow = "none", noPadding = false, children, ...props }, ref) => {
    const glowStyles = {
      none: "",
      blue: "shadow-accent-blue/20 hover:shadow-accent-blue/30",
      green: "shadow-accent-green/20 hover:shadow-accent-green/30",
      red: "shadow-accent-red/20 hover:shadow-accent-red/30",
      pink: "shadow-accent-pink/20 hover:shadow-accent-pink/30",
    }

    const variantStyles = {
      default: "bg-gradient-to-b from-surface-subtle to-surface-strong",
      elevated: "bg-gradient-to-b from-surface to-surface-strong shadow-xl shadow-black/20",
      interactive:
        "bg-gradient-to-b from-surface-subtle to-surface-strong hover:from-surface hover:to-surface-hover hover:-translate-y-0.5 cursor-pointer",
      subtle: "bg-surface-subtle",
    }

    return (
      <div
        ref={ref}
        className={cn(
          "relative rounded-2xl",
          "ring-1 ring-white/10",
          "shadow-lg shadow-black/10",
          "transition-all duration-200 ease-out",
          variantStyles[variant],
          glowStyles[glow],
          !noPadding && "p-4",
          className,
        )}
        {...props}
      >
        {/* Inner highlight */}
        <div className="pointer-events-none absolute inset-0 rounded-2xl ring-1 ring-inset ring-white/5" />
        <div className="relative z-10">{children}</div>
      </div>
    )
  },
)

SurfaceCard.displayName = "SurfaceCard"
