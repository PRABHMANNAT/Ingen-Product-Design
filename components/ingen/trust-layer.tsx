
"use client"

import { FadeIn } from "@/components/ingen/fade-in"
import { Shield, Lock, EyeOff, Server } from "lucide-react"

const SECURITY_FEATURES = [
    { icon: Shield, title: "SOC 2 Type I", status: "In Progress", desc: "Enterprise-grade controls." },
    { icon: Lock, title: "GDPR Ready", status: "Compliant", desc: "Full data sovereignty." },
    { icon: EyeOff, title: "Black Box Mode", status: "Active", desc: "No outbound LLM training." },
    { icon: Server, title: "Private Hosting", status: "Enterprise", desc: "Your VPC, your rules." },
]

export function TrustLayer() {
    return (
        <section className="py-24 bg-zinc-950">
            <div className="container mx-auto px-6">
                <FadeIn>
                    <div className="text-center mb-16">
                        <h2 className="text-3xl font-bold mb-4">Enterprise-Grade Trust</h2>
                        <p className="text-gray-400">Security isn't a feature. It's the foundation.</p>
                    </div>
                </FadeIn>

                <div className="grid md:grid-cols-4 gap-6">
                    {SECURITY_FEATURES.map((feat, i) => (
                        <FadeIn key={i} delay={i * 0.1}>
                            <div className="bg-black border border-white/10 p-6 rounded-xl hover:border-emerald-500/30 transition-all group">
                                <div className="flex justify-between items-start mb-4">
                                    <feat.icon className="h-6 w-6 text-gray-500 group-hover:text-emerald-400 transition-colors" />
                                    <span className="text-[10px] font-mono border border-white/10 px-2 py-0.5 rounded-full text-gray-400">
                                        {feat.status}
                                    </span>
                                </div>
                                <h3 className="text-lg font-bold text-white mb-2">{feat.title}</h3>
                                <p className="text-sm text-gray-500">{feat.desc}</p>
                            </div>
                        </FadeIn>
                    ))}
                </div>
            </div>
        </section>
    )
}
