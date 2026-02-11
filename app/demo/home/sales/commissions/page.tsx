"use client"

import { SurfaceCard } from "@/components/ingen/surface-card"
import { DollarSign, Trophy, TrendingUp } from "lucide-react"

export default function CommissionCockpit() {
    return (
        <div className="max-w-7xl mx-auto space-y-6 pb-20">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-black tracking-tight">Commission Cockpit</h1>
                    <p className="text-muted-foreground text-sm">Your P&L Telemetry</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                <SurfaceCard className="p-6 bg-emerald-900/10 border-emerald-500/20">
                    <div className="text-sm font-bold uppercase tracking-widest text-emerald-500 mb-2">This Month</div>
                    <div className="text-4xl font-mono font-light text-white">$12,450</div>
                    <div className="text-xs text-emerald-400 mt-2 flex items-center gap-1">
                        <TrendingUp className="h-3 w-3" /> Payout Pending (Jan 1)
                    </div>
                </SurfaceCard>

                <SurfaceCard className="p-6">
                    <div className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-2">Q4 Projected</div>
                    <div className="text-4xl font-mono font-light text-white">$45,200</div>
                    <div className="text-xs text-muted-foreground mt-2">Based on 32% win rate</div>
                </SurfaceCard>
            </div>

            <SurfaceCard className="p-8 h-64 flex items-center justify-center border-dashed">
                <div className="text-center">
                    <Trophy className="h-12 w-12 text-amber-400 mx-auto mb-4" />
                    <h3 className="font-bold text-lg">President's Club Progress</h3>
                    <p className="text-muted-foreground">You are <span className="text-white font-bold">$120k</span> away from Bali.</p>
                    <div className="w-64 h-2 bg-white/10 rounded-full mt-4 mx-auto overflow-hidden">
                        <div className="bg-amber-400 h-full w-[65%]" />
                    </div>
                </div>
            </SurfaceCard>
        </div>
    )
}
