"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Calendar, Users, FileText, CheckCircle2 } from "lucide-react"

export default function BoardroomGovernancePage() {
  return (
    <SuitePageLayout
      title="Boardroom & Governance"
      subtitle="LEGAL SUITE"
      suite="legal"
      actions={
        <div className="flex gap-2">
          <Button variant="outline" className="border-blue-500/20 text-blue-500 hover:bg-blue-500/10">
            Draft Resolution
          </Button>
          <Button className="bg-blue-500 hover:bg-blue-600 text-white gap-2 font-bold shadow-lg shadow-blue-500/20">
            <Calendar className="h-4 w-4" />
            Schedule Meeting
          </Button>
        </div>
      }
    >
      <div className="grid grid-cols-12 gap-6 h-[calc(100vh-12rem)]">
        {/* Meeting Timeline */}
        <div className="col-span-8 flex flex-col gap-6">
          <div className="p-6 rounded-xl bg-white/5 border border-white/10 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold">Next Board Meeting</h3>
              <p className="text-muted-foreground">Jan 15, 2026 • 2:00 PM PST</p>
            </div>
            <div className="flex items-center gap-2">
              <div className="flex -space-x-2">
                {[1, 2, 3].map(i => (
                  <div key={i} className="h-8 w-8 rounded-full border border-black bg-white/10 flex items-center justify-center text-xs font-bold">
                    B{i}
                  </div>
                ))}
              </div>
              <span className="text-sm text-muted-foreground">+2 others</span>
            </div>
          </div>

          <div className="flex-1 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-white/10 bg-white/5">
              <h3 className="font-bold text-sm">Meeting History & Minutes</h3>
            </div>
            <div className="flex-1 p-4 space-y-4 overflow-auto">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex gap-4 p-4 rounded-xl hover:bg-white/5 transition-colors border border-transparent hover:border-white/5 cursor-pointer">
                  <div className="flex flex-col items-center gap-2 min-w-[60px]">
                    <span className="text-xs font-bold text-muted-foreground uppercase">NOV</span>
                    <span className="text-2xl font-black">1{i}</span>
                    <span className="text-xs text-muted-foreground">2025</span>
                  </div>
                  <div className="w-px bg-white/10" />
                  <div className="flex-1 space-y-2">
                    <div className="flex justify-between">
                      <h4 className="font-bold text-base text-gray-200">Q4 Board Meeting</h4>
                      <span className="text-xs text-emerald-400 flex items-center gap-1"><CheckCircle2 className="h-3 w-3" /> Signed</span>
                    </div>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      Approved 2026 Operating Plan. Discussed Series B fundraising strategy. Ratified option grants.
                    </p>
                    <div className="flex gap-2 mt-2">
                      <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[10px] border border-blue-500/20">
                        Minutes.pdf
                      </span>
                      <span className="px-2 py-0.5 rounded bg-blue-500/10 text-blue-400 text-[10px] border border-blue-500/20">
                        Deck.pdf
                      </span>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Resolutions & Voting */}
        <div className="col-span-4 flex flex-col gap-6">
          <div className="p-5 rounded-xl bg-purple-500/10 border border-purple-500/20">
            <div className="flex items-center gap-2 mb-3 text-purple-400">
              <FileText className="h-4 w-4" />
              <h3 className="font-bold text-sm uppercase">Active Resolution</h3>
            </div>
            <h4 className="font-bold text-white mb-2">Appoint New Officer</h4>
            <p className="text-xs text-muted-foreground mb-4">Written consent to appoint new Secretary.</p>
            <div className="space-y-2">
              <div className="flex justify-between text-xs">
                <span>Signatures</span>
                <span className="font-mono text-white">2/5</span>
              </div>
              <div className="h-1.5 bg-black/20 rounded-full overflow-hidden">
                <div className="h-full w-[40%] bg-purple-500" />
              </div>
            </div>
            <Button className="w-full mt-4 bg-purple-500 hover:bg-purple-600 text-white text-xs font-bold h-8">
              Review & Sign
            </Button>
          </div>

          <div className="flex-1 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-white/10 bg-white/5">
              <h3 className="font-bold text-sm">Members</h3>
            </div>
            <div className="p-2 space-y-1">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="flex items-center gap-3 p-2 rounded hover:bg-white/5">
                  <div className="h-8 w-8 rounded-full bg-white/10 flex items-center justify-center text-xs font-bold">
                    B{i}
                  </div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">Board Member {i}</p>
                    <p className="text-[10px] text-muted-foreground">{i <= 2 ? 'Investor Director' : i === 3 ? 'Independent' : 'Common Director'}</p>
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