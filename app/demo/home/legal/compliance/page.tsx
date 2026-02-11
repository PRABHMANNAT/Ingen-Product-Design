"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Shield, CheckCircle2, AlertTriangle, AlertOctagon } from "lucide-react"

export default function ComplianceRadarPage() {
  return (
    <SuitePageLayout
      title="Compliance Radar"
      subtitle="LEGAL SUITE"
      suite="legal"
      actions={
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 font-bold text-sm">
          <Shield className="h-4 w-4" />
          System Healthy
        </div>
      }
    >
      <div className="grid grid-cols-3 gap-6">
        {/* Framework Card: SOC2 */}
        <div className="rounded-xl bg-white/5 border border-white/10 flex flex-col hover:border-blue-500/50 transition-colors">
          <div className="p-6 border-b border-white/10">
            <div className="flex justify-between items-start mb-4">
              <div className="h-12 w-12 rounded-lg bg-blue-500/20 flex items-center justify-center font-black text-blue-400">
                SOC2
              </div>
              <span className="text-xs font-mono bg-white/10 px-2 py-0.5 rounded text-muted-foreground">Type II</span>
            </div>
            <h3 className="text-xl font-bold mb-1">SOC 2 Compliance</h3>
            <p className="text-sm text-muted-foreground">Security, Availability & Confidentiality</p>
          </div>
          <div className="p-6 space-y-4 flex-1">
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-gray-300">Readiness Score</span>
                <span className="font-bold text-emerald-400">85%</span>
              </div>
              <div className="h-2 bg-black/40 rounded-full overflow-hidden">
                <div className="h-full w-[85%] bg-emerald-500" />
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span>Access Controls Reviewed</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span>Penetration Test Complete</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-200">
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
                <span>Vendor Risk Assessment</span>
              </div>
            </div>
          </div>
          <div className="p-4 bg-white/5 mt-auto">
            <Button variant="ghost" className="w-full text-xs h-8 hover:bg-white/10 hover:text-blue-400">View Controls</Button>
          </div>
        </div>

        {/* Framework Card: GDPR */}
        <div className="rounded-xl bg-white/5 border border-white/10 flex flex-col hover:border-blue-500/50 transition-colors">
          <div className="p-6 border-b border-white/10">
            <div className="flex justify-between items-start mb-4">
              <div className="h-12 w-12 rounded-lg bg-blue-500/20 flex items-center justify-center font-black text-blue-400">
                GDPR
              </div>
              <span className="text-xs font-mono bg-white/10 px-2 py-0.5 rounded text-muted-foreground">EU</span>
            </div>
            <h3 className="text-xl font-bold mb-1">GDPR / CCPA</h3>
            <p className="text-sm text-muted-foreground">Data Privacy & Protection</p>
          </div>
          <div className="p-6 space-y-4 flex-1">
            <div className="space-y-1">
              <div className="flex justify-between text-sm">
                <span className="font-medium text-gray-300">Readiness Score</span>
                <span className="font-bold text-yellow-400">62%</span>
              </div>
              <div className="h-2 bg-black/40 rounded-full overflow-hidden">
                <div className="h-full w-[62%] bg-yellow-500" />
              </div>
            </div>

            <div className="space-y-2 pt-2">
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <CheckCircle2 className="h-4 w-4 text-emerald-500" />
                <span>Privacy Policy Updated</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-200">
                <AlertTriangle className="h-4 w-4 text-yellow-500" />
                <span>Cookie Consent Banner</span>
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-200">
                <AlertOctagon className="h-4 w-4 text-red-500" />
                <span>Data Deletion Pipeline</span>
              </div>
            </div>
          </div>
          <div className="p-4 bg-white/5 mt-auto">
            <Button variant="ghost" className="w-full text-xs h-8 hover:bg-white/10 hover:text-blue-400">View Controls</Button>
          </div>
        </div>

        {/* Framework Card: ISO */}
        <div className="rounded-xl bg-white/5 border border-white/10 flex flex-col hover:border-blue-500/50 transition-colors opacity-75">
          <div className="p-6 border-b border-white/10">
            <div className="flex justify-between items-start mb-4">
              <div className="h-12 w-12 rounded-lg bg-gray-500/20 flex items-center justify-center font-black text-gray-400">
                ISO
              </div>
              <span className="text-xs font-mono bg-white/10 px-2 py-0.5 rounded text-muted-foreground">27001</span>
            </div>
            <h3 className="text-xl font-bold mb-1">ISO 27001</h3>
            <p className="text-sm text-muted-foreground">Information Security Management</p>
          </div>
          <div className="p-6 flex items-center justify-center flex-1 text-center">
            <div className="space-y-4">
              <p className="text-sm text-muted-foreground">Assessment not started.</p>
              <Button variant="outline" className="border-white/10 hover:bg-white/5">Start Assessment</Button>
            </div>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}