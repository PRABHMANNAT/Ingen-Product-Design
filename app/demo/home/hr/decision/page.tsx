"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { ThumbsUp, ThumbsDown, MessageSquare, AlertCircle } from "lucide-react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"

export default function DecisionBoardPage() {
  return (
    <SuitePageLayout
      title="Decision Board"
      subtitle="HR SUITE"
      suite="hr"
      actions={
        <div className="flex items-center text-sm text-muted-foreground gap-2">
          <span>Quorum: 3/4 Votes Cast</span>
        </div>
      }
    >
      <div className="max-w-4xl mx-auto space-y-8">
        {/* Candidate Header */}
        <div className="flex items-center gap-6 p-6 rounded-2xl bg-gradient-to-r from-white/5 to-transparent border border-white/10">
          <Avatar className="h-24 w-24 rounded-2xl border-2 border-white/10">
            <AvatarImage src="/avatars/01.png" />
            <AvatarFallback className="text-2xl font-black bg-orange-500/20 text-orange-400">SM</AvatarFallback>
          </Avatar>
          <div className="flex-1">
            <h2 className="text-3xl font-black tracking-tight">Sarah Miller</h2>
            <p className="text-lg text-muted-foreground">Candidate for Senior Frontend Engineer</p>
            <div className="flex gap-2 mt-3">
              <span className="px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-black uppercase">
                Strong Hire Recommended
              </span>
              <span className="px-2 py-0.5 rounded bg-white/5 text-muted-foreground border border-white/10 text-xs font-bold uppercase">
                L5 Senior
              </span>
            </div>
          </div>
          <div className="flex flex-col gap-2">
            <Button className="w-32 bg-emerald-500 hover:bg-emerald-600 text-white font-bold">Offer</Button>
            <Button variant="outline" className="w-32 border-red-500/20 text-red-500 hover:bg-red-500/10 hover:text-red-400">Reject</Button>
          </div>
        </div>

        {/* Feedback Grid */}
        <div className="grid gap-4">
          <h3 className="text-lg font-bold px-1">Committee Feedback</h3>

          {/* Feedback Card 1 */}
          <div className="rounded-xl bg-white/5 border border-white/10 p-5 flex gap-5">
            <div className="flex flex-col items-center gap-2 min-w-[80px]">
              <Avatar>
                <AvatarFallback>JD</AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-center">
                <span className="text-xs font-bold">John Doe</span>
                <span className="text-[10px] text-muted-foreground">Eng Lead</span>
              </div>
            </div>
            <div className="w-px bg-white/10" />
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400">
                <ThumbsUp className="h-5 w-5 fill-current" />
                <span className="font-black text-sm uppercase tracking-wide">Strong Hire</span>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">
                Sarah is a fantastic engineer. She nailed the architecture design for the notification system and showed great depth in React performance patterns. Would love to have her on the team.
              </p>
              <div className="flex gap-4 pt-1">
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">Technical</span>
                  <div className="h-1.5 w-24 bg-emerald-500/20 rounded-full overflow-hidden">
                    <div className="h-full w-[90%] bg-emerald-500" />
                  </div>
                </div>
                <div className="space-y-1">
                  <span className="text-[10px] uppercase font-bold text-muted-foreground">Culture</span>
                  <div className="h-1.5 w-24 bg-emerald-500/20 rounded-full overflow-hidden">
                    <div className="h-full w-[95%] bg-emerald-500" />
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Feedback Card 2 */}
          <div className="rounded-xl bg-white/5 border border-white/10 p-5 flex gap-5">
            <div className="flex flex-col items-center gap-2 min-w-[80px]">
              <Avatar>
                <AvatarFallback>AL</AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-center">
                <span className="text-xs font-bold">Ana Lee</span>
                <span className="text-[10px] text-muted-foreground">PM</span>
              </div>
            </div>
            <div className="w-px bg-white/10" />
            <div className="flex-1 space-y-3">
              <div className="flex items-center gap-2 text-emerald-400">
                <ThumbsUp className="h-5 w-5" />
                <span className="font-black text-sm uppercase tracking-wide">Hire</span>
              </div>
              <p className="text-sm text-gray-300 leading-relaxed">
                Good product sense. She asked the right questions about user needs before diving into code.
              </p>
            </div>
          </div>

          {/* Feedback Card 3 */}
          <div className="rounded-xl bg-white/5 border border-white/10 p-5 flex gap-5 opacity-75">
            <div className="flex flex-col items-center gap-2 min-w-[80px]">
              <Avatar className="grayscale opacity-50">
                <AvatarFallback>MR</AvatarFallback>
              </Avatar>
              <div className="flex flex-col items-center">
                <span className="text-xs font-bold text-muted-foreground">Mike Ross</span>
                <span className="text-[10px] text-muted-foreground">VP Eng</span>
              </div>
            </div>
            <div className="w-px bg-white/10" />
            <div className="flex-1 flex items-center text-muted-foreground italic text-sm">
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4" />
                Feedback pending (Interview scheduled for tomorrow)
              </div>
            </div>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}