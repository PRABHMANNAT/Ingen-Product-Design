"use client"

import { useINGENStore } from "@/lib/store"
import { ROLE_LABELS } from "@/lib/generators"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Briefcase, Target, Users, Settings, PenTool, Code, DollarSign } from "lucide-react"

const ROLE_ICONS: Record<string, any> = {
    founder: Briefcase,
    design: PenTool,
    engineering: Code,
    sales: DollarSign,
    "customer-success": Users,
    "product-manager": Target,
    "it-admin": Settings
}

export function RoleSelector() {
    const { profile, setMode } = useINGENStore()
    const selectedMode = profile.selectedMode

    return (
        <SurfaceCard className="p-4">
            <div className="flex items-center justify-between mb-3">
                <h3 className="text-sm font-bold text-muted-foreground uppercase tracking-widest">
                    Identity Protocol
                </h3>
                <div className="h-2 w-2 rounded-full bg-green-500 animate-pulse" />
            </div>

            <Select value={selectedMode} onValueChange={(val: any) => setMode(val)}>
                <SelectTrigger className="w-full bg-white/5 border-white/10 text-white font-bold h-12">
                    <div className="flex items-center gap-2">
                        {ROLE_ICONS[selectedMode] && (
                            <div className="p-1 rounded bg-white/10">
                                {(() => {
                                    const Icon = ROLE_ICONS[selectedMode]
                                    return <Icon className="h-4 w-4" />
                                })()}
                            </div>
                        )}
                        <SelectValue placeholder="Select Role" />
                    </div>
                </SelectTrigger>
                <SelectContent>
                    {Object.entries(ROLE_LABELS).map(([key, label]) => (
                        <SelectItem key={key} value={key} className="font-bold">
                            {label}
                        </SelectItem>
                    ))}
                </SelectContent>
            </Select>

            <div className="mt-3 text-xs text-center text-muted-foreground font-mono">
                SWITCHING RELOADS WORKSPACE
            </div>
        </SurfaceCard>
    )
}
