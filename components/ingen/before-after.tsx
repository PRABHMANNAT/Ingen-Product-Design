
"use client"

import { FadeIn } from "@/components/ingen/fade-in"
import { LayoutDashboard, Command } from "lucide-react"

export function BeforeAfter() {
    return (
        <section className="py-24 border-b border-white/5">
            <div className="container mx-auto px-6">
                <FadeIn>
                    <div className="grid md:grid-cols-2 gap-px bg-white/10 rounded-2xl overflow-hidden border border-white/10">
                        {/* Before */}
                        <div className="bg-zinc-900/50 p-12 text-center md:text-right relative group">
                            <div className="text-sm font-mono text-red-400 mb-2 uppercase tracking-widest">The Old Way</div>
                            <h3 className="text-2xl font-bold text-gray-500 mb-4 line-through decoration-red-500/50">Fragmented Chaos</h3>
                            <p className="text-gray-600 mb-8">Slack, Notion, Jira, HRIS, CRM, Docs everywhere. Context switching costs you 40% of your day.</p>
                            <LayoutDashboard className="h-16 w-16 text-zinc-800 mx-auto md:ml-auto md:mr-0 group-hover:text-red-900 transition-colors" />
                        </div>

                        {/* After */}
                        <div className="bg-black p-12 text-center md:text-left relative group">
                            <div className="absolute inset-0 bg-indigo-500/5 opacity-0 group-hover:opacity-100 transition-opacity" />
                            <div className="text-sm font-mono text-emerald-400 mb-2 uppercase tracking-widest relative z-10">iNGEN Operational Standard</div>
                            <h3 className="text-2xl font-bold text-white mb-4 relative z-10">One Cockpit</h3>
                            <p className="text-gray-400 mb-8 relative z-10">One command system. Structured operations. Everything is connected. Nothing interacts without permission.</p>
                            <Command className="h-16 w-16 text-white relative z-10 mx-auto md:mr-auto md:ml-0 group-hover:text-emerald-400 transition-colors" />
                        </div>
                    </div>
                </FadeIn>
            </div>
        </section>
    )
}
