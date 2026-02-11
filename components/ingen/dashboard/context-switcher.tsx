
"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Activity, Code2, LineChart, Shield, Zap, Users } from "lucide-react"
import { cn } from "@/lib/utils"

export type FounderMode = "CEO" | "COO" | "BUILDER" | "STRATEGIC"

interface ContextSwitcherProps {
  currentMode: FounderMode
  onModeChange: (mode: FounderMode) => void
}

const MODES = [
  { id: "CEO", label: "CEO View", icon: Activity, color: "text-white" },
  { id: "COO", label: "COO View", icon: Zap, color: "text-emerald-400" },
  { id: "ENGINEERING", label: "Engineering", icon: Code2, color: "text-blue-400" },
  { id: "DESIGN", label: "Design", icon: Users, color: "text-pink-400" },
  { id: "SALES", label: "Sales", icon: LineChart, color: "text-green-400" },
  { id: "LEGAL", label: "Legal", icon: Shield, color: "text-yellow-400" },
  { id: "HR", label: "HR Suite", icon: Users, color: "text-orange-400" },
  { id: "STRATEGIC", label: "Strategic", icon: LineChart, color: "text-purple-400" },
]

export function ContextSwitcher({ currentMode, onModeChange }: ContextSwitcherProps) {
  const [isOpen, setIsOpen] = useState(false)

  return (
    <div className="relative z-50">
      <div className="bg-zinc-900/80 backdrop-blur-xl border border-white/10 p-1 rounded-full inline-flex items-center gap-1 shadow-2xl">
        {MODES.map((mode) => {
          const isActive = currentMode === mode.id
          return (
            <button
              key={mode.id}
              onClick={() => onModeChange(mode.id as FounderMode)}
              className={cn(
                "relative px-4 py-2 rounded-full text-xs font-bold transition-all duration-300 flex items-center gap-2 group",
                isActive
                  ? "text-black"
                  : "text-gray-400 hover:text-white hover:bg-white/5"
              )}
            >
              {isActive && (
                <motion.div
                  layoutId="active-pill"
                  className="absolute inset-0 bg-white rounded-full shadow-lg"
                  transition={{ type: "spring", stiffness: 300, damping: 30 }}
                />
              )}
              <span className="relative z-10 flex items-center gap-2">
                <mode.icon className={cn("h-3 w-3", isActive ? "text-black" : mode.color)} />
                {mode.label}
              </span>
            </button>
          )
        })}
      </div>
    </div>
  )
}
