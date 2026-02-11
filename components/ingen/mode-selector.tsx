"use client"

import type React from "react"
import { useState, useCallback } from "react"

import { useINGENStore, type RoleMode } from "@/lib/store"
import { ROLE_LABELS, ROLE_DESCRIPTIONS } from "@/lib/generators"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { User, Briefcase, Package, Code, Palette, TrendingUp, Headphones, Shield, ChevronDown, Users, Gavel } from "lucide-react"

const ROLE_ICONS: Record<RoleMode, React.ComponentType<{ className?: string }>> = {
  founder: Briefcase,
  "chief-of-staff": User,
  "product-manager": Package,
  engineering: Code,
  design: Palette,
  sales: TrendingUp,
  "customer-success": Headphones,
  "it-admin": Shield,
  hr: Users,
  legal: Gavel,
}

interface ModeSelectorProps {
  variant?: "default" | "landing"
  onSelect?: (mode: RoleMode) => void
}

export function ModeSelector({ variant = "default", onSelect }: ModeSelectorProps) {
  const [open, setOpen] = useState(false)
  const selectedMode = useINGENStore((state) => state.profile.selectedMode)
  const setProfile = useINGENStore((state) => state.setProfile)
  const seedData = useINGENStore((state) => state.seedData)

  const CurrentIcon = ROLE_ICONS[selectedMode]

  const handleRoleClick = useCallback(
    (mode: RoleMode) => {
      console.log("[v0] ModeSelector: clicked on role:", mode)
      console.log("[v0] ModeSelector: current mode:", selectedMode)

      if (mode === selectedMode) {
        setOpen(false)
        return
      }

      // Close dropdown first
      setOpen(false)

      // Update profile with new mode
      console.log("[v0] ModeSelector: setting new mode:", mode)
      setProfile({ selectedMode: mode })

      // Re-seed data for the new role after a brief delay
      setTimeout(() => {
        console.log("[v0] ModeSelector: seeding data for new role")
        seedData()
        onSelect?.(mode)
      }, 50)
    },
    [selectedMode, setProfile, seedData, onSelect],
  )

  const roles = Object.keys(ROLE_LABELS) as RoleMode[]

  return (
    <DropdownMenu open={open} onOpenChange={setOpen}>
      <DropdownMenuTrigger asChild>
        <Button
          variant={variant === "landing" ? "outline" : "ghost"}
          className={
            variant === "landing"
              ? "gap-2 bg-surface/50 border-border/50 hover:bg-surface hover:border-accent-blue/50"
              : "gap-2"
          }
        >
          <CurrentIcon className="h-4 w-4" />
          <span className="hidden sm:inline">{ROLE_LABELS[selectedMode]}</span>
          <ChevronDown className="h-3 w-3 text-muted-foreground" />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" className="w-72 bg-popover/95 backdrop-blur-xl border-border/50">
        <DropdownMenuLabel className="text-xs text-muted-foreground uppercase tracking-wider">
          {variant === "landing" ? "View as" : "Switch Role"}
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        {roles.map((mode) => {
          const Icon = ROLE_ICONS[mode]
          const isActive = selectedMode === mode
          return (
            <DropdownMenuItem
              key={mode}
              onSelect={() => handleRoleClick(mode)}
              className={`flex items-start gap-3 p-3 cursor-pointer ${isActive ? "bg-accent-blue/10 focus:bg-accent-blue/15" : ""}`}
            >
              <Icon className={`h-4 w-4 mt-0.5 ${isActive ? "text-accent-blue" : "text-muted-foreground"}`} />
              <div className="flex-1 min-w-0">
                <p className={`text-sm font-black ${isActive ? "text-accent-blue" : ""}`}>{ROLE_LABELS[mode]}</p>
                <p className="text-xs text-muted-foreground line-clamp-1">{ROLE_DESCRIPTIONS[mode]}</p>
              </div>
              {isActive && <span className="text-xs text-accent-blue font-bold">Active</span>}
            </DropdownMenuItem>
          )
        })}
      </DropdownMenuContent>
    </DropdownMenu>
  )
}
