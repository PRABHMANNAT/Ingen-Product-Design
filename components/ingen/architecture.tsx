
"use client"

import { FadeIn } from "@/components/ingen/fade-in"
import { ArrowRight, Terminal, Cpu, LayoutGrid, FileSearch, ShieldCheck, Rocket } from "lucide-react"

const PIPELINE = [
    { icon: Terminal, label: "Command", desc: "Natural Language Input" },
    { icon: Cpu, label: "Engine", desc: "AI Intent Analysis" },
    { icon: LayoutGrid, label: "Dept OS", desc: "Routing & Execution" },
    { icon: FileSearch, label: "Review", desc: "Human-in-the-loop" },
    { icon: ShieldCheck, label: "Audit", desc: "Compliance Log" },
    { icon: Rocket, label: "Output", desc: "Action Completed" }
]

export function ProductArchitecture() {
    return (
        <section className="py-24 bg-black border-y border-white/5">
            <div className="container mx-auto px-6">
                <FadeIn>
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">How iNGEN Works</h2>
                        <p className="text-xl text-gray-400 font-light">Not automations. <span className="text-indigo-400 font-medium">Infrastructure.</span></p>
                    </div>
                </FadeIn>

                <div className="relative">
                    {/* Sub-line */}
                    <div className="absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent -z-1" />

                    <div className="grid grid-cols-2 lg:grid-cols-6 gap-4">
                        {PIPELINE.map((step, i) => (
                            <FadeIn key={i} delay={i * 0.1}>
                                <div className="relative group">
                                    <div className="bg-zinc-900 border border-white/10 p-6 rounded-xl flex flex-col items-center text-center h-full hover:border-indigo-500/50 transition-colors z-10 w-full">
                                        <div className="w-10 h-10 rounded-lg bg-white/5 flex items-center justify-center mb-4 group-hover:bg-indigo-500/20 transition-colors">
                                            <step.icon className="h-5 w-5 text-gray-300 group-hover:text-indigo-400" />
                                        </div>
                                        <h3 className="font-bold text-white mb-1">{step.label}</h3>
                                        <p className="text-xs text-gray-500">{step.desc}</p>
                                    </div>
                                    {i < PIPELINE.length - 1 && (
                                        <div className="hidden lg:block absolute top-1/2 -right-3 transform -translate-y-1/2 z-20">
                                            <ArrowRight className="h-4 w-4 text-gray-600" />
                                        </div>
                                    )}
                                </div>
                            </FadeIn>
                        ))}
                    </div>
                </div>
            </div>
        </section>
    )
}
