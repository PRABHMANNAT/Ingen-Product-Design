"use client"

import { SurfaceCard } from "@/components/ingen/surface-card"
import { Check, X, HelpCircle, Activity } from "lucide-react"

export function TruthLieEngine() {
    const beliefs = [
        { text: "Users love the current UI", status: "truth" },
        { text: "We need 5 more features to launch", status: "lie" },
        { text: "Enterprise will pay $5k/mo", status: "unproven" },
    ]

    const statusConfig: Record<string, { icon: any, color: string, label: string }> = {
        truth: { icon: Check, color: "text-emerald-400 bg-emerald-400/10", label: "TRUTH" },
        lie: { icon: X, color: "text-red-400 bg-red-400/10", label: "LIE" },
        unproven: { icon: HelpCircle, color: "text-amber-400 bg-amber-400/10", label: "UNPROVEN" }
    }

    return (
        <SurfaceCard className="h-full flex flex-col p-4">
            <div className="flex items-center justify-between mb-4">
                <h3 className="font-bold text-white flex items-center gap-2">
                    <Activity className="h-4 w-4 text-accent-purple" /> Truth Engine
                </h3>
                <span className="text-[10px] text-muted-foreground uppercase">AI Verified</span>
            </div>

            <div className="space-y-3">
                {beliefs.map((b, i) => {
                    const conf = statusConfig[b.status]
                    return (
                        <div key={i} className="flex items-center gap-3 p-2 rounded-lg bg-surface-subtle border border-white/5">
                            <div className={`p-1.5 rounded-md ${conf.color}`}>
                                <conf.icon className="h-3 w-3" />
                            </div>
                            <div className="flex-1 text-sm text-muted-foreground">{b.text}</div>
                            <div className={`text-[9px] font-bold px-1.5 py-0.5 rounded border ${conf.color.replace('bg-', 'border-')}`}>
                                {conf.label}
                            </div>
                        </div>
                    )
                })}
            </div>
        </SurfaceCard>
    )
}
