"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { Shield, Zap, Target, Eye, Users, Skull, CloudOff, MicOff, Search, Activity, PauseCircle } from "lucide-react"

interface Step1bArchetypeProps {
    onComplete: (data: { archetype: string, nemesis: string }) => void
}

const ARCHETYPES = [
    { id: "architect", label: "The Architect", icon: Target, desc: "Clarity & Frameworks" },
    { id: "firestarter", label: "The Firestarter", icon: Zap, desc: "Speed & Chaos" },
    { id: "visionary", label: "The Visionary", icon: Eye, desc: "Ideas & Direction" },
    { id: "operator", label: "The Operator", icon: Activity, desc: "Execution & Systems" },
    { id: "diplomat", label: "The Diplomat", icon: Users, desc: "Sales & Empathy" },
]

const NEMESES = [
    { id: "chaos", label: "Chaos", icon: Skull, color: "text-red-500" },
    { id: "silence", label: "Silence", icon: MicOff, color: "text-gray-400" },
    { id: "drift", label: "Drift", icon: CloudOff, color: "text-amber-400" },
    { id: "burnout", label: "Burnout", icon: Activity, color: "text-orange-500" },
    { id: "perfectionism", label: "Perfectionism", icon: Search, color: "text-purple-400" },
    { id: "indecision", label: "Indecision", icon: PauseCircle, color: "text-blue-400" },
]

export function Step1bArchetype({ onComplete }: Step1bArchetypeProps) {
    const [phase, setPhase] = useState<"archetype" | "nemesis">("archetype")
    const [selectedArchetype, setSelectedArchetype] = useState("")

    const handleArchetypeSelect = (id: string) => {
        setSelectedArchetype(id)
        setTimeout(() => setPhase("nemesis"), 400)
    }

    const handleNemesisSelect = (id: string) => {
        onComplete({ archetype: selectedArchetype, nemesis: id })
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] w-full max-w-4xl mx-auto font-mono text-center">
            {phase === "archetype" ? (
                <motion.div
                    key="archetype"
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, x: -50 }}
                    className="w-full"
                >
                    <h2 className="text-3xl font-bold text-white mb-2">Identify Yourself.</h2>
                    <p className="text-muted-foreground mb-12">Which pattern matches your leadership style?</p>

                    <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-5 gap-4">
                        {ARCHETYPES.map((arch, i) => (
                            <motion.button
                                key={arch.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                onClick={() => handleArchetypeSelect(arch.id)}
                                className="group relative p-6 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 hover:border-accent-blue/50 transition-all hover:scale-105 flex flex-col items-center gap-4"
                            >
                                <div className="p-3 rounded-full bg-white/5 group-hover:bg-accent-blue/20 transition-colors">
                                    <arch.icon className="h-6 w-6 text-white/70 group-hover:text-accent-blue" />
                                </div>
                                <div>
                                    <div className="font-bold text-white text-sm mb-1">{arch.label}</div>
                                    <div className="text-[10px] text-muted-foreground uppercase tracking-widest">{arch.desc}</div>
                                </div>
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            ) : (
                <motion.div
                    key="nemesis"
                    initial={{ opacity: 0, x: 50 }}
                    animate={{ opacity: 1, x: 0 }}
                    className="w-full"
                >
                    <h2 className="text-3xl font-bold text-red-500 mb-2 animate-pulse">Choose Your Enemy.</h2>
                    <p className="text-muted-foreground mb-12">What is the primary threat to this company?</p>

                    <div className="grid grid-cols-2 md:grid-cols-3 gap-6 max-w-2xl mx-auto">
                        {NEMESES.map((nem, i) => (
                            <motion.button
                                key={nem.id}
                                initial={{ opacity: 0, scale: 0.9 }}
                                animate={{ opacity: 1, scale: 1 }}
                                transition={{ delay: i * 0.1 }}
                                onClick={() => handleNemesisSelect(nem.id)}
                                className="group p-6 bg-black border border-red-500/20 rounded-xl hover:bg-red-500/10 hover:border-red-500 transition-all hover:scale-105 flex flex-col items-center gap-3"
                            >
                                <nem.icon className={`h-8 w-8 ${nem.color} opacity-70 group-hover:opacity-100 transition-opacity`} />
                                <div className="font-bold text-white tracking-widest uppercase">{nem.label}</div>
                            </motion.button>
                        ))}
                    </div>
                </motion.div>
            )}
        </div>
    )
}
