
"use client"

import { Bot, Terminal } from "lucide-react"
import { FOUNDER_DATA } from "@/lib/mock-founder-data"
import { cn } from "@/lib/utils"

export function PhantomHUD() {
    const { phantom } = FOUNDER_DATA

    return (
        <div className="bg-indigo-950/20 border border-indigo-500/30 p-6 rounded-3xl relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
            <div className="relative z-10">
                <div className="flex items-center justify-between mb-4">
                    <span className="text-xs font-bold tracking-widest uppercase text-indigo-300 flex items-center gap-2">
                        <Bot className="h-4 w-4" /> Phantom Active
                    </span>
                    <div className="h-1.5 w-1.5 rounded-full bg-indigo-400 animate-pulse" />
                </div>

                <div className="space-y-2 font-mono text-xs text-indigo-200/80">
                    {phantom.actions.map((action, i) => (
                        <div key={i} className="flex items-center gap-3">
                            <Terminal className="h-3 w-3 text-indigo-500" />
                            <span>{action}</span>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
