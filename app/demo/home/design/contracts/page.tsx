"use client"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"
import { Pill } from "@/components/ingen/pill"
import { FileText, PenTool, Check, Clock } from "lucide-react"

export default function DesignContractsPage() {
    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div className="flex items-center gap-4">
                    <div className="p-4 bg-blue-500/10 rounded-2xl border border-blue-500/20">
                        <FileText className="h-8 w-8 text-blue-400" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black tracking-tight">Design Contracts</h1>
                        <p className="text-muted-foreground text-lg">Cross-department scope agreements. No handoff without a signature.</p>
                    </div>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-500 font-bold">
                    <PenTool className="h-4 w-4 mr-2" />
                    Draft New Contract
                </Button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {/* Contract Card */}
                <SurfaceCard className="p-0 overflow-hidden flex flex-col h-full border-l-4 border-l-blue-500">
                    <div className="p-6 flex-1 space-y-4">
                        <div className="flex justify-between items-start">
                            <Pill status="info">Drafting</Pill>
                            <span className="text-[10px] text-muted-foreground font-mono">#CNT-402</span>
                        </div>
                        <h3 className="font-bold text-lg">Checkout Flow V2</h3>
                        <div className="space-y-2 text-sm text-muted-foreground">
                            <div className="flex justify-between"><span>Requester:</span> <span className="text-white">Alex (Product)</span></div>
                            <div className="flex justify-between"><span>Due Date:</span> <span className="text-white">Oct 24</span></div>
                            <div className="flex justify-between"><span>Screens:</span> <span className="text-white">12</span></div>
                        </div>
                    </div>
                    <div className="bg-white/5 p-4 border-t border-white/5 flex gap-2">
                        <Button variant="ghost" size="sm" className="w-full text-xs">View Scope</Button>
                        <Button size="sm" className="w-full text-xs bg-blue-600">Sign</Button>
                    </div>
                </SurfaceCard>

                {/* Contract Card - Active */}
                <SurfaceCard className="p-0 overflow-hidden flex flex-col h-full border-l-4 border-l-emerald-500">
                    <div className="p-6 flex-1 space-y-4">
                        <div className="flex justify-between items-start">
                            <Pill status="success">Active</Pill>
                            <span className="text-[10px] text-muted-foreground font-mono">#CNT-399</span>
                        </div>
                        <h3 className="font-bold text-lg">Mobile Navigation</h3>
                        <div className="space-y-2 text-sm text-muted-foreground">
                            <div className="flex justify-between"><span>Requester:</span> <span className="text-white">Sarah (Eng)</span></div>
                            <div className="flex justify-between"><span>Status:</span> <span className="text-emerald-400">In Design</span></div>
                        </div>
                    </div>
                    <div className="bg-white/5 p-4 border-t border-white/5">
                        <div className="w-full bg-white/10 h-1.5 rounded-full overflow-hidden">
                            <div className="h-full bg-emerald-500 w-[65%]" />
                        </div>
                        <div className="flex justify-between mt-2 text-[10px] text-muted-foreground">
                            <span>65% Complete</span>
                            <span>2 Days Left</span>
                        </div>
                    </div>
                </SurfaceCard>

                {/* Contract Card - Closed */}
                <SurfaceCard className="p-0 overflow-hidden flex flex-col h-full opacity-60 hover:opacity-100 transition-opacity">
                    <div className="p-6 flex-1 space-y-4">
                        <div className="flex justify-between items-start">
                            <Pill status="default">Fulfilled</Pill>
                            <span className="text-[10px] text-muted-foreground font-mono">#CNT-310</span>
                        </div>
                        <h3 className="font-bold text-lg line-through text-muted-foreground">Q3 Landing Page</h3>
                        <div className="flex items-center gap-2 text-sm text-emerald-400 mt-4">
                            <Check className="h-4 w-4" />
                            Signed & Delivered
                        </div>
                    </div>
                </SurfaceCard>
            </div>
        </div>
    )
}
