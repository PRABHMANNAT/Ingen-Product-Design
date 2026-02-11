"use client"

import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"
import { Settings, Users, Database, Globe } from "lucide-react"

export default function SalesSettings() {
    return (
        <div className="max-w-4xl mx-auto space-y-6 pb-20">
            <div className="flex justify-between items-center">
                <div>
                    <h1 className="text-2xl font-black tracking-tight">Sales OS Settings</h1>
                    <p className="text-muted-foreground text-sm">Configuration & Integrations</p>
                </div>
            </div>

            <div className="space-y-4">
                {[
                    { title: "Ideal Customer Profile (ICP)", desc: "Configure scoring rules for leads", icon: Users },
                    { title: "Territory Rules", desc: "Manage geographic assignment", icon: Globe },
                    { title: "CRM Integration", desc: "Connected to Salesforce (2-way sync)", icon: Database },
                ].map((item, i) => (
                    <SurfaceCard key={i} className="p-6 flex items-center justify-between hover:bg-white/5 cursor-pointer">
                        <div className="flex items-center gap-4">
                            <div className="h-10 w-10 bg-white/5 rounded-lg flex items-center justify-center">
                                <item.icon className="h-5 w-5 text-muted-foreground" />
                            </div>
                            <div>
                                <h3 className="font-bold">{item.title}</h3>
                                <p className="text-sm text-muted-foreground">{item.desc}</p>
                            </div>
                        </div>
                        <Button variant="outline">Configure</Button>
                    </SurfaceCard>
                ))}
            </div>
        </div>
    )
}
