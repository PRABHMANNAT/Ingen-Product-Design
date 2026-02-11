"use client"

import { cn } from "@/lib/utils"
import type { HTMLAttributes } from "react"

export interface PillProps extends HTMLAttributes<HTMLSpanElement> {
  variant?: "default" | "outline" | "status"
  status?: "default" | "active" | "success" | "warning" | "error" | "info"
  size?: "sm" | "md"
  dot?: boolean
}

export function Pill({
  className,
  variant = "default",
  status = "default",
  size = "md",
  dot = false,
  children,
  ...props
}: PillProps) {
  const statusColors = {
    default: {
      dot: "bg-muted-foreground",
      ring: "ring-muted-foreground/30",
      text: "text-muted-foreground",
    },
    active: {
      dot: "bg-accent-blue",
      ring: "ring-accent-blue/30",
      text: "text-accent-blue",
    },
    success: {
      dot: "bg-accent-green",
      ring: "ring-accent-green/30",
      text: "text-accent-green",
    },
    warning: {
      dot: "bg-accent-amber",
      ring: "ring-accent-amber/30",
      text: "text-accent-amber",
    },
    error: {
      dot: "bg-accent-red",
      ring: "ring-accent-red/30",
      text: "text-accent-red",
    },
    info: {
      dot: "bg-accent-pink",
      ring: "ring-accent-pink/30",
      text: "text-accent-pink",
    },
  }

  const sizeStyles = {
    sm: "h-5 px-2 text-xs gap-1",
    md: "h-6 px-2.5 text-xs gap-1.5",
  }

  const colors = statusColors[status]

  return (
    <span
      className={cn(
        "inline-flex items-center rounded-full font-medium",
        "transition-colors duration-150",
        sizeStyles[size],
        variant === "outline" && `ring-1 ${colors.ring} ${colors.text}`,
        variant === "status" && `ring-1 ${colors.ring} text-foreground/80`,
        variant === "default" && "bg-secondary text-secondary-foreground",
        className,
      )}
      {...props}
    >
      {(dot || variant === "status") && <span className={cn("size-1.5 rounded-full", colors.dot)} />}
      {children}
    </span>
  )
}
