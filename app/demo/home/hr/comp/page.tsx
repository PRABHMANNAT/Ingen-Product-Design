"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { DollarSign, BarChart2, Lock } from "lucide-react"

export default function CompLevelsPage() {
  return (
    <SuitePageLayout
      title="Comp & Levels"
      subtitle="HR SUITE"
      suite="hr"
      actions={
        <Button variant="outline" className="border-orange-500/20 text-orange-500 hover:bg-orange-500/10 gap-2">
          <Lock className="h-3 w-3" />
          Market Data Connected
        </Button>
      }
    >
      <div className="space-y-8">
        {/* Department Selector (Mock) */}
        <div className="flex gap-2 pb-4 border-b border-white/10 overflow-x-auto">
          <Button size="sm" className="bg-white text-black font-bold">Engineering</Button>
          <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-white">Product</Button>
          <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-white">Design</Button>
          <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-white">Sales</Button>
        </div>

        {/* Bands Visualization */}
        <div className="space-y-6">
          {/* Level 1 */}
          <div className="space-y-2">
            <div className="flex justify-between items-end px-1">
              <span className="font-bold text-sm">L3 - Senior Engineer</span>
              <span className="text-xs text-muted-foreground">Range: $160k - $240k</span>
            </div>
            <div className="h-16 rounded-xl bg-white/5 border border-white/10 relative flex items-center px-4">
              {/* Band Bar */}
              <div className="absolute left-10 right-10 top-1/2 -translate-y-1/2 h-2 bg-gradient-to-r from-orange-500/20 via-orange-500/50 to-orange-500/20 rounded-full" />

              {/* Markers */}
              <div className="absolute left-[30%] top-1/2 -translate-y-1/2 flex flex-col items-center group">
                <div className="h-4 w-4 rounded-full bg-white border-4 border-black shadow-xl z-10" />
                <div className="absolute mt-6 opacity-0 group-hover:opacity-100 transition-opacity bg-black px-2 py-1 rounded text-xs whitespace-nowrap border border-white/10">
                  You ($190k)
                </div>
              </div>

              <div className="absolute left-[50%] top-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="h-3 w-0.5 bg-white/20 h-8" />
                <span className="text-[10px] text-muted-foreground mt-4">Mid ($200k)</span>
              </div>
            </div>
          </div>

          {/* Level 2 */}
          <div className="space-y-2">
            <div className="flex justify-between items-end px-1">
              <span className="font-bold text-sm">L4 - Staff Engineer</span>
              <span className="text-xs text-muted-foreground">Range: $220k - $320k</span>
            </div>
            <div className="h-16 rounded-xl bg-white/5 border border-white/10 relative flex items-center px-4">
              <div className="absolute left-10 right-10 top-1/2 -translate-y-1/2 h-2 bg-gradient-to-r from-orange-500/20 via-orange-500/50 to-orange-500/20 rounded-full" />
              <div className="absolute left-[50%] top-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="h-3 w-0.5 bg-white/20 h-8" />
                <span className="text-[10px] text-muted-foreground mt-4">Mid ($270k)</span>
              </div>
            </div>
          </div>

          {/* Level 3 */}
          <div className="space-y-2">
            <div className="flex justify-between items-end px-1">
              <span className="font-bold text-sm">L5 - Principal Engineer</span>
              <span className="text-xs text-muted-foreground">Range: $300k - $450k</span>
            </div>
            <div className="h-16 rounded-xl bg-white/5 border border-white/10 relative flex items-center px-4">
              <div className="absolute left-10 right-10 top-1/2 -translate-y-1/2 h-2 bg-gradient-to-r from-orange-500/20 via-orange-500/50 to-orange-500/20 rounded-full" />
              <div className="absolute left-[50%] top-1/2 -translate-y-1/2 flex flex-col items-center">
                <div className="h-3 w-0.5 bg-white/20 h-8" />
                <span className="text-[10px] text-muted-foreground mt-4">Mid ($375k)</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}