"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Upload, FileText, AlertTriangle, CheckCircle2, Copy } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { cn } from "@/lib/utils"

const CONTRACTS = [
  {
    id: "c1",
    title: "Master Services Agreement - Acme Corp",
    type: "Customer Agreement",
    status: "Review Required",
    risk: "high",
    date: "updated 2h ago",
  },
  {
    id: "c2",
    title: "Vendor Agreement - CloudServices Inc",
    type: "Vendor Contract",
    status: "Approved",
    risk: "low",
    date: "updated 5h ago",
  },
  {
    id: "c3",
    title: "NDA - Stealth Startup",
    type: "NDA",
    status: "Pending Signature",
    risk: "medium",
    date: "updated 1d ago",
  },
  {
    id: "c4",
    title: "Employee Offer Letter - J. Doe",
    type: "Employment",
    status: "Draft",
    risk: "low",
    date: "updated 2d ago",
  },
]

export default function ContractsLabPage() {
  return (
    <SuitePageLayout
      title="Contracts Lab"
      subtitle="LEGAL SUITE"
      suite="legal"
      actions={
        <Button className="bg-blue-500 hover:bg-blue-600 text-white gap-2 font-bold shadow-lg shadow-blue-500/20">
          <Upload className="h-4 w-4" />
          Upload Contract
        </Button>
      }
    >
      <div className="grid grid-cols-12 gap-6 h-[calc(100vh-12rem)]">
        {/* List Panel */}
        <div className="col-span-4 flex flex-col rounded-xl bg-white/5 border border-white/10 overflow-hidden">
          <div className="p-4 border-b border-white/10 bg-white/5">
            <h3 className="font-bold text-sm">Active Documents</h3>
          </div>
          <ScrollArea className="flex-1">
            <div className="divide-y divide-white/5">
              {CONTRACTS.map((contract) => (
                <div
                  key={contract.id}
                  className="p-4 hover:bg-white/5 cursor-pointer transition-colors group"
                >
                  <div className="flex items-start gap-3">
                    <div className={cn("p-2 rounded-lg bg-white/5", contract.risk === 'high' ? 'text-red-400 bg-red-500/10' : 'text-blue-400')}>
                      <FileText className="h-5 w-5" />
                    </div>
                    <div className="flex-1 space-y-1">
                      <h4 className="font-bold text-sm text-foreground group-hover:text-blue-400 transition-colors line-clamp-1">
                        {contract.title}
                      </h4>
                      <div className="flex items-center gap-2">
                        <span className="text-xs text-muted-foreground">{contract.type}</span>
                        <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-white/5 text-muted-foreground border border-white/10">
                          {contract.status}
                        </span>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </ScrollArea>
        </div>

        {/* Detail/AI Panel */}
        <div className="col-span-8 flex flex-col rounded-xl bg-white/5 border border-white/10 overflow-hidden relative">
          <div className="absolute inset-0 bg-blue-500/5 pointer-events-none" />

          <div className="p-6 flex-1 flex flex-col items-center justify-center text-center space-y-4">
            <div className="h-16 w-16 rounded-2xl bg-gradient-to-br from-blue-500/20 to-purple-500/20 flex items-center justify-center border border-white/10 shadow-xl shadow-blue-500/5">
              <AlertTriangle className="h-8 w-8 text-blue-400" />
            </div>
            <div>
              <h3 className="text-xl font-bold tracking-tight">AI Risk Analysis</h3>
              <p className="text-muted-foreground text-sm max-w-md mx-auto mt-2">
                Select a contract to see iNGEN's automated risk assessment, clause flagging, and compliance verification.
              </p>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-8 w-full max-w-lg">
              <div className="p-4 rounded-xl bg-black/20 border border-white/10 text-left space-y-2">
                <div className="flex items-center gap-2 text-emerald-400 text-xs font-bold uppercase tracking-wider">
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  Safe Clauses
                </div>
                <p className="text-sm text-muted-foreground">Standard terms detected. No unusual liability caps found.</p>
              </div>
              <div className="p-4 rounded-xl bg-black/20 border border-white/10 text-left space-y-2">
                <div className="flex items-center gap-2 text-amber-400 text-xs font-bold uppercase tracking-wider">
                  <AlertTriangle className="h-3.5 w-3.5" />
                  Attention Needed
                </div>
                <p className="text-sm text-muted-foreground">Indemnification clause is broader than standard.</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}