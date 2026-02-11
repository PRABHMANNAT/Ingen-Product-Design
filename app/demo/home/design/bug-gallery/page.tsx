"use client"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"
import { Pill } from "@/components/ingen/pill"
import { Bug, Filter, CheckCircle2, MoreHorizontal, Image as ImageIcon } from "lucide-react"

export default function BugGalleryPage() {
    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div className="flex items-center gap-4">
                    <div className="p-4 bg-red-500/10 rounded-2xl border border-red-500/20">
                        <Bug className="h-8 w-8 text-red-400" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black tracking-tight">Bug Gallery</h1>
                        <p className="text-muted-foreground text-lg">Visual QA center. Click-to-capture reports from anywhere.</p>
                    </div>
                </div>
                <div className="flex gap-2">
                    <Button variant="outline"><Filter className="h-4 w-4 mr-2" /> Filter</Button>
                    <Button className="bg-red-600 hover:bg-red-500">Report Bug</Button>
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-4">
                {[1, 2, 3, 4, 5, 6, 7].map((i) => (
                    <SurfaceCard key={i} className="group cursor-pointer overflow-hidden border-white/5 hover:border-white/20 transition-all">
                        <div className="h-32 bg-white/5 relative">
                            {/* Fake Screenshot Placeholder */}
                            <div className="absolute inset-0 flex items-center justify-center">
                                <ImageIcon className="h-8 w-8 text-white/10" />
                            </div>
                            <div className="absolute top-2 right-2">
                                <Pill size="sm" status={i % 3 === 0 ? "success" : "error"}>{i % 3 === 0 ? "Fixed" : "Open"}</Pill>
                            </div>
                        </div>
                        <div className="p-4">
                            <div className="text-xs text-muted-foreground font-bold uppercase mb-1">
                                {i % 2 === 0 ? "Home Page" : "Settings"}
                            </div>
                            <h3 className="font-bold text-sm mb-2 line-clamp-1">Alignment issue on Safari 15 {i}</h3>
                            <div className="flex items-center justify-between mt-4">
                                <div className="flex -space-x-2">
                                    <div className="w-6 h-6 rounded-full bg-blue-500 border-2 border-black" />
                                    <div className="w-6 h-6 rounded-full bg-purple-500 border-2 border-black" />
                                </div>
                                <Button size="icon" variant="ghost" className="h-6 w-6"><MoreHorizontal className="h-4 w-4" /></Button>
                            </div>
                        </div>
                    </SurfaceCard>
                ))}
            </div>
        </div>
    )
}
