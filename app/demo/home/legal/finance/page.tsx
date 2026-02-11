"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { DollarSign, Upload, Building2, TrendingUp } from "lucide-react"

export default function BillingFinancePage() {
  return (
    <SuitePageLayout
      title="Billing & Finance"
      subtitle="LEGAL SUITE"
      suite="legal"
      actions={
        <div className="flex gap-2">
          <Button variant="outline" className="border-blue-500/20 text-blue-500 hover:bg-blue-500/10">
            Budget Report
          </Button>
          <Button className="bg-blue-500 hover:bg-blue-600 text-white gap-2 font-bold shadow-lg shadow-blue-500/20">
            <Upload className="h-4 w-4" />
            Upload Invoice
          </Button>
        </div>
      }
    >
      <div className="grid grid-cols-12 gap-6 h-[calc(100vh-12rem)]">
        {/* Main Dashboard */}
        <div className="col-span-8 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 rounded-xl bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/20">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-8 w-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                  <DollarSign className="h-4 w-4 text-blue-400" />
                </div>
                <h3 className="font-bold text-blue-100">YTD Spend</h3>
              </div>
              <p className="text-3xl font-black text-white">$124,500</p>
              <div className="flex items-center gap-2 mt-2">
                <span className="text-xs text-emerald-400 bg-emerald-500/10 px-1.5 py-0.5 rounded border border-emerald-500/20">Within Budget</span>
                <span className="text-xs text-muted-foreground">Target: $200k</span>
              </div>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-br from-purple-500/10 to-transparent border border-purple-500/20">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-8 w-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <Building2 className="h-4 w-4 text-purple-400" />
                </div>
                <h3 className="font-bold text-purple-100">Pending Accruals</h3>
              </div>
              <p className="text-3xl font-black text-white">$12,450</p>
              <p className="text-sm text-purple-200/50 mt-1">3 Unpaid Invoices</p>
            </div>
          </div>

          <div className="rounded-xl bg-white/5 border border-white/10 overflow-hidden flex flex-col h-[400px]">
            <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
              <h3 className="font-bold">Recent Invoices</h3>
              <Button variant="ghost" size="sm" className="text-xs text-muted-foreground">Approve All</Button>
            </div>
            <div className="flex-1 p-2 space-y-1 overflow-auto">
              {[1, 2, 3, 4, 5].map((i) => (
                <div key={i} className="p-3 rounded-lg hover:bg-white/5 flex items-center justify-between group cursor-pointer transition-colors">
                  <div className="flex items-center gap-3">
                    <div className="h-10 w-10 rounded-lg bg-white/10 flex items-center justify-center font-bold text-xs text-muted-foreground">
                      LG
                    </div>
                    <div>
                      <p className="text-sm font-bold text-white">Latham & Watkins LLP</p>
                      <p className="text-xs text-muted-foreground">Inv #{202400 + i} • Series B Financing</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-mono text-white">$4,500.00</p>
                    <p className="text-[10px] text-yellow-500">Pending Approval</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Breakdown */}
        <div className="col-span-4 space-y-4">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 mb-4 text-muted-foreground">
              <TrendingUp className="h-4 w-4" />
              <h3 className="font-bold text-sm uppercase">Spend by Matter</h3>
            </div>
            <div className="space-y-4">
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Corporate / Financing</span>
                  <span className="font-mono text-white">$85k</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[65%] bg-blue-500" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>IP / Trademark</span>
                  <span className="font-mono text-white">$25k</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[25%] bg-purple-500" />
                </div>
              </div>
              <div className="space-y-1">
                <div className="flex justify-between text-xs">
                  <span>Commercial Contracts</span>
                  <span className="font-mono text-white">$14k</span>
                </div>
                <div className="h-1.5 bg-white/10 rounded-full overflow-hidden">
                  <div className="h-full w-[15%] bg-emerald-500" />
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/20">
            <h3 className="font-bold text-orange-400 mb-2 text-sm">Action Needed</h3>
            <p className="text-xs text-muted-foreground mb-4">Retainer replenishment required for Fenwick & West.</p>
            <Button size="sm" variant="outline" className="w-full border-orange-500/30 text-orange-400 hover:bg-orange-500/10">Manage Retainers</Button>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}