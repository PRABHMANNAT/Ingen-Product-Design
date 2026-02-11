"use client"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"
import { Pill } from "@/components/ingen/pill"
import { Shield, Radar, AlertTriangle, CheckCircle2, Droplets, Type } from "lucide-react"

export default function BrandControlPage() {
    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div className="flex items-center gap-4">
                    <div className="p-4 bg-orange-500/10 rounded-2xl border border-orange-500/20">
                        <Shield className="h-8 w-8 text-orange-400" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black tracking-tight">Brand Control Room</h1>
                        <p className="text-muted-foreground text-lg">Manage identity, enforce tokens, and detect design drift.</p>
                    </div>
                </div>
                <Button variant="outline" className="border-orange-500/50 text-orange-400 hover:bg-orange-500/10">
                    <Radar className="h-4 w-4 mr-2" />
                    Run System Scan
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {/* Stats */}
                <SurfaceCard className="p-6 flex items-center justify-between">
                    <div>
                        <div className="text-muted-foreground text-xs font-bold uppercase tracking-wider mb-1">Consistency Score</div>
                        <div className="text-3xl font-black text-emerald-400">98.2%</div>
                    </div>
                    <CheckCircle2 className="h-8 w-8 text-emerald-500/20" />
                </SurfaceCard>
                <SurfaceCard className="p-6 flex items-center justify-between">
                    <div>
                        <div className="text-muted-foreground text-xs font-bold uppercase tracking-wider mb-1">Active Drifts</div>
                        <div className="text-3xl font-black text-orange-400">3</div>
                    </div>
                    <AlertTriangle className="h-8 w-8 text-orange-500/20" />
                </SurfaceCard>
                <SurfaceCard className="p-6 flex items-center justify-between">
                    <div>
                        <div className="text-muted-foreground text-xs font-bold uppercase tracking-wider mb-1">Token Coverage</div>
                        <div className="text-3xl font-black text-blue-400">100%</div>
                    </div>
                    <Droplets className="h-8 w-8 text-blue-500/20" />
                </SurfaceCard>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SurfaceCard className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <AlertTriangle className="h-4 w-4 text-orange-400" />
                        <h3 className="font-bold">Detected Drift</h3>
                    </div>
                    <div className="space-y-3">
                        <div className="p-3 bg-red-500/10 rounded-lg border border-red-500/20 flex gap-3">
                            <div className="w-10 h-10 bg-white rounded flex items-center justify-center text-black font-serif font-bold">A</div>
                            <div>
                                <div className="text-sm font-bold text-red-300">Wrong Typography Family</div>
                                <div className="text-xs text-red-200/70">Found in "Settings / Billing". Used 'Times New Roman'.</div>
                            </div>
                            <Button size="sm" className="ml-auto bg-red-600 h-8 text-xs">Fix</Button>
                        </div>
                        <div className="p-3 bg-orange-500/10 rounded-lg border border-orange-500/20 flex gap-3">
                            <div className="w-10 h-10 bg-blue-600 shadow-xl rounded"></div>
                            <div>
                                <div className="text-sm font-bold text-orange-300">Non-System Shadow</div>
                                <div className="text-xs text-orange-200/70">Found in "Dashboard / Widget". Depth is excessive.</div>
                            </div>
                            <Button size="sm" className="ml-auto bg-orange-600 h-8 text-xs">Fix</Button>
                        </div>
                    </div>
                </SurfaceCard>

                <SurfaceCard className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Type className="h-4 w-4 text-white" />
                        <h3 className="font-bold">System Health</h3>
                    </div>
                    <div className="space-y-4">
                        <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg">
                            <span className="text-sm">Color Tokens</span>
                            <Pill status="success">Synced (v3.2)</Pill>
                        </div>
                        <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg">
                            <span className="text-sm">Typography Scale</span>
                            <Pill status="success">Synced (v3.2)</Pill>
                        </div>
                        <div className="flex justify-between items-center bg-white/5 p-3 rounded-lg">
                            <span className="text-sm">Motion Presets</span>
                            <Pill status="warning">Update Available</Pill>
                        </div>
                    </div>
                </SurfaceCard>
            </div>
        </div>
    )
}
