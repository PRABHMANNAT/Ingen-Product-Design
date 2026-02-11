"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { useRouter } from "next/navigation"

import { Step1Identity } from "./step-1-identity"
import { Step1bArchetype } from "./step-1b-archetype"
import { Step2Boot } from "./step-2-boot"
import { Step3Origin } from "./step-3-origin"
import { Step4Voice } from "./step-4-voice"
import { Step5PowerUps } from "./step-5-powerups"

export default function CinematicContainer() {
    const router = useRouter()
    // Steps: 1=Identity, 1.5=Archetype, 2=Boot, 3=Origin, 4=Voice, 5=PowerUps
    // Using integer steps for simplicity: 
    // 1: Identity
    // 2: Archetype (New)
    // 3: Boot (Shifted)
    // 4: Origin (Shifted)
    // 5: Voice (Shifted)
    // 6: PowerUps (New)

    const [step, setStep] = useState(1)
    const [companyName, setCompanyName] = useState("")
    const [archetype, setArchetype] = useState("The Architect")
    const [nemesis, setNemesis] = useState("Chaos")

    const nextStep = () => setStep((s) => s + 1)

    const handleStep1Complete = (val: string) => {
        setCompanyName(val)
        nextStep()
    }

    const handleStep1bComplete = (data: { archetype: string, nemesis: string }) => {
        setArchetype(data.archetype)
        setNemesis(data.nemesis)
        nextStep()
    }

    const handleComplete = () => {
        router.push("/demo/home")
    }

    return (
        <div className="relative min-h-screen w-full bg-black overflow-hidden flex items-center justify-center">
            {/* Cinematic Background */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-gray-900 via-black to-black opacity-80" />
            <div className="absolute inset-0 bg-grid-white/[0.02] bg-[size:50px_50px]" />

            {/* Content Layer */}
            <div className="relative z-10 w-full px-6">
                <AnimatePresence mode="wait">
                    {step === 1 && (
                        <motion.div
                            key="step1"
                            exit={{ opacity: 0, scale: 0.95, filter: "blur(10px)" }}
                            transition={{ duration: 0.5 }}
                        >
                            <Step1Identity onComplete={handleStep1Complete} />
                        </motion.div>
                    )}

                    {step === 2 && (
                        <motion.div
                            key="step1b"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, x: -50 }}
                        >
                            <Step1bArchetype onComplete={handleStep1bComplete} />
                        </motion.div>
                    )}

                    {step === 3 && (
                        <motion.div
                            key="step2"
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            exit={{ opacity: 0, scale: 1.1, filter: "brightness(1.5)" }}
                        >
                            <Step2Boot onComplete={nextStep} />
                        </motion.div>
                    )}

                    {step === 4 && (
                        <motion.div
                            key="step3"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, x: -50 }}
                        >
                            <Step3Origin
                                onComplete={nextStep}
                                companyName={companyName}
                                archetype={archetype}
                                nemesis={nemesis}
                            />
                        </motion.div>
                    )}

                    {step === 5 && (
                        <motion.div
                            key="step4"
                            initial={{ opacity: 0, x: 50 }}
                            animate={{ opacity: 1, x: 0 }}
                            exit={{ opacity: 0, scale: 1.5 }}
                        >
                            <Step4Voice onComplete={nextStep} />
                        </motion.div>
                    )}

                    {step === 6 && (
                        <motion.div
                            key="step5"
                            initial={{ opacity: 0, y: 50 }}
                            animate={{ opacity: 1, y: 0 }}
                        >
                            <Step5PowerUps onComplete={handleComplete} />
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            {/* Persistent Progress Indicator */}
            <div className="absolute bottom-8 left-0 right-0 flex justify-center gap-2">
                {[1, 2, 3, 4, 5, 6].map(s => (
                    <div
                        key={s}
                        className={`h-1 rounded-full transition-all duration-500 ${s === step ? "w-8 bg-white" : "w-2 bg-white/20"}`}
                    />
                ))}
            </div>
        </div>
    )
}
