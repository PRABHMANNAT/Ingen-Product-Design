"use client"

import type React from "react"

import { useINGENStore } from "@/lib/store"
import { ROLE_QUICK_COMMANDS } from "@/lib/generators"
import { Button } from "@/components/ui/button"
import { useRouter } from "next/navigation"
import {
  FileText,
  CheckSquare,
  Presentation,
  Calendar,
  Send,
  AlertTriangle,
  MoreHorizontal,
  Sparkles,
} from "lucide-react"

const COMMAND_ICONS: Record<string, React.ComponentType<{ className?: string }>> = {
  "/summarize": FileText,
  "/extract-tasks": CheckSquare,
  "/brief": FileText,
  "/decision": AlertTriangle,
  "/weekly-os": Calendar,
  "/board-deck": Presentation,
  "/send-followup": Send,
  "/schedule": Calendar,
  "/triage": AlertTriangle,
  "/approve": CheckSquare,
}

export function QuickRunStrip() {
  const router = useRouter()
  const { profile, setCommandPaletteOpen } = useINGENStore()
  const commands = ROLE_QUICK_COMMANDS[profile.selectedMode] || []
  const visibleCommands = commands.slice(0, 4)

  const handleCommand = (cmd: string) => {
    if (cmd === "/weekly-os") {
      router.push("/demo/weekly")
    } else if (cmd === "/board-deck") {
      router.push("/demo/weekly")
    } else if (cmd === "/decision") {
      router.push("/demo/decisions")
    } else {
      setCommandPaletteOpen(true)
    }
  }

  return (
    <div className="flex items-center gap-2 flex-wrap">
      <span className="text-xs text-muted-foreground flex items-center gap-1.5">
        <Sparkles className="h-3 w-3 text-accent-pink" />
        Quick Run
      </span>
      {visibleCommands.map((cmd) => {
        const Icon = COMMAND_ICONS[cmd] || FileText
        return (
          <Button
            key={cmd}
            variant="outline"
            size="sm"
            className="h-7 gap-1.5 text-xs bg-surface/50 border-border/50 hover:bg-surface hover:border-accent-blue/50"
            onClick={() => handleCommand(cmd)}
          >
            <Icon className="h-3 w-3" />
            {cmd}
          </Button>
        )
      })}
      {commands.length > 4 && (
        <Button variant="ghost" size="sm" className="h-7 gap-1.5 text-xs" onClick={() => setCommandPaletteOpen(true)}>
          <MoreHorizontal className="h-3 w-3" />
          More
        </Button>
      )}
    </div>
  )
}
