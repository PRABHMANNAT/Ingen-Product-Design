
"use client"

import { FounderFocusRadar } from "@/components/ingen/dashboard/founder-focus-radar"
import { LeverageGainsTracker } from "@/components/ingen/dashboard/leverage-gains-tracker"
import { AttentionHeatmap } from "@/components/ingen/dashboard/attention-heatmap"
import { RunwayScenarioEngine } from "@/components/ingen/dashboard/runway-scenario-engine"
import { NarrativeCoherence } from "@/components/ingen/dashboard/narrative-coherence"
import { WellbeingIndex } from "@/components/ingen/dashboard/wellbeing-index"
import { TruthBattleCard } from "@/components/ingen/dashboard/truth-battle-card"
import { PhantomHUD } from "@/components/ingen/dashboard/phantom-hud"
import { WeeklyForecast } from "@/components/ingen/dashboard/weekly-forecast"
import { Command } from "lucide-react"

export function CEOView() {
    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* 2. Leverage Gains (Top Strip) */}
            <div>
                <LeverageGainsTracker />
            </div>

            {/* 3. Main Bento Grid */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 grid-rows-[auto_auto]">

                {/* Column 1: Strategy & Focus (Big visual weight) */}
                <div className="md:col-span-2 md:row-span-2">
                    <FounderFocusRadar />
                </div>

                {/* Column 2: Health & Heatmap inside col */}
                <div className="md:col-span-1 md:row-span-2 flex flex-col gap-6">
                    <div className="flex-1">
                        <AttentionHeatmap />
                    </div>
                    <div className="h-auto">
                        <NarrativeCoherence />
                    </div>
                </div>

                {/* Column 3: The Stack (Right side) */}
                <div className="md:col-span-1 flex flex-col gap-6">
                    <RunwayScenarioEngine />
                    <WellbeingIndex />
                </div>

                {/* Row 2 Spanning Items */}
                <div className="md:col-span-1">
                    <TruthBattleCard />
                </div>
                <div className="md:col-span-2">
                    <WeeklyForecast />
                </div>
                <div className="md:col-span-1">
                    <PhantomHUD />
                </div>
            </div>


        </div>
    )
}
