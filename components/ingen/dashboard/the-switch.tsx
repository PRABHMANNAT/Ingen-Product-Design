"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Zap, BrainCircuit, CheckCircle } from "lucide-react"
import { Button } from "@/components/ui/button"

export function TheSwitch() {
    const [active, setActive] = useState(false)

    const handleActivate = () => {
        setActive(true)
        setTimeout(() => setActive(false), 3000) // Reset after simulation
    }

    return (
        <>
            <Button
                onClick={handleActivate}
                className={`
                group relative px-6 py-6 rounded-xl font-bold font-mono transition-all duration-300
                ${active ? "bg-accent-purple text-white shadow-[0_0_30px_rgba(168,85,247,0.6)]" : "bg-black border border-white/20 text-white hover:border-accent-purple hover:text-accent-purple"}
            `}
            >
                <div className="flex items-center gap-3">
                    <BrainCircuit className={`h-5 w-5 ${active ? "animate-pulse" : ""}`} />
                    <span className="tracking-widest">
                        {active ? "AUTOPILOT ENGAGED" : "TAKE OVER"}
                    </span>
                </div>

                {/* Corner Accent */}
                <div className="absolute top-0 right-0 p-1">
                    <div className="h-1.5 w-1.5 bg-red-500 rounded-full animate-ping" />
                </div>
            </Button>

            {/* Global Takeover Overlay Simulation */}
            <AnimatePresence>
                {active && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 pointer-events-none flex items-center justify-center p-8"
                    >
                        <div className="bg-black/80 backdrop-blur-md border border-accent-purple/50 p-6 rounded-2xl shadow-2xl flex items-center gap-4">
                            <Zap className="h-8 w-8 text-accent-purple animate-spin" />
                            <div>
                                <div className="text-xl font-bold text-white">iNGEN is taking control...</div>
                                <div className="text-sm text-muted-foreground">Optimizing calendar • Sorting Slack • Prioritizing Ship List</div>
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </>
    )
}
