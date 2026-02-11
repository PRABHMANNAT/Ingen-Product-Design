"use client"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"
import { Pill } from "@/components/ingen/pill"
import { Archive, Search, Folder, File, Grid } from "lucide-react"

export default function CreativeArchivePage() {
    return (
        <div className="max-w-5xl mx-auto space-y-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div className="flex items-center gap-4">
                    <div className="p-4 bg-gray-500/10 rounded-2xl border border-gray-500/20">
                        <Archive className="h-8 w-8 text-gray-400" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black tracking-tight">Creative Archive</h1>
                        <p className="text-muted-foreground text-lg">The Golden Vault. Past versions, scrappy explorations, and unused concepts.</p>
                    </div>
                </div>
                <div className="relative w-64">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <input className="w-full bg-black/50 border border-white/10 rounded-lg pl-9 pr-4 py-2 text-sm focus:outline-none focus:border-white/20 transition-colors" placeholder="Search the vault..." />
                </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                {/* Folders */}
                <SurfaceCard className="p-4 flex flex-col items-center justify-center text-center hover:bg-white/5 cursor-pointer transition-colors aspect-square">
                    <Folder className="h-12 w-12 text-yellow-500/50 mb-3" />
                    <div className="font-bold">2024 Concepts</div>
                    <div className="text-xs text-muted-foreground">128 items</div>
                </SurfaceCard>
                <SurfaceCard className="p-4 flex flex-col items-center justify-center text-center hover:bg-white/5 cursor-pointer transition-colors aspect-square">
                    <Folder className="h-12 w-12 text-yellow-500/50 mb-3" />
                    <div className="font-bold">Deprecated V1</div>
                    <div className="text-xs text-muted-foreground">3,400 items</div>
                </SurfaceCard>
                <SurfaceCard className="p-4 flex flex-col items-center justify-center text-center hover:bg-white/5 cursor-pointer transition-colors aspect-square">
                    <Folder className="h-12 w-12 text-yellow-500/50 mb-3" />
                    <div className="font-bold">Brand Assets</div>
                    <div className="text-xs text-muted-foreground">56 items</div>
                </SurfaceCard>
                <SurfaceCard className="p-4 flex flex-col items-center justify-center text-center hover:bg-white/5 cursor-pointer transition-colors aspect-square border-dashed border-2 bg-transparent">
                    <div className="h-12 w-12 rounded-full border border-white/20 flex items-center justify-center mb-3">
                        <Archive className="h-6 w-6 text-muted-foreground" />
                    </div>
                    <div className="font-bold text-muted-foreground">Archive Project</div>
                </SurfaceCard>
            </div>

            <div className="space-y-4">
                <h3 className="font-bold text-sm uppercase tracking-wider text-muted-foreground">Recently Archived</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                    {[1, 2, 3, 4, 5, 6].map((i) => (
                        <div key={i} className="flex items-center gap-3 p-3 bg-white/5 rounded-lg border border-white/5 hover:border-white/10 cursor-pointer">
                            <div className="p-2 bg-purple-500/10 rounded">
                                <File className="h-4 w-4 text-purple-400" />
                            </div>
                            <div className="flex-1 overflow-hidden">
                                <div className="font-bold text-sm truncate">Landing_Page_Concept_Dark_{i}.fig</div>
                                <div className="text-xs text-muted-foreground">Archived by You • {i} days ago</div>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    )
}
