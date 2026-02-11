"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Scale, FileText, Globe, AlertTriangle, ArrowUpRight, ShieldCheck, Clock } from "lucide-react"

export default function LegalHomePage() {
  return (
    <SuitePageLayout
      title="General Counsel's Desk"
      subtitle="LEGAL SUITE"
      suite="legal"
      actions={
        <div className="flex gap-2">
          <Button variant="outline" className="border-blue-500/20 text-blue-500 hover:bg-blue-500/10">
            Contract Queue (12)
          </Button>
          <Button className="bg-blue-500 hover:bg-blue-600 text-white font-bold shadow-lg shadow-blue-500/20 gap-2">
            <ArrowUpRight className="h-4 w-4" />
            New Matter
          </Button>
        </div>
      }
    >
      <div className="space-y-6">
        {/* Hero Grid */}
        <div className="grid grid-cols-4 gap-4">
          {/* Stat 1 */}
          <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-colors group relative overflow-hidden">
            <div className="absolute right-0 top-0 p-10 bg-blue-500/10 blur-2xl rounded-full" />
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-2">
                <FileText className="h-5 w-5 text-blue-400" />
                <h3 className="font-bold text-sm text-gray-200">Active Contracts</h3>
              </div>
              <p className="text-3xl font-black text-white">128</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[10px] bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-1.5 py-0.5 rounded">12 Pending Sig</span>
              </div>
            </div>
          </div>

          {/* Stat 2 */}
          <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-colors group relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-2">
                <ShieldCheck className="h-5 w-5 text-emerald-400" />
                <h3 className="font-bold text-sm text-gray-200">Compliance Health</h3>
              </div>
              <p className="text-3xl font-black text-white">94%</p>
              <p className="text-[10px] text-muted-foreground mt-2">SOC2 Type II Audit Ready</p>
            </div>
          </div>

          {/* Stat 3 */}
          <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-colors group relative overflow-hidden">
            <div className="relative z-10">
              <div className="flex items-center gap-3 mb-2">
                <Globe className="h-5 w-5 text-purple-400" />
                <h3 className="font-bold text-sm text-gray-200">Entities</h3>
              </div>
              <p className="text-3xl font-black text-white">6</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-[10px] bg-blue-500/10 text-blue-400 border border-blue-500/20 px-1.5 py-0.5 rounded">Singapore Setup +60%</span>
              </div>
            </div>
          </div>

          {/* Critical Action */}
          <div className="p-5 rounded-xl bg-gradient-to-br from-red-500/10 to-red-900/5 border border-red-500/20 hover:border-red-500/40 transition-colors group cursor-pointer flex flex-col justify-between">
            <div className="flex items-start justify-between">
              <div>
                <div className="flex items-center gap-2 mb-1 text-red-500">
                  <AlertTriangle className="h-5 w-5" />
                  <h3 className="font-bold text-sm uppercase">Risk Alert</h3>
                </div>
                <p className="text-sm font-bold text-white leading-tight">Vendor Breach Detected</p>
              </div>
              <div className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
            </div>
            <p className="text-[10px] text-red-300/70 mt-2">CloudInfra Inc. SLA Violation. Evidence gathered by Watchlist AI.</p>
            <Button size="sm" variant="ghost" className="mt-2 w-full justify-start pl-0 text-red-400 hover:text-red-300 hover:bg-transparent text-xs hover:underline">View Case file →</Button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6 h-[400px]">
          {/* Left: Contract Pipeline */}
          <div className="col-span-8 rounded-xl bg-white/5 border border-white/10 flex flex-col">
            <div className="p-6 border-b border-white/10 bg-white/5 flex justify-between items-center">
              <h3 className="font-bold">Contract Velocity</h3>
              <div className="flex items-center gap-4 text-xs">
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-blue-500" />
                  <span className="text-muted-foreground">Drafting</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-indigo-500" />
                  <span className="text-muted-foreground">Review</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="h-2 w-2 rounded-full bg-emerald-500" />
                  <span className="text-muted-foreground">Signed</span>
                </div>
              </div>
            </div>

            <div className="flex-1 p-6 flex flex-col gap-6">
              {/* Visual Bar representation of pipeline */}
              <div className="space-y-4">
                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold text-gray-300">
                    <span>Sales Agreements (MSA + Order Form)</span>
                    <span>Avg Cycle: 4d</span>
                  </div>
                  <div className="flex h-8 w-full rounded-lg overflow-hidden">
                    <div className="w-[15%] bg-blue-500/80 hover:bg-blue-500 transition-colors flex items-center justify-center text-[10px] font-bold text-white">4</div>
                    <div className="w-[25%] bg-indigo-500/80 hover:bg-indigo-500 transition-colors flex items-center justify-center text-[10px] font-bold text-white">8</div>
                    <div className="w-[60%] bg-white/5 flex items-center justify-center text-[10px] font-bold text-muted-foreground">Log</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold text-gray-300">
                    <span>Vendor Contracts / DPAs</span>
                    <span>Avg Cycle: 12d</span>
                  </div>
                  <div className="flex h-8 w-full rounded-lg overflow-hidden">
                    <div className="w-[10%] bg-blue-500/80 hover:bg-blue-500 transition-colors flex items-center justify-center text-[10px] font-bold text-white">2</div>
                    <div className="w-[40%] bg-indigo-500/80 hover:bg-indigo-500 transition-colors flex items-center justify-center text-[10px] font-bold text-white">6</div>
                    <div className="w-[50%] bg-white/5 flex items-center justify-center text-[10px] font-bold text-muted-foreground">Log</div>
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between text-xs font-bold text-gray-300">
                    <span>NDAs</span>
                    <span>Avg Cycle: &lt;1d</span>
                  </div>
                  <div className="flex h-8 w-full rounded-lg overflow-hidden">
                    <div className="w-[85%] bg-emerald-500/20 border border-emerald-500/30 flex items-center justify-center text-xs font-bold text-emerald-400">Automated / Standard</div>
                    <div className="w-[15%] bg-indigo-500/80 hover:bg-indigo-500 transition-colors flex items-center justify-center text-[10px] font-bold text-white">3</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: Priorities */}
          <div className="col-span-4 rounded-xl bg-white/5 border border-white/10 flex flex-col overflow-hidden">
            <div className="p-4 border-b border-white/10 bg-white/5">
              <h3 className="font-bold text-sm">Priorities</h3>
            </div>
            <div className="flex-1 p-2 space-y-1 overflow-auto">
              <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 cursor-pointer group">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] font-bold text-blue-400 uppercase tracking-wider">Urgent</span>
                  <Clock className="h-3 w-3 text-blue-400" />
                </div>
                <h4 className="font-bold text-sm text-white group-hover:text-blue-400 transition-colors">Review Series B Term Sheet</h4>
                <p className="text-xs text-muted-foreground mt-1">Comments due by EOD.</p>
              </div>
              <div className="p-3 rounded-lg hover:bg-white/5 cursor-pointer group">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] font-bold text-yellow-400 uppercase tracking-wider">Blocking Sales</span>
                  <Clock className="h-3 w-3 text-muted-foreground" />
                </div>
                <h4 className="font-bold text-sm text-gray-300 group-hover:text-white transition-colors">Enterprise Deal - Acme Corp</h4>
                <p className="text-xs text-muted-foreground mt-1">Redline on Liability Cap.</p>
              </div>
              <div className="p-3 rounded-lg hover:bg-white/5 cursor-pointer group">
                <div className="flex justify-between items-start mb-1">
                  <span className="text-[10px] font-bold text-gray-500 uppercase tracking-wider">Governance</span>
                </div>
                <h4 className="font-bold text-sm text-gray-300 group-hover:text-white transition-colors">Prepare Board Minutes</h4>
                <p className="text-xs text-muted-foreground mt-1">For Q3 meeting.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}