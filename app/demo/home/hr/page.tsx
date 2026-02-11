"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Users, UserPlus, Heart, TrendingUp, AlertCircle, ArrowRight, Calendar, Sparkles } from "lucide-react"

export default function HRHomePage() {
  return (
    <SuitePageLayout
      title="People Command Center"
      subtitle="HR SUITE"
      suite="hr"
      actions={
        <Button className="bg-orange-500 hover:bg-orange-600 text-white font-bold shadow-lg shadow-orange-500/20 gap-2">
          <Sparkles className="h-4 w-4" />
          AI Daily Brief
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Hero Metrics */}
        <div className="grid grid-cols-4 gap-4">
          <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-orange-500/30 transition-colors group">
            <div className="flex items-center justify-between mb-4">
              <div className="h-10 w-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                <Users className="h-5 w-5" />
              </div>
              <span className="text-xs font-bold text-emerald-400 flex items-center gap-1">
                <TrendingUp className="h-3 w-3" /> +12%
              </span>
            </div>
            <p className="text-3xl font-black text-white">142</p>
            <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider mt-1">Total Headcount</p>
          </div>

          <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-orange-500/30 transition-colors group">
            <div className="flex items-center justify-between mb-4">
              <div className="h-10 w-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                <UserPlus className="h-5 w-5" />
              </div>
              <span className="text-xs font-bold text-orange-400">High Priority</span>
            </div>
            <p className="text-3xl font-black text-white">8</p>
            <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider mt-1">Open Roles</p>
          </div>

          <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-orange-500/30 transition-colors group">
            <div className="flex items-center justify-between mb-4">
              <div className="h-10 w-10 rounded-lg bg-orange-500/10 flex items-center justify-center text-orange-500 group-hover:bg-orange-500 group-hover:text-white transition-colors">
                <Heart className="h-5 w-5" />
              </div>
              <span className="text-xs font-bold text-white bg-emerald-500 px-1.5 py-0.5 rounded">Top 10%</span>
            </div>
            <p className="text-3xl font-black text-white">72</p>
            <p className="text-xs text-muted-foreground uppercase font-bold tracking-wider mt-1">eNPS Score</p>
          </div>

          <div className="p-5 rounded-xl bg-gradient-to-br from-orange-500/20 to-orange-900/10 border border-orange-500/20 flex flex-col justify-between">
            <div>
              <h3 className="font-bold text-lg text-white mb-1">Payroll Run</h3>
              <p className="text-xs text-orange-200/70">Due in 2 days</p>
            </div>
            <Button size="sm" className="w-full bg-orange-500 hover:bg-orange-600 text-white font-bold h-8 text-xs">Review & Approve</Button>
          </div>
        </div>

        <div className="grid grid-cols-12 gap-6 h-[400px]">
          {/* Talent Funnel Visualization */}
          <div className="col-span-8 rounded-xl bg-white/5 border border-white/10 p-6 flex flex-col">
            <div className="flex justify-between items-center mb-6">
              <h3 className="font-bold">Talent Pipeline Health</h3>
              <div className="flex gap-2 text-xs">
                <span className="flex items-center gap-1.5 px-2 py-1 rounded bg-white/5"><div className="h-2 w-2 rounded-full bg-orange-500" /> Engineering</span>
                <span className="flex items-center gap-1.5 px-2 py-1 rounded bg-white/5"><div className="h-2 w-2 rounded-full bg-blue-500" /> Sales</span>
              </div>
            </div>

            <div className="flex-1 flex items-end justify-between px-8 gap-4">
              {/* Stage 1 */}
              <div className="flex flex-col items-center gap-2 w-full">
                <span className="font-black text-xl">245</span>
                <div className="w-full bg-white/5 rounded-t-lg relative group h-32 overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 top-12 bg-orange-500/20 group-hover:bg-orange-500/30 transition-colors" />
                </div>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wide">Applied</span>
              </div>
              {/* Stage 2 */}
              <div className="flex flex-col items-center gap-2 w-full">
                <span className="font-black text-xl">42</span>
                <div className="w-full bg-white/5 rounded-t-lg relative group h-32 overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 top-16 bg-orange-500/30 group-hover:bg-orange-500/40 transition-colors" />
                </div>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wide">Screening</span>
              </div>
              {/* Stage 3 */}
              <div className="flex flex-col items-center gap-2 w-full">
                <span className="font-black text-xl">18</span>
                <div className="w-full bg-white/5 rounded-t-lg relative group h-32 overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 top-20 bg-orange-500/40 group-hover:bg-orange-500/50 transition-colors" />
                </div>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wide">Interview</span>
              </div>
              {/* Stage 4 */}
              <div className="flex flex-col items-center gap-2 w-full">
                <span className="font-black text-xl">5</span>
                <div className="w-full bg-white/5 rounded-t-lg relative group h-32 overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 top-24 bg-orange-500/60 group-hover:bg-orange-500/70 transition-colors" />
                </div>
                <span className="text-xs font-bold text-muted-foreground uppercase tracking-wide">Offer</span>
              </div>
              {/* Stage 5 */}
              <div className="flex flex-col items-center gap-2 w-full">
                <span className="font-black text-xl">3</span>
                <div className="w-full bg-white/5 rounded-t-lg relative group h-32 overflow-hidden">
                  <div className="absolute inset-x-0 bottom-0 top-28 bg-emerald-500 group-hover:bg-emerald-400 transition-colors" />
                </div>
                <span className="text-xs font-bold text-emerald-500 uppercase tracking-wide">Hired</span>
              </div>
            </div>
          </div>

          {/* Urgent Actions */}
          <div className="col-span-4 flex flex-col gap-4">
            <div className="p-1 rounded-xl bg-gradient-to-r from-orange-500 to-red-500">
              <div className="bg-black rounded-lg p-4 h-full flex flex-col">
                <div className="flex items-center gap-2 mb-2 text-orange-400">
                  <AlertCircle className="h-4 w-4" />
                  <h3 className="font-bold text-sm uppercase">Attention Required</h3>
                </div>
                <div className="flex-1 space-y-3">
                  <div className="p-3 rounded bg-white/10 flex justify-between items-center cursor-pointer hover:bg-white/20">
                    <div>
                      <p className="font-bold text-sm">3 Offers Pending</p>
                      <p className="text-[10px] text-gray-400">Expires in 24h</p>
                    </div>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                  <div className="p-3 rounded bg-white/10 flex justify-between items-center cursor-pointer hover:bg-white/20">
                    <div>
                      <p className="font-bold text-sm">Visa Expiry Alert</p>
                      <p className="text-[10px] text-gray-400">J. Doe (30 days left)</p>
                    </div>
                    <ArrowRight className="h-4 w-4" />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex-1 rounded-xl bg-white/5 border border-white/10 p-4">
              <div className="flex items-center gap-2 mb-4 text-muted-foreground">
                <Calendar className="h-4 w-4" />
                <h3 className="font-bold text-sm uppercase">Today's Schedule</h3>
              </div>
              <div className="space-y-3">
                <div className="flex gap-3 items-start">
                  <span className="text-xs font-mono text-gray-500 pt-0.5">10:00</span>
                  <div>
                    <p className="text-sm font-bold text-white">Final Round Debrief</p>
                    <p className="text-xs text-muted-foreground">Senior Product Designer</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <span className="text-xs font-mono text-gray-500 pt-0.5">13:30</span>
                  <div>
                    <p className="text-sm font-bold text-white">Weekly All-Hands</p>
                    <p className="text-xs text-muted-foreground">Town Hall</p>
                  </div>
                </div>
                <div className="flex gap-3 items-start">
                  <span className="text-xs font-mono text-gray-500 pt-0.5">15:00</span>
                  <div>
                    <p className="text-sm font-bold text-white">1:1 with Sarah</p>
                    <p className="text-xs text-muted-foreground">Weekly Sync</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}