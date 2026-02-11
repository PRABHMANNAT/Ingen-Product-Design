
"use client"

import { FadeIn } from "@/components/ingen/fade-in"

const MOMENTS = [
    "I hired someone in 2 commands.",
    "It built my OKRs automatically.",
    "It drafted our investor update in 45 seconds.",
    "It replaced 6 apps on day one."
]

export function KeyMoments() {
    return (
        <section className="py-20 relative overflow-hidden border-b border-white/5">
            <div className="container mx-auto px-6">
                <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                    {MOMENTS.map((m, i) => (
                        <FadeIn key={i} delay={i * 0.1}>
                            <div className="p-6 rounded-xl bg-gradient-to-br from-zinc-900 to-black border border-white/5 hover:border-indigo-500/30 transition-colors h-full flex items-center">
                                <p className="text-lg font-medium bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
                                    "{m}"
                                </p>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    )
}
