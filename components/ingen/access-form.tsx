"use client"

import { useState } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Loader2, Check, ChevronRight, Send, Building, User, Rocket, Sparkles } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { Textarea } from "@/components/ui/textarea"
import { Label } from "@/components/ui/label"
import { toast } from "sonner"
import { cn } from "@/lib/utils"

const STAGES = ["Idea", "Build", "Launch", "Scale"]

export function AccessForm() {
    const [loading, setLoading] = useState(false)
    const [success, setSuccess] = useState(false)
    const [isEnhancing, setIsEnhancing] = useState(false)
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        company: "",
        stage: "",
        pitch: ""
    })

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
        setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }))
    }

    const handleStageSelect = (stage: string) => {
        setFormData(prev => ({ ...prev, stage }))
    }

    const [diagnosis, setDiagnosis] = useState("")
    const [compatibility, setCompatibility] = useState(0)

    const handleAiEnhance = async () => {
        if (!formData.pitch || formData.pitch.length < 10) {
            toast.error("Please write a rough pitch first.")
            return
        }

        setIsEnhancing(true)
        setDiagnosis("")
        setCompatibility(0)

        const originalPitch = formData.pitch
        setFormData(prev => ({ ...prev, pitch: "" }))

        try {
            const response = await fetch('/api/ai', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ prompt: originalPitch, mode: 'persuader' }),
            })

            if (!response.ok) throw new Error('Failed to enhance')

            if (response.body) {
                const reader = response.body.getReader()
                const decoder = new TextDecoder()
                let fullText = ""

                while (true) {
                    const { done, value } = await reader.read()
                    if (done) break
                    const text = decoder.decode(value, { stream: true })
                    fullText += text

                    // Simple parsing: If text contains "DIAGNOSIS:", extract it
                    if (fullText.includes("SYSTEM DIAGNOSIS:")) {
                        const [pitchPart, diagnosisPart] = fullText.split("SYSTEM DIAGNOSIS:")
                        setFormData(prev => ({ ...prev, pitch: pitchPart.trim() }))
                        setDiagnosis(diagnosisPart.trim())
                    } else {
                        setFormData(prev => ({ ...prev, pitch: fullText }))
                    }
                }

                // Animate compatibility score
                let score = 0
                const interval = setInterval(() => {
                    score += 5
                    if (score >= 98) {
                        clearInterval(interval)
                        setCompatibility(98)
                    } else {
                        setCompatibility(score)
                    }
                }, 50)
            }
            toast.success("Venture Profile Analyzed.")
        } catch (error) {
            setFormData(prev => ({ ...prev, pitch: originalPitch }))
            toast.error("AI Analysis Failed.")
        } finally {
            setIsEnhancing(false)
        }
    }

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault()

        if (!formData.name || !formData.email || !formData.company || !formData.stage || !formData.pitch) {
            toast.error("Please complete all required fields.")
            return
        }

        setLoading(true)

        try {
            const response = await fetch('/api/send-email', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(formData),
            })

            const data = await response.json()

            if (response.ok) {
                setSuccess(true)
                toast.success("Application successfully transmitted.")
            } else {
                toast.error(`Submission failed: ${data.message} `)
            }
        } catch (error) {
            toast.error("Network error. Please try again.")
        } finally {
            setLoading(false)
        }
    }

    if (success) {
        return (
            <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="w-full max-w-md mx-auto bg-zinc-900/50 border border-emerald-500/30 rounded-2xl p-8 text-center"
            >
                <div className="w-16 h-16 bg-emerald-500/10 rounded-full flex items-center justify-center mx-auto mb-6 border border-emerald-500/20">
                    <Check className="h-8 w-8 text-emerald-400" />
                </div>
                <h3 className="text-2xl font-bold text-white mb-2">Application Received</h3>
                <p className="text-gray-400 mb-6">
                    Your dossier is under review. If your profile matches our cohort criteria, you will receive an encrypted access key within 24 hours.
                </p>
                <Button
                    variant="outline"
                    onClick={() => {
                        setSuccess(false)
                        setFormData({ name: "", email: "", company: "", stage: "", pitch: "" })
                    }}
                    className="border-white/10 hover:bg-white/5"
                >
                    Submit Another
                </Button>
            </motion.div>
        )
    }

    return (
        <form onSubmit={handleSubmit} className="w-full max-w-lg mx-auto space-y-6">
            <div className="space-y-4">
                {/* Identity Section */}
                <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-2">
                        <Label htmlFor="name" className="text-xs font-mono text-gray-500 uppercase tracking-widest">Founder Name</Label>
                        <div className="relative">
                            <User className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
                            <Input
                                id="name"
                                name="name"
                                placeholder="J. Oppenheimer"
                                className="pl-9 bg-zinc-900/50 border-white/10 focus:border-indigo-500/50"
                                value={formData.name}
                                onChange={handleChange}
                            />
                        </div>
                    </div>
                    <div className="space-y-2">
                        <Label htmlFor="email" className="text-xs font-mono text-gray-500 uppercase tracking-widest">Email</Label>
                        <Input
                            id="email"
                            name="email"
                            type="email"
                            placeholder="founder@newco.com"
                            className="bg-zinc-900/50 border-white/10 focus:border-indigo-500/50"
                            value={formData.email}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Venture Section */}
                <div className="space-y-2">
                    <Label htmlFor="company" className="text-xs font-mono text-gray-500 uppercase tracking-widest">Venture Name</Label>
                    <div className="relative">
                        <Building className="absolute left-3 top-2.5 h-4 w-4 text-gray-500" />
                        <Input
                            id="company"
                            name="company"
                            placeholder="Project X"
                            className="pl-9 bg-zinc-900/50 border-white/10 focus:border-indigo-500/50"
                            value={formData.company}
                            onChange={handleChange}
                        />
                    </div>
                </div>

                {/* Stage Selection */}
                <div className="space-y-2">
                    <Label className="text-xs font-mono text-gray-500 uppercase tracking-widest">Current Stage</Label>
                    <div className="grid grid-cols-4 gap-2">
                        {STAGES.map((s) => (
                            <button
                                key={s}
                                type="button"
                                onClick={() => handleStageSelect(s)}
                                className={cn(
                                    "px-2 py-2 text-xs font-bold rounded-lg border transition-all duration-200",
                                    formData.stage === s
                                        ? "bg-indigo-500/20 border-indigo-500 text-indigo-300 shadow-[0_0_10px_rgba(99,102,241,0.2)]"
                                        : "bg-zinc-900/30 border-white/10 text-gray-500 hover:border-white/20 hover:text-gray-300"
                                )}
                            >
                                {s}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Pitch Section */}
                <div className="space-y-2 relative">
                    <div className="flex justify-between items-center">
                        <Label htmlFor="pitch" className="text-xs font-mono text-gray-500 uppercase tracking-widest">The Pitch</Label>
                        <button
                            type="button"
                            onClick={handleAiEnhance}
                            disabled={isEnhancing}
                            className="text-[10px] uppercase font-bold text-indigo-400 hover:text-indigo-300 flex items-center gap-1 transition-colors disabled:opacity-50"
                        >
                            {isEnhancing ? <Loader2 className="h-3 w-3 animate-spin" /> : <Sparkles className="h-3 w-3" />}
                            {isEnhancing ? "Refining..." : "Enhance with AI"}
                        </button>
                    </div>
                    <Textarea
                        id="pitch"
                        name="pitch"
                        placeholder="We are building the [X] for [Y]. We are solving..."
                        className="min-h-[100px] bg-zinc-900/50 border-white/10 focus:border-indigo-500/50 resize-none"
                        value={formData.pitch}
                        onChange={handleChange}
                    />
                </div>
            </div>

            <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 bg-white text-black hover:bg-gray-200 font-bold tracking-wide text-sm group"
            >
                {loading ? (
                    <Loader2 className="h-4 w-4 animate-spin mr-2" />
                ) : (
                    <Check className="h-4 w-4 mr-2 group-hover:scale-110 transition-transform" />
                )}
                {loading ? "Transmitting..." : "Submit Application"}
            </Button>

            <div className="flex items-center justify-center gap-2 text-[10px] text-gray-600 font-mono uppercase tracking-widest">
                <div className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                Secure Connection Established
            </div>
        </form>
    )
}
