"use client"

import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"
import { FileCode, Sliders, Check, Download } from "lucide-react"

export default function ProposalForge() {
    return (
        <div className="max-w-7xl mx-auto space-y-6 pb-20">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-black tracking-tight">Proposal Forge</h1>
                    <p className="text-muted-foreground text-sm">Configurator for High-Value Offers</p>
                </div>
                <Button className="bg-blue-600 hover:bg-blue-500">
                    <Download className="h-4 w-4 mr-2" /> Export PDF
                </Button>
            </div>

            <div className="grid grid-cols-12 gap-8">

                {/* CONFIGURATOR */}
                <div className="col-span-4 space-y-6">
                    <SurfaceCard className="p-6">
                        <h3 className="text-sm font-bold uppercase tracking-widest text-muted-foreground mb-6 flex items-center gap-2">
                            <Sliders className="h-4 w-4" /> Configuration
                        </h3>

                        <div className="space-y-6">
                            <div className="space-y-2">
                                <label className="text-xs font-bold text-white">Plan Tier</label>
                                <div className="grid grid-cols-3 gap-2">
                                    <Button variant="outline" className="text-xs">Start</Button>
                                    <Button className="text-xs bg-white text-black hover:bg-white/90">Scale</Button>
                                    <Button variant="outline" className="text-xs">Enterprise</Button>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-white">Seats</label>
                                <input type="range" className="w-full accent-blue-500" />
                                <div className="flex justify-between text-xs text-muted-foreground">
                                    <span>10</span>
                                    <span className="text-white font-bold">50 Seats</span>
                                    <span>500+</span>
                                </div>
                            </div>

                            <div className="space-y-2">
                                <label className="text-xs font-bold text-white">Add-ons</label>
                                <div className="space-y-2">
                                    {['SSO Enforcement', 'Audit Logs', 'Dedicated CSM'].map((addon, i) => (
                                        <div key={i} className="flex items-center gap-2 p-2 rounded bg-white/5 cursor-pointer hover:bg-white/10">
                                            <div className={`h-4 w-4 rounded border ${i === 0 ? 'bg-blue-500 border-blue-500' : 'border-white/20'}`}>
                                                {i === 0 && <Check className="h-3 w-3 text-white" />}
                                            </div>
                                            <span className="text-sm">{addon}</span>
                                        </div>
                                    ))}
                                </div>
                            </div>
                        </div>
                    </SurfaceCard>
                </div>

                {/* PREVIEW */}
                <div className="col-span-8">
                    <div className="bg-white text-black rounded-lg shadow-2xl p-12 min-h-[800px] font-sans relative">
                        <div className="flex justify-between items-start mb-12">
                            <div className="h-8 w-8 bg-black rounded" />
                            <div className="text-right">
                                <h2 className="font-bold text-2xl">Proposal for Acme</h2>
                                <p className="text-gray-500">Prepared by iNGEN</p>
                                <p className="text-gray-400 text-sm mt-1">Dec 28, 2024</p>
                            </div>
                        </div>

                        <div className="space-y-8">
                            <section>
                                <h3 className="font-bold text-lg mb-2 border-b pb-2">Investment Summary</h3>
                                <div className="flex justify-between items-center py-2">
                                    <span>Scale Plan (50 Seats)</span>
                                    <span className="font-mono font-bold">$12,500 / mo</span>
                                </div>
                                <div className="flex justify-between items-center py-2 text-sm text-gray-600">
                                    <span>SSO Enforcement</span>
                                    <span className="font-mono">$500 / mo</span>
                                </div>
                                <div className="flex justify-between items-center py-4 border-t mt-4 text-xl font-bold">
                                    <span>Total Investment</span>
                                    <span className="font-mono">$13,000 / mo</span>
                                </div>
                            </section>

                            <section className="bg-gray-50 p-6 rounded-lg border border-gray-100">
                                <h3 className="font-bold text-sm uppercase text-gray-400 mb-4">ROI Projection</h3>
                                <p className="text-gray-600 mb-4">Based on your team size, we estimate efficiency gains worth:</p>
                                <div className="text-4xl font-black text-emerald-600">$142,000 / yr</div>
                            </section>
                        </div>

                        {/* Watermark */}
                        <div className="absolute bottom-12 left-12 right-12 text-center text-gray-300 text-xs">
                            Digitally generated by iNGEN Sales OS
                        </div>
                    </div>
                </div>

            </div>
        </div>
    )
}
