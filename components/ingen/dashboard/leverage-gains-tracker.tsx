
"use client"

import { motion } from "framer-motion"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"
import { FOUNDER_DATA } from "@/lib/mock-founder-data"
import { cn } from "@/lib/utils"

export function LeverageGainsTracker() {
    const { leverage } = FOUNDER_DATA
    const metrics = [
        { label: "Founder Dependency", ...leverage.dependency, inverse: true }, // lower is better
        { label: "Clarity", ...leverage.clarity, inverse: false },
        { label: "Chaos", ...leverage.chaos, inverse: true },
        { label: "Momentum", ...leverage.momentum, inverse: false },
    ]

    return (
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {metrics.map((m, i) => {
                const isGood = m.inverse ? m.delta < 0 : m.delta > 0
                const color = isGood ? "text-emerald-400" : (m.delta === 0 ? "text-gray-400" : "text-amber-400")

                return (
                    <div key={i} className="bg-zinc-900/50 border border-white/5 p-5 rounded-2xl relative overflow-hidden group">
                        {isGood && (
                            <div className="absolute top-0 right-0 p-2 opacity-50">
                                <div className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-ping" />
                            </div>
                        )}

                        <div className="text-[10px] text-gray-500 font-bold uppercase tracking-widest mb-2">{m.label}</div>

                        <div className="flex items-end gap-3">
                            <span className="text-3xl font-black text-white">{m.current}%</span>
                            <div className={cn("text-xs font-mono font-bold mb-1.5 flex items-center bg-black/40 px-1.5 py-0.5 rounded", color)}>
                                {m.delta > 0 ? "+" : ""}{m.delta}%
                                {m.trend === "up" ? <TrendingUp className="h-3 w-3 ml-1" /> : (m.trend === "down" ? <TrendingDown className="h-3 w-3 ml-1" /> : <Minus className="h-3 w-3 ml-1" />)}
                            </div>
                        </div>

                        {/* Mini Graph (Visual Delight) */}
                        <div className="mt-3 flex gap-0.5 h-1 items-end opacity-30">
                            {[...Array(10)].map((_, j) => (
                                <div key={j} className={cn("flex-1 rounded-full", isGood ? "bg-emerald-500" : "bg-gray-500")} style={{ height: `${20 + Math.random() * 80}%` }} />
                            ))}
                        </div>
                    </div>
                )
            })}
        </div>
    )
}
