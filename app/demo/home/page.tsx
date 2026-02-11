
"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Bell, Command, Search, Settings } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

// Widgets

// Views
import { CEOView } from "@/components/ingen/dashboard/views/ceo-view"
import { COOView } from "@/components/ingen/dashboard/views/coo-view"
import { StrategicView } from "@/components/ingen/dashboard/views/strategic-view"
import HRHomePage from "@/app/demo/home/hr/page"
import EngineeringHomePage from "@/app/demo/home/engineering/page"
import DesignHomePage from "@/app/demo/home/design/page"
import SalesHomePage from "@/app/demo/home/sales/page"
import LegalHomePage from "@/app/demo/home/legal/page"

import { ContextSwitcher, type FounderMode } from "@/components/ingen/dashboard/context-switcher"


export default function FounderHome() {
  const [mode, setMode] = useState<FounderMode | "HR" | "ENGINEERING" | "DESIGN" | "SALES" | "LEGAL">("CEO")

  const getHeaderTitle = (m: string) => {
    switch (m) {
      case "CEO":
      case "COO":
      case "STRATEGIC": return "Founder Cockpit"
      case "ENGINEERING": return "Engineering Hub"
      case "DESIGN": return "Design Studio"
      case "SALES": return "Sales Floor"
      case "LEGAL": return "Counsel Defense"
      case "HR": return "People Command"
      default: return "Dashboard"
    }
  }

  return (
    <div className="min-h-screen bg-[#0A0A0A] text-white font-sans selection:bg-indigo-500/30 pb-20">

      {/* 1. Header & Context */}
      <header className="sticky top-0 z-40 bg-[#0A0A0A]/80 backdrop-blur-xl border-b border-white/5">
        <div className="max-w-[1600px] mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-4">
            <h1 className="text-lg font-bold tracking-tight text-white/90">Acme Inc.</h1>
            <span className="text-gray-600">/</span>
            <span className="text-sm font-medium text-gray-400">{getHeaderTitle(mode)}</span>
          </div>

          <div className="absolute left-1/2 -translate-x-1/2">
            <ContextSwitcher currentMode={mode as any} onModeChange={(m) => setMode(m as any)} />
          </div>

          <div className="flex items-center gap-4">
            <div className="relative group cursor-pointer">
              <Search className="h-4 w-4 text-gray-500 group-hover:text-white transition-colors" />
              <span className="absolute -top-1 -right-1 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
              </span>
            </div>
            <Avatar className="h-8 w-8 border border-white/10">
              <AvatarImage src="/placeholder-user.jpg" />
              <AvatarFallback className="bg-zinc-800 text-xs">AD</AvatarFallback>
            </Avatar>
          </div>
        </div>
      </header>

      <main className="max-w-[1600px] mx-auto px-6 py-8">
        {mode === "CEO" && <CEOView />}
        {mode === "COO" && <COOView />}
        {mode === "STRATEGIC" && <StrategicView />}

        {/* Department Suites */}
        {mode === "HR" && <HRHomePage />}
        {mode === "ENGINEERING" && <EngineeringHomePage />}
        {mode === "DESIGN" && <DesignHomePage />}
        {mode === "SALES" && <SalesHomePage />}
        {mode === "LEGAL" && <LegalHomePage />}
        {mode === "BUILDER" && (
          <div className="flex flex-col items-center justify-center py-32 text-gray-500">
            <div className="text-4xl">🏗️</div>
            <p className="mt-4 font-mono text-sm">Builder Mode Connector not configured.</p>
          </div>
        )}
      </main>
    </div>
  )
}
