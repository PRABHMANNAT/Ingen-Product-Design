"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Heart, MessageCircle, Zap } from "lucide-react"

export default function CultureEnginePage() {
  return (
    <SuitePageLayout
      title="Culture Engine"
      subtitle="HR SUITE"
      suite="hr"
      actions={
        <Button className="bg-orange-500 hover:bg-orange-600 text-white font-bold shadow-lg shadow-orange-500/20">
          Launch Pulse Survey
        </Button>
      }
    >
      <div className="grid grid-cols-2 gap-6 h-[calc(100vh-12rem)]">
        {/* Left: Metrics & Sentiment */}
        <div className="flex flex-col gap-6">
          <div className="p-8 rounded-3xl bg-gradient-to-br from-orange-500/20 to-orange-900/10 border border-orange-500/20 flex flex-col items-center justify-center text-center space-y-2">
            <span className="text-sm font-bold uppercase tracking-widest text-orange-300">eNPS Score</span>
            <span className="text-7xl font-black text-white">+42</span>
            <span className="text-sm text-orange-200/70">Top 10% of Tech Benchmarks</span>
          </div>

          <div className="flex-1 rounded-xl bg-white/5 border border-white/10 p-6 space-y-6">
            <h3 className="font-bold text-lg">Key Drivers</h3>
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Autonomy</span>
                  <span className="font-bold text-emerald-400">9.2</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[92%] bg-emerald-500" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Purpose</span>
                  <span className="font-bold text-emerald-400">8.8</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[88%] bg-emerald-500" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Compensation</span>
                  <span className="font-bold text-yellow-400">7.1</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[71%] bg-yellow-500" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-sm">
                  <span>Work/Life Balance</span>
                  <span className="font-bold text-orange-400">6.5</span>
                </div>
                <div className="h-2 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[65%] bg-orange-500" />
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Right: Feedback Feed */}
        <div className="rounded-xl bg-white/5 border border-white/10 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
            <h3 className="font-bold">Anonymous Feedback</h3>
            <div className="text-xs text-muted-foreground">Last 30 days</div>
          </div>
          <div className="flex-1 p-4 space-y-4 overflow-auto">
            <div className="p-4 rounded-xl bg-black/40 border-l-4 border-emerald-500 space-y-2">
              <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase">
                <Heart className="h-3 w-3 fill-current" />
                Appreciation
              </div>
              <p className="text-sm italic text-gray-300">"The new remote work stipend is a game changer. Really feel like the company cares about our home setup."</p>
            </div>

            <div className="p-4 rounded-xl bg-black/40 border-l-4 border-orange-500 space-y-2">
              <div className="flex items-center gap-2 text-orange-400 text-xs font-bold uppercase">
                <Zap className="h-3 w-3 fill-current" />
                Suggestion
              </div>
              <p className="text-sm italic text-gray-300">"Engineering standups are getting too long. Can we move to async updates for non-blockers?"</p>
            </div>

            <div className="p-4 rounded-xl bg-black/40 border-l-4 border-blue-500 space-y-2">
              <div className="flex items-center gap-2 text-blue-400 text-xs font-bold uppercase">
                <MessageCircle className="h-3 w-3 fill-current" />
                Question
              </div>
              <p className="text-sm italic text-gray-300">"When will the details for the offsite be announced? Need to plan travel."</p>
            </div>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}