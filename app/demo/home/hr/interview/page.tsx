"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Video, Mic, MessageSquare, PenTool, CheckSquare } from "lucide-react"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Textarea } from "@/components/ui/textarea"

export default function InterviewArenaPage() {
  return (
    <SuitePageLayout
      title="Interview Arena"
      subtitle="HR SUITE"
      suite="hr"
      actions={
        <div className="flex gap-2">
          <Button variant="outline" className="text-red-400 hover:text-red-300 hover:bg-red-500/10 border-red-500/20">
            End Session
          </Button>
          <Button className="bg-orange-500 hover:bg-orange-600 text-white gap-2 font-bold shadow-lg shadow-orange-500/20">
            <Video className="h-4 w-4" />
            Join Call
          </Button>
        </div>
      }
    >
      <div className="grid grid-cols-12 gap-6 h-[calc(100vh-12rem)]">
        {/* Main Stage / Video Feed Placeholder */}
        <div className="col-span-8 flex flex-col rounded-xl bg-black border border-white/10 overflow-hidden relative">
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="text-center space-y-4">
              <div className="h-20 w-20 rounded-full bg-white/10 mx-auto flex items-center justify-center">
                <span className="text-2xl font-black text-muted-foreground">JD</span>
              </div>
              <div>
                <h2 className="text-xl font-bold">John Doe</h2>
                <p className="text-muted-foreground">Connecting...</p>
              </div>
            </div>
          </div>

          {/* AI Copilot Overlay */}
          <div className="absolute bottom-6 left-6 right-6 bg-black/80 backdrop-blur-md rounded-xl p-4 border border-white/10 shadow-2xl">
            <div className="flex items-start gap-4">
              <div className="h-8 w-8 rounded-full bg-orange-500/20 flex items-center justify-center shrink-0">
                <div className="h-2 w-2 bg-orange-500 rounded-full animate-pulse" />
              </div>
              <div className="space-y-1">
                <p className="text-sm font-medium text-white">Suggested Question:</p>
                <p className="text-sm text-gray-400">"You mentioned experience with scalable systems. Can you elaborate on the most complex database migration you've handled?"</p>
              </div>
            </div>
          </div>
        </div>

        {/* Side Panel: Script & Notes */}
        <div className="col-span-4 flex flex-col gap-4">
          {/* Question Script */}
          <div className="flex-1 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex flex-col">
            <div className="p-3 border-b border-white/10 bg-white/5 font-bold text-sm flex items-center gap-2">
              <CheckSquare className="h-4 w-4" />
              Interview Script
            </div>
            <ScrollArea className="flex-1 p-3">
              <div className="space-y-4">
                <div className="flex items-start gap-3 opacity-50">
                  <div className="h-5 w-5 rounded border border-white/20 flex items-center justify-center">
                    <CheckSquare className="h-3 w-3" />
                  </div>
                  <p className="text-sm">Introduction & Role Overview</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-5 w-5 rounded border border-orange-500 bg-orange-500/20 text-orange-400 flex items-center justify-center font-bold text-xs ring-2 ring-orange-500/20">
                    2
                  </div>
                  <div className="space-y-1">
                    <p className="text-sm font-bold text-white">Technical Deep Dive</p>
                    <p className="text-xs text-muted-foreground">Focus on past projects and architectural decisions.</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-5 w-5 rounded border border-white/20 flex items-center justify-center text-xs text-muted-foreground">
                    3
                  </div>
                  <p className="text-sm text-muted-foreground">Cultural Fit Assessment</p>
                </div>
                <div className="flex items-start gap-3">
                  <div className="h-5 w-5 rounded border border-white/20 flex items-center justify-center text-xs text-muted-foreground">
                    4
                  </div>
                  <p className="text-sm text-muted-foreground">Candidate Questions</p>
                </div>
              </div>
            </ScrollArea>
          </div>

          {/* Note Taking */}
          <div className="h-1/2 rounded-xl bg-white/5 border border-white/10 overflow-hidden flex flex-col">
            <div className="p-3 border-b border-white/10 bg-white/5 font-bold text-sm flex items-center gap-2">
              <PenTool className="h-4 w-4" />
              Live Notes
            </div>
            <Textarea
              className="flex-1 bg-transparent border-0 resize-none focus-visible:ring-0 p-4 text-sm font-mono leading-relaxed"
              placeholder="- Strong communication...&#10;- Mentioned experience with Redis...&#10;- Good answer on failure modes..."
            />
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}