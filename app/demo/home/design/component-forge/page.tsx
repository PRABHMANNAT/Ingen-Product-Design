"use client"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"
import { Pill } from "@/components/ingen/pill"
import { Blocks, Upload, Wand2, Monitor, Code2 } from "lucide-react"

export default function ComponentForgePage() {
    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-4 border-b border-white/10 pb-6">
                <div className="p-4 bg-purple-500/10 rounded-2xl border border-purple-500/20">
                    <Blocks className="h-8 w-8 text-purple-400" />
                </div>
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Component Forge</h1>
                    <p className="text-muted-foreground text-lg">Turn screenshots and prompts into production-ready React components.</p>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SurfaceCard className="p-10 flex flex-col items-center justify-center text-center space-y-6 min-h-[400px] border-dashed border-2 border-white/10 hover:border-purple-500/50 transition-colors group cursor-pointer bg-black/20">
                    <div className="w-20 h-20 bg-white/5 rounded-full flex items-center justify-center mb-2 group-hover:scale-110 transition-transform">
                        <Upload className="h-8 w-8 text-muted-foreground group-hover:text-purple-400 transition-colors" />
                    </div>
                    <div className="space-y-2">
                        <h3 className="font-bold text-xl">Upload Mockup or Screenshot</h3>
                        <p className="text-muted-foreground max-w-sm mx-auto">Drag & drop a PNG/JPG. AI will identify tokens, layout, and generate the code.</p>
                    </div>
                    <Button className="bg-purple-600 hover:bg-purple-500 font-bold">
                        <Wand2 className="h-4 w-4 mr-2" />
                        Ignite Forge
                    </Button>
                </SurfaceCard>

                <SurfaceCard className="p-6 flex flex-col">
                    <div className="flex items-center justify-between mb-6">
                        <h3 className="font-black text-sm uppercase tracking-wider text-muted-foreground">Recent Forges</h3>
                        <Pill status="success">System Online</Pill>
                    </div>
                    <div className="space-y-4 flex-1">
                        {[
                            { name: "Checkout_Card_V2", type: "Container", time: "2 mins ago" },
                            { name: "User_Profile_Header", type: "Header", time: "1 hour ago" },
                            { name: "Pricing_Table_Dark", type: "Grid", time: "4 hours ago" },
                            { name: "Mobile_Nav_Bar", type: "Navigation", time: "Yesterday" },
                        ].map((item, i) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-white/5 rounded-xl border border-white/5 hover:border-white/10 transition-colors">
                                <div className="flex items-center gap-3">
                                    <div className="p-2 bg-blue-500/10 rounded-lg">
                                        <Code2 className="h-4 w-4 text-blue-400" />
                                    </div>
                                    <div>
                                        <div className="font-bold text-sm">{item.name}</div>
                                        <div className="text-xs text-muted-foreground">{item.type} • {item.time}</div>
                                    </div>
                                </div>
                                <Button size="sm" variant="ghost" className="h-8 text-xs">View Code</Button>
                            </div>
                        ))}
                    </div>
                </SurfaceCard>
            </div>
        </div>
    )
}
