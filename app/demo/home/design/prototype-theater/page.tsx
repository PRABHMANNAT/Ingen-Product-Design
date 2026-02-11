"use client"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"
import { Pill } from "@/components/ingen/pill"
import { Presentation, Play, MessageSquare, Mic, Users } from "lucide-react"

export default function PrototypeTheaterPage() {
    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center gap-4 border-b border-white/10 pb-6">
                <div className="p-4 bg-pink-500/10 rounded-2xl border border-pink-500/20">
                    <Presentation className="h-8 w-8 text-pink-400" />
                </div>
                <div>
                    <h1 className="text-3xl font-black tracking-tight">Prototype Theater</h1>
                    <p className="text-muted-foreground text-lg">Present work in a distraction-free environment. AI captures feedback.</p>
                </div>
            </div>

            <SurfaceCard className="h-[400px] flex flex-col items-center justify-center bg-gradient-to-br from-black to-pink-950/20 border-pink-500/20">
                <div className="text-center space-y-4">
                    <div className="w-24 h-24 bg-pink-500/10 rounded-full flex items-center justify-center mx-auto animate-pulse">
                        <Play className="h-10 w-10 text-pink-400 fill-pink-400 ml-1" />
                    </div>
                    <h2 className="text-2xl font-black text-white">Projector Ready</h2>
                    <p className="text-muted-foreground">Select a prototype to enter presentation mode.</p>
                </div>
                <div className="grid grid-cols-2 gap-4 mt-8 w-full max-w-md">
                    <Button className="w-full bg-white text-black hover:bg-white/90 font-bold">
                        Connect Figma
                    </Button>
                    <Button variant="outline" className="w-full">
                        Upload Video
                    </Button>
                </div>
            </SurfaceCard>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <SurfaceCard className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Mic className="h-4 w-4 text-pink-400" />
                        <h3 className="font-bold">AI Scribe (Last Session)</h3>
                    </div>
                    <div className="p-4 bg-black/40 rounded-lg border border-white/5 space-y-2 text-sm">
                        <p className="text-muted-foreground italic">"Okay, I really like the new nav, but the login button feels hidden..." - <span className="text-white not-italic">Sarah (PM)</span></p>
                        <div className="h-px bg-white/5 my-2" />
                        <div className="flex items-center gap-2">
                            <Pill size="sm" status="warning">Task Created</Pill>
                            <span className="text-xs text-white">Increase Login button contrast</span>
                        </div>
                    </div>
                </SurfaceCard>

                <SurfaceCard className="p-6">
                    <div className="flex items-center gap-2 mb-4">
                        <Users className="h-4 w-4 text-white" />
                        <h3 className="font-bold">Upcoming Reviews</h3>
                    </div>
                    <div className="space-y-3">
                        <div className="flex justify-between items-center p-3 bg-white/5 rounded-lg">
                            <div>
                                <div className="font-bold text-sm">Q4 Marketing Page</div>
                                <div className="text-xs text-muted-foreground">Tomorrow, 10:00 AM</div>
                            </div>
                            <Button size="sm" variant="outline">Prep</Button>
                        </div>
                    </div>
                </SurfaceCard>
            </div>
        </div>
    )
}
