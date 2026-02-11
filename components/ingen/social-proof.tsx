
"use client"

import { motion } from "framer-motion"
import { FadeIn } from "@/components/ingen/fade-in"

const PARTNERS = ["Y Combinator", "Techstars", "Sequoia", "a16z", "Index Ventures", "Founders Fund"]

const TESTIMONIALS = [
    { text: "It replaced 6 apps on day one. I actually know what my team is doing now.", author: "Alex K.", role: "Founder, Series A Fintech" },
    { text: "The first operating system that doesn't feel like a chore. It feels like a weapon.", author: "Sarah J.", role: "CEO, E-com Brand" },
    { text: "We scaled from 5 to 40 people without hiring an Ops Manager. iNGEN handled it.", author: "David R.", role: "CTO, Deep Tech" }
]

export function SocialProof() {
    return (
        <section className="py-20 border-b border-white/5 relative overflow-hidden">
            <div className="absolute inset-0 bg-indigo-500/5 blur-[100px]" />
            <div className="container mx-auto px-6 relative z-10">
                <FadeIn>
                    <div className="text-center mb-12">
                        <h3 className="text-sm font-mono text-gray-500 uppercase tracking-widest mb-4">Trusted by builders from</h3>
                        <div className="flex flex-wrap justify-center gap-8 opacity-50 grayscale hover:grayscale-0 transition-all duration-500">
                            {PARTNERS.map(p => (
                                <span key={p} className="text-lg font-bold text-white">{p}</span>
                            ))}
                        </div>
                    </div>
                </FadeIn>

                <div className="grid md:grid-cols-3 gap-6">
                    {TESTIMONIALS.map((t, i) => (
                        <FadeIn key={i} delay={i * 0.1}>
                            <div className="bg-zinc-900/50 border border-white/10 p-6 rounded-xl relative hover:border-white/20 transition-colors">
                                <span className="absolute -top-3 left-6 px-2 bg-black text-4xl leading-none text-indigo-500">“</span>
                                <p className="text-gray-300 mb-6 relative z-10 italic">
                                    {t.text}
                                </p>
                                <div>
                                    <div className="font-bold text-white">{t.author}</div>
                                    <div className="text-xs font-mono text-gray-500">{t.role}</div>
                                </div>
                            </div>
                        </FadeIn>
                    ))}
                </div>

                <FadeIn delay={0.4}>
                    <div className="flex justify-center gap-8 mt-12 text-xs font-mono text-gray-500">
                        <span className="flex items-center gap-2">
                            <span className="w-1.5 h-1.5 bg-emerald-500 rounded-full animate-pulse" /> 2,300+ Commands Executed
                        </span>
                        <span>Avg Setup: 2m 39s</span>
                    </div>
                </FadeIn>
            </div>
        </section>
    )
}
