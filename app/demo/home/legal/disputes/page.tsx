"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Scale, MessageSquare, AlertCircle, Archive } from "lucide-react"

export default function DisputeCenterPage() {
  return (
    <SuitePageLayout
      title="Dispute Center"
      subtitle="LEGAL SUITE"
      suite="legal"
      actions={
        <Button className="bg-red-500 hover:bg-red-600 text-white gap-2 font-bold shadow-lg shadow-red-500/20">
          <AlertCircle className="h-4 w-4" />
          Log Incident
        </Button>
      }
    >
      <div className="grid grid-cols-12 gap-6 h-[calc(100vh-12rem)]">
        {/* Case List */}
        <div className="col-span-4 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex flex-col">
          <div className="p-4 border-b border-white/10 bg-white/5 flex gap-2">
            <Button size="sm" className="bg-blue-500/20 text-blue-400 hover:bg-blue-500/30 font-bold border border-blue-500/20">Active (2)</Button>
            <Button size="sm" variant="ghost" className="text-muted-foreground hover:text-white">Resolved</Button>
          </div>

          <div className="flex-1 p-2 space-y-1 overflow-auto">
            <div className="p-3 rounded-lg bg-blue-500/10 border border-blue-500/20 cursor-pointer">
              <div className="flex justify-between items-start mb-1">
                <span className="text-[10px] font-mono text-blue-300">#CASE-24-001</span>
                <span className="h-2 w-2 rounded-full bg-red-500 animate-pulse" />
              </div>
              <h4 className="font-bold text-sm text-white">Vendor Breach of Contract</h4>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-1">Service outage caused SLA violation with key customer.</p>
            </div>

            <div className="p-3 rounded-lg hover:bg-white/5 border border-transparent hover:border-white/5 cursor-pointer opacity-70 hover:opacity-100">
              <div className="flex justify-between items-start mb-1">
                <span className="text-[10px] font-mono text-muted-foreground">#CASE-23-012</span>
                <div className="h-2 w-2 rounded-full bg-yellow-500" />
              </div>
              <h4 className="font-bold text-sm text-gray-300">Employee IP Claim (Resolved)</h4>
              <p className="text-xs text-muted-foreground mt-1 line-clamp-1">Monitoring separation agreement compliance.</p>
            </div>
          </div>
        </div>

        {/* Case Detail */}
        <div className="col-span-8 flex flex-col gap-6">
          <div className="p-6 rounded-xl bg-white/5 border border-white/10">
            <div className="flex justify-between items-start mb-4">
              <div>
                <div className="flex items-center gap-3 mb-1">
                  <h2 className="text-2xl font-black">Vendor Breach of Contract</h2>
                  <span className="text-xs bg-red-500/20 text-red-500 px-2 py-0.5 rounded font-bold border border-red-500/20">Pre-Litigation</span>
                </div>
                <p className="text-muted-foreground text-sm">Opposing Party: CloudInfra Inc.</p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-gray-400 uppercase">Est. Exposure</p>
                <p className="text-xl font-black text-white">$50,000</p>
              </div>
            </div>

            <div className="h-px bg-white/10 my-4" />

            <div className="space-y-4">
              <div>
                <h3 className="text-sm font-bold text-gray-300 mb-2">Case Strategy AI</h3>
                <div className="p-4 rounded-xl bg-black/40 border border-white/5 text-sm leading-relaxed text-gray-400">
                  <p>Based on the MSA (Clause 12.3), CloudInfra is liable for damages caused by negligence.
                    <br /><br />
                    <strong className="text-white">Recommendation:</strong> Send formal Demand Letter. The uploaded SLA logs provide strong evidence of breach.
                  </p>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-white/5 border border-white/10 flex items-center gap-3">
                  <div className="h-8 w-8 rounded bg-gray-800 flex items-center justify-center text-gray-400"><Scale className="h-4 w-4" /></div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">Outside Counsel</p>
                    <p className="text-xs text-muted-foreground">Orrick (Retained)</p>
                  </div>
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/10 flex items-center gap-3">
                  <div className="h-8 w-8 rounded bg-gray-800 flex items-center justify-center text-gray-400"><Archive className="h-4 w-4" /></div>
                  <div className="flex-1">
                    <p className="text-sm font-bold">Evidence Vault</p>
                    <p className="text-xs text-muted-foreground">12 Files Stored</p>
                  </div>
                  <Button size="sm" variant="ghost" className="h-6 text-xs">View</Button>
                </div>
              </div>
            </div>
          </div>

          {/* Timeline / Activity */}
          <div className="flex-1 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex flex-col">
            <div className="p-4 border-b border-white/10 bg-white/5">
              <h3 className="font-bold text-sm">Activity Log</h3>
            </div>
            <div className="flex-1 p-4 space-y-4 overflow-auto">
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="h-2 w-2 rounded-full bg-blue-500" />
                  <div className="w-px h-full bg-white/10 my-1" />
                </div>
                <div className="pb-4">
                  <p className="text-sm text-gray-300"><span className="font-bold text-white">You</span> uploaded "Jan_Outage_Report.pdf"</p>
                  <p className="text-xs text-muted-foreground">10 minutes ago</p>
                </div>
              </div>
              <div className="flex gap-4">
                <div className="flex flex-col items-center">
                  <div className="h-2 w-2 rounded-full bg-gray-500" />
                  <div className="w-px h-full bg-white/10 my-1" />
                </div>
                <div className="pb-4">
                  <p className="text-sm text-gray-300"><span className="font-bold text-white">System</span> created case file.</p>
                  <p className="text-xs text-muted-foreground">2 days ago</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}