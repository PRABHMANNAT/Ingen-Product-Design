
"use client"

import { useEffect, useState } from "react"
import { toast } from "sonner"
import { ShieldAlert, Zap, Users } from "lucide-react"

const ALERTS = [
    {
        icon: Users,
        title: "Platform Insight",
        msg: "Top 1% of founders automate their hiring pipeline.",
        delay: 8000
    },
    {
        icon: Zap,
        title: "Feature Active",
        msg: "AI Pitch Refiner is online below. Try it out.",
        delay: 15000
    },
    {
        icon: ShieldAlert,
        title: "Market Benchmark",
        msg: "Manual operations typically incur 40% efficiency loss.",
        delay: 30000
    }
]

export function SystemInterventions() {
    useEffect(() => {
        const timeouts = ALERTS.map(alert => {
            return setTimeout(() => {
                toast.custom((t) => (
                    <div className="bg-zinc-900 border border-white/10 p-4 rounded-xl shadow-2xl flex items-start gap-4 min-w-[300px]">
                        <div className="h-8 w-8 rounded-lg bg-indigo-500/10 border border-indigo-500/20 flex items-center justify-center flex-shrink-0">
                            <alert.icon className="h-4 w-4 text-indigo-400" />
                        </div>
                        <div>
                            <p className="text-xs font-bold text-indigo-300 uppercase tracking-widest mb-1">{alert.title}</p>
                            <p className="text-sm text-gray-300 leading-tight">{alert.msg}</p>
                        </div>
                    </div>
                ), { duration: 5000 })
            }, alert.delay)
        })

        return () => timeouts.forEach(clearTimeout)
    }, [])

    return null
}
