"use client"

import { useEffect, useState, useCallback } from "react"
import { useINGENStore } from "@/lib/store"
import { ROLE_QUICK_COMMANDS } from "@/lib/generators"
import {
  Command,
  CommandEmpty,
  CommandGroup,
  CommandInput,
  CommandItem,
  CommandList,
  CommandSeparator,
} from "@/components/ui/command"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import {
  FileText,
  CheckSquare,
  Presentation,
  Calendar,
  Send,
  AlertTriangle,
  UserPlus,
  CheckCircle,
  ArrowRight,
  Sparkles,
  LayoutDashboard,
  MessageSquare,
  FolderKanban,
  Map,
  Settings,
  Search,
} from "lucide-react"
import { useRouter } from "next/navigation"

const COMMANDS = [
  {
    id: "summarize",
    label: "/summarize",
    description: "Summarize selected content",
    icon: FileText,
    category: "generate",
  },
  {
    id: "extract-tasks",
    label: "/extract-tasks",
    description: "Extract action items",
    icon: CheckSquare,
    category: "generate",
  },
  { id: "brief", label: "/brief", description: "Create a brief document", icon: FileText, category: "generate" },
  { id: "decision", label: "/decision", description: "Log a decision", icon: AlertTriangle, category: "generate" },
  {
    id: "weekly-os",
    label: "/weekly-os",
    description: "Generate Weekly OS report",
    icon: LayoutDashboard,
    category: "generate",
  },
  {
    id: "board-deck",
    label: "/board-deck",
    description: "Generate board deck",
    icon: Presentation,
    category: "generate",
  },
  {
    id: "send-followup",
    label: "/send-followup",
    description: "Draft follow-up message",
    icon: Send,
    category: "action",
  },
  { id: "schedule", label: "/schedule", description: "Schedule a meeting", icon: Calendar, category: "action" },
  {
    id: "triage",
    label: "/triage",
    description: "Triage and prioritize items",
    icon: AlertTriangle,
    category: "action",
  },
  { id: "onboard", label: "/onboard", description: "Build My Office wizard", icon: UserPlus, category: "action" },
  { id: "approve", label: "/approve", description: "Create approval request", icon: CheckCircle, category: "action" },
  { id: "handoff", label: "/handoff", description: "Export and handoff", icon: ArrowRight, category: "action" },
]

const NAVIGATION = [
  { id: "home", label: "Go to Home", path: "/demo/home", icon: LayoutDashboard },
  { id: "rooms", label: "Go to Rooms", path: "/demo/room/r1", icon: MessageSquare },
  { id: "work", label: "Go to Work", path: "/demo/work", icon: FolderKanban },
  { id: "weekly", label: "Go to Weekly OS", path: "/demo/weekly", icon: Calendar },
  { id: "decisions", label: "Go to Decisions", path: "/demo/decisions", icon: AlertTriangle },
  { id: "map", label: "Go to Work Graph", path: "/demo/map", icon: Map },
  { id: "integrations", label: "Go to Integrations", path: "/demo/integrations", icon: Settings },
]

export function CommandPalette() {
  const router = useRouter()
  const { commandPaletteOpen, setCommandPaletteOpen, profile, addArtifact, addCommandRun } = useINGENStore()
  const [search, setSearch] = useState("")

  const pinnedCommands = ROLE_QUICK_COMMANDS[profile.selectedMode] || []

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === "k" && (e.metaKey || e.ctrlKey)) {
        e.preventDefault()
        setCommandPaletteOpen(!commandPaletteOpen)
      }
    }

    document.addEventListener("keydown", down)
    return () => document.removeEventListener("keydown", down)
  }, [commandPaletteOpen, setCommandPaletteOpen])

  const handleCommand = useCallback(
    (commandId: string) => {
      setCommandPaletteOpen(false)
      setSearch("")

      // Handle navigation
      const nav = NAVIGATION.find((n) => n.id === commandId)
      if (nav) {
        router.push(nav.path)
        return
      }

      // Handle commands
      const command = COMMANDS.find((c) => c.id === commandId)
      if (command) {
        // Special routing for certain commands
        if (commandId === "onboard") {
          router.push("/demo/onboarding")
          return
        }
        if (commandId === "weekly-os") {
          router.push("/demo/weekly")
          return
        }
        if (commandId === "board-deck") {
          router.push("/demo/weekly")
          return
        }
        if (commandId === "decision") {
          router.push("/demo/decisions")
          return
        }

        // Log the command run
        addCommandRun({
          id: `cmd-${Date.now()}`,
          command: command.label,
          inputs: ["current-context"],
          artifactsCreated: [],
          exportsExecuted: [],
          timestamp: new Date().toISOString(),
          mode: profile.selectedMode,
        })
      }
    },
    [router, setCommandPaletteOpen, addCommandRun, profile.selectedMode],
  )

  return (
    <Dialog open={commandPaletteOpen} onOpenChange={setCommandPaletteOpen}>
      <DialogContent className="overflow-hidden p-0 shadow-2xl border-border/50 bg-popover/95 backdrop-blur-xl max-w-2xl">
        <Command className="bg-transparent">
          <div className="flex items-center border-b border-border/50 px-4">
            <Search className="mr-2 h-4 w-4 shrink-0 text-muted-foreground" />
            <CommandInput
              placeholder="Type a command or search..."
              value={search}
              onValueChange={setSearch}
              className="h-12 border-0 bg-transparent focus:ring-0 placeholder:text-muted-foreground/60"
            />
            <kbd className="ml-auto text-xs text-muted-foreground bg-muted px-1.5 py-0.5 rounded">ESC</kbd>
          </div>
          <CommandList className="max-h-[400px] overflow-y-auto p-2">
            <CommandEmpty className="py-6 text-center text-sm text-muted-foreground">No results found.</CommandEmpty>

            {/* Pinned commands for current role */}
            {pinnedCommands.length > 0 && (
              <CommandGroup
                heading={
                  <span className="flex items-center gap-2 text-xs text-muted-foreground uppercase tracking-wider">
                    <Sparkles className="h-3 w-3 text-accent-pink" />
                    Pinned for {profile.selectedMode.replace("-", " ")}
                  </span>
                }
              >
                {pinnedCommands.map((cmdLabel) => {
                  const cmd = COMMANDS.find((c) => c.label === cmdLabel)
                  if (!cmd) return null
                  return (
                    <CommandItem
                      key={cmd.id}
                      value={cmd.label}
                      onSelect={() => handleCommand(cmd.id)}
                      className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer data-[selected=true]:bg-accent-blue/10 data-[selected=true]:text-accent-blue"
                    >
                      <cmd.icon className="h-4 w-4 text-accent-pink" />
                      <div className="flex flex-col gap-0.5">
                        <span className="font-medium">{cmd.label}</span>
                        <span className="text-xs text-muted-foreground">{cmd.description}</span>
                      </div>
                    </CommandItem>
                  )
                })}
              </CommandGroup>
            )}

            <CommandSeparator className="my-2" />

            {/* Generate commands */}
            <CommandGroup heading="Generate">
              {COMMANDS.filter((c) => c.category === "generate").map((cmd) => (
                <CommandItem
                  key={cmd.id}
                  value={cmd.label}
                  onSelect={() => handleCommand(cmd.id)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer data-[selected=true]:bg-accent-blue/10"
                >
                  <cmd.icon className="h-4 w-4 text-muted-foreground" />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium">{cmd.label}</span>
                    <span className="text-xs text-muted-foreground">{cmd.description}</span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandSeparator className="my-2" />

            {/* Action commands */}
            <CommandGroup heading="Actions">
              {COMMANDS.filter((c) => c.category === "action").map((cmd) => (
                <CommandItem
                  key={cmd.id}
                  value={cmd.label}
                  onSelect={() => handleCommand(cmd.id)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer data-[selected=true]:bg-accent-blue/10"
                >
                  <cmd.icon className="h-4 w-4 text-muted-foreground" />
                  <div className="flex flex-col gap-0.5">
                    <span className="font-medium">{cmd.label}</span>
                    <span className="text-xs text-muted-foreground">{cmd.description}</span>
                  </div>
                </CommandItem>
              ))}
            </CommandGroup>

            <CommandSeparator className="my-2" />

            {/* Navigation */}
            <CommandGroup heading="Navigation">
              {NAVIGATION.map((nav) => (
                <CommandItem
                  key={nav.id}
                  value={nav.label}
                  onSelect={() => handleCommand(nav.id)}
                  className="flex items-center gap-3 px-3 py-2.5 rounded-lg cursor-pointer data-[selected=true]:bg-accent-blue/10"
                >
                  <nav.icon className="h-4 w-4 text-muted-foreground" />
                  <span>{nav.label}</span>
                </CommandItem>
              ))}
            </CommandGroup>
          </CommandList>
          <div className="flex items-center justify-between border-t border-border/50 px-4 py-2 text-xs text-muted-foreground">
            <div className="flex items-center gap-4">
              <span className="flex items-center gap-1">
                <kbd className="bg-muted px-1 py-0.5 rounded text-[10px]">↑</kbd>
                <kbd className="bg-muted px-1 py-0.5 rounded text-[10px]">↓</kbd>
                to navigate
              </span>
              <span className="flex items-center gap-1">
                <kbd className="bg-muted px-1 py-0.5 rounded text-[10px]">↵</kbd>
                to select
              </span>
            </div>
            <span className="flex items-center gap-1">
              <kbd className="bg-muted px-1 py-0.5 rounded text-[10px]">⌘</kbd>
              <kbd className="bg-muted px-1 py-0.5 rounded text-[10px]">K</kbd>
              to open
            </span>
          </div>
        </Command>
      </DialogContent>
    </Dialog>
  )
}
