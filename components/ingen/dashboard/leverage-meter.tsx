"use client"

import { motion } from "framer-motion"

export function LeverageMeter() {
    const stats = [
        { label: "Clarity", val: 80, color: "bg-accent-blue" },
        { label: "Momentum", val: 65, color: "bg-accent-green" },
        { label: "Chaos", val: 30, color: "bg-red-500" },
    ]

    return (
        <div className="flex items-center gap-6 p-4 bg-surface rounded-xl border border-border">
            <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest pl-2 border-r border-white/10 pr-4">
                Leverage
            </div>
            <div className="flex-1 grid grid-cols-3 gap-8">
                {stats.map(s => (
                    <div key={s.label} className="space-y-1">
                        <div className="flex justify-between text-xs">
                            <span className="text-muted-foreground">{s.label}</span>
                            <span className="text-white font-mono">{s.val}%</span>
                        </div>
                        <div className="h-2 w-full bg-white/5 rounded-full overflow-hidden">
                            <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${s.val}%` }}
                                transition={{ duration: 1, delay: 0.5 }}
                                className={`h-full ${s.color}`}
                            />
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
