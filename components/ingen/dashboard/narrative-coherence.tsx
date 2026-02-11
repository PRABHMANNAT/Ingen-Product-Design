
"use client"

import { MessageSquare, CheckCircle, Brain } from "lucide-react"
import { FOUNDER_DATA } from "@/lib/mock-founder-data"
import { cn } from "@/lib/utils"

export function NarrativeCoherence() {
    const { narrative } = FOUNDER_DATA

    return (
        <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-3xl">
            <div className="flex items-center gap-2 text-indigo-400 mb-4">
                <Brain className="h-4 w-4" />
                <span className="text-xs font-bold tracking-widest uppercase">Narrative Coherence</span>
            </div>

            <div className="bg-black/40 rounded-xl p-4 border border-white/5 mb-4 flex items-center gap-3">
                <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
                <span className="text-sm font-medium text-gray-200">{narrative.message}</span>
            </div>

            <div className="space-y-2">
                {narrative.checks.map((check, i) => (
                    <div key={i} className="flex items-center justify-between text-xs text-gray-500">
                        <span>{check.label}</span>
                        <CheckCircle className="h-3 w-3 text-emerald-500/50" />
                    </div>
                ))}
            </div>
        </div>
    )
}
