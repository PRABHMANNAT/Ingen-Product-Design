"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Star, BarChart3, Code, MessageSquare, Brain } from "lucide-react"
import { Progress } from "@/components/ui/progress"

export default function ForgeEvaluationPage() {
  return (
    <SuitePageLayout
      title="Forge Evaluation"
      subtitle="HR SUITE"
      suite="hr"
      actions={
        <Button className="bg-orange-500 hover:bg-orange-600 text-white gap-2 font-bold shadow-lg shadow-orange-500/20">
          <Brain className="h-4 w-4" />
          Configure Assessment
        </Button>
      }
    >
      <div className="grid grid-cols-3 gap-6">
        {/* Assessment Card 1 */}
        <div className="rounded-xl bg-white/5 border border-white/10 p-5 space-y-4 hover:border-orange-500/30 transition-colors group">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-lg">
                SM
              </div>
              <div>
                <h3 className="font-bold text-base">Sarah Miller</h3>
                <p className="text-xs text-muted-foreground">Frontend Engineer • Result: Strong Hire</p>
              </div>
            </div>
            <div className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-black">
              92%
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="flex items-center gap-1.5 text-muted-foreground"><Code className="h-3 w-3" /> React Optimization</span>
                <span className="font-mono">98/100</span>
              </div>
              <Progress value={98} className="h-1.5 bg-white/10" indicatorClassName="bg-emerald-500" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="flex items-center gap-1.5 text-muted-foreground"><Brain className="h-3 w-3" /> System Design</span>
                <span className="font-mono">85/100</span>
              </div>
              <Progress value={85} className="h-1.5 bg-white/10" indicatorClassName="bg-emerald-500" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="flex items-center gap-1.5 text-muted-foreground"><MessageSquare className="h-3 w-3" /> Communication</span>
                <span className="font-mono">92/100</span>
              </div>
              <Progress value={92} className="h-1.5 bg-white/10" indicatorClassName="bg-emerald-500" />
            </div>
          </div>

          <div className="pt-3 border-t border-white/10">
            <p className="text-xs text-muted-foreground italic line-clamp-2">
              "Sarah demonstrated exceptional understanding of rendering lifecycles. Her solution for the debounce challenge was elegant."
            </p>
          </div>

          <Button variant="ghost" className="w-full text-xs h-8 hover:bg-white/5 group-hover:text-orange-400">
            View Full Report
          </Button>
        </div>

        {/* Assessment Card 2 */}
        <div className="rounded-xl bg-white/5 border border-white/10 p-5 space-y-4 hover:border-orange-500/30 transition-colors group">
          <div className="flex items-start justify-between">
            <div className="flex items-center gap-3">
              <div className="h-10 w-10 rounded-full bg-white/10 flex items-center justify-center font-bold text-lg">
                DC
              </div>
              <div>
                <h3 className="font-bold text-base">David Chen</h3>
                <p className="text-xs text-muted-foreground">Product Designer • Result: Hire</p>
              </div>
            </div>
            <div className="px-2 py-1 rounded bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-xs font-black">
              85%
            </div>
          </div>

          <div className="space-y-3 pt-2">
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="flex items-center gap-1.5 text-muted-foreground"><Star className="h-3 w-3" /> Visual Craft</span>
                <span className="font-mono">90/100</span>
              </div>
              <Progress value={90} className="h-1.5 bg-white/10" indicatorClassName="bg-emerald-500" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="flex items-center gap-1.5 text-muted-foreground"><Brain className="h-3 w-3" /> UX Logic</span>
                <span className="font-mono">75/100</span>
              </div>
              <Progress value={75} className="h-1.5 bg-white/10" indicatorClassName="bg-yellow-500" />
            </div>
            <div className="space-y-1">
              <div className="flex justify-between text-xs">
                <span className="flex items-center gap-1.5 text-muted-foreground"><MessageSquare className="h-3 w-3" /> Collaboration</span>
                <span className="font-mono">88/100</span>
              </div>
              <Progress value={88} className="h-1.5 bg-white/10" indicatorClassName="bg-emerald-500" />
            </div>
          </div>

          <div className="pt-3 border-t border-white/10">
            <p className="text-xs text-muted-foreground italic line-clamp-2">
              "David has a strong portfolio but struggled slightly with the complex state handling question during the whiteboard session."
            </p>
          </div>

          <Button variant="ghost" className="w-full text-xs h-8 hover:bg-white/5 group-hover:text-orange-400">
            View Full Report
          </Button>
        </div>

        {/* Empty State / Add New */}
        <div className="rounded-xl border border-dashed border-white/10 p-5 flex flex-col items-center justify-center text-center space-y-3 min-h-[300px] hover:bg-white/5 transition-colors cursor-pointer">
          <div className="h-12 w-12 rounded-full bg-white/5 flex items-center justify-center">
            <BarChart3 className="h-6 w-6 text-muted-foreground" />
          </div>
          <div>
            <h3 className="font-bold">New Assessment</h3>
            <p className="text-xs text-muted-foreground mt-1">Send a coding challenge or design task</p>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}