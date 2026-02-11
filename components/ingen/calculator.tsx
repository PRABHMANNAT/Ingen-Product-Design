
"use client"

import { useState } from "react"
import { FadeIn } from "@/components/ingen/fade-in"
import { Slider } from "@/components/ui/slider"
import { Button } from "@/components/ui/button"
import { ArrowRight } from "lucide-react"

export function Calculator() {
    const [teamSize, setTeamSize] = useState([10])
    const [tools, setTools] = useState([5])

    const hoursSaved = Math.round(teamSize[0] * 4.5) // 4.5 hrs/week per person
    const moneySaved = Math.round(teamSize[0] * tools[0] * 30) // $30/seat avg

    return (
        <section className="py-24 bg-gradient-to-b from-black to-zinc-950">
            <div className="container mx-auto px-6">
                <FadeIn>
                    <div className="grid lg:grid-cols-2 gap-12 items-center">
                        <div>
                            <h2 className="text-4xl font-bold mb-6">Estimate Your Chaos Reduction</h2>
                            <p className="text-gray-400 text-lg mb-8">
                                See how much time and runway iNGEN captures back for you.
                            </p>

                            <div className="space-y-8">
                                <div className="space-y-4">
                                    <div className="flex justify-between text-sm font-mono text-gray-400">
                                        <span>TEAM SIZE</span>
                                        <span className="text-white">{teamSize[0]} People</span>
                                    </div>
                                    <Slider
                                        value={teamSize}
                                        onValueChange={setTeamSize}
                                        max={100}
                                        step={1}
                                        className="py-4"
                                    />
                                </div>

                                <div className="space-y-4">
                                    <div className="flex justify-between text-sm font-mono text-gray-400">
                                        <span>CURRENT TOOLS</span>
                                        <span className="text-white">{tools[0]} SaaS Apps</span>
                                    </div>
                                    <Slider
                                        value={tools}
                                        onValueChange={setTools}
                                        max={20}
                                        step={1}
                                        className="py-4"
                                    />
                                </div>
                            </div>
                        </div>

                        <div className="bg-zinc-900 border border-white/10 rounded-2xl p-8 lg:p-12 relative overflow-hidden">
                            <div className="absolute top-0 right-0 p-32 bg-indigo-500/10 blur-[100px]" />

                            <div className="grid grid-cols-2 gap-8 mb-8 relative z-10">
                                <div>
                                    <div className="text-sm font-mono text-gray-500 mb-2">HOURS SAVED / WEEK</div>
                                    <div className="text-5xl font-bold text-white">{hoursSaved}h</div>
                                </div>
                                <div>
                                    <div className="text-sm font-mono text-gray-500 mb-2">RUNWAY RECOVERED / MO</div>
                                    <div className="text-5xl font-bold text-emerald-400">${moneySaved}</div>
                                </div>
                            </div>

                            <div className="bg-black/50 rounded-xl p-4 mb-8 text-sm text-gray-400">
                                <span className="text-white font-bold">Insight:</span> You break even on iNGEN in approximately <span className="text-white font-bold underline decoration-indigo-500">4 days</span>.
                            </div>

                            <Button className="w-full h-14 bg-white text-black hover:bg-gray-200 text-lg font-bold">
                                Run on iNGEN for 14 Days. Prove it. <ArrowRight className="ml-2 h-5 w-5" />
                            </Button>
                        </div>
                    </div>
                </FadeIn>
            </div>
        </section>
    )
}
