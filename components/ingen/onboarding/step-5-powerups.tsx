"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Shield, Zap, Ghost, AlarmClock, Filter, ArrowRight, ToggleLeft, ToggleRight, Check } from "lucide-react"
import { Button } from "@/components/ui/button"

interface Step5PowerUpsProps {
    onComplete: () => void
}

const POWER_UPS = [
    { id: "noise_filter", label: "Noise Filter", icon: Filter, desc: "Auto-categorize Slack clutter" },
    { id: "time_dilation", label: "Time Dilation", icon: AlarmClock, desc: "Highlight 1hr leverage tasks" },
    { id: "ghost_mode", label: "Ghost Mode", icon: Ghost, desc: "Inspect team quietly" },
    { id: "founder_shield", label: "Founder Shield", icon: Shield, desc: "Block low-value meetings" },
]

const SCRIPTS = [
    "🔥 We ship even if imperfect",
    "🧊 No meetings without agenda",
    "💬 Decisions doc'd in <3 sentences",
    "🤖 AI handles first drafts",
]

export function Step5PowerUps({ onComplete }: Step5PowerUpsProps) {
    const [activeUps, setActiveUps] = useState<string[]>([])
    const [activeScripts, setActiveScripts] = useState<string[]>([])

    const toggleUp = (id: string) => {
        setActiveUps(prev => prev.includes(id) ? prev.filter(x => x !== id) : [...prev, id])
    }

    const toggleScript = (s: string) => {
        setActiveScripts(prev => prev.includes(s) ? prev.filter(x => x !== s) : [...prev, s])
    }

    const containerVariants = {
        hidden: { opacity: 0 },
        show: { opacity: 1, transition: { staggerChildren: 0.1 } }
    }

    const itemVariants = {
        hidden: { opacity: 0, y: 10 },
        show: { opacity: 1, y: 0 }
    }

    return (
        <div className="min-h-[70vh] w-full max-w-4xl mx-auto flex flex-col items-center justify-center font-mono">
            <motion.div
                variants={containerVariants}
                initial="hidden"
                animate="show"
                className="w-full space-y-12"
            >
                {/* Power Ups Section */}
                <div>
                    <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                        <Zap className="text-accent-amber" />
                        Select Power-Ups
                    </motion.h2>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {POWER_UPS.map((pup) => {
                            const isActive = activeUps.includes(pup.id)
                            return (
                                <motion.div
                                    key={pup.id}
                                    variants={itemVariants}
                                    onClick={() => toggleUp(pup.id)}
                                    className={`cursor-pointer p-4 rounded-xl border transition-all duration-300 flex items-center gap-4 group ${isActive
                                            ? "bg-accent-blue/20 border-accent-blue shadow-[0_0_15px_rgba(59,130,246,0.5)]"
                                            : "bg-white/5 border-white/10 hover:border-white/30"
                                        }`}
                                >
                                    <div className={`p-2 rounded-lg ${isActive ? "bg-accent-blue text-white" : "bg-white/10 text-muted-foreground"}`}>
                                        <pup.icon className="h-5 w-5" />
                                    </div>
                                    <div className="flex-1">
                                        <div className={`font-bold ${isActive ? "text-white" : "text-white/70"}`}>{pup.label}</div>
                                        <div className="text-xs text-muted-foreground">{pup.desc}</div>
                                    </div>
                                    <div className="text-accent-blue">
                                        {isActive ? <ToggleRight className="h-6 w-6" /> : <ToggleLeft className="h-6 w-6 text-muted-foreground" />}
                                    </div>
                                </motion.div>
                            )
                        })}
                    </div>
                </div>

                {/* Culture Scripts Section */}
                <div>
                    <motion.h2 variants={itemVariants} className="text-2xl font-bold text-white mb-6 flex items-center gap-2">
                        <Ghost className="text-accent-purple" />
                        Install Culture Scripts
                    </motion.h2>

                    <div className="flex flex-wrap gap-3">
                        {SCRIPTS.map((script, i) => {
                            const isActive = activeScripts.includes(script)
                            return (
                                <motion.button
                                    key={i}
                                    variants={itemVariants}
                                    onClick={() => toggleScript(script)}
                                    className={`px-4 py-2 rounded-full text-sm font-bold border transition-all ${isActive
                                            ? "bg-accent-purple/20 border-accent-purple text-white shadow-[0_0_10px_rgba(168,85,247,0.5)]"
                                            : "bg-transparent border-white/20 text-muted-foreground hover:border-white/50"
                                        }`}
                                >
                                    {script}
                                </motion.button>
                            )
                        })}
                    </div>
                </div>

                {/* Footer ACTION */}
                <motion.div variants={itemVariants} className="flex justify-center pt-8">
                    <Button
                        onClick={onComplete}
                        size="lg"
                        className="bg-white text-black hover:bg-white/90 font-bold px-10 py-6 text-lg rounded-full shadow-[0_0_30px_rgba(255,255,255,0.3)] transition-transform hover:scale-105"
                    >
                        INITIALIZE OFFICE <ArrowRight className="ml-2" />
                    </Button>
                </motion.div>

            </motion.div>
        </div>
    )
}
