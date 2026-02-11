
"use client"

import { ShieldCheck, AlertCircle, HelpCircle } from "lucide-react"
import { FOUNDER_DATA } from "@/lib/mock-founder-data"
import { cn } from "@/lib/utils"

export function TruthBattleCard() {
    const { truths } = FOUNDER_DATA

    return (
        <div className="bg-zinc-900/50 border border-white/5 p-6 rounded-3xl">
            <div className="flex items-center gap-2 text-emerald-400 mb-4">
                <ShieldCheck className="h-4 w-4" />
                <span className="text-xs font-bold tracking-widest uppercase">Truth Engine</span>
            </div>

            <div className="space-y-3">
                {truths.map((t, i) => (
                    <div key={i} className="flex items-start gap-3 p-3 bg-black/40 rounded-xl border border-white/5">
                        <div className="mt-0.5">
                            {t.status === "verified" && <div className="h-2 w-2 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)]" />}
                            {t.status === "unproven" && <div className="h-2 w-2 rounded-full bg-amber-500 shadow-[0_0_10px_rgba(245,158,11,0.5)]" />}
                            {t.status === "false" && <div className="h-2 w-2 rounded-full bg-red-500 shadow-[0_0_10px_rgba(239,68,68,0.5)]" />}
                        </div>
                        <div>
                            <p className="text-xs font-medium text-gray-200 leading-snug">{t.statement}</p>
                            <div className="text-[9px] uppercase font-bold text-gray-600 mt-1 flex justify-between w-full">
                                <span>{t.status}</span>
                                <span className="font-mono">{t.confidence}% CONF</span>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
