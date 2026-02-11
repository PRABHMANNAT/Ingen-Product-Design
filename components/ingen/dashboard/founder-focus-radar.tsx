
"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Target, Zap, ArrowRight, Crosshair } from "lucide-react"
import { FOUNDER_DATA } from "@/lib/mock-founder-data"
import { cn } from "@/lib/utils"

export function FounderFocusRadar() {
    const [isFocusMode, setIsFocusMode] = useState(false)
    const { focusRadar, topFocusActions } = FOUNDER_DATA

    // Simple radar visualization (SVG)
    const points = focusRadar.map((stat, i) => {
        const angle = (Math.PI * 2 * i) / focusRadar.length - Math.PI / 2
        const radius = (stat.value / 100) * 80 // 80px radius
        const x = 100 + Math.cos(angle) * radius
        const y = 100 + Math.sin(angle) * radius
        return `${x},${y}`
    }).join(" ")

    return (
        <div className={cn(
            "relative p-6 rounded-3xl border transition-all duration-500 overflow-hidden",
            isFocusMode
                ? "bg-zinc-900 border-indigo-500/50 shadow-[0_0_50px_rgba(99,102,241,0.15)] col-span-2 row-span-2"
                : "bg-zinc-900/50 border-white/5"
        )}>
            <div className="flex items-center justify-between mb-8">
                <div>
                    <div className="flex items-center gap-2 text-indigo-400 mb-1">
                        <Crosshair className="h-4 w-4" />
                        <span className="text-xs font-bold tracking-widest uppercase">Founder Focus Radar</span>
                    </div>
                    <p className="text-sm text-gray-500">Optimizing for high-leverage ROI</p>
                </div>
                <button
                    onClick={() => setIsFocusMode(!isFocusMode)}
                    className={cn(
                        "px-3 py-1 rounded-full text-xs font-bold border transition-all",
                        isFocusMode
                            ? "bg-indigo-500 text-white border-indigo-400"
                            : "bg-white/5 text-gray-400 border-white/10 hover:border-white/20"
                    )}
                >
                    {isFocusMode ? "EXIT FOCUS" : "/ENTER FOCUS"}
                </button>
            </div>

            <div className="grid md:grid-cols-2 gap-8 items-center">
                {/* RADAR VISUALIZER */}
                <div className="relative h-[200px] w-[200px] mx-auto">
                    {/* Grid Rings */}
                    {[100, 75, 50, 25].map((r, i) => (
                        <div key={r} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/5" style={{ width: `${r * 1.6}px`, height: `${r * 1.6}px` }} />
                    ))}
                    {/* The Shape */}
                    <svg className="absolute inset-0 w-full h-full overflow-visible">
                        <polygon points={points} className="fill-indigo-500/20 stroke-indigo-500 stroke-2" />
                        {/* Dots */}
                        {focusRadar.map((stat, i) => {
                            const angle = (Math.PI * 2 * i) / focusRadar.length - Math.PI / 2
                            const radius = (stat.value / 100) * 80
                            const x = 100 + Math.cos(angle) * radius
                            const y = 100 + Math.sin(angle) * radius
                            return (
                                <g key={i}>
                                    <circle cx={x} cy={y} r="3" className="fill-indigo-400" />
                                    {isFocusMode && (
                                        <foreignObject x={x - 40} y={y - (y < 100 ? 25 : -10)} width="80" height="20">
                                            <div className="text-[9px] text-center text-gray-400 font-mono uppercase bg-black/50 backdrop-blur rounded px-1">{stat.label}</div>
                                        </foreignObject>
                                    )}
                                </g>
                            )
                        })}
                    </svg>
                    <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 text-center">
                        <div className="text-2xl font-bold text-white">78</div>
                        <div className="text-[9px] text-gray-500 uppercase">Focus Score</div>
                    </div>
                </div>

                {/* ACTIONS */}
                <div className="space-y-3">
                    <div className="text-xs font-bold text-gray-500 uppercase tracking-widest mb-4">Recommended Actions</div>
                    {topFocusActions.map((action) => (
                        <div key={action.id} className="group p-3 rounded-xl bg-black/40 border border-white/5 hover:border-white/10 transition-colors flex items-center gap-3 cursor-pointer">
                            <div className={cn("h-8 w-8 rounded-lg flex items-center justify-center bg-white/5", action.color)}>
                                <action.icon className="h-4 w-4" />
                            </div>
                            <div className="flex-1">
                                <div className="text-sm font-medium text-gray-200 group-hover:text-white transition-colors">{action.label}</div>
                                <div className={cn("text-xs mt-0.5", action.color)}>{action.impact}</div>
                            </div>
                            <ArrowRight className="h-4 w-4 text-gray-600 group-hover:text-white opacity-0 group-hover:opacity-100 transition-all" />
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
