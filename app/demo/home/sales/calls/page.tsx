"use client"

import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"
import { Mic, Play, MoreHorizontal, Bot, CheckCircle2 } from "lucide-react"

export default function CallArena() {
    return (
        <div className="max-w-6xl mx-auto space-y-6 pb-20">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-black tracking-tight">Call Arena</h1>
                    <p className="text-muted-foreground text-sm">Turn every call into a conversion weapon</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline">Past Calls</Button>
                    <Button className="bg-red-600 hover:bg-red-500 animate-pulse"><Mic className="h-4 w-4 mr-2" /> Start Live Session</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

                {/* SCRIPT BUILDER */}
                <div className="lg:col-span-2 space-y-6">
                    <SurfaceCard className="p-6 min-h-[500px] flex flex-col">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">Live Script & Whisper Coach</h3>

                        <div className="flex-1 bg-white/5 rounded-xl border border-white/5 p-8 flex flex-col items-center justify-center text-center space-y-4 border-dashed relative overflow-hidden">
                            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
                            <div className="h-20 w-20 rounded-full bg-red-500/10 flex items-center justify-center animate-pulse">
                                <Mic className="h-8 w-8 text-red-500" />
                            </div>
                            <h2 className="text-xl font-bold">Waiting for audio...</h2>
                            <p className="text-muted-foreground max-w-sm">
                                AI is listening for objections. I will display counter-arguments here in real-time.
                            </p>
                            <div className="flex gap-2 mt-4">
                                <Button variant="outline" size="sm">Mute</Button>
                                <Button variant="outline" size="sm">Pause AI</Button>
                            </div>
                        </div>

                        <div className="mt-6 grid grid-cols-3 gap-4">
                            {['Discovery', 'Demo', 'Negotiation'].map((mode, i) => (
                                <div key={i} className="p-3 rounded bg-white/5 border border-white/5 text-center cursor-pointer hover:bg-white/10 transition-colors">
                                    <div className="text-xs font-bold text-muted-foreground uppercase">{mode} Mode</div>
                                </div>
                            ))}
                        </div>
                    </SurfaceCard>
                </div>

                {/* SIDEBAR */}
                <div className="space-y-6">
                    {/* Sentiment Gauge */}
                    <SurfaceCard className="p-6">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">Sentiment Gauge</h3>
                        <div className="h-32 flex items-center justify-center relative">
                            <div className="text-4xl">😐</div>
                            <div className="absolute bottom-4 text-xs font-mono text-muted-foreground">Neutral (Waiting)</div>
                        </div>
                    </SurfaceCard>

                    {/* Action Items */}
                    <SurfaceCard className="p-6">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-4">Auto-Action Items</h3>
                        <div className="space-y-2">
                            <div className="flex items-center gap-2 text-sm text-muted-foreground italic p-2 border border-dashed border-white/10 rounded">
                                Waiting for commitments...
                            </div>
                        </div>
                    </SurfaceCard>
                </div>

            </div>
        </div>
    )
}
