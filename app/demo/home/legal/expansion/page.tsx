"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Globe, Plus, Flag, FileCheck } from "lucide-react"

export default function InternationalExpansionPage() {
  return (
    <SuitePageLayout
      title="International Expansion"
      subtitle="LEGAL SUITE"
      suite="legal"
      actions={
        <Button className="bg-blue-500 hover:bg-blue-600 text-white gap-2 font-bold shadow-lg shadow-blue-500/20">
          <Plus className="h-4 w-4" />
          New Country
        </Button>
      }
    >
      <div className="space-y-6">
        {/* World Map Placeholder */}
        <div className="h-[300px] rounded-xl bg-white/5 border border-white/10 relative overflow-hidden flex items-center justify-center group">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-10" />
          <div className="absolute inset-0 bg-gradient-to-b from-blue-500/5 to-transparent" />

          <Globe className="h-32 w-32 text-blue-500/20 group-hover:scale-110 transition-transform duration-700" />

          {/* Map Markers */}
          <div className="absolute top-1/2 left-1/4 transform -translate-x-1/2 -translate-y-1/2 flex flex-col items-center">
            <div className="h-3 w-3 rounded-full bg-emerald-500 shadow-[0_0_10px_rgba(16,185,129,0.5)] animate-pulse" />
            <span className="mt-2 text-[10px] bg-black/50 backdrop-blur px-1.5 py-0.5 rounded border border-white/10">United States (HQ)</span>
          </div>
          <div className="absolute top-[40%] right-[40%] transform flex flex-col items-center">
            <div className="h-3 w-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.5)]" />
            <span className="mt-2 text-[10px] bg-black/50 backdrop-blur px-1.5 py-0.5 rounded border border-white/10">United Kingdom</span>
          </div>
          <div className="absolute top-[60%] right-[20%] transform flex flex-col items-center">
            <div className="h-3 w-3 rounded-full bg-yellow-500 shadow-[0_0_10px_rgba(234,179,8,0.5)]" />
            <span className="mt-2 text-[10px] bg-black/50 backdrop-blur px-1.5 py-0.5 rounded border border-white/10">Singapore (Pending)</span>
          </div>
        </div>

        {/* Country Cards */}
        <div className="grid grid-cols-3 gap-6">
          {/* UK */}
          <div className="rounded-xl bg-white/5 border border-white/10 p-5 space-y-4 hover:border-blue-500/30 transition-colors">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 circle overflow-hidden bg-white/10 flex items-center justify-center text-lg">
                  🇬🇧
                </div>
                <div>
                  <h3 className="font-bold text-base">United Kingdom</h3>
                  <p className="text-xs text-muted-foreground">Entity: Acme UK Ltd.</p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 text-[10px] font-bold uppercase border border-emerald-500/20">Active</span>
            </div>

            <div className="space-y-2">
              <p className="text-xs font-bold text-gray-400 uppercase">Requirements</p>
              <div className="space-y-1">
                <div className="flex items-center justify-between text-xs p-2 rounded bg-white/5">
                  <span className="flex items-center gap-2"><FileCheck className="h-3 w-3 text-emerald-500" /> VAT Registration</span>
                  <span className="text-emerald-500">Done</span>
                </div>
                <div className="flex items-center justify-between text-xs p-2 rounded bg-white/5">
                  <span className="flex items-center gap-2"><FileCheck className="h-3 w-3 text-emerald-500" /> Employment Contracts</span>
                  <span className="text-emerald-500">Done</span>
                </div>
                <div className="flex items-center justify-between text-xs p-2 rounded bg-white/5">
                  <span className="flex items-center gap-2"><Flag className="h-3 w-3 text-blue-400" /> GDPR Rep</span>
                  <span className="text-blue-400">Appointed</span>
                </div>
              </div>
            </div>

            <Button variant="outline" className="w-full text-xs h-8 border-white/10 hover:bg-white/5">Manage Entity</Button>
          </div>

          {/* Singapore */}
          <div className="rounded-xl bg-white/5 border border-white/10 p-5 space-y-4 hover:border-blue-500/30 transition-colors">
            <div className="flex items-start justify-between">
              <div className="flex items-center gap-3">
                <div className="h-10 w-10 circle overflow-hidden bg-white/10 flex items-center justify-center text-lg">
                  🇸🇬
                </div>
                <div>
                  <h3 className="font-bold text-base">Singapore</h3>
                  <p className="text-xs text-muted-foreground">Entity: Pending</p>
                </div>
              </div>
              <span className="px-2 py-0.5 rounded bg-yellow-500/10 text-yellow-400 text-[10px] font-bold uppercase border border-yellow-500/20">In Progress</span>
            </div>

            <div className="space-y-2">
              <div className="flex justify-between items-end">
                <p className="text-xs font-bold text-gray-400 uppercase">Setup Progress</p>
                <span className="text-xs font-mono text-yellow-400">60%</span>
              </div>
              <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                <div className="h-full w-[60%] bg-yellow-500" />
              </div>

              <div className="space-y-1 mt-3">
                <div className="flex items-center justify-between text-xs p-2 rounded bg-white/5 border border-yellow-500/20">
                  <span className="flex items-center gap-2 text-white"><Flag className="h-3 w-3 text-yellow-500" /> Local Director</span>
                  <span className="text-yellow-500 font-bold">Action Needed</span>
                </div>
              </div>
            </div>

            <Button className="w-full text-xs h-8 bg-yellow-500/20 text-yellow-400 hover:bg-yellow-500/30 border border-yellow-500/20">Resume Setup</Button>
          </div>

          {/* Add New */}
          <div className="rounded-xl border border-dashed border-white/10 p-5 flex flex-col items-center justify-center text-center space-y-3 hover:bg-white/5 transition-colors cursor-pointer opacity-60 hover:opacity-100">
            <div className="h-12 w-12 rounded-full bg-white/5 flex items-center justify-center">
              <Globe className="h-6 w-6 text-muted-foreground" />
            </div>
            <div>
              <h3 className="font-bold">Expand to New Market</h3>
              <p className="text-xs text-muted-foreground mt-1">Get legal & compliance requirements</p>
            </div>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}