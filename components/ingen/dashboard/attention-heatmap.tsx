
"use client"

import { ChevronRight, Thermometer } from "lucide-react"
import { FOUNDER_DATA } from "@/lib/mock-founder-data"
import { cn } from "@/lib/utils"

export function AttentionHeatmap() {
    const { attentionHeatmap } = FOUNDER_DATA

    return (
        <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-3xl h-full flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <h3 className="text-sm font-bold text-gray-300 flex items-center gap-2">
                    <Thermometer className="h-4 w-4 text-orange-500" />
                    Attention Heatmap
                </h3>
                <button className="text-[10px] uppercase font-bold text-gray-500 hover:text-white transition-colors">
                    Redistribute
                </button>
            </div>

            <div className="space-y-4 flex-1">
                {attentionHeatmap.map((dept, i) => (
                    <div key={i} className="group">
                        <div className="flex items-center justify-between text-xs mb-1.5">
                            <span className="font-bold text-gray-300">{dept.dept}</span>
                            <span className={cn(
                                "font-mono px-1.5 py-0.5 rounded text-[9px] uppercase",
                                dept.status === "Overloaded" ? "bg-red-500/20 text-red-300" : (dept.status === "Starving" ? "bg-orange-500/20 text-orange-300" : "bg-emerald-500/20 text-emerald-300")
                            )}>
                                {dept.status}
                            </span>
                        </div>

                        {/* Heat Bar */}
                        <div className="h-2 w-full bg-black/50 rounded-full overflow-hidden relative">
                            {/* Center Line */}
                            <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-white/20 z-10" />

                            {/* Bar */}
                            <div
                                className={cn("h-full rounded-full transition-all duration-1000", dept.color)}
                                style={{
                                    width: `${Math.abs(dept.load) * 4}%`,
                                    marginLeft: dept.load > 0 ? "50%" : `calc(50% - ${Math.abs(dept.load) * 4}%)`
                                }}
                            />
                        </div>
                        <div className="text-[9px] text-gray-600 mt-1 flex justify-between font-mono">
                            <span>Drain</span>
                            <span>{dept.load > 0 ? `+${dept.load}` : dept.load} Load</span>
                            <span>Sync</span>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
