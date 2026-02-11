"use client"

import { useState, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Mic, Sparkles, Check, ArrowRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { SurfaceCard } from "@/components/ingen/surface-card"

interface Step4VoiceProps {
    onComplete: () => void
}

export function Step4Voice({ onComplete }: Step4VoiceProps) {
    const [state, setState] = useState<"idle" | "listening" | "processing" | "result">("idle")

    // Simulated Transcript
    const [transcript, setTranscript] = useState("")
    const fullTranscript = "I don't know what to build first and my team is confused."

    const handleStartListening = () => {
        setState("listening")
        setTranscript("")

        // Simulate typing effect for the transcript
        let i = 0
        const interval = setInterval(() => {
            setTranscript(fullTranscript.substring(0, i + 1))
            i++
            if (i > fullTranscript.length) {
                clearInterval(interval)
                setTimeout(() => setState("processing"), 800)
                setTimeout(() => setState("result"), 2500) // Simulated processing delay
            }
        }, 50)
    }

    return (
        <div className="flex flex-col items-center justify-center min-h-[60vh] w-full max-w-2xl mx-auto text-center px-4">
            <AnimatePresence mode="wait">

                {/* IDLE STATE */}
                {state === "idle" && (
                    <motion.div
                        key="idle"
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="flex flex-col items-center gap-8"
                    >
                        <h2 className="text-3xl font-bold text-white">Speak, Don't Type.</h2>
                        <p className="text-muted-foreground text-lg max-w-md">Tell me what's blocking you right now. <br />(say it messy)</p>

                        <Button
                            size="lg"
                            className="h-24 w-24 rounded-full bg-white/10 hover:bg-white/20 border-2 border-white/20 transition-all hover:scale-105"
                            onClick={handleStartListening}
                        >
                            <Mic className="h-10 w-10 text-white" />
                        </Button>
                    </motion.div>
                )}

                {/* LISTENING STATE */}
                {state === "listening" && (
                    <motion.div
                        key="listening"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center gap-8 w-full"
                    >
                        {/* Fake Visualizer */}
                        <div className="flex items-center justify-center gap-1 h-12">
                            {[...Array(5)].map((_, i) => (
                                <motion.div
                                    key={i}
                                    className="w-2 bg-accent-blue rounded-full"
                                    animate={{ height: [10, 30, 10] }}
                                    transition={{ repeat: Infinity, duration: 0.5, delay: i * 0.1 }}
                                />
                            ))}
                        </div>

                        <p className="text-2xl font-medium text-white/90">"{transcript}"</p>
                    </motion.div>
                )}

                {/* PROCESSING STATE */}
                {state === "processing" && (
                    <motion.div
                        key="processing"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="flex flex-col items-center gap-4"
                    >
                        <Sparkles className="h-12 w-12 text-accent-purple animate-spin" />
                        <p className="text-muted-foreground">Analysing block constraints...</p>
                    </motion.div>
                )}

                {/* RESULT STATE */}
                {state === "result" && (
                    <motion.div
                        key="result"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="w-full text-left"
                    >
                        <SurfaceCard className="p-6 border-accent-blue/50 shadow-2xl shadow-accent-blue/10">
                            <div className="space-y-6">
                                <div>
                                    <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Diagnosis</div>
                                    <div className="text-xl font-bold text-white">No shared definition of "Done"</div>
                                </div>

                                <div>
                                    <div className="text-xs font-bold text-muted-foreground uppercase tracking-widest mb-1">Prescription</div>
                                    <div className="text-xl text-accent-green font-bold flex items-center gap-2">
                                        <Check className="h-5 w-5" />
                                        Install Shipping Ritual
                                    </div>
                                </div>

                                <div className="p-4 bg-white/5 rounded-lg border border-white/10 flex items-center gap-3">
                                    <div className="p-2 bg-accent-purple/20 rounded-md">
                                        <Sparkles className="h-5 w-5 text-accent-purple" />
                                    </div>
                                    <div>
                                        <div className="text-sm font-bold text-white">Automation Armed</div>
                                        <div className="text-xs text-muted-foreground">Weekly deployment reminder added to Ship Room</div>
                                    </div>
                                </div>
                            </div>
                        </SurfaceCard>

                        <div className="mt-8 flex justify-center">
                            <Button
                                size="lg"
                                onClick={onComplete}
                                className="bg-accent-blue text-white hover:bg-accent-blue/90 px-8 py-6 rounded-xl font-bold text-lg"
                            >
                                ACTIVATE <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </div>
                    </motion.div>
                )}

            </AnimatePresence>
        </div>
    )
}
