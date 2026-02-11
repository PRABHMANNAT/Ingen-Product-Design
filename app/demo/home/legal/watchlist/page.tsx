"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Eye, AlertTriangle, TrendingUp, Gavel, Newspaper } from "lucide-react"

export default function WatchlistPage() {
  return (
    <SuitePageLayout
      title="The Watchlist"
      subtitle="LEGAL SUITE"
      suite="legal"
      actions={
        <div className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-red-500/10 text-red-400 border border-red-500/20 font-bold text-sm">
          <AlertTriangle className="h-4 w-4" />
          3 Critical Updates
        </div>
      }
    >
      <div className="max-w-4xl mx-auto space-y-8">
        <div className="text-center space-y-2 py-4">
          <h2 className="text-2xl font-black tracking-tight">Regulatory Intelligence v2.0</h2>
          <p className="text-muted-foreground">AI-curated updates relevant to your industry, jurisdiction, and risk profile.</p>
        </div>

        <div className="space-y-4">
          {/* High Priority Alert */}
          <div className="p-1 rounded-2xl bg-gradient-to-r from-red-500 to-orange-500">
            <div className="rounded-xl bg-black p-5 flex gap-4 items-start">
              <div className="h-12 w-12 rounded-xl bg-red-500/20 flex-shrink-0 flex items-center justify-center border border-red-500/30">
                <AlertTriangle className="h-6 w-6 text-red-500" />
              </div>
              <div className="flex-1 space-y-2">
                <div className="flex justify-between items-start">
                  <h3 className="text-lg font-bold text-white">EU AI Act Approved</h3>
                  <span className="text-[10px] font-bold uppercase tracking-wider text-red-400 border border-red-500/30 px-2 py-0.5 rounded">Compliance Risk: High</span>
                </div>
                <p className="text-gray-400 text-sm leading-relaxed">
                  The European Parliament has formally adopted the AI Act. This regulation categorizes AI systems by risk. As a provider of Generative AI models, Acme Corp will likely fall under "Specific Transparency Obligations".
                </p>
                <div className="flex gap-4 pt-2">
                  <Button size="sm" className="bg-white text-black hover:bg-gray-200 text-xs h-8">Generate Impact Report</Button>
                  <Button size="sm" variant="ghost" className="text-gray-400 hover:text-white text-xs h-8">Dismiss</Button>
                </div>
              </div>
            </div>
          </div>

          {/* Medium Priority */}
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 flex gap-4">
            <div className="h-12 w-12 rounded-xl bg-blue-500/20 flex-shrink-0 flex items-center justify-center border border-blue-500/30">
              <Gavel className="h-6 w-6 text-blue-400" />
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold text-white">Department of Labor: New Worker Rules</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider text-yellow-400 border border-yellow-500/30 px-2 py-0.5 rounded">Employment Risk: Medium</span>
              </div>
              <p className="text-gray-400 text-sm leading-relaxed">
                Proposed ruling makes it harder to classify workers as independent contractors. Review contractor agreements in CA, NY, and TX.
              </p>
              <div className="flex gap-4 pt-2">
                <Button size="sm" variant="outline" className="border-white/10 hover:bg-white/5 text-xs h-8">Review Agreements</Button>
              </div>
            </div>
          </div>

          {/* Low Priority / Industry News */}
          <div className="p-5 rounded-2xl bg-white/5 border border-white/10 flex gap-4 opacity-75 hover:opacity-100 transition-opacity">
            <div className="h-12 w-12 rounded-xl bg-white/10 flex-shrink-0 flex items-center justify-center border border-white/10">
              <TrendingUp className="h-6 w-6 text-gray-400" />
            </div>
            <div className="flex-1 space-y-2">
              <div className="flex justify-between items-start">
                <h3 className="text-lg font-bold text-gray-200">Competitor Litigation: TechCorp v. StartupX</h3>
                <span className="text-[10px] font-bold uppercase tracking-wider text-gray-400 border border-white/10 px-2 py-0.5 rounded">Industry Monitor</span>
              </div>
              <p className="text-gray-500 text-sm leading-relaxed">
                Patent infringement lawsuit filed regarding "predictive text UI". Relevant prior art for our pending patent applications.
              </p>
            </div>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}