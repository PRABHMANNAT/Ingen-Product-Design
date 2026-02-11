"use client"

import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"
import { Pill } from "@/components/ingen/pill"
import { motion } from "framer-motion"
import {
  TrendingUp,
  Activity,
  Target,
  Briefcase,
  Users,
  Bot,
  Sparkles,
  ArrowRight,
  Zap,
  Phone,
  MessageSquare
} from "lucide-react"

export default function SalesDashboard() {
  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-20">
      {/* HEADER STATS (F1 TELEMETRY) */}
      <div className="grid grid-cols-5 gap-4">
        {[
          { label: "Closed (Month)", value: "$340k", percent: "+12%", color: "text-white" },
          { label: "Pipeline Value", value: "$1.2M", percent: "Healthy", color: "text-blue-400" },
          { label: "Win Rate", value: "32%", percent: "+1.3%", color: "text-emerald-400" },
          { label: "Active Deals", value: "14", percent: "2 Stalled", color: "text-amber-400" },
          { label: "Pace Target", value: "Ahead", percent: "+$40k", color: "text-purple-400" },
        ].map((stat, i) => (
          <SurfaceCard key={i} className="p-4 bg-white/5 border-white/5 flex flex-col justify-between h-28">
            <div className="text-[10px] uppercase tracking-widest text-muted-foreground font-bold">{stat.label}</div>
            <div className={`text-3xl font-mono font-light ${stat.color}`}>{stat.value}</div>
            <div className="text-[10px] bg-white/5 w-fit px-1.5 py-0.5 rounded text-white/60 font-mono">{stat.percent}</div>
          </SurfaceCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* LEFT COLUMN: LIVE FUNNEL & LEADERBOARD */}
        <div className="lg:col-span-2 space-y-6">

          {/* LIVE FUNNEL */}
          <SurfaceCard className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                <Activity className="h-4 w-4 text-blue-400" /> Live Funnel Velocity
              </h3>
              <div className="flex gap-2 text-xs">
                <span className="px-2 py-1 bg-white/5 rounded text-muted-foreground">Volume</span>
                <span className="px-2 py-1 bg-white/10 rounded text-white font-bold">Conversion</span>
              </div>
            </div>

            <div className="grid grid-cols-6 gap-2 text-center relative">
              {/* Funnel Steps */}
              {['Leads', 'Qualified', 'Meeting', 'Proposal', 'Negot.', 'Close'].map((step, i) => (
                <div key={i} className="flex flex-col items-center gap-3 relative group">
                  <div className={`w-full h-32 rounded-lg bg-gradient-to-b from-white/10 to-transparent relative overflow-hidden border border-white/5 group-hover:border-white/20 transition-all`}>
                    <div className="absolute bottom-0 w-full bg-blue-500/20" style={{ height: `${100 - (i * 15)}%` }} />
                    <div className="absolute bottom-0 w-full h-1 bg-blue-500/50" />
                  </div>
                  <div className="text-xs font-bold text-muted-foreground">{step}</div>
                  <div className="text-lg font-mono">{100 - (i * 12)}</div>
                  {i < 5 && (
                    <div className="absolute top-1/2 -right-3 -translate-y-1/2 z-10 text-muted-foreground/30">
                      <ArrowRight className="h-3 w-3" />
                    </div>
                  )}
                </div>
              ))}
            </div>
          </SurfaceCard>

          {/* LEADERBOARD */}
          <SurfaceCard className="p-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2">
                <Users className="h-4 w-4 text-amber-400" /> Revenue Leaderboard
              </h3>
              <div className="text-xs text-muted-foreground">Global Ranking</div>
            </div>

            <div className="space-y-1">
              {[
                { name: "You", rev: "$340,000", deals: 8, pacing: "112%", rank: 1, avatar: "bg-purple-500" },
                { name: "Sarah K.", rev: "$298,000", deals: 6, pacing: "98%", rank: 2, avatar: "bg-blue-500" },
                { name: "Mike R.", rev: "$210,000", deals: 5, pacing: "85%", rank: 3, avatar: "bg-emerald-500" },
                { name: "Jessica L.", rev: "$180,000", deals: 9, pacing: "62%", rank: 4, avatar: "bg-red-500" },
              ].map((row, i) => (
                <div key={i} className={`flex items-center justify-between p-3 rounded-lg ${i === 0 ? 'bg-white/10 border border-white/10' : 'hover:bg-white/5 border border-transparent'}`}>
                  <div className="flex items-center gap-4">
                    <div className="font-mono text-sm text-muted-foreground w-4 text-center">#{row.rank}</div>
                    <div className={`w-8 h-8 rounded-full ${row.avatar} flex items-center justify-center text-xs font-bold`}>{row.name[0]}</div>
                    <div className="font-bold text-sm">{row.name}</div>
                    {i === 0 && <span className="text-[10px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded font-bold uppercase">Leader</span>}
                  </div>
                  <div className="flex items-center gap-8">
                    <div className="text-right">
                      <div className="text-xs text-muted-foreground">Deals</div>
                      <div className="text-sm font-bold">{row.deals}</div>
                    </div>
                    <div className="text-right w-24">
                      <div className="text-xs text-muted-foreground">Revenue</div>
                      <div className="text-sm font-bold font-mono text-emerald-400">{row.rev}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </SurfaceCard>

        </div>

        {/* RIGHT COLUMN: AI COACH */}
        <div className="space-y-6">
          <SurfaceCard className="p-6 h-full flex flex-col bg-gradient-to-br from-indigo-950/30 to-purple-900/10 border-indigo-500/20 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-4 opacity-10"><Bot className="h-32 w-32" /></div>

            <div className="relative z-10">
              <h3 className="text-sm font-bold uppercase tracking-widest flex items-center gap-2 mb-6">
                <Sparkles className="h-4 w-4 text-purple-400" /> AI Sales Coach
              </h3>

              <div className="space-y-4">
                <div className="p-4 bg-indigo-500/10 border border-indigo-500/20 rounded-xl">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <Zap className="h-3 w-3 text-amber-400" />
                      <span className="text-xs font-bold text-indigo-300">High Urgency</span>
                    </div>
                    <span className="text-[10px] text-muted-foreground">2m ago</span>
                  </div>
                  <p className="text-sm font-medium text-white mb-3">
                    TechStart visited pricing 5 times. Send a 12% discount upsell.
                  </p>
                  <Button size="sm" className="w-full bg-indigo-600 hover:bg-indigo-500 text-xs font-bold">
                    <MessageSquare className="h-3 w-3 mr-2" /> Send Discount
                  </Button>
                </div>

                <div className="p-4 bg-emerald-500/10 border border-emerald-500/20 rounded-xl">
                  <div className="flex justify-between items-start mb-2">
                    <div className="flex items-center gap-2">
                      <Target className="h-3 w-3 text-emerald-400" />
                      <span className="text-xs font-bold text-emerald-300">Buying Signal</span>
                    </div>
                    <span className="text-[10px] text-muted-foreground">3:14 AM</span>
                  </div>
                  <p className="text-sm font-medium text-white mb-3">
                    Acme CFO read proposal at 3:14 AM. High urgency sentiment detected.
                  </p>
                  <Button size="sm" className="w-full bg-emerald-600 hover:bg-emerald-500 text-xs font-bold">
                    <Phone className="h-3 w-3 mr-2" /> Call CFO
                  </Button>
                </div>

                <div className="p-4 bg-white/5 border border-white/5 rounded-xl opacity-60">
                  <p className="text-xs text-center text-muted-foreground">Analyzing new signals...</p>
                </div>

              </div>
            </div>

            <div className="mt-auto pt-6 text-center">
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground hover:text-white">View all 12 recommendations</Button>
            </div>
          </SurfaceCard>
        </div>
      </div>

      {/* COMMAND BAR */}
      <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-xl">
        <div className="bg-[#0a0f0d] border border-white/10 rounded-full shadow-2xl p-2 flex items-center gap-2 backdrop-blur-xl">
          <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center">
            <span className="text-xs font-black">/</span>
          </div>
          <input
            type="text"
            placeholder="Type a command: /log-call, /schedule, /send-proposal..."
            className="bg-transparent border-none outline-none text-sm text-white flex-1 placeholder:text-muted-foreground/50 h-8"
          />
          <div className="flex gap-1">
            <div className="px-2 py-1 rounded bg-white/5 text-[10px] text-muted-foreground font-mono">TAB</div>
            <div className="px-2 py-1 rounded bg-white/5 text-[10px] text-muted-foreground font-mono">ENTER</div>
          </div>
        </div>
      </div>
    </div>
  )
}
