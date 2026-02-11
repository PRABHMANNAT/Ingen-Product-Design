"use client"

import { useState, useEffect } from "react"
import { motion, AnimatePresence } from "framer-motion"
import { Lock, AlertCircle, ArrowRight, ShieldCheck } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"

const SECRET_KEY = "ARCHANGEL-7"
const STORAGE_KEY = "ingen_access_v2"

export function AccessGate({ children }: { children: React.ReactNode }) {
    const [locked, setLocked] = useState(true)
    const [code, setCode] = useState("")
    const [error, setError] = useState(false)
    const [success, setSuccess] = useState(false)
    const [loading, setLoading] = useState(true)

    useEffect(() => {
        // Check for existing session
        const hasAccess = localStorage.getItem(STORAGE_KEY)
        if (hasAccess === "granted") {
            setLocked(false)
        }
        setLoading(false)
    }, [])

    const handleUnlock = (e?: React.FormEvent) => {
        e?.preventDefault()
        if (code === SECRET_KEY) {
            setSuccess(true)
            setTimeout(() => {
                localStorage.setItem(STORAGE_KEY, "granted")
                setLocked(false)
            }, 1500)
        } else {
            setError(true)
            setTimeout(() => setError(false), 2000)
        }
    }

    if (loading) return null // Prevent flash

    if (!locked) return <>{children}</>

    return (
        <div className="min-h-screen w-full bg-black flex items-center justify-center p-6 font-mono overflow-hidden relative">
            {/* Background Effects */}
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
            <div className="absolute inset-0 bg-gradient-to-br from-blue-500/5 via-transparent to-red-500/5 animate-pulse" />

            <div className="relative z-10 w-full max-w-md">
                <AnimatePresence mode="wait">
                    {!success ? (
                        <motion.div
                            key="lock-screen"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 1.1, filter: "blur(10px)" }}
                            className="bg-zinc-900/50 backdrop-blur-xl border border-white/10 p-8 rounded-2xl shadow-2xl"
                        >
                            <div className="flex flex-col items-center text-center space-y-6">
                                <div className="h-16 w-16 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20 shadow-[0_0_30px_rgba(239,68,68,0.2)]">
                                    <Lock className="h-8 w-8 text-red-500" />
                                </div>

                                <div className="space-y-2">
                                    <h1 className="text-2xl font-black tracking-tighter text-white">SYSTEM LOCKED</h1>
                                    <p className="text-sm text-gray-400">Restricted Access Area. Authorization Verified.</p>
                                </div>

                                <form onSubmit={handleUnlock} className="w-full space-y-4">
                                    <div className="space-y-2">
                                        <div className="relative">
                                            <Input
                                                type="text"
                                                placeholder="ENTER ACCESS KEY"
                                                value={code}
                                                onChange={(e) => setCode(e.target.value)}
                                                className="bg-black/50 border-white/10 text-center font-mono tracking-widest uppercase text-lg h-12 focus:border-red-500/50 focus:ring-red-500/20"
                                                autoFocus
                                            />
                                            {error && (
                                                <motion.div
                                                    initial={{ opacity: 0, x: 10 }}
                                                    animate={{ opacity: 1, x: 0 }}
                                                    className="absolute right-3 top-1/2 -translate-y-1/2 text-red-500"
                                                >
                                                    <AlertCircle className="h-5 w-5" />
                                                </motion.div>
                                            )}
                                        </div>
                                        {error && (
                                            <motion.p
                                                initial={{ opacity: 0 }}
                                                animate={{ opacity: 1 }}
                                                className="text-xs text-red-500 font-bold"
                                            >
                                                INVALID CREDENTIALS
                                            </motion.p>
                                        )}
                                    </div>

                                    <Button
                                        className={`w-full h-12 font-bold tracking-widest transition-all duration-300 ${code.length > 0 ? "bg-white text-black hover:bg-gray-200" : "bg-white/10 text-gray-500 cursor-not-allowed"}`}
                                        disabled={code.length === 0}
                                        type="submit"
                                    >
                                        AUTHENTICATE <ArrowRight className="h-4 w-4 ml-2" />
                                    </Button>
                                </form>

                                <p className="text-[10px] text-zinc-600">ID: DEMO-SECURE-PROTOCOL-V4</p>
                            </div>
                        </motion.div>
                    ) : (
                        <motion.div
                            key="success-screen"
                            initial={{ opacity: 0, scale: 0.9 }}
                            animate={{ opacity: 1, scale: 1 }}
                            className="bg-emerald-500/10 backdrop-blur-xl border border-emerald-500/20 p-12 rounded-2xl shadow-2xl flex flex-col items-center justify-center text-center space-y-6"
                        >
                            <motion.div
                                initial={{ scale: 0 }}
                                animate={{ scale: 1, rotate: [0, 15, -15, 0] }}
                                transition={{ type: "spring", duration: 0.8 }}
                                className="h-20 w-20 rounded-full bg-emerald-500/20 flex items-center justify-center border border-emerald-500/30 shadow-[0_0_50px_rgba(16,185,129,0.3)]"
                            >
                                <ShieldCheck className="h-10 w-10 text-emerald-400" />
                            </motion.div>
                            <div className="space-y-2">
                                <h1 className="text-3xl font-black text-white tracking-tight">ACCESS GRANTED</h1>
                                <p className="text-emerald-400/80 font-mono text-sm">Initializing iNGEN OS...</p>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    )
}
