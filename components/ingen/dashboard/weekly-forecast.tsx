
"use client"

import { CloudRain, TrendingUp } from "lucide-react"
import { FOUNDER_DATA } from "@/lib/mock-founder-data"

export function WeeklyForecast() {
    const { forecast } = FOUNDER_DATA

    return (
        <div className="rounded-3xl border border-white/5 bg-zinc-900/50 p-6">
            <div className="flex items-center gap-2 text-gray-500 mb-4">
                <CloudRain className="h-4 w-4" />
                <span className="text-xs font-bold tracking-widest uppercase">Weekly Forecast</span>
            </div>

            <p className="text-sm font-medium text-gray-300 leading-relaxed max-w-lg">
                "{forecast.summary}"
            </p>

            <div className="mt-4 flex gap-4 text-xs">
                <div className="bg-black/40 px-3 py-1.5 rounded-lg border border-white/5 text-gray-400">
                    Shipping: <span className="text-emerald-400">{forecast.shipping}</span>
                </div>
                <div className="bg-black/40 px-3 py-1.5 rounded-lg border border-white/5 text-gray-400">
                    Revenue: <span className="text-indigo-400">{forecast.revenue}</span>
                </div>
            </div>
        </div>
    )
}
