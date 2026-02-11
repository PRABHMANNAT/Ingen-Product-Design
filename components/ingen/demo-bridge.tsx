
"use client"

import { FadeIn } from "@/components/ingen/fade-in"
import { Button } from "@/components/ui/button"

interface DemoBridgeProps {
    onBuild: () => void
}

export function DemoBridge({ onBuild }: DemoBridgeProps) {
    return (
        <section className="py-32 bg-indigo-950/20 relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
            <div className="container mx-auto px-6 text-center relative z-10">
                <FadeIn>
                    <h2 className="text-4xl md:text-6xl font-bold mb-8">The Demo Isn't A Simulation.<br />It’s Your Office. Waiting.</h2>
                    <div className="flex flex-col sm:flex-row justify-center gap-4">
                        <Button onClick={onBuild} className="h-14 px-8 bg-white text-black hover:bg-gray-200 text-lg font-bold">
                            Convert Demo Into My Office
                        </Button>
                        <Button variant="outline" className="h-14 px-8 border-white/20 text-white hover:bg-white/10 text-lg">
                            Start With My Team Structure
                        </Button>
                    </div>
                </FadeIn>
            </div>
        </section>
    )
}
