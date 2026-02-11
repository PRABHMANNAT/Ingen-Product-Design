"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { DollarSign, Umbrella, TrendingDown, Bell } from "lucide-react"

export default function PayrollBenefitsPage() {
  return (
    <SuitePageLayout
      title="Payroll & Benefits"
      subtitle="HR SUITE"
      suite="hr"
      actions={
        <div className="flex gap-2">
          <Button variant="outline" className="border-orange-500/20 text-orange-500 hover:bg-orange-500/10">
            Run Off-Cycle
          </Button>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white font-bold shadow-lg shadow-orange-500/20">
            Approve Payroll ($420k)
          </Button>
        </div>
      }
    >
      <div className="grid grid-cols-12 gap-6 h-[calc(100vh-12rem)]">
        {/* Main Dashboard */}
        <div className="col-span-8 space-y-6">
          <div className="grid grid-cols-2 gap-4">
            <div className="p-6 rounded-xl bg-gradient-to-br from-emerald-500/10 to-transparent border border-emerald-500/20">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-8 w-8 rounded-full bg-emerald-500/20 flex items-center justify-center">
                  <DollarSign className="h-4 w-4 text-emerald-400" />
                </div>
                <h3 className="font-bold text-emerald-100">Next Payroll</h3>
              </div>
              <p className="text-3xl font-black text-white">$420,532.00</p>
              <p className="text-sm text-emerald-200/50 mt-1">Due in 3 days • 45 Employees</p>
            </div>

            <div className="p-6 rounded-xl bg-gradient-to-br from-blue-500/10 to-transparent border border-blue-500/20">
              <div className="flex items-center gap-3 mb-2">
                <div className="h-8 w-8 rounded-full bg-blue-500/20 flex items-center justify-center">
                  <Umbrella className="h-4 w-4 text-blue-400" />
                </div>
                <h3 className="font-bold text-blue-100">Benefits Cost</h3>
              </div>
              <p className="text-3xl font-black text-white">$12,450.00</p>
              <p className="text-sm text-blue-200/50 mt-1">Monthly Premium • Health & Dental</p>
            </div>
          </div>

          <div className="rounded-xl bg-white/5 border border-white/10 overflow-hidden">
            <div className="p-4 border-b border-white/10 bg-white/5 flex justify-between items-center">
              <h3 className="font-bold">Pay Run History</h3>
              <Button variant="ghost" size="sm" className="text-xs">Export CSV</Button>
            </div>
            <div className="p-2 space-y-1">
              {[1, 2, 3].map((i) => (
                <div key={i} className="p-3 rounded-lg hover:bg-white/5 flex items-center justify-between group">
                  <div className="flex items-center gap-3">
                    <div className="h-2 w-2 rounded-full bg-emerald-500" />
                    <div>
                      <p className="text-sm font-bold text-white">Oct 31, 2026</p>
                      <p className="text-xs text-muted-foreground">Regular Run</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-sm font-mono text-white">$415,201.23</p>
                    <p className="text-xs text-muted-foreground">Paid</p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sidebar Alerts */}
        <div className="col-span-4 space-y-4">
          <div className="p-4 rounded-xl bg-orange-500/10 border border-orange-500/20">
            <div className="flex items-center gap-2 mb-2 text-orange-400">
              <Bell className="h-4 w-4" />
              <h3 className="font-bold text-sm uppercase">Action Items</h3>
            </div>
            <div className="space-y-3">
              <div className="p-3 rounded-lg bg-black/20 border border-white/5 flex gap-3 items-start">
                <div className="h-2 w-2 rounded-full bg-red-500 mt-1.5" />
                <div className="flex-1">
                  <p className="text-sm font-bold">Tax Form Update</p>
                  <p className="text-xs text-muted-foreground">Verify new state tax registration for CO remote hire.</p>
                  <Button size="sm" variant="outline" className="h-6 text-xs mt-2 border-orange-500/30 text-orange-400">Review</Button>
                </div>
              </div>
              <div className="p-3 rounded-lg bg-black/20 border border-white/5 flex gap-3 items-start">
                <div className="h-2 w-2 rounded-full bg-yellow-500 mt-1.5" />
                <div className="flex-1">
                  <p className="text-sm font-bold">401k Enrollment</p>
                  <p className="text-xs text-muted-foreground">2 employees eligible next month.</p>
                </div>
              </div>
            </div>
          </div>

          <div className="p-4 rounded-xl bg-white/5 border border-white/10">
            <div className="flex items-center gap-2 mb-2 text-muted-foreground">
              <TrendingDown className="h-4 w-4" />
              <h3 className="font-bold text-sm uppercase">Deductions</h3>
            </div>
            <div className="space-y-2 text-sm text-gray-400">
              <div className="flex justify-between">
                <span>Federal Tax</span>
                <span className="font-mono text-white">$82,401</span>
              </div>
              <div className="flex justify-between">
                <span>Social Security</span>
                <span className="font-mono text-white">$21,040</span>
              </div>
              <div className="flex justify-between">
                <span>Medicare</span>
                <span className="font-mono text-white">$5,120</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}