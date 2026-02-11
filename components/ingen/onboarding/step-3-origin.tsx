"use client"

import { motion } from "framer-motion"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"
import { ArrowRight, FileText, Target, Shield, Skull, Crosshair } from "lucide-react"

interface Step3OriginProps {
    onComplete: () => void
    companyName?: string
    archetype?: string
    nemesis?: string
}

export function Step3Origin({ onComplete, companyName = "New Co", archetype = "The Architect", nemesis = "Chaos" }: Step3OriginProps) {

    // Simulated Strategy Spawn logic
    const strategy = {
        vision: `Own the AI-for-${companyName.split(" ")[0] || "Founders"} niche.`,
        pillars: ["Clarity", "Speed", "Proof"],
        antiGoals: ["No bloated product", "No noisy channels", "No 30 tools"],
        sacredMetric: "Weekly Shipping Cadence"
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        show: {
            opacity: 1,
            transition: {
                staggerChildren: 0.1
            }
        }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0 }
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[70vh] w-full max-w-2xl mx-auto">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="w-full"
            >
                <div className="mb-6 flex items-center gap-2 text-muted-foreground font-mono text-sm">
                    <FileText className="h-4 w-4" />
                    <span>ORIGIN FILE CREATED</span>
                </div>

                <SurfaceCard className="p-0 overflow-hidden border-2 border-white/10 bg-black/50 backdrop-blur-xl">
                    {/* Header */}
                    <div className="bg-white/5 p-4 border-b border-white/10 flex justify-between items-center">
                        <h2 className="text-xl font-bold text-white tracking-widest uppercase">
                            {companyName.split(" ")[0] || "PROPHET"} // PROTOCOL
                        </h2>
                        <div className="text-xs font-mono text-muted-foreground">ID: 8X-291</div>
                    </div>

                    {/* Narrative Map */}
                    <div className="p-6 border-b border-white/5 bg-white/[0.02]">
                        <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-4">Narrative OS Map</div>
                        <div className="flex items-center justify-between font-mono text-sm">
                            <div className="text-center">
                                <div className="text-white font-bold">{archetype}</div>
                                <div className="text-xs text-muted-foreground">CHARACTER</div>
                            </div>
                            <div className="h-px bg-white/20 flex-1 mx-4 relative">
                                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-black px-2 text-[10px] text-white/50">VS</div>
                            </div>
                            <div className="text-center">
                                <div className="text-red-400 font-bold uppercase">{nemesis}</div>
                                <div className="text-xs text-muted-foreground">NEMESIS</div>
                            </div>
                        </div>
                    </div>

                    {/* Strategy Spawn */}
                    <div className="p-6 space-y-6 font-mono text-sm md:text-base">
                        <motion.div variants={itemVariants} className="space-y-4">
                            <div>
                                <div className="flex items-center gap-2 text-accent-blue font-bold mb-1">
                                    <Target className="h-4 w-4" /> VISION
                                </div>
                                <div className="text-white pl-6">{strategy.vision}</div>
                            </div>

                            <div className="grid grid-cols-2 gap-6">
                                <div>
                                    <div className="flex items-center gap-2 text-accent-amber font-bold mb-1">
                                        <Shield className="h-4 w-4" /> PILLARS
                                    </div>
                                    <ul className="pl-6 text-white/80 space-y-1">
                                        {strategy.pillars.map(p => <li key={p}>• {p}</li>)}
                                    </ul>
                                </div>
                                <div>
                                    <div className="flex items-center gap-2 text-red-400 font-bold mb-1">
                                        <Skull className="h-4 w-4" /> ANTI-GOALS
                                    </div>
                                    <ul className="pl-6 text-white/80 space-y-1">
                                        {strategy.antiGoals.map(p => <li key={p}>• {p}</li>)}
                                    </ul>
                                </div>
                            </div>

                            <div className="p-3 bg-accent-purple/10 border border-accent-purple/30 rounded-lg flex justify-between items-center">
                                <div className="text-accent-purple font-bold flex items-center gap-2">
                                    <Crosshair className="h-4 w-4" /> SACRED METRIC
                                </div>
                                <div className="text-white font-bold">{strategy.sacredMetric}</div>
                            </div>
                        </motion.div>
                    </div>
                </SurfaceCard>

                <motion.div variants={itemVariants} className="mt-8 text-center">
                    <Button
                        onClick={onComplete}
                        className="bg-white text-black hover:bg-white/90 font-bold px-8 py-6 rounded-full text-lg transition-transform hover:scale-105"
                    >
                        Confirm Strategy
                        <ArrowRight className="ml-2 h-5 w-5" />
                    </Button>
                </motion.div>

            </motion.div>
        </div>
    )
}
