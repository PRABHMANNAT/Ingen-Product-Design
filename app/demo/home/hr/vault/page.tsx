"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Upload, Folder, FileText, Lock, Search } from "lucide-react"
import { Input } from "@/components/ui/input"

export default function HRVaultPage() {
  return (
    <SuitePageLayout
      title="HR Vault"
      subtitle="HR SUITE"
      suite="hr"
      actions={
        <Button className="bg-orange-500 hover:bg-orange-600 text-white gap-2 font-bold shadow-lg shadow-orange-500/20">
          <Upload className="h-4 w-4" />
          Upload Document
        </Button>
      }
    >
      <div className="space-y-6">
        {/* Search & Filter */}
        <div className="flex gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input placeholder="Search employee records, contracts, policies..." className="pl-9 bg-white/5 border-white/10" />
          </div>
        </div>

        {/* Folders */}
        <div className="grid grid-cols-4 gap-4">
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 cursor-pointer transition-colors group">
            <div className="flex items-start justify-between mb-4">
              <Folder className="h-8 w-8 text-orange-400 fill-orange-500/20" />
              <span className="text-[10px] text-muted-foreground">12 items</span>
            </div>
            <h3 className="font-bold text-sm group-hover:text-orange-400 transition-colors">Employee Contracts</h3>
            <p className="text-xs text-muted-foreground">Active full-time agreements</p>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 cursor-pointer transition-colors group">
            <div className="flex items-start justify-between mb-4">
              <Folder className="h-8 w-8 text-orange-400 fill-orange-500/20" />
              <span className="text-[10px] text-muted-foreground">8 items</span>
            </div>
            <h3 className="font-bold text-sm group-hover:text-orange-400 transition-colors">Policies & Handbooks</h3>
            <p className="text-xs text-muted-foreground">Current year guidelines</p>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 cursor-pointer transition-colors group">
            <div className="flex items-start justify-between mb-4">
              <div className="relative">
                <Folder className="h-8 w-8 text-orange-400 fill-orange-500/20" />
                <Lock className="h-3 w-3 absolute -bottom-1 -right-1 text-white bg-black rounded-full p-0.5" />
              </div>
              <span className="text-[10px] text-muted-foreground">4 items</span>
            </div>
            <h3 className="font-bold text-sm group-hover:text-orange-400 transition-colors">Termination Records</h3>
            <p className="text-xs text-muted-foreground">Restricted access</p>
          </div>
          <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:bg-white/10 cursor-pointer transition-colors group">
            <div className="flex items-start justify-between mb-4">
              <Folder className="h-8 w-8 text-orange-400 fill-orange-500/20" />
              <span className="text-[10px] text-muted-foreground">24 items</span>
            </div>
            <h3 className="font-bold text-sm group-hover:text-orange-400 transition-colors">Visa & Immigration</h3>
            <p className="text-xs text-muted-foreground">H1B and sponsorship docs</p>
          </div>
        </div>

        {/* Recent Files */}
        <div className="rounded-xl bg-white/5 border border-white/10 overflow-hidden">
          <div className="p-4 border-b border-white/10 bg-white/5">
            <h3 className="font-bold text-sm">Recent Documents</h3>
          </div>
          <div className="divide-y divide-white/5">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="p-4 flex items-center justify-between hover:bg-white/5 transition-colors cursor-pointer group">
                <div className="flex items-center gap-4">
                  <div className="h-10 w-10 rounded-lg bg-red-500/10 flex items-center justify-center text-red-500">
                    <FileText className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-sm font-bold group-hover:text-orange-400 transition-colors">Offer_Letter_J_Smith_Final.pdf</p>
                    <p className="text-xs text-muted-foreground">Added by Sarah • 2 hours ago</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <span className="text-xs text-muted-foreground text-right">245 KB</span>
                  <Button size="icon" variant="ghost" className="h-8 w-8 text-muted-foreground hover:text-white"><Lock className="h-4 w-4" /></Button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}