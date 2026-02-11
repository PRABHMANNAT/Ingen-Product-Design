"use client"

import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"
import { Lock, FileCheck, CreditCard, Confetti } from "lucide-react"

export default function CloseRoom() {
    return (
        <div className="max-w-3xl mx-auto space-y-6 pb-20 pt-10">
            <div className="text-center mb-10">
                <div className="mx-auto w-16 h-16 bg-gradient-to-br from-emerald-500 to-blue-600 rounded-2xl flex items-center justify-center mb-4 shadow-[0_0_40px_-5px_rgba(16,185,129,0.4)]">
                    <Lock className="h-8 w-8 text-white" />
                </div>
                <h1 className="text-3xl font-black tracking-tight mb-2">The Close Room</h1>
                <p className="text-muted-foreground">Finalize the deal with secure eSign & payment.</p>
            </div>

            <div className="space-y-4">
                {/* Steps */}
                {[
                    { title: "Contract Signed", status: "completed", icon: FileCheck },
                    { title: "Compliance Check", status: "completed", icon: Lock },
                    { title: "First Payment", status: "pending", icon: CreditCard },
                ].map((step, i) => (
                    <SurfaceCard key={i} className={`p-6 flex items-center justify-between ${step.status === 'completed' ? 'border-emerald-500/30 bg-emerald-500/5' : 'opacity-100'}`}>
                        <div className="flex items-center gap-4">
                            <div className={`h-10 w-10 rounded-full flex items-center justify-center ${step.status === 'completed' ? 'bg-emerald-500 text-white' : 'bg-white/10 text-muted-foreground'}`}>
                                <step.icon className="h-5 w-5" />
                            </div>
                            <div className={step.status === 'completed' ? 'text-white' : 'text-muted-foreground'}>
                                <div className="font-bold text-lg">{step.title}</div>
                                <div className="text-xs">{step.status === 'completed' ? 'Verified by Blockchain' : 'Waiting for action...'}</div>
                            </div>
                        </div>

                        {step.status === 'pending' && (
                            <Button>Process Payment</Button>
                        )}
                        {step.status === 'completed' && (
                            <div className="text-emerald-500 font-bold text-sm">DONE</div>
                        )}
                    </SurfaceCard>
                ))}
            </div>

            <div className="pt-8 text-center">
                <Button size="lg" className="w-full h-16 text-xl font-black bg-emerald-600 hover:bg-emerald-500 shadow-[0_0_30px_-5px_rgba(5,150,105,0.4)]">
                    CLOSE DEAL 🔥
                </Button>
                <p className="text-xs text-muted-foreground mt-4">
                    Clicking this will trigger the victory animation, Slack alerts, and commission payout.
                </p>
            </div>

        </div>
    )
}
