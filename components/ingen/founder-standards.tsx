
"use client"

import { FadeIn } from "@/components/ingen/fade-in"
import { CheckCircle2 } from "lucide-react"

const CRITERIA = [
    "Must be at verified inflection point (MVP, Traction, or Scale).",
    "Must commit to a 4-week dedicated onboarding sprint.",
    "Must have a declared, tangible mission statement.",
    "Must be willing to decommission legacy tooling (Slack, Jira, etc)."
]

export function FounderStandards() {
    return (
        <section className="py-24 bg-zinc-950 border-y border-white/5">
            <div className="container mx-auto px-6 max-w-4xl">
                <FadeIn>
                    <div className="text-center mb-12">
                        <h2 className="text-3xl font-bold mb-4 font-mono uppercase tracking-widest text-indigo-400">Standard of Entry</h2>
                        <p className="text-2xl text-white font-medium">We do not accept every company.</p>
                    </div>

                    <div className="bg-black border border-white/10 rounded-2xl p-8 lg:p-12 space-y-6">
                        {CRITERIA.map((c, i) => (
                            <div key={i} className="flex items-start gap-4">
                                <CheckCircle2 className="h-6 w-6 text-emerald-500 flex-shrink-0" />
                                <span className="text-lg text-gray-300">{c}</span>
                            </div>
                        ))}

                        <div className="pt-6 border-t border-white/10 mt-6 text-center text-sm text-gray-500 italic">
                            * Application does not guarantee access. Cohorts are limited to 50 companies per quarter.
                        </div>
                    </div>
                </FadeIn>
            </div>
        </section>
    )
}
