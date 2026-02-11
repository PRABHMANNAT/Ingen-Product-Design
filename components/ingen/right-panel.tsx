"use client"

import { useINGENStore } from "@/lib/store"
import { cn } from "@/lib/utils"
import { SurfaceCard } from "./surface-card"
import { Pill } from "./pill"
import { X, FileText, Link2, CheckSquare, Clock, ChevronRight } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"

interface RightPanelProps {
  context?: {
    title: string
    type: string
    sources?: string[]
    actions?: { id: string; title: string; status: string }[]
    auditEvents?: { id: string; description: string; timestamp: string }[]
  }
}

export function RightPanel({ context }: RightPanelProps) {
  const { rightPanelOpen, setRightPanelOpen } = useINGENStore()

  if (!rightPanelOpen) return null

  return (
    <div
      className={cn(
        "fixed right-0 top-0 z-40 h-full w-96 border-l border-border/50",
        "bg-background/95 backdrop-blur-xl",
        "transform transition-transform duration-300 ease-out",
        rightPanelOpen ? "translate-x-0" : "translate-x-full",
      )}
    >
      <div className="flex h-full flex-col">
        {/* Header */}
        <div className="flex items-center justify-between border-b border-border/50 px-4 py-3">
          <div className="flex items-center gap-2">
            <h3 className="font-semibold text-sm">{context?.title || "Details"}</h3>
            {context?.type && (
              <Pill size="sm" variant="outline" status="info">
                {context.type}
              </Pill>
            )}
          </div>
          <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setRightPanelOpen(false)}>
            <X className="h-4 w-4" />
          </Button>
        </div>

        {/* Content */}
        <Tabs defaultValue="context" className="flex-1 flex flex-col">
          <TabsList className="mx-4 mt-3 grid grid-cols-4 bg-muted/50">
            <TabsTrigger value="context" className="text-xs">
              Context
            </TabsTrigger>
            <TabsTrigger value="sources" className="text-xs">
              Sources
            </TabsTrigger>
            <TabsTrigger value="actions" className="text-xs">
              Actions
            </TabsTrigger>
            <TabsTrigger value="audit" className="text-xs">
              Audit
            </TabsTrigger>
          </TabsList>

          <div className="flex-1 overflow-y-auto p-4">
            <TabsContent value="context" className="mt-0 space-y-3">
              <SurfaceCard variant="subtle" className="p-3">
                <h4 className="text-xs font-medium text-muted-foreground mb-2">Related Items</h4>
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-sm">
                    <FileText className="h-4 w-4 text-accent-blue" />
                    <span>Weekly OS - Jan 6</span>
                    <ChevronRight className="h-3 w-3 ml-auto text-muted-foreground" />
                  </div>
                  <div className="flex items-center gap-2 text-sm">
                    <FileText className="h-4 w-4 text-accent-green" />
                    <span>Sprint 12 Summary</span>
                    <ChevronRight className="h-3 w-3 ml-auto text-muted-foreground" />
                  </div>
                </div>
              </SurfaceCard>
              <SurfaceCard variant="subtle" className="p-3">
                <h4 className="text-xs font-medium text-muted-foreground mb-2">Linked Rooms</h4>
                <div className="flex flex-wrap gap-2">
                  <Pill size="sm" variant="outline">
                    #product
                  </Pill>
                  <Pill size="sm" variant="outline">
                    #engineering
                  </Pill>
                </div>
              </SurfaceCard>
            </TabsContent>

            <TabsContent value="sources" className="mt-0 space-y-3">
              {context?.sources?.length ? (
                context.sources.map((source, i) => (
                  <SurfaceCard key={i} variant="subtle" className="p-3">
                    <div className="flex items-start gap-2">
                      <Link2 className="h-4 w-4 text-accent-blue mt-0.5" />
                      <div>
                        <p className="text-sm font-medium">{source}</p>
                        <p className="text-xs text-muted-foreground">Cited in output</p>
                      </div>
                    </div>
                  </SurfaceCard>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">No sources linked</p>
              )}
            </TabsContent>

            <TabsContent value="actions" className="mt-0 space-y-3">
              {context?.actions?.length ? (
                context.actions.map((action) => (
                  <SurfaceCard key={action.id} variant="subtle" className="p-3">
                    <div className="flex items-start gap-2">
                      <CheckSquare className="h-4 w-4 text-accent-green mt-0.5" />
                      <div className="flex-1">
                        <p className="text-sm font-medium">{action.title}</p>
                        <Pill size="sm" variant="status" status={action.status === "done" ? "success" : "default"}>
                          {action.status}
                        </Pill>
                      </div>
                    </div>
                  </SurfaceCard>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">No actions extracted</p>
              )}
            </TabsContent>

            <TabsContent value="audit" className="mt-0 space-y-3">
              {context?.auditEvents?.length ? (
                context.auditEvents.map((event) => (
                  <SurfaceCard key={event.id} variant="subtle" className="p-3">
                    <div className="flex items-start gap-2">
                      <Clock className="h-4 w-4 text-muted-foreground mt-0.5" />
                      <div>
                        <p className="text-sm">{event.description}</p>
                        <p className="text-xs text-muted-foreground">{new Date(event.timestamp).toLocaleString()}</p>
                      </div>
                    </div>
                  </SurfaceCard>
                ))
              ) : (
                <p className="text-sm text-muted-foreground text-center py-8">No audit events</p>
              )}
            </TabsContent>
          </div>
        </Tabs>
      </div>
    </div>
  )
}
