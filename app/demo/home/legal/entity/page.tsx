"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Building2, Globe, FileText, PieChart } from "lucide-react"

export default function EntityRegistrationsPage() {
  return (
    <SuitePageLayout
      title="Entity & Registrations"
      subtitle="LEGAL SUITE"
      suite="legal"
      actions={
        <div className="flex gap-2">
          <Button variant="outline" className="border-blue-500/20 text-blue-500 hover:bg-blue-500/10">
            Create Subsidiary
          </Button>
          <Button className="bg-blue-500 hover:bg-blue-600 text-white gap-2 font-bold shadow-lg shadow-blue-500/20">
            <PieChart className="h-4 w-4" />
            Manage Cap Table
          </Button>
        </div>
      }
    >
      <div className="grid grid-cols-12 gap-6">
        {/* Entity Map */}
        <div className="col-span-8 space-y-6">
          <div className="p-6 rounded-xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 min-h-[400px] flex items-center justify-center relative overflow-hidden">
            <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
            {/* Mock Visual Map */}
            <div className="relative z-10 flex flex-col items-center gap-8">
              <div className="flex flex-col items-center gap-2">
                <div className="h-20 w-20 rounded-2xl bg-blue-500 flex items-center justify-center text-white shadow-2xl shadow-blue-500/30 ring-4 ring-black">
                  <Building2 className="h-8 w-8" />
                </div>
                <div className="text-center">
                  <h3 className="font-bold text-lg">Acme Corp, Inc.</h3>
                  <p className="text-sm text-muted-foreground">Delaware C-Corp • HQ</p>
                </div>
              </div>

              <div className="w-[1px] h-12 bg-white/20" />

              <div className="flex gap-16">
                <div className="flex flex-col items-center gap-2">
                  <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/10 hover:border-blue-500/50 transition-colors cursor-pointer">
                    <Globe className="h-5 w-5 text-blue-400" />
                  </div>
                  <div className="text-center">
                    <h3 className="font-bold text-sm">Acme UK Ltd.</h3>
                    <p className="text-xs text-muted-foreground">London • Sub</p>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="h-12 w-12 rounded-xl bg-white/10 flex items-center justify-center border border-white/10 hover:border-blue-500/50 transition-colors cursor-pointer">
                    <Globe className="h-5 w-5 text-blue-400" />
                  </div>
                  <div className="text-center">
                    <h3 className="font-bold text-sm">Acme SG Pte.</h3>
                    <p className="text-xs text-muted-foreground">Singapore • Sub</p>
                  </div>
                </div>
                <div className="flex flex-col items-center gap-2 opacity-50">
                  <div className="h-12 w-12 rounded-xl border border-dashed border-white/20 flex items-center justify-center">
                    <Building2 className="h-5 w-5" />
                  </div>
                  <div className="text-center">
                    <h3 className="font-bold text-sm">New Entity</h3>
                    <p className="text-xs text-muted-foreground">Formation Pending</p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Cap Table Summary */}
          <div className="grid grid-cols-3 gap-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <h3 className="text-xs font-bold text-muted-foreground uppercase mb-2">Total Shares</h3>
              <p className="text-2xl font-black">10,000,000</p>
              <p className="text-xs text-muted-foreground">Authorized</p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <h3 className="text-xs font-bold text-muted-foreground uppercase mb-2">Last Valuation</h3>
              <p className="text-2xl font-black">$45M</p>
              <p className="text-xs text-emerald-400">Post-Money (Series A)</p>
            </div>
            <div className="p-4 rounded-xl bg-white/5 border border-white/10">
              <h3 className="text-xs font-bold text-muted-foreground uppercase mb-2">Option Pool</h3>
              <p className="text-2xl font-black">12.5%</p>
              <p className="text-xs text-muted-foreground">Available</p>
            </div>
          </div>
        </div>

        {/* Filings List */}
        <div className="col-span-4 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex flex-col h-[calc(100vh-14rem)]">
          <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
            <h3 className="font-bold text-sm">Filings & Docs</h3>
            <Button variant="ghost" size="sm" className="h-8 w-8 p-0"><FileText className="h-4 w-4" /></Button>
          </div>
          <div className="flex-1 p-2 space-y-1 overflow-auto">
            <div className="p-3 rounded-lg hover:bg-white/5 cursor-pointer group">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-200">DE Franchise Tax</h4>
                    <p className="text-xs text-muted-foreground">Due Mar 1, 2026</p>
                  </div>
                </div>
                <span className="text-[10px] bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 px-1.5 py-0.5 rounded">Paid</span>
              </div>
            </div>

            <div className="p-3 rounded-lg hover:bg-white/5 cursor-pointer group">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-200">Annual Report (UK)</h4>
                    <p className="text-xs text-muted-foreground">Due Apr 15, 2026</p>
                  </div>
                </div>
                <span className="text-[10px] bg-yellow-500/10 text-yellow-400 border border-yellow-500/20 px-1.5 py-0.5 rounded">Upcoming</span>
              </div>
            </div>

            <div className="p-3 rounded-lg hover:bg-white/5 cursor-pointer group">
              <div className="flex justify-between items-start">
                <div className="flex items-center gap-3">
                  <div className="h-8 w-8 rounded bg-blue-500/10 flex items-center justify-center text-blue-400">
                    <FileText className="h-4 w-4" />
                  </div>
                  <div>
                    <h4 className="font-bold text-sm text-gray-200">Cert of Incorporation</h4>
                    <p className="text-xs text-muted-foreground">Filed Jan 12, 2024</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}