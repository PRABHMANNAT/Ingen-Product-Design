"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Target, TrendingUp, Users, Award } from "lucide-react"

export default function PerformanceStudioPage() {
  return (
    <SuitePageLayout
      title="Performance Studio"
      subtitle="HR SUITE"
      suite="hr"
      actions={
        <Button variant="outline" className="border-orange-500/20 text-orange-500 hover:bg-orange-500/10">
          Start Cycle (Q1 '26)
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Stats Row */}
        <div className="grid grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-xs text-muted-foreground font-bold uppercase">Completion Rate</p>
            <div className="flex items-end justify-between mt-2">
              <span className="text-2xl font-black">92%</span>
              <span className="text-xs text-emerald-400 mb-1">+4%</span>
            </div>
            <div className="h-1 bg-white/10 mt-3 rounded-full overflow-hidden">
              <div className="h-full w-[92%] bg-emerald-500" />
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-xs text-muted-foreground font-bold uppercase">Top Performers</p>
            <div className="flex items-end justify-between mt-2">
              <span className="text-2xl font-black">18</span>
              <span className="text-xs text-orange-400 mb-1">Exceeding</span>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-xs text-muted-foreground font-bold uppercase">Promo Candidates</p>
            <div className="flex items-end justify-between mt-2">
              <span className="text-2xl font-black">6</span>
              <span className="text-xs text-muted-foreground mb-1">Under review</span>
            </div>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <p className="text-xs text-muted-foreground font-bold uppercase">Avg Rating</p>
            <div className="flex items-end justify-between mt-2">
              <span className="text-2xl font-black">4.2</span>
              <span className="text-xs text-emerald-400 mb-1">Strong</span>
            </div>
          </div>
        </div>

        {/* 9-Box Grid / List View */}
        <div className="grid grid-cols-3 gap-6 h-[500px]">
          {/* Box 1: Top Talent */}
          <div className="rounded-xl border border-dashed border-emerald-500/30 bg-emerald-500/5 p-4 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <Award className="h-5 w-5 text-emerald-400" />
              <h3 className="font-bold text-emerald-100">Top Talent (High/High)</h3>
            </div>
            <div className="space-y-2 overflow-auto custom-scrollbar pr-2">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="p-3 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between group cursor-pointer hover:border-emerald-500/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-xs">U{i}</div>
                    <div>
                      <p className="text-sm font-bold">User {i}</p>
                      <p className="text-[10px] text-muted-foreground">Engineering</p>
                    </div>
                  </div>
                  <div className="opacity-0 group-hover:opacity-100 transition-opacity">
                    <Button size="icon" variant="ghost" className="h-6 w-6"><Target className="h-3 w-3" /></Button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Box 2: Growth */}
          <div className="rounded-xl border border-dashed border-blue-500/30 bg-blue-500/5 p-4 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <TrendingUp className="h-5 w-5 text-blue-400" />
              <h3 className="font-bold text-blue-100">Growth Potential</h3>
            </div>
            <div className="space-y-2 overflow-auto custom-scrollbar pr-2">
              {[6, 7, 8].map((i) => (
                <div key={i} className="p-3 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between group cursor-pointer hover:border-blue-500/50 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-xs">U{i}</div>
                    <div>
                      <p className="text-sm font-bold">User {i}</p>
                      <p className="text-[10px] text-muted-foreground">Product</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Box 3: Core */}
          <div className="rounded-xl border border-dashed border-white/20 bg-white/5 p-4 flex flex-col">
            <div className="flex items-center gap-2 mb-4">
              <Users className="h-5 w-5 text-gray-400" />
              <h3 className="font-bold text-gray-200">Core Contributors</h3>
            </div>
            <div className="space-y-2 overflow-auto custom-scrollbar pr-2">
              {[9, 10, 11, 12].map((i) => (
                <div key={i} className="p-3 rounded-lg bg-black/40 border border-white/5 flex items-center justify-between group cursor-pointer hover:border-white/20 transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center font-bold text-xs">U{i}</div>
                    <div>
                      <p className="text-sm font-bold">User {i}</p>
                      <p className="text-[10px] text-muted-foreground">Sales</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}