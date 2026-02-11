"use client"

import type React from "react"
import Image from "next/image"

import { useEffect, useState } from "react"
import Link from "next/link"
import { usePathname } from "next/navigation"
import { useINGENStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import { ModeSelector } from "@/components/ingen/mode-selector"
import { CommandPalette } from "@/components/ingen/command-palette"
import { GuidedDemo } from "@/components/ingen/guided-demo"
import { RightPanel } from "@/components/ingen/right-panel"
import { Button } from "@/components/ui/button"
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip"
import { Switch } from "@/components/ui/switch"
import { ScrollArea } from "@/components/ui/scroll-area"
import { hasNavAccess } from "@/lib/role-permissions"
import {
  LayoutDashboard,
  MessageSquare,
  FolderKanban,
  Calendar,
  AlertTriangle,
  Map,
  Settings,
  Command,
  ChevronLeft,
  ChevronRight,
  Sparkles,
  ArrowUpRight,
  Library,
  Terminal,
  Video,
  Hash,
  ChevronDown,
  Plus,
  Star,
  Lock,
  Users,
  Blocks,
  Shield,
  Presentation,
  Bug,
  FileText,
  Hammer,
  Archive,
  Palette,
  Lightbulb,
  TrendingUp,
  Workflow,
  DoorClosed,
  Headphones,
  FileCode,
  DollarSign,
  Radar,
  UserPlus,
  Crosshair,
  Mic,
  Gavel,
  Plane,
  Activity,
  Heart,
  CreditCard,
  Building,
  PenTool,
  Globe,
  Book,
  Eye
} from "lucide-react"
import { Collapsible, CollapsibleContent, CollapsibleTrigger } from "@/components/ui/collapsible"
import { AccessGate } from "@/components/ingen/access-gate"

const NAV_ITEMS = [
  { id: "home", label: "Home", icon: LayoutDashboard, path: "/demo/home" },
  { id: "rooms", label: "Rooms", icon: MessageSquare, path: "/demo/rooms" },
  { id: "work", label: "Work", icon: FolderKanban, path: "/demo/work" },
  { id: "weekly", label: "Weekly OS", icon: Calendar, path: "/demo/weekly" },
  { id: "decisions", label: "Decisions", icon: AlertTriangle, path: "/demo/decisions" },
  { id: "meetings", label: "Meetings", icon: Video, path: "/demo/meetings" },
  { id: "hiring", label: "Hiring", icon: Users, path: "/demo/hiring" },
  { id: "library", label: "Library", icon: Library, path: "/demo/library" },
  { id: "map", label: "Map", icon: Map, path: "/demo/map" },
  { id: "commands", label: "Commands", icon: Terminal, path: "/demo/commands" },
  { id: "integrations", label: "Integrations", icon: Settings, path: "/demo/integrations" },
]

const DESIGN_SUITE_ITEMS = [
  { label: "Design Studio", icon: Palette, path: "/demo/home/design" },
  { label: "Component Forge", icon: Blocks, path: "/demo/home/design/component-forge" },
  { label: "Brand Control", icon: Shield, path: "/demo/home/design/brand-control" },
  { label: "Prototype Theater", icon: Presentation, path: "/demo/home/design/prototype-theater" },
  { label: "Bug Gallery", icon: Bug, path: "/demo/home/design/bug-gallery" },
  { label: "Design Contracts", icon: FileText, path: "/demo/home/design/contracts" },
  { label: "Handoff Lane", icon: Hammer, path: "/demo/home/design/handoff" },
  { label: "Creative Archive", icon: Archive, path: "/demo/home/design/archive" },
  { label: "Inspiration Feed", icon: Lightbulb, path: "/demo/home/design/inspiration" },
]

const SALES_SUITE_ITEMS = [
  { label: "Sales Dashboard", icon: TrendingUp, path: "/demo/home/sales" },
  { label: "Pipeline Engine", icon: Workflow, path: "/demo/home/sales/pipeline" },
  { label: "Deal Rooms", icon: DoorClosed, path: "/demo/home/sales/deals" },
  { label: "Call Arena", icon: Headphones, path: "/demo/home/sales/calls" },
  { label: "Proposal Forge", icon: FileCode, path: "/demo/home/sales/proposals" },
  { label: "Close Room", icon: Lock, path: "/demo/home/sales/close-room" },
  { label: "Commission Cockpit", icon: DollarSign, path: "/demo/home/sales/commissions" },
  { label: "Sales OS Settings", icon: Settings, path: "/demo/home/sales/settings" },
]

const HR_SUITE_ITEMS = [
  { label: "Talent Radar", icon: Radar, path: "/demo/home/hr/talent" },
  { label: "Role Builder", icon: UserPlus, path: "/demo/home/hr/role-builder" },
  { label: "Forge Evaluation", icon: Crosshair, path: "/demo/home/hr/forge" },
  { label: "Interview Arena", icon: Mic, path: "/demo/home/hr/interview" },
  { label: "Decision Board", icon: Gavel, path: "/demo/home/hr/decision" },
  { label: "Onboarding Runway", icon: Plane, path: "/demo/home/hr/onboarding" },
  { label: "Performance Studio", icon: Activity, path: "/demo/home/hr/performance" },
  { label: "Culture Engine", icon: Heart, path: "/demo/home/hr/culture" },
  { label: "Comp & Levels", icon: DollarSign, path: "/demo/home/hr/comp" },
  { label: "HR Vault", icon: Lock, path: "/demo/home/hr/vault" },
  { label: "Payroll & Benefits", icon: CreditCard, path: "/demo/home/hr/payroll" },
  { label: "HR OS Settings", icon: Settings, path: "/demo/home/hr/settings" },
]

const LEGAL_SUITE_ITEMS = [
  { label: "Contracts Lab", icon: FileText, path: "/demo/home/legal/contracts" },
  { label: "Entity & Registrations", icon: Building, path: "/demo/home/legal/entity" },
  { label: "Boardroom & Governance", icon: Users, path: "/demo/home/legal/board" },
  { label: "Signature Studio", icon: PenTool, path: "/demo/home/legal/signatures" },
  { label: "Compliance Radar", icon: Shield, path: "/demo/home/legal/compliance" },
  { label: "IP + Patents Vault", icon: Lightbulb, path: "/demo/home/legal/ip" },
  { label: "International Expansion", icon: Globe, path: "/demo/home/legal/expansion" },
  { label: "Billing & Finance", icon: DollarSign, path: "/demo/home/legal/finance" },
  { label: "Dispute Center", icon: AlertTriangle, path: "/demo/home/legal/disputes" },
  { label: "Policy Machine", icon: Book, path: "/demo/home/legal/policy" },
  { label: "The Watchlist", icon: Eye, path: "/demo/home/legal/watchlist" },
  { label: "Legal OS Settings", icon: Settings, path: "/demo/home/legal/settings" },
]

export default function DemoLayout({ children }: { children: React.ReactNode }) {
  const pathname = usePathname()
  const [mounted, setMounted] = useState(false)
  const [roomsExpanded, setRoomsExpanded] = useState(true)
  const [designSuiteExpanded, setDesignSuiteExpanded] = useState(true)
  const [salesSuiteExpanded, setSalesSuiteExpanded] = useState(true)
  const [hrSuiteExpanded, setHrSuiteExpanded] = useState(true)
  const [legalSuiteExpanded, setLegalSuiteExpanded] = useState(true)
  const {
    sidebarExpanded,
    setSidebarExpanded,
    setCommandPaletteOpen,
    guidedDemoActive,
    setGuidedDemoActive,
    seedData,
    rooms,
    profile, // Added profile to get current role
  } = useINGENStore()

  useEffect(() => {
    setMounted(true)
    if (rooms.length === 0) {
      seedData()
    }
  }, [seedData, rooms.length])

  if (!mounted) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-pulse text-muted-foreground">Loading...</div>
      </div>
    )
  }

  const isActive = (path: string) => {
    if (path === "/demo/rooms") return pathname === "/demo/rooms" || pathname.startsWith("/demo/room/")
    if (path.startsWith("/demo/home/design")) return pathname === path
    if (path.startsWith("/demo/home/hr")) return pathname === path
    if (path.startsWith("/demo/home/legal")) return pathname === path
    return pathname === path
  }

  const filteredNavItems = NAV_ITEMS.filter((item) => hasNavAccess(profile.selectedMode, item.id))

  const pinnedRooms = rooms.filter((r) => r.pinned).slice(0, 5)
  const recentRooms = rooms
    .filter((r) => !r.pinned && r.members?.includes("p1"))
    .sort(
      (a, b) => new Date(b.lastActivity || b.createdAt).getTime() - new Date(a.lastActivity || a.createdAt).getTime(),
    )
    .slice(0, 5)
  const sidebarRooms = [...pinnedRooms, ...recentRooms].slice(0, 8)

  return (
    <AccessGate>
      <TooltipProvider>
        <div className="min-h-screen flex">
          {/* Sidebar */}
          <aside
            className={cn(
              "fixed left-0 top-0 z-40 h-full border-r border-border/50",
              "bg-sidebar/95 backdrop-blur-xl",
              "flex flex-col transition-all duration-300 ease-out",
              sidebarExpanded ? "w-56" : "w-16",
            )}
          >
            {/* Logo */}
            <div
              className={cn(
                "h-16 flex items-center border-b border-sidebar-border/50 px-4",
                sidebarExpanded ? "justify-between" : "justify-center",
              )}
            >
              <Link href="/" className="flex items-center gap-2">
                <Image
                  src="/ingen-logo-v2.jpg"
                  alt="iNGEN Logo"
                  width={32}
                  height={32}
                  className="rounded-lg flex-shrink-0"
                />
                {sidebarExpanded && <span className="font-black">iNGEN</span>}
              </Link>
              {sidebarExpanded && (
                <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setSidebarExpanded(false)}>
                  <ChevronLeft className="h-4 w-4" />
                </Button>
              )}
            </div>

            {/* Nav Items */}
            <ScrollArea className="flex-1">
              <nav className="py-4 px-2 space-y-1">

                {/* DEPARTMENT SUITES - Injected Layout */}
                {/* DESIGN SUITE */}
                {sidebarExpanded && profile.selectedMode === 'design' && (
                  <Collapsible open={designSuiteExpanded} onOpenChange={setDesignSuiteExpanded} className="mb-2">
                    <div className="flex items-center px-3 py-2 cursor-pointer hover:bg-white/5 rounded-lg group" onClick={() => setDesignSuiteExpanded(!designSuiteExpanded)}>
                      <Palette className="h-4 w-4 text-purple-400 mr-3" />
                      <span className="text-xs font-black uppercase tracking-wider text-purple-400 flex-1">Design Suite</span>
                      <ChevronDown className={cn("h-3 w-3 text-muted-foreground transition-transform", designSuiteExpanded && "rotate-180")} />
                    </div>
                    <CollapsibleContent className="space-y-0.5 mt-1 ml-2 border-l border-white/10 pl-2">
                      {DESIGN_SUITE_ITEMS.map((item) => {
                        const active = isActive(item.path)
                        return (
                          <Link
                            key={item.path}
                            href={item.path}
                            className={cn(
                              "flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-150 text-xs font-bold",
                              active ? "bg-purple-500/20 text-purple-300" : "text-muted-foreground hover:text-white hover:bg-white/5"
                            )}
                          >
                            <item.icon className={cn("h-3.5 w-3.5", active && "text-purple-400")} />
                            <span>{item.label}</span>
                          </Link>
                        )
                      })}
                    </CollapsibleContent>
                  </Collapsible>
                )}

                {/* SALES SUITE */}
                {sidebarExpanded && profile.selectedMode === 'sales' && (
                  <Collapsible open={salesSuiteExpanded} onOpenChange={setSalesSuiteExpanded} className="mb-2">
                    <div className="flex items-center px-3 py-2 cursor-pointer hover:bg-white/5 rounded-lg group" onClick={() => setSalesSuiteExpanded(!salesSuiteExpanded)}>
                      <TrendingUp className="h-4 w-4 text-emerald-400 mr-3" />
                      <span className="text-xs font-black uppercase tracking-wider text-emerald-400 flex-1">Sales Suite</span>
                      <ChevronDown className={cn("h-3 w-3 text-muted-foreground transition-transform", salesSuiteExpanded && "rotate-180")} />
                    </div>
                    <CollapsibleContent className="space-y-0.5 mt-1 ml-2 border-l border-white/10 pl-2">
                      {SALES_SUITE_ITEMS.map((item) => {
                        const active = isActive(item.path)
                        return (
                          <Link
                            key={item.path}
                            href={item.path}
                            className={cn(
                              "flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-150 text-xs font-bold",
                              active ? "bg-emerald-500/20 text-emerald-300" : "text-muted-foreground hover:text-white hover:bg-white/5"
                            )}
                          >
                            <item.icon className={cn("h-3.5 w-3.5", active && "text-emerald-400")} />
                            <span>{item.label}</span>
                          </Link>
                        )
                      })}
                    </CollapsibleContent>
                  </Collapsible>
                )}

                {/* HR SUITE */}
                {sidebarExpanded && profile.selectedMode === 'hr' && (
                  <Collapsible open={hrSuiteExpanded} onOpenChange={setHrSuiteExpanded} className="mb-2">
                    <div className="flex items-center px-3 py-2 cursor-pointer hover:bg-white/5 rounded-lg group" onClick={() => setHrSuiteExpanded(!hrSuiteExpanded)}>
                      <Users className="h-4 w-4 text-orange-400 mr-3" />
                      <span className="text-xs font-black uppercase tracking-wider text-orange-400 flex-1">HR Suite</span>
                      <ChevronDown className={cn("h-3 w-3 text-muted-foreground transition-transform", hrSuiteExpanded && "rotate-180")} />
                    </div>
                    <CollapsibleContent className="space-y-0.5 mt-1 ml-2 border-l border-white/10 pl-2">
                      {HR_SUITE_ITEMS.map((item) => {
                        const active = isActive(item.path)
                        return (
                          <Link
                            key={item.path}
                            href={item.path}
                            className={cn(
                              "flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-150 text-xs font-bold",
                              active ? "bg-orange-500/20 text-orange-300" : "text-muted-foreground hover:text-white hover:bg-white/5"
                            )}
                          >
                            <item.icon className={cn("h-3.5 w-3.5", active && "text-orange-400")} />
                            <span>{item.label}</span>
                          </Link>
                        )
                      })}
                    </CollapsibleContent>
                  </Collapsible>
                )}

                {/* LEGAL SUITE */}
                {sidebarExpanded && profile.selectedMode === 'legal' && (
                  <Collapsible open={legalSuiteExpanded} onOpenChange={setLegalSuiteExpanded} className="mb-2">
                    <div className="flex items-center px-3 py-2 cursor-pointer hover:bg-white/5 rounded-lg group" onClick={() => setLegalSuiteExpanded(!legalSuiteExpanded)}>
                      <Gavel className="h-4 w-4 text-blue-400 mr-3" />
                      <span className="text-xs font-black uppercase tracking-wider text-blue-400 flex-1">Legal Suite</span>
                      <ChevronDown className={cn("h-3 w-3 text-muted-foreground transition-transform", legalSuiteExpanded && "rotate-180")} />
                    </div>
                    <CollapsibleContent className="space-y-0.5 mt-1 ml-2 border-l border-white/10 pl-2">
                      {LEGAL_SUITE_ITEMS.map((item) => {
                        const active = isActive(item.path)
                        return (
                          <Link
                            key={item.path}
                            href={item.path}
                            className={cn(
                              "flex items-center gap-3 px-3 py-2 rounded-md transition-all duration-150 text-xs font-bold",
                              active ? "bg-blue-500/20 text-blue-300" : "text-muted-foreground hover:text-white hover:bg-white/5"
                            )}
                          >
                            <item.icon className={cn("h-3.5 w-3.5", active && "text-blue-400")} />
                            <span>{item.label}</span>
                          </Link>
                        )
                      })}
                    </CollapsibleContent>
                  </Collapsible>
                )}


                {/* Fallback Icon-only mode for Design Suite */}
                {!sidebarExpanded && profile.selectedMode === 'design' && (
                  <div className="mb-2 border-b border-white/10 pb-2">
                    <Tooltip delayDuration={0}>
                      <TooltipTrigger asChild>
                        <Link href="/demo/home/design" className="flex items-center justify-center h-10 w-10 mx-auto rounded-lg bg-purple-500/10 text-purple-400 hover:bg-purple-500/20 mb-2">
                          <Palette className="h-5 w-5" />
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent side="right">Design Suite</TooltipContent>
                    </Tooltip>
                    {DESIGN_SUITE_ITEMS.slice(1).map(item => (
                      <Tooltip key={item.path} delayDuration={0}>
                        <TooltipTrigger asChild>
                          <Link href={item.path} className={cn("flex items-center justify-center h-8 w-8 mx-auto rounded-md text-muted-foreground hover:text-white hover:bg-white/5", isActive(item.path) && "bg-purple-500/10 text-purple-300")}>
                            <item.icon className="h-4 w-4" />
                          </Link>
                        </TooltipTrigger>
                        <TooltipContent side="right">{item.label}</TooltipContent>
                      </Tooltip>
                    ))}
                  </div>
                )}

                {/* Fallback Icon-only mode for Sales Suite */}
                {!sidebarExpanded && profile.selectedMode === 'sales' && (
                  <div className="mb-2 border-b border-white/10 pb-2">
                    <Tooltip delayDuration={0}>
                      <TooltipTrigger asChild>
                        <Link href="/demo/home/sales" className="flex items-center justify-center h-10 w-10 mx-auto rounded-lg bg-emerald-500/10 text-emerald-400 hover:bg-emerald-500/20 mb-2">
                          <TrendingUp className="h-5 w-5" />
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent side="right">Sales Suite</TooltipContent>
                    </Tooltip>
                    {SALES_SUITE_ITEMS.slice(1).map(item => (
                      <Tooltip key={item.path} delayDuration={0}>
                        <TooltipTrigger asChild>
                          <Link href={item.path} className={cn("flex items-center justify-center h-8 w-8 mx-auto rounded-md text-muted-foreground hover:text-white hover:bg-white/5", isActive(item.path) && "bg-emerald-500/10 text-emerald-300")}>
                            <item.icon className="h-4 w-4" />
                          </Link>
                        </TooltipTrigger>
                        <TooltipContent side="right">{item.label}</TooltipContent>
                      </Tooltip>
                    ))}
                  </div>
                )}

                {/* Fallback Icon-only mode for HR Suite */}
                {!sidebarExpanded && profile.selectedMode === 'hr' && (
                  <div className="mb-2 border-b border-white/10 pb-2">
                    <Tooltip delayDuration={0}>
                      <TooltipTrigger asChild>
                        <Link href="/demo/home/hr" className="flex items-center justify-center h-10 w-10 mx-auto rounded-lg bg-orange-500/10 text-orange-400 hover:bg-orange-500/20 mb-2">
                          <Users className="h-5 w-5" />
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent side="right">HR Suite</TooltipContent>
                    </Tooltip>
                    {HR_SUITE_ITEMS.slice(1).map(item => (
                      <Tooltip key={item.path} delayDuration={0}>
                        <TooltipTrigger asChild>
                          <Link href={item.path} className={cn("flex items-center justify-center h-8 w-8 mx-auto rounded-md text-muted-foreground hover:text-white hover:bg-white/5", isActive(item.path) && "bg-orange-500/10 text-orange-300")}>
                            <item.icon className="h-4 w-4" />
                          </Link>
                        </TooltipTrigger>
                        <TooltipContent side="right">{item.label}</TooltipContent>
                      </Tooltip>
                    ))}
                  </div>
                )}

                {/* Fallback Icon-only mode for Legal Suite */}
                {!sidebarExpanded && profile.selectedMode === 'legal' && (
                  <div className="mb-2 border-b border-white/10 pb-2">
                    <Tooltip delayDuration={0}>
                      <TooltipTrigger asChild>
                        <Link href="/demo/home/legal" className="flex items-center justify-center h-10 w-10 mx-auto rounded-lg bg-blue-500/10 text-blue-400 hover:bg-blue-500/20 mb-2">
                          <Gavel className="h-5 w-5" />
                        </Link>
                      </TooltipTrigger>
                      <TooltipContent side="right">Legal Suite</TooltipContent>
                    </Tooltip>
                    {LEGAL_SUITE_ITEMS.slice(1).map(item => (
                      <Tooltip key={item.path} delayDuration={0}>
                        <TooltipTrigger asChild>
                          <Link href={item.path} className={cn("flex items-center justify-center h-8 w-8 mx-auto rounded-md text-muted-foreground hover:text-white hover:bg-white/5", isActive(item.path) && "bg-blue-500/10 text-blue-300")}>
                            <item.icon className="h-4 w-4" />
                          </Link>
                        </TooltipTrigger>
                        <TooltipContent side="right">{item.label}</TooltipContent>
                      </Tooltip>
                    ))}
                  </div>
                )}

                {filteredNavItems.map((item) => {
                  const active = isActive(item.path) || (item.id === "home" && pathname.startsWith("/demo/home/") && profile.selectedMode !== 'design' && profile.selectedMode !== 'sales' && profile.selectedMode !== 'hr' && profile.selectedMode !== 'legal') // Fix Home highlight

                  if (item.id === "rooms" && sidebarExpanded) {
                    return (
                      <Collapsible key={item.id} open={roomsExpanded} onOpenChange={setRoomsExpanded}>
                        <div className="flex items-center">
                          <Link
                            href={item.path}
                            className={cn(
                              "flex-1 flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150",
                              "hover:bg-sidebar-accent",
                              active && "bg-sidebar-accent text-sidebar-accent-foreground",
                              !active && "text-sidebar-foreground/70 hover:text-sidebar-foreground",
                            )}
                          >
                            <item.icon className={cn("h-5 w-5 flex-shrink-0", active && "text-accent-blue")} />
                            <span className="text-sm font-black flex-1">{item.label}</span>
                            {rooms.reduce((sum, r) => sum + (r.unread || 0), 0) > 0 && (
                              <span className="text-xs bg-accent-red text-white px-1.5 py-0.5 rounded-full font-black">
                                {rooms.reduce((sum, r) => sum + (r.unread || 0), 0)}
                              </span>
                            )}
                          </Link>
                          <CollapsibleTrigger asChild>
                            <Button variant="ghost" size="icon" className="h-8 w-8">
                              <ChevronDown
                                className={cn("h-4 w-4 transition-transform", roomsExpanded && "rotate-180")}
                              />
                            </Button>
                          </CollapsibleTrigger>
                        </div>
                        <CollapsibleContent className="mt-1 ml-4 space-y-0.5">
                          {sidebarRooms.map((room) => (
                            <Link
                              key={room.id}
                              href={`/demo/room/${room.id}`}
                              className={cn(
                                "flex items-center gap-2 px-3 py-1.5 rounded-md text-sm transition-colors",
                                "hover:bg-sidebar-accent",
                                pathname === `/demo/room/${room.id}`
                                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                                  : "text-sidebar-foreground/60 hover:text-sidebar-foreground",
                              )}
                            >
                              {room.isPrivate ? (
                                <Lock className="h-3.5 w-3.5 flex-shrink-0" />
                              ) : (
                                <Hash className="h-3.5 w-3.5 flex-shrink-0" />
                              )}
                              <span className="truncate flex-1 font-bold">{room.name}</span>
                              {room.pinned && (
                                <Star className="h-3 w-3 text-accent-yellow fill-accent-yellow flex-shrink-0" />
                              )}
                              {(room.unread > 0 || room.mentions > 0) && (
                                <span
                                  className={cn(
                                    "text-[10px] px-1.5 py-0.5 rounded-full flex-shrink-0 font-black",
                                    room.mentions > 0 ? "bg-accent-red text-white" : "bg-accent-blue/20 text-accent-blue",
                                  )}
                                >
                                  {room.mentions > 0 ? `@${room.mentions}` : room.unread}
                                </span>
                              )}
                            </Link>
                          ))}
                          <Link
                            href="/demo/rooms"
                            className="flex items-center gap-2 px-3 py-1.5 rounded-md text-sm text-muted-foreground hover:text-foreground transition-colors font-bold"
                          >
                            <Plus className="h-3.5 w-3.5" />
                            <span>Browse all rooms</span>
                          </Link>
                        </CollapsibleContent>
                      </Collapsible>
                    )
                  }

                  return (
                    <Tooltip key={item.id} delayDuration={0}>
                      <TooltipTrigger asChild>
                        <Link
                          href={item.path}
                          className={cn(
                            "flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-150 relative",
                            "hover:bg-sidebar-accent",
                            active && "bg-sidebar-accent text-sidebar-accent-foreground",
                            !active && "text-sidebar-foreground/70 hover:text-sidebar-foreground",
                          )}
                        >
                          <item.icon className={cn("h-5 w-5 flex-shrink-0", active && "text-accent-blue")} />
                          {sidebarExpanded && <span className="text-sm font-black">{item.label}</span>}
                          {active && !sidebarExpanded && (
                            <div className="absolute left-0 w-0.5 h-6 bg-accent-blue rounded-r" />
                          )}
                        </Link>
                      </TooltipTrigger>
                      {!sidebarExpanded && (
                        <TooltipContent side="right" className="bg-popover border-border/50">
                          {item.label}
                        </TooltipContent>
                      )}
                    </Tooltip>
                  )
                })}
              </nav>
            </ScrollArea>

            {/* Expand toggle */}
            {!sidebarExpanded && (
              <div className="p-2 border-t border-sidebar-border/50">
                <Button variant="ghost" size="icon" className="w-full h-10" onClick={() => setSidebarExpanded(true)}>
                  <ChevronRight className="h-4 w-4" />
                </Button>
              </div>
            )}
          </aside>

          {/* Main Content */}
          <main className={cn("flex-1 transition-all duration-300 ease-out", sidebarExpanded ? "ml-56" : "ml-16")}>
            {/* Top Bar */}
            <header className="sticky top-0 z-30 h-14 border-b border-border/50 bg-background/80 backdrop-blur-xl">
              <div className="h-full px-6 flex items-center justify-between">
                <div className="flex items-center gap-4">
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-2 bg-surface/50 border-border/50"
                    onClick={() => setCommandPaletteOpen(true)}
                  >
                    <Command className="h-3.5 w-3.5" />
                    <span className="hidden sm:inline font-bold">Command</span>
                    <kbd className="hidden sm:inline text-[10px] bg-muted px-1.5 py-0.5 rounded ml-2 font-black">⌘K</kbd>
                  </Button>
                </div>

                <div className="flex items-center gap-4">
                  {/* Guided Demo Toggle */}
                  <div className="flex items-center gap-2">
                    <Sparkles
                      className={cn("h-4 w-4", guidedDemoActive ? "text-accent-pink" : "text-muted-foreground")}
                    />
                    <span className="text-xs text-muted-foreground hidden sm:inline font-bold">Guided</span>
                    <Switch
                      checked={guidedDemoActive}
                      onCheckedChange={setGuidedDemoActive}
                      className="data-[state=checked]:bg-accent-pink"
                    />
                  </div>

                  <div className="h-6 w-px bg-border" />

                  <ModeSelector />

                  <Button variant="ghost" size="sm" className="gap-2 font-bold" asChild>
                    <Link href="/">
                      Exit Demo
                      <ArrowUpRight className="h-3 w-3" />
                    </Link>
                  </Button>
                </div>
              </div>
            </header>

            {/* Page Content */}
            <div className={cn("transition-all duration-300", pathname === "/demo/map" ? "p-0" : "p-6")}>
              {children}
            </div>
          </main>

          {/* Command Palette */}
          <CommandPalette />

          {/* Right Panel */}
          <RightPanel />

          {/* Guided Demo */}
          <GuidedDemo />
        </div>
      </TooltipProvider>
    </AccessGate>)
}
