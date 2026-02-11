"use client"

import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"
import {
    Building,
    Zap,
    ShieldAlert,
    Bot,
    ArrowRight,
    Plus
} from "lucide-react"

export default function PipelineEngine() {
    const columns = [
        {
            name: "Leads", color: "bg-blue-500/20 text-blue-400", items: [
                { id: 101, title: "New Corp", val: "$45k", icon: Building, status: "warm" },
                { id: 102, title: "Design Studio", val: "$12k", icon: Zap, status: "cold" }
            ]
        },
        {
            name: "Qualified", color: "bg-purple-500/20 text-purple-400", items: [
                { id: 201, title: "Global Systems", val: "$210k", risk: "No Champion", status: "hot" },
                { id: 202, title: "TechStart", val: "$89k", auto: "Moving in 2h", status: "hot" }
            ]
        },
        {
            name: "Negotiation", color: "bg-amber-500/20 text-amber-400", items: [
                { id: 301, title: "Acme Corp", val: "$125k", action: "Contract Review", status: "hot" }
            ]
        },
        {
            name: "Closed Won", color: "bg-emerald-500/20 text-emerald-400", items: [
                { id: 401, title: "BigBank", val: "$450k", trophy: true, status: "won" }
            ]
        }
    ]

    return (
        <div className="max-w-7xl mx-auto pb-20 h-[calc(100vh-100px)]">
            {/* HEADER */}
            <div className="flex justify-between items-center mb-6">
                <div>
                    <h1 className="text-2xl font-black tracking-tight">Pipeline Engine</h1>
                    <p className="text-muted-foreground text-sm">Revenue factory conveyor belt</p>
                </div>
                <div className="flex gap-3">
                    <Button variant="outline" className="gap-2"><Bot className="h-4 w-4" /> AI Clean-up</Button>
                    <Button className="gap-2"><Plus className="h-4 w-4" /> New Deal</Button>
                </div>
            </div>

            <div className="grid grid-cols-4 gap-4 h-full">
                {columns.map((col, i) => (
                    <div key={i} className="flex flex-col h-full bg-white/5 rounded-xl border border-white/5 overflow-hidden">
                        <div className={`p-4 font-black text-sm flex justify-between items-center border-b border-white/5 ${col.color.split(' ')[0]} ${col.color.split(' ')[1]}`}>
                            <span className="uppercase tracking-widest">{col.name}</span>
                            <span className="bg-black/20 px-2 py-0.5 rounded text-xs">{col.items.length}</span>
                        </div>

                        <div className="flex-1 p-3 space-y-3 overflow-y-auto">
                            {col.items.map((item: any, j) => (
                                <SurfaceCard key={j} className={`p-3 cursor-grab active:cursor-grabbing group relative overflow-hidden transition-all hover:scale-[1.02] border-transparent hover:border-white/20 ${item.status === 'hot' ? 'shadow-[0_0_15px_-5px_rgba(234,179,8,0.3)]' : ''}`}>

                                    {item.auto && (
                                        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-blue-500 to-purple-500 animate-[shimmer_2s_infinite]" />
                                    )}

                                    <div className="flex justify-between items-start mb-3">
                                        <span className="font-bold text-sm text-white/90">{item.title}</span>
                                        {item.trophy && <span className="text-lg">🏆</span>}
                                        {item.status === 'hot' && <span className="text-xs">🔥</span>}
                                    </div>

                                    <div className="flex justify-between items-center text-xs text-muted-foreground mb-3">
                                        <span className="font-mono text-white font-bold">{item.val}</span>
                                        <span className="text-[10px] bg-white/5 px-1.5 py-0.5 rounded">2d ago</span>
                                    </div>

                                    {/* ALERTS */}
                                    <div className="space-y-1.5">
                                        {item.auto && (
                                            <div className="text-[10px] text-blue-400 font-bold flex items-center gap-1 bg-blue-500/10 px-2 py-1 rounded">
                                                <Bot className="h-3 w-3" /> {item.auto}
                                            </div>
                                        )}
                                        {item.risk && (
                                            <div className="text-[10px] text-red-400 font-bold flex items-center gap-1 bg-red-500/10 px-2 py-1 rounded">
                                                <ShieldAlert className="h-3 w-3" /> {item.risk}
                                            </div>
                                        )}
                                        {item.action && (
                                            <div className="text-[10px] text-emerald-400 font-bold flex items-center gap-1 bg-emerald-500/10 px-2 py-1 rounded">
                                                <ArrowRight className="h-3 w-3" /> {item.action}
                                            </div>
                                        )}
                                    </div>
                                </SurfaceCard>
                            ))}

                            <Button variant="ghost" className="w-full text-xs text-muted-foreground border-2 border-dashed border-white/5 hover:border-white/10 hover:bg-white/5 py-4">
                                + Add Deal
                            </Button>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
