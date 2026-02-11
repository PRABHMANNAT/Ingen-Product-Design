"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"
import { Pill } from "@/components/ingen/pill"
import { ArrowLeft, Search, Filter, MoreHorizontal, Github, Linkedin, FileText, CheckCircle2, AlertCircle, Clock } from "lucide-react"
import Link from "next/link"

const CANDIDATES = [
    { id: "C-492", role: "Sen. Engineer", score: 98, evidence: "github.com/react-core", source: "GitHub", status: "interview" },
    { id: "C-831", role: "Product Mgr", score: 94, evidence: "Linear Case Study", source: "LinkedIn", status: "review" },
    { id: "C-112", role: "Designer", score: 89, evidence: "Dribbble Portfolio", source: "Inbound", status: "screening" },
    { id: "C-559", role: "Frontend Dev", score: 42, evidence: "None Found", source: "Indeed", status: "rejected" },
    { id: "C-334", role: "Growth Lead", score: 91, evidence: "Substack Blog", source: "Twitter", status: "interview" },
]

export default function PipelineIntelligencePage() {

    return (
        <div className="min-h-screen bg-black text-white p-8 font-sans relative overflow-hidden">
            {/* Grid Background */}
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>

            {/* Header */}
            <div className="max-w-7xl mx-auto mb-12 relative z-10">
                <div className="flex items-center justify-between mb-8">
                    <div className="flex items-center gap-4">
                        <Link href="/demo/hiring" className="text-muted-foreground hover:text-white transition-colors">
                            <ArrowLeft className="h-5 w-5" />
                        </Link>
                        <h1 className="text-3xl font-bold tracking-tight">Recruiter Dashboard</h1>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="outline" className="border-white/10 text-white hover:bg-white/5 font-mono text-xs">
                            <Filter className="h-3 w-3 mr-2" /> FILTER: ALL
                        </Button>
                        <Button className="bg-white text-black hover:bg-white/90 font-mono text-xs font-bold">
                            + NEW JOB
                        </Button>
                    </div>
                </div>

                {/* Scorecards */}
                <div className="grid grid-cols-4 gap-4 mb-8">
                    {[
                        { label: "Active Jobs", value: "12" },
                        { label: "Total Candidates", value: "1,438" },
                        { label: "Avg RBCS Score", value: "76.4", color: "text-emerald-400" },
                        { label: "Offers Sent", value: "8" }
                    ].map((stat, i) => (
                        <div key={i} className="p-4 border border-white/10 bg-black/40 backdrop-blur-sm rounded-lg">
                            <div className="text-xs text-muted-foreground uppercase tracking-widest mb-2 font-mono">{stat.label}</div>
                            <div className={`text-3xl font-mono font-light ${stat.color || 'text-white'}`}>{stat.value}</div>
                        </div>
                    ))}
                </div>

                {/* Main Table Surface */}
                <SurfaceCard className="border-white/10 bg-black/60 backdrop-blur-md p-0 overflow-hidden">
                    <div className="p-4 border-b border-white/10 flex items-center justify-between bg-white/5">
                        <div className="flex items-center gap-2">
                            <div className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse"></div>
                            <span className="text-xs font-mono text-emerald-400 uppercase tracking-wider">Live Pipeline</span>
                        </div>
                        <div className="flex items-center gap-2 bg-black/50 border border-white/10 rounded px-3 py-1.5">
                            <Search className="h-3 w-3 text-muted-foreground" />
                            <input type="text" placeholder="Search by name, role, or skill..." className="bg-transparent border-none text-xs w-64 focus:outline-none text-white font-mono" />
                        </div>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full text-left text-sm">
                            <thead className="text-xs uppercase text-muted-foreground font-mono bg-white/5 border-b border-white/10">
                                <tr>
                                    <th className="px-6 py-4 font-normal">Candidate</th>
                                    <th className="px-6 py-4 font-normal">Target Role</th>
                                    <th className="px-6 py-4 font-normal text-right">RBCS Score</th>
                                    <th className="px-6 py-4 font-normal">Top Evidence</th>
                                    <th className="px-6 py-4 font-normal">Status</th>
                                    <th className="px-6 py-4 font-normal text-right">Action</th>
                                </tr>
                            </thead>
                            <tbody className="divide-y divide-white/5 font-mono">
                                {CANDIDATES.map((c, i) => (
                                    <tr key={i} className="hover:bg-white/5 transition-colors group">
                                        <td className="px-6 py-4">
                                            <div className="font-bold text-white">{c.id}</div>
                                            <div className="text-xs text-muted-foreground mt-1 lowercase">via {c.source}</div>
                                        </td>
                                        <td className="px-6 py-4 text-white/80">{c.role}</td>
                                        <td className="px-6 py-4 text-right">
                                            <span className={`text-lg font-bold ${c.score >= 90 ? 'text-emerald-400' :
                                                    c.score >= 70 ? 'text-yellow-400' : 'text-red-400'
                                                }`}>
                                                {c.score}
                                            </span>
                                        </td>
                                        <td className="px-6 py-4">
                                            <a href="#" className="flex items-center gap-2 text-white/60 hover:text-blue-400 transition-colors border-b border-transparent hover:border-blue-400/50 w-fit pb-0.5">
                                                <FileText className="h-3 w-3" />
                                                {c.evidence}
                                            </a>
                                        </td>
                                        <td className="px-6 py-4">
                                            <div className={`inline-flex items-center px-2 py-1 rounded border text-[10px] uppercase tracking-wide ${c.status === 'interview' ? 'border-emerald-500/30 bg-emerald-500/10 text-emerald-400' :
                                                    c.status === 'rejected' ? 'border-red-500/30 bg-red-500/10 text-red-500' :
                                                        'border-blue-500/30 bg-blue-500/10 text-blue-400'
                                                }`}>
                                                {c.status}
                                            </div>
                                        </td>
                                        <td className="px-6 py-4 text-right">
                                            <Button size="sm" variant="outline" className="h-7 text-[10px] font-mono border-white/10 hover:bg-white hover:text-black">
                                                VIEW PROOF
                                            </Button>
                                        </td>
                                    </tr>
                                ))}
                            </tbody>
                        </table>
                    </div>
                </SurfaceCard>
            </div>
        </div>
    )
}
