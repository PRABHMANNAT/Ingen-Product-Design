"use client"

import { useEffect, useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Zap, Ship, MessageSquare, Bot, Shield, CheckCircle2, Users } from "lucide-react"

interface Step2BootProps {
    onComplete: () => void
}

const SYSTEMS = [
    { id: 1, label: "Product Room Online", icon: Zap, color: "text-amber-400" },
    { id: 2, label: "Engineering Room Online", icon: CheckCircle2, color: "text-blue-400" }, // Using CheckCircle as generic gear/system
    { id: 3, label: "Ship Room Online", icon: Ship, color: "text-cyan-400" },
    { id: 4, label: "Support Room Online", icon: MessageSquare, color: "text-green-400" },
    { id: 5, label: "Connecting FORGE HireNet", icon: Users, color: "text-pink-400" },
    { id: 6, label: "Installing Shipping Ritual", icon: Zap, color: "text-yellow-400" },
    { id: 7, label: "Reality Filter Installed", icon: Shield, color: "text-red-400" },
]

export function Step2Boot({ onComplete }: Step2BootProps) {
    const [activeSystem, setActiveSystem] = useState(0)

    useEffect(() => {
        if (activeSystem < SYSTEMS.length) {
            const timeout = setTimeout(() => {
                setActiveSystem((prev) => prev + 1)
            }, 600) // Pace of booting
            return () => clearTimeout(timeout)
        } else {
            // Finished
            const timeout = setTimeout(() => {
                onComplete()
            }, 1500)
            return () => clearTimeout(timeout)
        }
    }, [activeSystem, onComplete])

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] w-full max-w-2xl mx-auto">
            <div className="w-full space-y-4">
                <AnimatePresence>
                    {SYSTEMS.map((system, index) => (
                        index <= activeSystem && (
                            <motion.div
                                key={system.id}
                                initial={{ opacity: 0, x: -20 }}
                                animate={{ opacity: 1, x: 0 }}
                                className="flex items-center gap-4 text-xl md:text-2xl font-mono text-white/90"
                            >
                                <motion.div
                                    initial={{ scale: 0 }}
                                    animate={{ scale: 1 }}
                                    transition={{ type: "spring", stiffness: 200, damping: 10 }}
                                >
                                    <system.icon className={`h-6 w-6 ${system.color}`} />
                                </motion.div>
                                <span>{system.label}</span>
                                {index < activeSystem && (
                                    <motion.span
                                        initial={{ opacity: 0 }}
                                        animate={{ opacity: 1 }}
                                        className="text-white/40 text-sm ml-auto"
                                    >
                                        [OK]
                                    </motion.span>
                                )}
                            </motion.div>
                        )
                    ))}
                </AnimatePresence>

                {activeSystem === SYSTEMS.length && (
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="pt-12 text-center"
                    >
                        <h2 className="text-4xl md:text-5xl font-black text-transparent bg-clip-text bg-gradient-to-r from-accent-blue via-white to-accent-blue animate-pulse">
                            Your Office Has Come Alive.
                        </h2>
                    </motion.div>
                )}
            </div>
        </div>
    )
}
