
"use client"

import { useState, useEffect, useRef } from "react"
import { motion, AnimatePresence } from "framer-motion"
import {
    Building, Rocket, ArrowRight, Loader2, Check,
    Terminal, Sparkles, LayoutDashboard, Database,
    Users, Briefcase, FileCode, Zap, ShieldCheck,
    Server, Lock, Globe, Cpu
} from "lucide-react"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent } from "@/components/ui/dialog"
import { cn } from "@/lib/utils"
import { toast } from "sonner"

interface BuildOfficeModalProps {
    isOpen: boolean
    onClose: () => void
}

type Step = "intake" | "analyzing" | "blueprint" | "building" | "success"

interface Blueprint {
    archetype: string
    departments: string[]
    hiring_plan: Array<{ role: string, reason: string }>
    migration: Record<string, string>
    rituals: string[]
}

export function BuildOfficeModal({ isOpen, onClose }: BuildOfficeModalProps) {
    const [step, setStep] = useState<Step>("intake")
    const [input, setInput] = useState("")
    const [blueprint, setBlueprint] = useState<Blueprint | null>(null)

    // Simulation State
    const [simNodes, setSimNodes] = useState<string[]>([])
    const [simLines, setSimLines] = useState<Array<{ from: string, to: string }>>([])

    // Reset state when opened
    useEffect(() => {
        if (isOpen) {
            setStep("intake")
            setInput("")
            setBlueprint(null)
            setSimNodes([])
            setSimLines([])
        }
    }, [isOpen])

    const handleAnalyze = async () => {
        if (!input.trim()) return

        setStep("analyzing")

        try {
            const response = await fetch('/api/ai', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt: input, mode: 'architect' }),
            })

            if (!response.ok) throw new Error("Analysis failed")

            const reader = response.body?.getReader()
            const decoder = new TextDecoder()
            let result = ""

            if (reader) {
                while (true) {
                    const { done, value } = await reader.read()
                    if (done) break
                    result += decoder.decode(value, { stream: true })
                }
            }

            let jsonStr = result
            if (result.includes("```json")) {
                jsonStr = result.split("```json")[1].split("```")[0]
            } else if (result.includes("```")) {
                jsonStr = result.split("```")[1].split("```")[0]
            }

            const parsedBlueprint = JSON.parse(jsonStr)
            setBlueprint(parsedBlueprint)
            setStep("blueprint")

        } catch (error) {
            console.error("Blueprint error:", error)
            toast.error("Failed to generate blueprint. Try again.")
            setStep("intake")
        }
    }

    const runSimulation = () => {
        if (!blueprint) return
        setStep("building")
        setSimNodes([])
        setSimLines([])

        // 1. Spawn Core Node
        setTimeout(() => {
            setSimNodes(["HQ Core"])
        }, 500)

        // 2. Spawn Departments (Staggered)
        blueprint.departments.forEach((dept, i) => {
            setTimeout(() => {
                setSimNodes(prev => [...prev, dept])
                setSimLines(prev => [...prev, { from: "HQ Core", to: dept }])
            }, 1000 + (i * 600))
        })

        // 3. Spawn Hires (Connected to random departments for visual effect)
        blueprint.hiring_plan.forEach((hire, i) => {
            setTimeout(() => {
                // Find a random dept or fallback to HQ
                const targetDept = blueprint.departments[i % blueprint.departments.length] || "HQ Core"
                setSimNodes(prev => [...prev, hire.role])
                setSimLines(prev => [...prev, { from: targetDept, to: hire.role }])
            }, 2500 + (i * 400))
        })

        // 4. Finish
        const totalTime = 4000 + (blueprint.departments.length * 600) + (blueprint.hiring_plan.length * 400)
        setTimeout(() => {
            setStep("success")
        }, totalTime)
    }

    return (
        <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
            <DialogContent className="max-w-5xl p-0 bg-black border-white/10 text-white overflow-hidden h-[700px] flex flex-col shadow-2xl shadow-indigo-500/10">

                {/* Header */}
                <div className="h-14 border-b border-white/5 flex items-center px-6 justify-between bg-zinc-900/50 z-20 relative">
                    <div className="flex items-center gap-2">
                        <Building className="h-4 w-4 text-emerald-500" />
                        <span className="font-mono font-bold tracking-widest text-sm text-gray-400">OFFICE ARCHITECT <span className="text-emerald-500">v2.0</span></span>
                    </div>
                    <div className="flex gap-2 font-mono text-xs text-gray-500">
                        <span>CPU: <span className="text-emerald-400">12%</span></span>
                        <span>MEM: <span className="text-emerald-400">404MB</span></span>
                    </div>
                </div>

                {/* Content Area */}
                <div className="flex-1 relative overflow-hidden bg-[url('/grid.svg')] bg-[length:40px_40px] bg-fixed">
                    {/* Ambient Glow */}
                    <div className="absolute inset-0 bg-radial-gradient from-indigo-500/5 via-transparent to-transparent pointer-events-none" />

                    <AnimatePresence mode="wait">

                        {/* STEP 1: INTAKE */}
                        {step === "intake" && (
                            <motion.div
                                key="intake"
                                initial={{ opacity: 0, scale: 0.98 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 1.02, filter: "blur(10px)" }}
                                className="absolute inset-0 flex flex-col items-center justify-center p-8 z-10"
                            >
                                <div className="max-w-xl w-full space-y-8">
                                    <div className="text-center space-y-2">
                                        <div className="inline-flex items-center justify-center w-16 h-16 rounded-2xl bg-indigo-500/10 ring-1 ring-indigo-500/50 mb-4 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
                                            <Sparkles className="h-8 w-8 text-indigo-400" />
                                        </div>
                                        <h2 className="text-4xl font-bold tracking-tighter">Office Construction Kit</h2>
                                        <p className="text-gray-400 text-lg">Describe your company. iNGEN will build the infrastructure.</p>
                                    </div>

                                    <div className="relative group">
                                        <div className="absolute -inset-0.5 bg-gradient-to-r from-indigo-500 to-purple-600 rounded-lg opacity-30 group-hover:opacity-100 transition duration-500 blur"></div>
                                        <div className="relative bg-black rounded-lg p-1">
                                            <Textarea
                                                value={input}
                                                onChange={(e) => setInput(e.target.value)}
                                                placeholder="e.g. Scaling B2B SaaS. 15 people. Need Sales & Success depts. Currently using primitive tools like Slack and Excel..."
                                                className="min-h-[180px] bg-zinc-950 border-none text-lg p-6 resize-none focus:ring-0 text-gray-200 placeholder:text-gray-600"
                                            />
                                        </div>
                                    </div>

                                    <Button
                                        onClick={handleAnalyze}
                                        className="w-full h-14 bg-white text-black hover:bg-gray-200 font-bold text-lg rounded-lg shadow-xl hover:shadow-2xl hover:scale-[1.02] transition-all"
                                    >
                                        Initialize Architect <ArrowRight className="ml-2 h-5 w-5" />
                                    </Button>
                                </div>
                            </motion.div>
                        )}

                        {/* STEP 2: ANALYZING */}
                        {step === "analyzing" && (
                            <motion.div
                                key="analyzing"
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
                                className="absolute inset-0 flex flex-col items-center justify-center space-y-8 z-10"
                            >
                                <div className="relative w-24 h-24">
                                    <div className="absolute inset-0 border-t-2 border-indigo-500 rounded-full animate-spin" />
                                    <div className="absolute inset-2 border-r-2 border-purple-500 rounded-full animate-spin reverse" />
                                    <div className="absolute inset-0 flex items-center justify-center">
                                        <Cpu className="h-8 w-8 text-indigo-400 animate-pulse" />
                                    </div>
                                </div>
                                <div className="text-center font-mono space-y-1">
                                    <div className="text-indigo-400 text-xl">ANALYZING INPUT VECTOR...</div>
                                    <div className="text-gray-600 text-sm">Matching 14,000+ Operational Patterns</div>
                                </div>
                            </motion.div>
                        )}

                        {/* STEP 3: BLUEPRINT */}
                        {step === "blueprint" && blueprint && (
                            <motion.div
                                key="blueprint"
                                initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -20 }}
                                className="absolute inset-0 p-12 overflow-y-auto z-10"
                            >
                                <div className="max-w-4xl mx-auto space-y-8">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <h2 className="text-3xl font-bold text-white">Proposed Architecture</h2>
                                            <div className="flex items-center gap-2 mt-2">
                                                <span className="text-gray-400">Detected Archetype:</span>
                                                <span className="px-3 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/30 font-mono text-sm">
                                                    {blueprint.archetype}
                                                </span>
                                            </div>
                                        </div>
                                        <Button onClick={runSimulation} className="bg-emerald-600 hover:bg-emerald-500 text-white font-bold h-12 px-8 shadow-lg shadow-emerald-500/20">
                                            Approve & Construct <Rocket className="ml-2 h-4 w-4" />
                                        </Button>
                                    </div>

                                    <div className="grid grid-cols-2 gap-6">
                                        {/* Departments */}
                                        <div className="bg-zinc-900/50 border border-white/10 rounded-xl p-6 hover:border-indigo-500/30 transition-colors">
                                            <div className="flex items-center gap-2 mb-4 text-indigo-400 font-mono text-sm uppercase tracking-widest">
                                                <LayoutDashboard className="h-4 w-4" /> Infrastructure
                                            </div>
                                            <div className="flex flex-wrap gap-2">
                                                {blueprint.departments.map(d => (
                                                    <div key={d} className="px-4 py-2 bg-black border border-white/10 rounded-lg text-gray-300 font-medium">
                                                        {d}
                                                    </div>
                                                ))}
                                            </div>
                                        </div>

                                        {/* Migration */}
                                        <div className="bg-zinc-900/50 border border-white/10 rounded-xl p-6 hover:border-purple-500/30 transition-colors">
                                            <div className="flex items-center gap-2 mb-4 text-purple-400 font-mono text-sm uppercase tracking-widest">
                                                <Database className="h-4 w-4" /> Tool Migration
                                            </div>
                                            <div className="space-y-3">
                                                {Object.entries(blueprint.migration).map(([oldTool, newTool]) => (
                                                    <div key={oldTool} className="flex items-center justify-between text-sm">
                                                        <span className="text-gray-500 line-through">{oldTool}</span>
                                                        <ArrowRight className="h-3 w-3 text-gray-700" />
                                                        <span className="text-white font-bold">{newTool}</span>
                                                    </div>
                                                ))}
                                            </div>
                                        </div>
                                    </div>

                                    {/* Hiring Plan */}
                                    <div className="bg-zinc-900/50 border border-white/10 rounded-xl p-6 hover:border-emerald-500/30 transition-colors">
                                        <div className="flex items-center gap-2 mb-4 text-emerald-400 font-mono text-sm uppercase tracking-widest">
                                            <Users className="h-4 w-4" /> Priority Hires
                                        </div>
                                        <div className="grid grid-cols-2 gap-4">
                                            {blueprint.hiring_plan.map((hire, i) => (
                                                <div key={i} className="flex items-start gap-3 p-3 bg-black/40 rounded-lg border border-white/5">
                                                    <div className="w-6 h-6 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-500 font-bold text-xs mt-0.5">
                                                        {i + 1}
                                                    </div>
                                                    <div>
                                                        <div className="text-white font-medium text-sm">{hire.role}</div>
                                                        <div className="text-gray-500 text-xs mt-1">{hire.reason}</div>
                                                    </div>
                                                </div>
                                            ))}
                                        </div>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                        {/* STEP 4: VISUAL SIMULATION */}
                        {step === "building" && (
                            <motion.div
                                key="building"
                                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                                className="absolute inset-0 flex items-center justify-center overflow-hidden"
                            >
                                {/* Holographic Grid Floor */}
                                <div className="absolute inset-x-0 bottom-0 h-[300px] bg-gradient-to-t from-indigo-500/10 to-transparent perspective-[1000px] transform-style-3d">
                                    <div className="absolute inset-0 bg-[url('/grid.svg')] bg-[length:50px_50px] opacity-20 transform rotate-x-60 origin-bottom animate-grid-flow" />
                                </div>

                                {/* Status Overlay */}
                                <div className="absolute top-8 left-8 space-y-2 font-mono text-xs z-50">
                                    <div className="flex items-center gap-2 text-emerald-400">
                                        <div className="w-2 h-2 bg-emerald-400 rounded-full animate-pulse" />
                                        CONSTRUCTION ACTIVE
                                    </div>
                                    <div className="text-white/50">Nodes Deployed: {simNodes.length}</div>
                                    <div className="text-white/50">Mesh Latency: 12ms</div>
                                </div>

                                {/* Nodes Container */}
                                <div className="relative w-full h-full max-w-4xl max-h-[600px] z-20">
                                    <AnimatePresence>
                                        {simNodes.map((node, i) => {
                                            // Random positioning logic for demo effect
                                            // Center the first node (HQ)
                                            const isHQ = i === 0
                                            const angle = (i * 137.5) * (Math.PI / 180) // Golden angle for distribution
                                            const radius = isHQ ? 0 : 150 + (i * 20)
                                            const x = isHQ ? 50 : 50 + (Math.cos(angle) * 30)
                                            const y = isHQ ? 50 : 50 + (Math.sin(angle) * 20)

                                            return (
                                                <motion.div
                                                    key={node}
                                                    initial={{ scale: 0, opacity: 0 }}
                                                    animate={{ scale: 1, opacity: 1 }}
                                                    transition={{ type: "spring", bounce: 0.5 }}
                                                    style={{ left: `${x}%`, top: `${y}%` }}
                                                    className="absolute -translate-x-1/2 -translate-y-1/2 flex flex-col items-center gap-2"
                                                >
                                                    {/* Node Orb */}
                                                    <div className={cn(
                                                        "w-12 h-12 rounded-full flex items-center justify-center border shadow-[0_0_30px_rgba(0,0,0,0.5)] backdrop-blur-md z-10",
                                                        isHQ ? "bg-white text-black border-white shadow-white/20" : "bg-black/80 text-white border-indigo-500/50 shadow-indigo-500/20"
                                                    )}>
                                                        {isHQ ? <Server className="h-6 w-6" /> : <Users className="h-5 w-5 text-indigo-400" />}
                                                    </div>

                                                    {/* Label */}
                                                    <div className="px-3 py-1 bg-black/80 border border-white/10 rounded-full text-xs font-bold text-white whitespace-nowrap backdrop-blur-sm">
                                                        {node}
                                                    </div>

                                                    {/* Connection Beam (Purely visual fallback for now, real lines would require SVG layer) */}
                                                    {!isHQ && (
                                                        <motion.div
                                                            initial={{ height: 0 }} animate={{ height: 100 }}
                                                            className="absolute top-1/2 left-1/2 w-[1px] bg-gradient-to-b from-indigo-500 to-transparent -z-10 origin-top transform -translate-y-1/2 opacity-20"
                                                        />
                                                    )}
                                                </motion.div>
                                            )
                                        })}
                                    </AnimatePresence>
                                </div>

                            </motion.div>
                        )}

                        {/* STEP 5: SUCCESS */}
                        {step === "success" && (
                            <motion.div
                                key="success"
                                initial={{ opacity: 0, scale: 1.2 }} animate={{ opacity: 1, scale: 1 }}
                                className="absolute inset-0 flex flex-col items-center justify-center z-30 bg-black/80 backdrop-blur-md"
                            >
                                <div className="relative">
                                    <div className="absolute inset-0 bg-emerald-500/30 blur-3xl rounded-full" />
                                    <div className="relative bg-zinc-900 border border-emerald-500/30 p-12 rounded-2xl text-center space-y-8 max-w-lg w-full shadow-2xl">
                                        <div className="w-20 h-20 bg-emerald-500 rounded-2xl mx-auto flex items-center justify-center shadow-lg shadow-emerald-500/20">
                                            <Check className="h-10 w-10 text-black stroke-[3px]" />
                                        </div>

                                        <div>
                                            <h2 className="text-3xl font-bold text-white mb-2">Office is Online.</h2>
                                            <p className="text-gray-400">
                                                Your {blueprint?.archetype} structure has been provisioned and is ready for founding team access.
                                            </p>
                                        </div>

                                        <div className="grid grid-cols-2 gap-4 text-sm font-mono text-gray-500 border-t border-b border-white/5 py-6">
                                            <div>NODES: <span className="text-emerald-400">{simNodes.length}</span></div>
                                            <div>STATUS: <span className="text-emerald-400">ACTIVE</span></div>
                                        </div>

                                        <Button className="w-full h-14 bg-white text-black hover:bg-gray-200 text-lg font-bold rounded-xl" asChild>
                                            <a href="/demo/home">Enter Cockpit <ArrowRight className="ml-2 h-5 w-5" /></a>
                                        </Button>
                                    </div>
                                </div>
                            </motion.div>
                        )}

                    </AnimatePresence>
                </div>
            </DialogContent>
        </Dialog>
    )
}
