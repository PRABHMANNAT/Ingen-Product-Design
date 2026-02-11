"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Book, Search, Plus, Users, RotateCw } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function PolicyMachinePage() {
  return (
    <SuitePageLayout
      title="Policy Machine"
      subtitle="LEGAL SUITE"
      suite="legal"
      actions={
        <div className="flex gap-2">
          <Button variant="outline" className="border-blue-500/20 text-blue-500 hover:bg-blue-500/10">
            <RotateCw className="h-3 w-3 mr-2" />
            Sync Updates
          </Button>
          <Button className="bg-blue-500 hover:bg-blue-600 text-white gap-2 font-bold shadow-lg shadow-blue-500/20">
            <Plus className="h-4 w-4" />
            New Policy
          </Button>
        </div>
      }
    >
      <div className="grid grid-cols-12 gap-6 h-[calc(100vh-12rem)]">
        {/* Sidebar: Navigation */}
        <div className="col-span-3 flex flex-col gap-2">
          <div className="relative mb-2">
            <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-muted-foreground" />
            <Input placeholder="Search policies..." className="pl-8 h-9 text-xs bg-white/5 border-white/10" />
          </div>

          <div className="space-y-1">
            <Button variant="ghost" className="w-full justify-start text-sm bg-blue-500/10 text-blue-400 font-bold">All Policies (12)</Button>
            <Button variant="ghost" className="w-full justify-start text-sm text-muted-foreground hover:text-white hover:bg-white/5">Employee Handbook</Button>
            <Button variant="ghost" className="w-full justify-start text-sm text-muted-foreground hover:text-white hover:bg-white/5">InfoSec</Button>
            <Button variant="ghost" className="w-full justify-start text-sm text-muted-foreground hover:text-white hover:bg-white/5">Privacy & GDPR</Button>
            <Button variant="ghost" className="w-full justify-start text-sm text-muted-foreground hover:text-white hover:bg-white/5">Code of Conduct</Button>
          </div>

          <div className="mt-auto p-4 rounded-xl bg-white/5 border border-white/10">
            <h4 className="font-bold text-xs text-muted-foreground uppercase mb-2">Acknowledgment Stats</h4>
            <div className="flex items-end gap-2">
              <span className="text-2xl font-black">94%</span>
              <span className="text-xs text-emerald-400 mb-1">Signed</span>
            </div>
            <div className="h-1.5 w-full bg-white/10 rounded-full mt-2 overflow-hidden">
              <div className="h-full w-[94%] bg-emerald-500" />
            </div>
          </div>
        </div>

        {/* Main Content: Policy Grid */}
        <div className="col-span-9 space-y-6">
          <div className="grid grid-cols-3 gap-4">
            {/* Policy Card 1 */}
            <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all cursor-pointer group">
              <div className="flex justify-between items-start mb-4">
                <div className="h-10 w-10 rounded-lg bg-blue-500/20 flex items-center justify-center text-blue-400">
                  <Book className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-mono text-muted-foreground">v2.1</span>
              </div>
              <h3 className="font-bold text-lg group-hover:text-blue-400 transition-colors">Remote Work Policy</h3>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">Guidelines for home office stipends, working hours, and security requirements.</p>
              <div className="flex items-center gap-4 mt-6 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5"><Users className="h-3 w-3" /> All Employees</span>
                <span>Updated 2d ago</span>
              </div>
            </div>

            {/* Policy Card 2 */}
            <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all cursor-pointer group">
              <div className="flex justify-between items-start mb-4">
                <div className="h-10 w-10 rounded-lg bg-emerald-500/20 flex items-center justify-center text-emerald-400">
                  <Book className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-mono text-muted-foreground">v4.0</span>
              </div>
              <h3 className="font-bold text-lg group-hover:text-emerald-400 transition-colors">Generative AI Usage</h3>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">Acceptable use policy for LLMs, Copilot tools, and proprietary data handling.</p>
              <div className="flex items-center gap-4 mt-6 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5"><Users className="h-3 w-3" /> Engineering</span>
                <span>Updated 5d ago</span>
              </div>
            </div>

            {/* Policy Card 3 */}
            <div className="p-5 rounded-xl bg-white/5 border border-white/10 hover:border-blue-500/30 transition-all cursor-pointer group">
              <div className="flex justify-between items-start mb-4">
                <div className="h-10 w-10 rounded-lg bg-purple-500/20 flex items-center justify-center text-purple-400">
                  <Book className="h-5 w-5" />
                </div>
                <span className="text-[10px] font-mono text-muted-foreground">v1.2</span>
              </div>
              <h3 className="font-bold text-lg group-hover:text-purple-400 transition-colors">Travel & Expense</h3>
              <p className="text-sm text-muted-foreground mt-1 line-clamp-2">Reimbursement limits for flights, hotels, and client meals.</p>
              <div className="flex items-center gap-4 mt-6 text-xs text-muted-foreground">
                <span className="flex items-center gap-1.5"><Users className="h-3 w-3" /> Sales</span>
                <span>Updated 1mo ago</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border border-dashed border-white/10 p-8 flex flex-col items-center justify-center text-center space-y-4">
            <p className="text-muted-foreground">Looking for older versions?</p>
            <Button variant="outline" className="border-white/10 hover:bg-white/5">Browse Archive</Button>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}