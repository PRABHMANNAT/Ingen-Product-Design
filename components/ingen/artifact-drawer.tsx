"use client"

import { useState } from "react"
import { type Artifact, useINGENStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import { SurfaceCard } from "./surface-card"
import { Pill } from "./pill"
import { Button } from "@/components/ui/button"
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "@/components/ui/sheet"
import { Download, FileText, Presentation, Copy, ExternalLink, ChevronLeft, ChevronRight } from "lucide-react"
import { toast } from "sonner"

interface ArtifactDrawerProps {
  artifact: Artifact | null
  open: boolean
  onOpenChange: (open: boolean) => void
}

export function ArtifactDrawer({ artifact, open, onOpenChange }: ArtifactDrawerProps) {
  const [selectedSlide, setSelectedSlide] = useState(0)
  const { addExport, addAuditEvent } = useINGENStore()

  if (!artifact) return null

  const handleExport = (destination: "canva" | "pdf" | "link" | "notion") => {
    const exportRecord = {
      id: `exp-${Date.now()}`,
      artifactId: artifact.id,
      destination,
      status: "completed" as const,
      urlStub: `https://export.ingen.app/${destination}/${artifact.id}`,
      createdAt: new Date().toISOString(),
    }

    addExport(exportRecord)
    addAuditEvent({
      id: `audit-${Date.now()}`,
      type: "export",
      entityId: artifact.id,
      entityType: "artifact",
      description: `Exported ${artifact.title} to ${destination}`,
      timestamp: new Date().toISOString(),
      userId: "p1",
    })

    toast.success(`Exported to ${destination}`, {
      description: "Your export is ready",
    })
  }

  const slides = artifact.slides || []

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent className="w-full sm:max-w-2xl bg-background/95 backdrop-blur-xl border-l border-border/50 p-0">
        <div className="flex h-full flex-col">
          {/* Header */}
          <SheetHeader className="border-b border-border/50 px-6 py-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                {artifact.type === "deck" ? (
                  <Presentation className="h-5 w-5 text-accent-blue" />
                ) : (
                  <FileText className="h-5 w-5 text-accent-blue" />
                )}
                <SheetTitle className="text-lg">{artifact.title}</SheetTitle>
              </div>
              <div className="flex items-center gap-2">
                <Pill size="sm" variant="status" status="success">
                  {(artifact.confidence * 100).toFixed(0)}% confidence
                </Pill>
              </div>
            </div>
          </SheetHeader>

          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            {slides.length > 0 ? (
              <div className="space-y-4">
                {/* Slide navigation */}
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-2">
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      disabled={selectedSlide === 0}
                      onClick={() => setSelectedSlide((s) => s - 1)}
                    >
                      <ChevronLeft className="h-4 w-4" />
                    </Button>
                    <span className="text-sm text-muted-foreground">
                      Slide {selectedSlide + 1} of {slides.length}
                    </span>
                    <Button
                      variant="ghost"
                      size="icon"
                      className="h-8 w-8"
                      disabled={selectedSlide === slides.length - 1}
                      onClick={() => setSelectedSlide((s) => s + 1)}
                    >
                      <ChevronRight className="h-4 w-4" />
                    </Button>
                  </div>
                </div>

                {/* Slide thumbnails */}
                <div className="flex gap-2 overflow-x-auto pb-2">
                  {slides.map((slide, i) => (
                    <button
                      key={i}
                      onClick={() => setSelectedSlide(i)}
                      className={cn(
                        "flex-shrink-0 w-24 h-16 rounded-lg border-2 p-2 text-left transition-all",
                        selectedSlide === i
                          ? "border-accent-blue bg-accent-blue/10"
                          : "border-border/50 bg-surface-subtle hover:border-border",
                      )}
                    >
                      <p className="text-[8px] font-medium truncate">{slide.title}</p>
                    </button>
                  ))}
                </div>

                {/* Current slide preview */}
                <SurfaceCard variant="elevated" className="p-6">
                  <h3 className="text-xl font-semibold mb-4">{slides[selectedSlide]?.title}</h3>
                  <ul className="space-y-2">
                    {slides[selectedSlide]?.bullets.map((bullet, i) => (
                      <li key={i} className="flex items-start gap-2 text-sm">
                        <span className="text-accent-blue mt-1">•</span>
                        {bullet}
                      </li>
                    ))}
                  </ul>
                  {slides[selectedSlide]?.notes && (
                    <div className="mt-4 pt-4 border-t border-border/50">
                      <p className="text-xs text-muted-foreground">
                        <span className="font-medium">Speaker notes:</span> {slides[selectedSlide].notes}
                      </p>
                    </div>
                  )}
                </SurfaceCard>
              </div>
            ) : (
              <SurfaceCard variant="elevated" className="p-6">
                <p className="text-sm whitespace-pre-wrap">{artifact.content}</p>
              </SurfaceCard>
            )}

            {/* Sources */}
            {artifact.sources.length > 0 && (
              <div className="mt-6">
                <h4 className="text-sm font-medium text-muted-foreground mb-2">Sources</h4>
                <div className="flex flex-wrap gap-2">
                  {artifact.sources.map((source, i) => (
                    <Pill key={i} size="sm" variant="outline" status="info">
                      {source}
                    </Pill>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Footer with export actions */}
          <div className="border-t border-border/50 px-6 py-4">
            <div className="flex items-center justify-between">
              <p className="text-xs text-muted-foreground">
                Created {new Date(artifact.createdAt).toLocaleDateString()}
              </p>
              <div className="flex items-center gap-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 bg-transparent"
                  onClick={() => handleExport("link")}
                >
                  <Copy className="h-3.5 w-3.5" />
                  Copy Link
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 bg-transparent"
                  onClick={() => handleExport("pdf")}
                >
                  <Download className="h-3.5 w-3.5" />
                  PDF
                </Button>
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-2 bg-transparent"
                  onClick={() => handleExport("notion")}
                >
                  <FileText className="h-3.5 w-3.5" />
                  Notion
                </Button>
                <Button
                  size="sm"
                  className="gap-2 bg-accent-blue hover:bg-accent-blue/90"
                  onClick={() => handleExport("canva")}
                >
                  <ExternalLink className="h-3.5 w-3.5" />
                  Export to Canva
                </Button>
              </div>
            </div>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  )
}
