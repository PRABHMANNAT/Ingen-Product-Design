"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { PenTool, Clock, CheckCircle2, MoreHorizontal } from "lucide-react"

export default function SignatureStudioPage() {
  return (
    <SuitePageLayout
      title="Signature Studio"
      subtitle="LEGAL SUITE"
      suite="legal"
      actions={
        <Button className="bg-blue-500 hover:bg-blue-600 text-white gap-2 font-bold shadow-lg shadow-blue-500/20">
          <PenTool className="h-4 w-4" />
          New Envelope
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 mb-2 text-yellow-400">
              <Clock className="h-4 w-4" />
              <h3 className="text-xs font-bold uppercase">Waiting for Others</h3>
            </div>
            <p className="text-2xl font-black">12</p>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 mb-2 text-red-400">
              <PenTool className="h-4 w-4" />
              <h3 className="text-xs font-bold uppercase">Action Required</h3>
            </div>
            <p className="text-2xl font-black">3</p>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 mb-2 text-emerald-400">
              <CheckCircle2 className="h-4 w-4" />
              <h3 className="text-xs font-bold uppercase">Completed</h3>
            </div>
            <p className="text-2xl font-black">145</p>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 mb-2 text-gray-400">
              <CheckCircle2 className="h-4 w-4" />
              <h3 className="text-xs font-bold uppercase">Drafts</h3>
            </div>
            <p className="text-2xl font-black">8</p>
          </div>
        </div>

        {/* Document List */}
        <div className="rounded-xl bg-white/5 border border-white/10 overflow-hidden">
          <div className="grid grid-cols-12 gap-4 p-4 border-b border-white/10 bg-white/5 text-xs font-bold text-muted-foreground uppercase">
            <div className="col-span-5">Document Name</div>
            <div className="col-span-3">Status</div>
            <div className="col-span-3">Last Updated</div>
            <div className="col-span-1 text-right">Action</div>
          </div>

          <div className="divide-y divide-white/5">
            {/* Item 1 */}
            <div className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-white/5 transition-colors group">
              <div className="col-span-5">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded bg-red-500/10 flex items-center justify-center text-red-500">
                    <PenTool className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Board Consent - Series A</h4>
                    <p className="text-xs text-muted-foreground">To: You, Investor 1, Investor 2</p>
                  </div>
                </div>
              </div>
              <div className="col-span-3">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-red-500/10 text-red-400 border border-red-500/20">
                  Needs Your Signature
                </span>
              </div>
              <div className="col-span-3 text-sm text-gray-400">
                Today, 10:30 AM
              </div>
              <div className="col-span-1 text-right">
                <Button size="sm" className="bg-blue-500 hover:bg-blue-600 h-8 text-xs">Sign</Button>
              </div>
            </div>

            {/* Item 2 */}
            <div className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-white/5 transition-colors group">
              <div className="col-span-5">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded bg-yellow-500/10 flex items-center justify-center text-yellow-500">
                    <Clock className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">NDA - Future Corp</h4>
                    <p className="text-xs text-muted-foreground">To: John Smith</p>
                  </div>
                </div>
              </div>
              <div className="col-span-3">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-yellow-500/10 text-yellow-400 border border-yellow-500/20">
                  Sent
                </span>
              </div>
              <div className="col-span-3 text-sm text-gray-400">
                Yesterday
              </div>
              <div className="col-span-1 text-right opacity-0 group-hover:opacity-100">
                <Button size="icon" variant="ghost" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
              </div>
            </div>

            {/* Item 3 */}
            <div className="grid grid-cols-12 gap-4 p-4 items-center hover:bg-white/5 transition-colors group">
              <div className="col-span-5">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded bg-emerald-500/10 flex items-center justify-center text-emerald-500">
                    <CheckCircle2 className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-white">Offer Letter - Sarah Miller</h4>
                    <p className="text-xs text-muted-foreground">Executed</p>
                  </div>
                </div>
              </div>
              <div className="col-span-3">
                <span className="inline-flex items-center px-2 py-0.5 rounded text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                  Completed
                </span>
              </div>
              <div className="col-span-3 text-sm text-gray-400">
                2 days ago
              </div>
              <div className="col-span-1 text-right opacity-0 group-hover:opacity-100">
                <Button size="icon" variant="ghost" className="h-8 w-8"><MoreHorizontal className="h-4 w-4" /></Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}