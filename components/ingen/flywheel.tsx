
"use client"

import { motion } from "framer-motion"
import { FadeIn } from "@/components/ingen/fade-in"

const STEPS = ["Hire", "Ship", "Sell", "Fundraise", "Scale", "Back to Hire"]

export function Flywheel() {
    return (
        <section className="py-24 border-b border-white/5 overflow-hidden">
            <div className="container mx-auto px-6 relative">
                <FadeIn>
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold">The Founder Loop</h2>
                        <p className="text-gray-400 mt-2">Every command improves your company.</p>
                    </div>
                </FadeIn>

                <div className="flex justify-center items-center gap-4 md:gap-8 flex-wrap">
                    {STEPS.map((step, i) => (
                        <motion.div
                            key={i}
                            initial={{ opacity: 0, x: -20 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: i * 0.1 }}
                            className="flex items-center gap-4"
                        >
                            <div className="text-xl md:text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-gray-400 to-white hover:from-indigo-400 hover:to-white transition-colors cursor-default">
                                {step}
                            </div>
                            {i < STEPS.length - 1 && (
                                <span className="text-gray-700">→</span>
                            )}
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    )
}
