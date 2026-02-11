"use client"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"
import { Pill } from "@/components/ingen/pill"
import { Lightbulb, Sparkles, Heart, Share2, Plus } from "lucide-react"

export default function InspirationFeedPage() {
    return (
        <div className="max-w-6xl mx-auto space-y-8">
            <div className="flex items-center justify-between border-b border-white/10 pb-6">
                <div className="flex items-center gap-4">
                    <div className="p-4 bg-yellow-400/10 rounded-2xl border border-yellow-400/20">
                        <Lightbulb className="h-8 w-8 text-yellow-300" />
                    </div>
                    <div>
                        <h1 className="text-3xl font-black tracking-tight flex items-center gap-3">
                            Inspiration Feed
                            <span className="text-xs font-mono bg-purple-500/20 text-purple-300 px-2 py-0.5 rounded-full border border-purple-500/30 flex items-center gap-1">
                                <Sparkles className="h-3 w-3" /> AI Curated
                            </span>
                        </h1>
                        <p className="text-muted-foreground text-lg">Moodboards and references, auto-tagged based on your active roadmap.</p>
                    </div>
                </div>
                <Button className="bg-white text-black hover:bg-white/90">
                    <Plus className="h-4 w-4 mr-2" />
                    Add Reference
                </Button>
            </div>

            {/* Masonry Grid Illusion */}
            <div className="columns-2 md:columns-3 lg:columns-4 gap-4 space-y-4">
                {[
                    { h: "h-64", title: "Neo-Brutalism Layout", tag: "UI Layout" },
                    { h: "h-48", title: "Glassmorphism Card", tag: "Components" },
                    { h: "h-80", title: "Dark Mode Dashboard", tag: "Dashboard" },
                    { h: "h-56", title: "Typography Scale", tag: "Type" },
                    { h: "h-72", title: "Motion Principles", tag: "Animation" },
                    { h: "h-60", title: "Mobile Navigation", tag: "Mobile" },
                    { h: "h-48", title: "Icon Set", tag: "Icons" },
                    { h: "h-96", title: "Landing Page Hero", tag: "Marketing" },
                ].map((item, i) => (
                    <div key={i} className={`relative group break-inside-avoid rounded-xl overflow-hidden cursor-pointer bg-white/5 border border-white/5 hover:border-white/20 transition-all ${item.h}`}>
                        {/* Fake Image Gradient */}
                        <div className={`absolute inset-0 bg-gradient-to-br ${i % 3 === 0 ? "from-purple-900 via-black to-blue-900" :
                                i % 2 === 0 ? "from-emerald-900 via-black to-teal-900" :
                                    "from-pink-900 via-black to-orange-900"
                            } opacity-50`} />

                        <div className="absolute inset-0 p-4 flex flex-col justify-end opacity-0 group-hover:opacity-100 transition-opacity bg-gradient-to-t from-black/90 via-black/40 to-transparent">
                            <h3 className="font-bold text-white">{item.title}</h3>
                            <div className="flex items-center justify-between mt-2">
                                <span className="text-[10px] uppercase font-bold tracking-wider text-muted-foreground">{item.tag}</span>
                                <div className="flex gap-2">
                                    <Button size="icon" variant="ghost" className="h-8 w-8 hover:bg-white/20 text-white"><Heart className="h-4 w-4" /></Button>
                                    <Button size="icon" variant="ghost" className="h-8 w-8 hover:bg-white/20 text-white"><Share2 className="h-4 w-4" /></Button>
                                </div>
                            </div>
                        </div>
                    </div>
                ))}
            </div>
        </div>
    )
}
