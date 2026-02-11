"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { ArrowRight, Bot, Users, BarChart3, ShieldCheck, FileText, CheckCircle2 } from "lucide-react"
import { useRouter } from "next/navigation"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"

export default function TalentOpsGateway() {
    const router = useRouter()

    return (
        <div className="min-h-screen bg-black text-white p-8 font-sans">
            <div className="max-w-6xl mx-auto space-y-8">

                {/* HEADER */}
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-white/10 pb-6">
                    <div>
                        <h1 className="text-3xl font-semibold tracking-tight text-white">Talent Operations</h1>
                        <p className="text-muted-foreground mt-1 flex items-center gap-2">
                            Powered by <span className="font-bold text-white">FORGE RBCS™</span>
                            <span className="text-xs bg-white/10 px-2 py-0.5 rounded text-white/70">v2.4.0</span>
                        </p>
                    </div>
                    <div className="flex gap-4 text-sm text-right">
                        <div>
                            <div className="text-muted-foreground text-xs uppercase tracking-wider">Open Roles</div>
                            <div className="font-mono text-xl">12</div>
                        </div>
                        <div>
                            <div className="text-muted-foreground text-xs uppercase tracking-wider">Candidates</div>
                            <div className="font-mono text-xl">1,438</div>
                        </div>
                        <div>
                            <div className="text-muted-foreground text-xs uppercase tracking-wider">Avg Score</div>
                            <div className="font-mono text-xl text-emerald-400">76.4</div>
                        </div>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">

                    {/* FORGE AI CARD */}
                    <SurfaceCard className="p-0 overflow-hidden group hover:border-blue-500/50 transition-colors cursor-pointer" onClick={() => router.push("/demo/hiring/forge")}>
                        <div className="h-2 bg-blue-600 w-full" />
                        <div className="p-8">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-blue-500/10 rounded-lg">
                                    <Bot className="h-8 w-8 text-blue-500" />
                                </div>
                                <div className="px-2 py-1 bg-blue-500/10 text-blue-400 text-xs font-bold rounded uppercase tracking-wider">
                                    Autopilot Active
                                </div>
                            </div>

                            <h2 className="text-2xl font-bold mb-2">Autonomous Screening</h2>
                            <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
                                For high-volume intake. Forge AI automatically ingests resumes, verifies claims against public evidence (GitHub/LinkedIn), and assigns an RBCS Score.
                            </p>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-center gap-3 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-blue-500" />
                                    <span>Receipt-Backed Capability Scoring</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-blue-500" />
                                    <span>Anti-Bias Pattern Matching</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-blue-500" />
                                    <span>24/7 Inbound Processing</span>
                                </div>
                            </div>

                            <Button className="w-full bg-blue-600 hover:bg-blue-500 text-white font-semibold">
                                View Screening Pipeline <ArrowRight className="h-4 w-4 ml-2" />
                            </Button>
                        </div>
                    </SurfaceCard>

                    {/* HUMAN EVALUATION CARD */}
                    <SurfaceCard className="p-0 overflow-hidden group hover:border-emerald-500/50 transition-colors cursor-pointer" onClick={() => router.push("/demo/hiring/human")}>
                        <div className="h-2 bg-emerald-600 w-full" />
                        <div className="p-8">
                            <div className="flex justify-between items-start mb-6">
                                <div className="p-3 bg-emerald-500/10 rounded-lg">
                                    <Users className="h-8 w-8 text-emerald-500" />
                                </div>
                                <div className="px-2 py-1 bg-white/5 text-muted-foreground text-xs font-bold rounded uppercase tracking-wider group-hover:bg-emerald-500/10 group-hover:text-emerald-400 transition-colors">
                                    Manual Review
                                </div>
                            </div>

                            <h2 className="text-2xl font-bold mb-2">Deep Evaluation</h2>
                            <p className="text-muted-foreground mb-8 text-sm leading-relaxed">
                                For final-round candidates. Use the Evidence Canvas to review portfolios, code samples, and interview tasks. Log specific competency signals.
                            </p>

                            <div className="space-y-4 mb-8">
                                <div className="flex items-center gap-3 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                    <span>Portfolio & Code Inspection</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                    <span>Competency Ledger (Pass/Fail)</span>
                                </div>
                                <div className="flex items-center gap-3 text-sm">
                                    <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                                    <span>Final Offer Generation</span>
                                </div>
                            </div>

                            <Button variant="outline" className="w-full border-white/10 hover:bg-emerald-500/10 hover:text-emerald-500 hover:border-emerald-500/20">
                                Open Evaluation Workspace <ArrowRight className="h-4 w-4 ml-2" />
                            </Button>
                        </div>
                    </SurfaceCard>

                </div>
            </div>
        </div>
    )
}
