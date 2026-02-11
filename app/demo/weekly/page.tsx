"use client"

import { useState } from "react"
import { useINGENStore } from "@/lib/store"
import { genWeeklyOS, genDeck, ROLE_LABELS } from "@/lib/generators"
import { hasFeature } from "@/lib/role-permissions"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Pill } from "@/components/ingen/pill"
import { ArtifactDrawer } from "@/components/ingen/artifact-drawer"
import { Button } from "@/components/ui/button"
import {
  Calendar,
  TrendingUp,
  AlertTriangle,
  CheckCircle,
  FileText,
  Presentation,
  ChevronRight,
  Bot,
  Clock,
  Target,
  Lock,
} from "lucide-react"
import { toast } from "sonner"

export default function WeeklyOSPage() {
  const { profile, artifacts, addArtifact, addCommandRun, addAuditEvent } = useINGENStore()
  const [deckDrawerOpen, setDeckDrawerOpen] = useState(false)
  const [selectedArtifact, setSelectedArtifact] = useState<(typeof artifacts)[0] | null>(null)

  const role = profile.selectedMode
  const canAccessWeeklyOS = hasFeature(role, "canAccessWeeklyOS")
  const canGenerateBoardDeck = hasFeature(role, "canGenerateBoardDeck")

  const weeklyArtifacts = artifacts.filter((a) => a.type === "weekly-os")
  const latestWeekly = weeklyArtifacts[weeklyArtifacts.length - 1]

  const handleGenerateWeekly = () => {
    if (!canAccessWeeklyOS) {
      toast.error("You don't have permission to generate Weekly OS")
      return
    }

    const sources = ["#product", "#engineering", "#sales", "team meetings"]
    const weeklyOS = genWeeklyOS(profile.selectedMode, sources)
    addArtifact(weeklyOS)

    addCommandRun({
      id: `cmd-${Date.now()}`,
      command: "/weekly-os",
      inputs: sources,
      artifactsCreated: [weeklyOS.id],
      exportsExecuted: [],
      timestamp: new Date().toISOString(),
      mode: profile.selectedMode,
    })

    addAuditEvent({
      id: `audit-${Date.now()}`,
      type: "artifact_created",
      entityId: weeklyOS.id,
      entityType: "weekly-os",
      description: `Generated Weekly OS for ${ROLE_LABELS[profile.selectedMode]}`,
      timestamp: new Date().toISOString(),
      userId: "p1",
    })

    toast.success("Weekly OS generated successfully")
  }

  const handleGenerateDeck = () => {
    if (!canGenerateBoardDeck) {
      toast.error("You don't have permission to generate Board Decks")
      return
    }

    if (!latestWeekly) {
      toast.error("Generate a Weekly OS first")
      return
    }

    const deck = genDeck(profile.selectedMode, latestWeekly)
    addArtifact(deck)
    setSelectedArtifact(deck)
    setDeckDrawerOpen(true)

    addCommandRun({
      id: `cmd-${Date.now()}`,
      command: "/board-deck",
      inputs: [latestWeekly.id],
      artifactsCreated: [deck.id],
      exportsExecuted: [],
      timestamp: new Date().toISOString(),
      mode: profile.selectedMode,
    })

    toast.success("Board deck generated")
  }

  const weekStart = new Date()
  weekStart.setDate(weekStart.getDate() - weekStart.getDay())

  if (!canAccessWeeklyOS) {
    return (
      <div className="max-w-4xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-black flex items-center gap-2">
              <Calendar className="h-6 w-6 text-accent-blue" />
              Weekly OS
            </h1>
            <p className="text-sm text-muted-foreground font-bold">
              Week of {weekStart.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
            </p>
          </div>
        </div>

        <SurfaceCard variant="subtle" className="p-12 text-center border-l-2 border-accent-amber">
          <Lock className="h-12 w-12 text-accent-amber mx-auto mb-4 opacity-50" />
          <h2 className="text-lg font-black mb-2">Access Restricted</h2>
          <p className="text-sm text-muted-foreground mb-4 font-bold">
            Weekly OS is available for Founder, Chief of Staff, and Product Manager roles only.
          </p>
          <Pill variant="outline" status="warning">
            <Lock className="h-3 w-3" />
            {ROLE_LABELS[role]} - Limited Access
          </Pill>
        </SurfaceCard>
      </div>
    )
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black flex items-center gap-2">
            <Calendar className="h-6 w-6 text-accent-blue" />
            Weekly OS
          </h1>
          <p className="text-sm text-muted-foreground font-bold">
            Week of {weekStart.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <Button variant="outline" onClick={handleGenerateWeekly} className="gap-2 bg-transparent font-bold">
            <Bot className="h-4 w-4" />
            Generate Weekly OS
          </Button>
          {canGenerateBoardDeck ? (
            <Button onClick={handleGenerateDeck} className="gap-2 bg-accent-blue hover:bg-accent-blue/90 font-bold">
              <Presentation className="h-4 w-4" />
              Generate Board Deck
            </Button>
          ) : (
            <Button disabled className="gap-2 font-bold">
              <Lock className="h-4 w-4" />
              Board Deck (Restricted)
            </Button>
          )}
        </div>
      </div>

      {/* Week Overview */}
      {latestWeekly ? (
        <>
          {/* Summary Sections */}
          <div className="grid md:grid-cols-2 gap-4">
            <SurfaceCard variant="default" className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <TrendingUp className="h-4 w-4 text-accent-green" />
                <h3 className="font-black">Wins This Week</h3>
              </div>
              <ul className="space-y-2">
                {latestWeekly.slides?.[1]?.bullets.map((bullet, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2 font-bold">
                    <CheckCircle className="h-3.5 w-3.5 text-accent-green mt-0.5 flex-shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </SurfaceCard>

            <SurfaceCard variant="default" className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <AlertTriangle className="h-4 w-4 text-accent-red" />
                <h3 className="font-black">Risks & Blockers</h3>
              </div>
              <ul className="space-y-2">
                {latestWeekly.slides?.[2]?.bullets.map((bullet, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2 font-bold">
                    <AlertTriangle className="h-3.5 w-3.5 text-accent-red mt-0.5 flex-shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </SurfaceCard>

            <SurfaceCard variant="default" className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <Target className="h-4 w-4 text-accent-blue" />
                <h3 className="font-black">Decisions Needed</h3>
              </div>
              <ul className="space-y-2">
                {latestWeekly.slides?.[4]?.bullets.map((bullet, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2 font-bold">
                    <ChevronRight className="h-3.5 w-3.5 text-accent-blue mt-0.5 flex-shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </SurfaceCard>

            <SurfaceCard variant="default" className="p-5">
              <div className="flex items-center gap-2 mb-3">
                <Clock className="h-4 w-4 text-accent-amber" />
                <h3 className="font-black">Next Week Priorities</h3>
              </div>
              <ul className="space-y-2">
                {latestWeekly.slides?.[5]?.bullets.map((bullet, i) => (
                  <li key={i} className="text-sm text-muted-foreground flex items-start gap-2 font-bold">
                    <ChevronRight className="h-3.5 w-3.5 text-accent-amber mt-0.5 flex-shrink-0" />
                    {bullet}
                  </li>
                ))}
              </ul>
            </SurfaceCard>
          </div>

          {/* Sources & Confidence */}
          <SurfaceCard variant="subtle" className="p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <FileText className="h-4 w-4 text-muted-foreground" />
                <span className="text-sm text-muted-foreground font-bold">Sources:</span>
                <div className="flex gap-2">
                  {latestWeekly.sources.map((src, i) => (
                    <Pill key={i} size="sm" variant="outline">
                      {src}
                    </Pill>
                  ))}
                </div>
              </div>
              <Pill variant="status" status="success" size="sm">
                {Math.round(latestWeekly.confidence * 100)}% confidence
              </Pill>
            </div>
          </SurfaceCard>

          {/* Previous Weekly OS */}
          {weeklyArtifacts.length > 1 && (
            <div className="space-y-3">
              <h2 className="text-sm font-black text-muted-foreground">Previous Reports</h2>
              {weeklyArtifacts
                .slice(0, -1)
                .reverse()
                .map((artifact) => (
                  <SurfaceCard
                    key={artifact.id}
                    variant="interactive"
                    className="p-4"
                    onClick={() => {
                      setSelectedArtifact(artifact)
                      setDeckDrawerOpen(true)
                    }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <Calendar className="h-4 w-4 text-muted-foreground" />
                        <span className="font-black">{artifact.title}</span>
                      </div>
                      <span className="text-xs text-muted-foreground font-bold">
                        {new Date(artifact.createdAt).toLocaleDateString()}
                      </span>
                    </div>
                  </SurfaceCard>
                ))}
            </div>
          )}
        </>
      ) : (
        <SurfaceCard variant="subtle" className="p-12 text-center">
          <Bot className="h-12 w-12 text-accent-pink mx-auto mb-4 opacity-50" />
          <h2 className="text-lg font-black mb-2">No Weekly OS Generated Yet</h2>
          <p className="text-sm text-muted-foreground mb-4 font-bold">
            Generate your first Weekly OS to see a comprehensive overview of your week
          </p>
          <Button onClick={handleGenerateWeekly} className="gap-2 bg-accent-blue hover:bg-accent-blue/90 font-bold">
            <Bot className="h-4 w-4" />
            Generate Weekly OS
          </Button>
        </SurfaceCard>
      )}

      {/* Artifact Drawer */}
      <ArtifactDrawer open={deckDrawerOpen} onOpenChange={setDeckDrawerOpen} artifact={selectedArtifact} />
    </div>
  )
}
