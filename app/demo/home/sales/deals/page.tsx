"use client"

import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"
import {
    Users,
    MessageSquare,
    FileText,
    Phone,
    MoreHorizontal,
    Bot
} from "lucide-react"

export default function DealRooms() {
    const rooms = [
        { name: "Acme Corp", value: "$125k", members: 4, status: "Negotiation", activity: "Viewed Proposal 2m ago", logo: "AC" },
        { name: "TechStart", value: "$89k", members: 2, status: "Discovery", activity: "Call scheduled tmrw", logo: "TS" },
        { name: "Global Systems", value: "$210k", members: 6, status: "Qualified", activity: "Added CTO to room", logo: "GS" },
    ]

    return (
        <div className="max-w-5xl mx-auto space-y-6 pb-20">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-black tracking-tight">Deal Rooms</h1>
                    <p className="text-muted-foreground text-sm">Where deals live & negotiate</p>
                </div>
                <Button>+ New Deal Room</Button>
            </div>

            <div className="grid grid-cols-1 gap-4">
                {rooms.map((room, i) => (
                    <SurfaceCard key={i} className="p-6 transition-all hover:border-blue-500/30 group cursor-pointer">
                        <div className="flex items-center justify-between">
                            <div className="flex items-center gap-4">
                                <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center font-black text-lg text-white/50 group-hover:bg-blue-500 group-hover:text-white transition-colors">
                                    {room.logo}
                                </div>
                                <div>
                                    <h3 className="font-bold text-lg flex items-center gap-2">
                                        {room.name}
                                        <span className="text-xs bg-white/10 px-2 py-0.5 rounded-full text-muted-foreground font-normal">{room.status}</span>
                                    </h3>
                                    <div className="flex items-center gap-4 text-sm text-muted-foreground mt-1">
                                        <span className="text-white font-mono">{room.value}</span>
                                        <span className="flex items-center gap-1"><Users className="h-3 w-3" /> {room.members} Stakeholders</span>
                                        <span className="flex items-center gap-1 text-emerald-400"><Bot className="h-3 w-3" /> {room.activity}</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity translate-x-4 group-hover:translate-x-0">
                                <Button size="sm" variant="ghost" className="h-9 w-9 p-0 rounded-full"><Phone className="h-4 w-4" /></Button>
                                <Button size="sm" variant="ghost" className="h-9 w-9 p-0 rounded-full"><MessageSquare className="h-4 w-4" /></Button>
                                <Button size="sm" className="bg-blue-600 hover:bg-blue-500">Enter Room</Button>
                            </div>
                        </div>

                        {/* AI Insight Preview */}
                        <div className="mt-4 pt-4 border-t border-white/5 flex items-center gap-3 text-sm">
                            <div className="h-6 w-6 rounded-full bg-blue-500/10 flex items-center justify-center">
                                <Bot className="h-3 w-3 text-blue-400" />
                            </div>
                            <p className="text-muted-foreground text-xs"><span className="text-blue-300 font-bold">AI Insight:</span> CFO is risk-averse. Recommended: Send "Security Whitepaper" to reassure.</p>
                        </div>
                    </SurfaceCard>
                ))}
            </div>
        </div>
    )
}
