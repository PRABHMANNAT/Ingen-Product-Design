"use client"

import { useState } from "react"
import { motion } from "framer-motion"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"
import { ArrowLeft, Check, X, FileCode, ExternalLink, MessageSquare, MonitorPlay } from "lucide-react"
import Link from "next/link"

const COMPETENCIES = [
    "Technical Complexity",
    "System Design",
    "Product Thinking",
    "Communication"
]

export default function CandidateEvaluationPage() {
    const [assessments, setAssessments] = useState<Record<string, 'pass' | 'fail' | null>>({})

    const handleAssess = (comp: string, result: 'pass' | 'fail') => {
        setAssessments(prev => ({ ...prev, [comp]: result }))
    }

    return (
        <div className="min-h-screen bg-[#0c0e12] text-white p-6 font-sans">
            {/* Header */}
            <div className="max-w-screen-2xl mx-auto mb-6 border-b border-white/5 pb-6">
                <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link href="/demo/hiring" className="p-2 hover:bg-white/5 rounded-full transition-colors">
                            <ArrowLeft className="h-5 w-5 text-muted-foreground" />
                        </Link>
                        <div>
                            <h1 className="text-xl font-semibold flex items-center gap-3">
                                <span className="text-muted-foreground font-normal">Candidate:</span>
                                Alex Rivera (C-492)
                                <span className="px-2 py-0.5 rounded-full bg-blue-500/10 text-blue-400 text-xs font-bold border border-blue-500/20">Active Evaluation</span>
                            </h1>
                        </div>
                    </div>
                    <div className="flex gap-3">
                        <Button variant="ghost" className="text-muted-foreground hover:text-white">View Resume</Button>
                        <Button className="bg-emerald-600 hover:bg-emerald-500 text-white min-w-[120px]">
                            Make Offer
                        </Button>
                    </div>
                </div>
            </div>

            <div className="max-w-screen-2xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-6 h-[calc(100vh-12rem)]">

                {/* LEFT: EVIDENCE WORKSPACE */}
                <div className="lg:col-span-2 flex flex-col gap-4">
                    <SurfaceCard className="flex-1 bg-black border-white/10 p-0 overflow-hidden flex flex-col">
                        <div className="flex items-center justify-between px-4 py-3 border-b border-white/10 bg-white/5">
                            <div className="flex items-center gap-4 text-sm">
                                <button className="flex items-center gap-2 text-white border-b-2 border-emerald-500 pb-3 -mb-3.5 font-medium">
                                    <FileCode className="h-4 w-4" /> GitHub: react-core
                                </button>
                                <button className="flex items-center gap-2 text-muted-foreground pb-3 -mb-3.5 hover:text-white transition-colors">
                                    <MonitorPlay className="h-4 w-4" /> Loom Demo
                                </button>
                                <button className="flex items-center gap-2 text-muted-foreground pb-3 -mb-3.5 hover:text-white transition-colors">
                                    <ExternalLink className="h-4 w-4" /> Portfolio
                                </button>
                            </div>
                            <div className="text-xs text-muted-foreground">Updated 2h ago</div>
                        </div>

                        {/* Mock Code Preview */}
                        <div className="flex-1 p-6 font-mono text-sm text-gray-300 overflow-y-auto bg-[#0d1117]">
                            <div className="flex gap-4">
                                <div className="text-gray-600 select-none text-right">
                                    1<br />2<br />3<br />4<br />5<br />6<br />7<br />8<br />9<br />10
                                </div>
                                <div>
                                    <span className="text-pink-400">export</span> <span className="text-blue-400">default</span> <span className="text-pink-400">function</span> <span className="text-purple-400">useVirtualizer</span><span className="text-yellow-400">()</span> {'{'} <br />
                                    &nbsp;&nbsp;<span className="text-gray-500">// Efficiently render large lists</span> <br />
                                    &nbsp;&nbsp;<span className="text-pink-400">const</span> [range, setRange] = <span className="text-blue-400">useState</span>([0, 10]); <br />
                                    &nbsp;&nbsp;<span className="text-pink-400">const</span> parentRef = <span className="text-blue-400">useRef</span>(null); <br />
                                    <br />
                                    &nbsp;&nbsp;<span className="text-blue-400">useEffect</span>(() ={'>'} {'{'} <br />
                                    &nbsp;&nbsp;&nbsp;&nbsp;<span className="text-gray-500">// ... complex scrolling logic implemented</span> <br />
                                    &nbsp;&nbsp;{'}'}, []); <br />
                                    <br />
                                    &nbsp;&nbsp;<span className="text-pink-400">return</span> rowVirtualizer; <br />
                                    {'}'}
                                </div>
                            </div>

                            <div className="mt-8 p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-lg max-w-md">
                                <h4 className="text-emerald-400 font-bold mb-1 flex items-center gap-2 text-xs uppercase tracking-wide">
                                    <Check className="h-3 w-3" />
                                    Forge Insight
                                </h4>
                                <p className="text-emerald-200/80">Code structure matches "Senior Engineer" archetype. High complexity handling observed.</p>
                            </div>
                        </div>
                    </SurfaceCard>
                </div>

                {/* RIGHT: COMPETENCY ASSESSMENT */}
                <div className="lg:col-span-1">
                    <SurfaceCard className="h-full bg-surface border-white/10 p-6 flex flex-col">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-6">Competency Assessment</h3>

                        <div className="space-y-6 flex-1">
                            {COMPETENCIES.map((comp) => (
                                <div key={comp} className="space-y-3">
                                    <div className="flex justify-between items-center">
                                        <span className="font-medium text-sm">{comp}</span>
                                        {assessments[comp] && (
                                            <span className={`text-xs font-bold uppercase px-2 py-0.5 rounded ${assessments[comp] === 'pass' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
                                                }`}>
                                                {assessments[comp]}
                                            </span>
                                        )}
                                    </div>
                                    <div className="grid grid-cols-2 gap-2">
                                        <button
                                            onClick={() => handleAssess(comp, 'fail')}
                                            className={`p-2 rounded border transition-colors text-xs font-bold flex items-center justify-center gap-2 ${assessments[comp] === 'fail'
                                                    ? 'bg-red-500 text-white border-red-500'
                                                    : 'bg-white/5 border-white/10 text-muted-foreground hover:bg-white/10'
                                                }`}
                                        >
                                            <X className="h-3 w-3" /> Not Met
                                        </button>
                                        <button
                                            onClick={() => handleAssess(comp, 'pass')}
                                            className={`p-2 rounded border transition-colors text-xs font-bold flex items-center justify-center gap-2 ${assessments[comp] === 'pass'
                                                    ? 'bg-emerald-600 text-white border-emerald-600'
                                                    : 'bg-white/5 border-white/10 text-muted-foreground hover:bg-white/10'
                                                }`}
                                        >
                                            <Check className="h-3 w-3" /> Exceeds
                                        </button>
                                    </div>
                                </div>
                            ))}

                            <div className="pt-6 border-t border-white/10 mt-6">
                                <label className="text-xs font-bold uppercase tracking-widest text-muted-foreground mb-2 block">Evaluation Notes</label>
                                <textarea className="w-full bg-white/5 border border-white/10 rounded p-3 text-sm min-h-[100px] focus:outline-none focus:border-blue-500/50" placeholder="Add specific observations..." />
                            </div>
                        </div>

                    </SurfaceCard>
                </div>

            </div>
        </div>
    )
}
