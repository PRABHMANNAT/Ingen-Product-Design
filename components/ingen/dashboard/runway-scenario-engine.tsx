
"use client"

import { DollarSign, ArrowUpRight, AlertTriangle } from "lucide-react"
import { FOUNDER_DATA } from "@/lib/mock-founder-data"
import { cn } from "@/lib/utils"

export function RunwayScenarioEngine() {
    const { runway } = FOUNDER_DATA
    const scenarios = [
        { label: "Current", val: runway.current, status: "safe" },
        { label: "Hiring Ramp", val: runway.hiringRamp, status: "risk" },
        { label: "Faster Sales", val: runway.fasterSales, status: "optimistic" }
    ]

    return (
        <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-3xl flex flex-col justify-between">
            <div className="flex items-start justify-between">
                <div>
                    <div className="flex items-center gap-2 text-emerald-400 mb-1">
                        <DollarSign className="h-4 w-4" />
                        <span className="text-xs font-bold tracking-widest uppercase">Runway</span>
                    </div>
                    <div className="text-3xl font-black text-white">{runway.current}<span className="text-sm font-medium text-gray-500 ml-1">mo</span></div>
                </div>
                <button className="text-[10px] bg-white/5 border border-white/10 px-2 py-1 rounded text-gray-400 hover:text-white hover:border-white/30 transition-all font-mono">
                    /model
                </button>
            </div>

            <div className="space-y-3 mt-6">
                {scenarios.slice(1).map((s, i) => (
                    <div key={i} className="flex items-center justify-between text-sm group cursor-default">
                        <span className="text-gray-400 group-hover:text-gray-300">{s.label}</span>
                        <div className="flex items-center gap-2">
                            <span className={cn(
                                "font-bold font-mono",
                                s.status === "risk" ? "text-amber-400" : "text-emerald-400"
                            )}>
                                {s.val} mo
                            </span>
                            {s.status === "risk" && <AlertTriangle className="h-3 w-3 text-amber-500" />}
                            {s.status === "optimistic" && <ArrowUpRight className="h-3 w-3 text-emerald-500" />}
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
