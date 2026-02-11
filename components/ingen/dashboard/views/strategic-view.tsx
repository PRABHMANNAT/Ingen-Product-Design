
"use client"

import { LineChart, FileText, PieChart, Users, ArrowUpRight } from "lucide-react"

export function StrategicView() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
       <div className="grid md:grid-cols-3 gap-6">
          
          {/* BOARD INTELLIGENCE */}
          <div className="md:col-span-2 bg-zinc-900/50 border border-white/5 p-8 rounded-3xl">
              <div className="flex items-center gap-3 mb-8">
                  <PieChart className="h-5 w-5 text-indigo-400" />
                  <h3 className="text-sm font-bold tracking-widest uppercase text-gray-400">Board Intelligence</h3>
              </div>
              <div className="grid grid-cols-2 gap-8">
                  <div className="space-y-2">
                      <div className="text-4xl font-black text-white">92%</div>
                      <div className="text-xs font-mono text-emerald-400 uppercase">Readiness Score</div>
                      <p className="text-sm text-gray-500 mt-2">Q3 Board Deck is auto-generating. Financials reconciled.</p>
                  </div>
                  <div className="space-y-4">
                      <div className="flex items-center justify-between p-3 bg-black/40 rounded-lg border border-white/5">
                          <span className="text-sm text-gray-300">Monthly Report</span>
                          <span className="text-xs font-bold text-emerald-400">READY</span>
                      </div>
                      <div className="flex items-center justify-between p-3 bg-black/40 rounded-lg border border-white/5">
                          <span className="text-sm text-gray-300">Decisions Log</span>
                          <span className="text-xs font-bold text-amber-400">3 PENDING</span>
                      </div>
                  </div>
              </div>
          </div>

          {/* DEAL ROOM */}
          <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-3xl relative overflow-hidden">
              <div className="absolute top-0 right-0 p-4 bg-indigo-500/10 rounded-bl-2xl border-b border-l border-indigo-500/20">
                  <span className="text-[10px] font-bold text-indigo-400 uppercase">Series B Prep</span>
              </div>
              <div className="mt-8 space-y-6">
                  <div className="h-12 w-12 rounded-xl bg-indigo-500/10 flex items-center justify-center border border-indigo-500/20">
                      <FileText className="h-6 w-6 text-indigo-400" />
                  </div>
                  <div>
                      <h3 className="text-xl font-bold text-white">Deal Room</h3>
                      <p className="text-sm text-gray-500 mt-1">Data room access log & document versions.</p>
                  </div>
                  <button className="w-full py-3 bg-white text-black font-bold rounded-lg hover:bg-gray-200 transition-colors">
                      Open Room
                  </button>
              </div>
          </div>
       </div>

       {/* CUSTOMER SENTIMENT */}
       <div className="bg-zinc-900/50 border border-white/5 p-8 rounded-3xl">
           <div className="flex items-center justify-between mb-8">
               <div className="flex items-center gap-3">
                   <Users className="h-5 w-5 text-pink-400" />
                   <h3 className="text-sm font-bold tracking-widest uppercase text-gray-400">Market Confidence</h3>
               </div>
               <div className="text-xs font-mono text-gray-600">PMC Score™</div>
           </div>
           
           <div className="flex items-end gap-1 h-32 w-full opacity-80">
               {[40, 45, 30, 55, 60, 75, 80, 85, 82, 90, 88, 92, 95].map((h, i) => (
                   <div key={i} className="flex-1 bg-gradient-to-t from-pink-500/20 to-pink-500 rounded-t-sm" style={{ height: `${h}%` }} />
               ))}
           </div>
           
           <div className="grid grid-cols-3 gap-8 mt-8 pt-8 border-t border-white/5">
               <div>
                   <div className="text-2xl font-bold text-white">4.8/5</div>
                   <div className="text-xs text-gray-500 uppercase mt-1">Product Rating</div>
               </div>
               <div>
                   <div className="text-2xl font-bold text-white">12%</div>
                   <div className="text-xs text-gray-500 uppercase mt-1">Share of Voice</div>
               </div>
               <div>
                   <div className="text-2xl font-bold text-white">High</div>
                   <div className="text-xs text-gray-500 uppercase mt-1">Referral Velocity</div>
               </div>
           </div>
       </div>
    </div>
  )
}
