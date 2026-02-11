"use client"

import { useINGENStore } from "@/lib/store"
import { SurfaceCard } from "./surface-card"
import { Button } from "@/components/ui/button"
import { X, ChevronRight, Sparkles } from "lucide-react"
import { useRouter } from "next/navigation"

const FOUNDER_STEPS = [
  { title: "Build Your Office", description: "Set up your digital workspace", path: "/demo/onboarding" },
  { title: "Open #investors", description: "Check your investor room", path: "/demo/room/r5" },
  { title: "Run Weekly OS", description: "Generate your weekly report", path: "/demo/weekly" },
  { title: "Create Board Deck", description: "Generate a board presentation", path: "/demo/weekly" },
  { title: "Export to Canva", description: "Send your deck to Canva", path: "/demo/exports" },
]

export function GuidedDemo() {
  const router = useRouter()
  const { guidedDemoActive, setGuidedDemoActive, guidedDemoStep, setGuidedDemoStep } = useINGENStore()

  if (!guidedDemoActive) return null

  const currentStep = FOUNDER_STEPS[guidedDemoStep]
  const isLastStep = guidedDemoStep === FOUNDER_STEPS.length - 1

  const handleNext = () => {
    if (isLastStep) {
      setGuidedDemoActive(false)
      setGuidedDemoStep(0)
    } else {
      setGuidedDemoStep(guidedDemoStep + 1)
      if (currentStep?.path) {
        router.push(currentStep.path)
      }
    }
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <SurfaceCard variant="elevated" glow="blue" className="w-80 p-4">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-2">
            <Sparkles className="h-4 w-4 text-accent-pink" />
            <span className="text-xs font-medium text-muted-foreground uppercase tracking-wider">Guided Demo</span>
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="h-6 w-6 -mr-2 -mt-2"
            onClick={() => setGuidedDemoActive(false)}
          >
            <X className="h-3 w-3" />
          </Button>
        </div>

        <div className="mb-4">
          <p className="text-sm font-medium mb-1">
            Step {guidedDemoStep + 1}: {currentStep?.title}
          </p>
          <p className="text-xs text-muted-foreground">{currentStep?.description}</p>
        </div>

        {/* Progress dots */}
        <div className="flex items-center gap-1.5 mb-4">
          {FOUNDER_STEPS.map((_, i) => (
            <div
              key={i}
              className={`h-1.5 flex-1 rounded-full transition-colors ${
                i <= guidedDemoStep ? "bg-accent-blue" : "bg-border"
              }`}
            />
          ))}
        </div>

        <Button size="sm" className="w-full gap-2 bg-accent-blue hover:bg-accent-blue/90" onClick={handleNext}>
          {isLastStep ? "Finish" : "Next"}
          <ChevronRight className="h-3 w-3" />
        </Button>
      </SurfaceCard>
    </div>
  )
}
