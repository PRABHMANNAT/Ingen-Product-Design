"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Plane, CheckCircle2, Calendar, Mail, Laptop } from "lucide-react"

export default function OnboardingRunwayPage() {
  return (
    <SuitePageLayout
      title="Onboarding Runway"
      subtitle="HR SUITE"
      suite="hr"
      actions={
        <div className="flex gap-2">
          <Button className="bg-orange-500 hover:bg-orange-600 text-white gap-2 font-bold shadow-lg shadow-orange-500/20">
            <Plane className="h-4 w-4" />
            New Hire Journey
          </Button>
        </div>
      }
    >
      <div className="grid grid-cols-12 gap-6">
        {/* Timeline / Runway Visualization */}
        <div className="col-span-8 space-y-6">
          <div className="p-6 rounded-xl bg-gradient-to-br from-white/5 to-transparent border border-white/10 relative overflow-hidden">
            <div className="absolute top-0 right-0 p-32 bg-orange-500/5 blur-3xl rounded-full" />
            <div className="flex items-center gap-4 relative z-10">
              <div className="h-16 w-16 rounded-full bg-white/10 flex items-center justify-center font-bold text-2xl">
                JP
              </div>
              <div>
                <h2 className="text-2xl font-black">Jake Paulson</h2>
                <p className="text-muted-foreground">Joining as Product Manager • Starts in 3 days</p>
              </div>
            </div>

            <div className="mt-8 relative">
              <div className="absolute top-1/2 left-0 right-0 h-1 bg-white/10 -translate-y-1/2 rounded-full" />
              <div className="relative z-10 flex justify-between">
                <div className="flex flex-col items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-emerald-500 flex items-center justify-center text-black shadow-lg shadow-emerald-500/20">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold text-emerald-400">Offer Signed</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-emerald-500 flex items-center justify-center text-black shadow-lg shadow-emerald-500/20">
                    <CheckCircle2 className="h-5 w-5" />
                  </div>
                  <span className="text-xs font-bold text-emerald-400">IT Setup</span>
                </div>
                <div className="flex flex-col items-center gap-2">
                  <div className="h-8 w-8 rounded-full bg-orange-500 flex items-center justify-center text-white ring-4 ring-black shadow-lg shadow-orange-500/20">
                    <Plane className="h-4 w-4" />
                  </div>
                  <span className="text-xs font-bold text-orange-400">Day 1 (Nov 15)</span>
                </div>
                <div className="flex flex-col items-center gap-2 opacity-50">
                  <div className="h-8 w-8 rounded-full bg-white/10 border border-white/10 flex items-center justify-center">
                    <Calendar className="h-4 w-4" />
                  </div>
                  <span className="text-xs text-muted-foreground">Week 1 Check-in</span>
                </div>
              </div>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-orange-500/20 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <Laptop className="h-5 w-5 text-blue-400" />
                <h3 className="font-bold">Device Provisioning</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-3 w-3 text-emerald-500" /> MacBook Pro M3 Max</li>
                <li className="flex items-center gap-2"><div className="h-3 w-3 rounded-full border border-white/20" /> Access to Github (Pending)</li>
                <li className="flex items-center gap-2"><div className="h-3 w-3 rounded-full border border-white/20" /> Access to Slack (Scheduled)</li>
              </ul>
            </div>

            <div className="p-4 rounded-xl bg-white/5 border border-white/10 hover:border-orange-500/20 transition-colors">
              <div className="flex items-center gap-3 mb-3">
                <Mail className="h-5 w-5 text-yellow-400" />
                <h3 className="font-bold">Communications</h3>
              </div>
              <ul className="space-y-2 text-sm text-gray-400">
                <li className="flex items-center gap-2"><CheckCircle2 className="h-3 w-3 text-emerald-500" /> Welcome Email Sent</li>
                <li className="flex items-center gap-2"><div className="h-3 w-3 rounded-full border border-white/20" /> Team Intro Post (Drafted)</li>
                <li className="flex items-center gap-2"><div className="h-3 w-3 rounded-full border border-white/20" /> Manager 1:1 Invite</li>
              </ul>
            </div>
          </div>
        </div>

        {/* Upcoming Hires List */}
        <div className="col-span-4 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex flex-col h-[calc(100vh-14rem)]">
          <div className="p-4 border-b border-white/10 bg-white/5">
            <h3 className="font-bold text-sm">Incoming Cohort</h3>
          </div>
          <div className="flex-1 p-2 space-y-1">
            <div className="p-3 rounded-lg bg-orange-500/10 border border-orange-500/20 cursor-pointer">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-sm">Jake Paulson</h4>
                <span className="text-[10px] bg-orange-500 text-white px-1.5 py-0.5 rounded">3d</span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">Product Manager</p>
            </div>
            <div className="p-3 rounded-lg hover:bg-white/5 cursor-pointer opacity-70 hover:opacity-100">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-sm">Liam Chen</h4>
                <span className="text-[10px] bg-white/10 text-muted-foreground px-1.5 py-0.5 rounded">2w</span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">Senior Backend Eng</p>
            </div>
            <div className="p-3 rounded-lg hover:bg-white/5 cursor-pointer opacity-70 hover:opacity-100">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-sm">Sarah Jones</h4>
                <span className="text-[10px] bg-white/10 text-muted-foreground px-1.5 py-0.5 rounded">2w</span>
              </div>
              <p className="text-xs text-muted-foreground mt-0.5">Brand Designer</p>
            </div>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}