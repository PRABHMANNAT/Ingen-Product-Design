"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Shield, Copyright, Globe, Bookmark, FileText, CheckCircle2 } from "lucide-react"
import { Badge } from "@/components/ui/badge"

export default function IPPatentsPage() {
  return (
    <SuitePageLayout
      title="IP + Patents Vault"
      subtitle="LEGAL SUITE"
      suite="legal"
      actions={
        <Button className="bg-blue-500 hover:bg-blue-600 text-white gap-2 font-bold shadow-lg shadow-blue-500/20">
          <Shield className="h-4 w-4" />
          Register Asset
        </Button>
      }
    >
      <div className="grid grid-cols-12 gap-6">
        {/* Trademark Portfolio */}
        <div className="col-span-8 space-y-6">
          <div className="rounded-xl bg-white/5 border border-white/10 overflow-hidden">
            <div className="p-4 border-b border-white/10 bg-white/5 flex items-center justify-between">
              <h3 className="font-bold text-sm">Registered Trademarks</h3>
              <div className="flex gap-2">
                <Badge variant="outline" className="border-blue-500/30 text-blue-400">Class 9</Badge>
                <Badge variant="outline" className="border-blue-500/30 text-blue-400">Class 42</Badge>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-4 p-4">
              <div className="p-4 rounded-lg bg-black/40 border border-white/5 hover:border-blue-500/30 transition-colors cursor-pointer group">
                <div className="flex justify-between items-start mb-4">
                  <div className="h-12 w-12 rounded-lg bg-white flex items-center justify-center text-black font-black text-xl">
                    A
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">
                    <CheckCircle2 className="h-3 w-3" />
                    Registered
                  </div>
                </div>
                <h4 className="font-bold text-lg">Acme™</h4>
                <p className="text-xs text-muted-foreground">Reg. No. 6,123,456</p>
                <p className="text-xs text-muted-foreground mt-2">Classes: 09, 35, 42</p>
              </div>

              <div className="p-4 rounded-lg bg-black/40 border border-white/5 hover:border-blue-500/30 transition-colors cursor-pointer group">
                <div className="flex justify-between items-start mb-4">
                  <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-white font-black text-xl">
                    <span className="sr-only">Logo</span>
                    <Globe className="h-6 w-6" />
                  </div>
                  <div className="flex items-center gap-1 text-[10px] text-yellow-400 bg-yellow-500/10 px-1.5 py-0.5 rounded border border-yellow-500/20">
                    <ClockIcon className="h-3 w-3" />
                    Pending
                  </div>
                </div>
                <h4 className="font-bold text-lg">Acme Orb Logo</h4>
                <p className="text-xs text-muted-foreground">App. No. 90/123,456</p>
                <p className="text-xs text-muted-foreground mt-2">Classes: 09, 42</p>
              </div>
            </div>
          </div>

          <div className="rounded-xl bg-white/5 border border-white/10 overflow-hidden">
            <div className="p-4 border-b border-white/10 bg-white/5 flex items-center justify-between">
              <h3 className="font-bold text-sm">Patents (Provisional & Utility)</h3>
            </div>
            <div className="divide-y divide-white/5">
              {[1, 2].map((i) => (
                <div key={i} className="p-4 hover:bg-white/5 cursor-pointer flex justify-between items-center group">
                  <div className="flex items-start gap-3">
                    <div className="h-10 w-10 rounded bg-purple-500/10 flex items-center justify-center text-purple-400">
                      <FileText className="h-5 w-5" />
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-gray-200">System and Method for Generative UI</h4>
                      <p className="text-xs text-muted-foreground">Filed Oct 12, 2025 • Priority Date: Sep 1, 2025</p>
                    </div>
                  </div>
                  <span className="text-xs font-mono text-muted-foreground">USPTO</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Monitoring */}
        <div className="col-span-4 space-y-4">
          <div className="p-5 rounded-xl bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/20">
            <div className="flex items-center gap-2 mb-3 text-blue-400">
              <Globe className="h-4 w-4" />
              <h3 className="font-bold text-sm uppercase">Brand Defense</h3>
            </div>
            <h4 className="font-bold text-white mb-1">2 Potential Infringements</h4>
            <p className="text-xs text-muted-foreground mb-4">AI Scan completed 2h ago.</p>

            <div className="space-y-2">
              <div className="p-3 rounded-lg bg-black/40 border border-white/5 flex gap-3">
                <div className="h-8 w-8 rounded bg-gray-800 flex items-center justify-center text-xs font-bold text-red-400">!</div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-bold truncate">acme-software.net</p>
                  <p className="text-[10px] text-muted-foreground">Domain Registration</p>
                  <div className="flex gap-2 mt-2">
                    <span className="text-[10px] text-blue-400 cursor-pointer hover:underline">View</span>
                    <span className="text-[10px] text-red-400 cursor-pointer hover:underline">Takedown</span>
                  </div>
                </div>
              </div>
            </div>
          </div>

          <div className="p-5 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 mb-3 text-muted-foreground">
              <Bookmark className="h-4 w-4" />
              <h3 className="font-bold text-sm uppercase">Renewal Calendar</h3>
            </div>
            <div className="space-y-4 relative pl-4 border-l border-white/10">
              <div className="relative">
                <div className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-blue-500 border border-black" />
                <p className="text-xs font-bold text-white">Apr 15, 2026</p>
                <p className="text-xs text-muted-foreground">Trademark Maintenance (Sec 8)</p>
              </div>
              <div className="relative">
                <div className="absolute -left-[21px] top-1 h-2.5 w-2.5 rounded-full bg-white/20 border border-black" />
                <p className="text-xs font-bold text-white">Sep 01, 2026</p>
                <p className="text-xs text-muted-foreground">PPA Conversion Deadline</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}

function ClockIcon(props: React.SVGProps<SVGSVGElement>) {
  return (
    <svg
      {...props}
      xmlns="http://www.w3.org/2000/svg"
      width="24"
      height="24"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <circle cx="12" cy="12" r="10" />
      <polyline points="12 6 12 12 16 14" />
    </svg>
  )
}