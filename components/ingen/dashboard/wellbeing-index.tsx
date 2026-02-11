
"use client"

import { Heart, Clock, Battery } from "lucide-react"
import { FOUNDER_DATA } from "@/lib/mock-founder-data"
import { cn } from "@/lib/utils"

export function WellbeingIndex() {
    const { wellbeing } = FOUNDER_DATA

    return (
        <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-3xl">
            <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-2 text-pink-400">
                    <Heart className="h-4 w-4" />
                    <span className="text-xs font-bold tracking-widest uppercase">Cognitive Load</span>
                </div>
                <button className="text-[10px] uppercase font-bold text-gray-500 hover:text-white transition-colors">Adjust Rituals</button>
            </div>

            <div className="grid grid-cols-3 gap-4 text-center">
                <div>
                    <div className="text-2xl font-bold text-white mb-1">{wellbeing.meetingsPerWeek}</div>
                    <div className="text-[9px] uppercase text-gray-500 font-bold">Meetings</div>
                </div>
                <div>
                    <div className="text-2xl font-bold text-amber-400 mb-1">{wellbeing.makerTime}%</div>
                    <div className="text-[9px] uppercase text-gray-500 font-bold">Maker Time</div>
                </div>
                <div>
                    <div className="text-2xl font-bold text-red-400 mb-1">{wellbeing.focusFragmentation}%</div>
                    <div className="text-[9px] uppercase text-gray-500 font-bold">Fragmentation</div>
                </div>
            </div>

            <div className="mt-6 flex items-center justify-between text-xs bg-black/40 rounded-lg p-2 border border-white/5">
                <span className="text-gray-400">Battery Status</span>
                <div className="flex items-center gap-2 text-emerald-400">
                    <Battery className="h-4 w-4 fill-emerald-500/20" />
                    <span className="font-mono">82%</span>
                </div>
            </div>
        </div>
    )
}
