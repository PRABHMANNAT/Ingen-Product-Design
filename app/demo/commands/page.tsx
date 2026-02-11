"use client"

import { useINGENStore } from "@/lib/store"
import { ROLE_LABELS } from "@/lib/generators"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Pill } from "@/components/ingen/pill"
import { Terminal, Clock, FileText, ArrowUpRight, ChevronRight } from "lucide-react"

export default function CommandsPage() {
  const { commandRuns, artifacts, exports } = useINGENStore()

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Terminal className="h-6 w-6 text-accent-pink" />
            Command History
          </h1>
          <p className="text-sm text-muted-foreground">{commandRuns.length} commands executed</p>
        </div>
      </div>

      {/* Command List */}
      <div className="space-y-3">
        {commandRuns.length === 0 ? (
          <SurfaceCard variant="subtle" className="p-12 text-center">
            <Terminal className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h2 className="text-lg font-medium mb-2">No Commands Run Yet</h2>
            <p className="text-sm text-muted-foreground">
              Press ⌘K to open the command palette and run your first command
            </p>
          </SurfaceCard>
        ) : (
          commandRuns
            .slice()
            .reverse()
            .map((run) => {
              const createdArtifacts = run.artifactsCreated
                .map((id) => artifacts.find((a) => a.id === id))
                .filter(Boolean)
              const createdExports = run.exportsExecuted.map((id) => exports.find((e) => e.id === id)).filter(Boolean)

              return (
                <SurfaceCard key={run.id} variant="default" className="p-4">
                  <div className="flex items-start gap-4">
                    <div className="p-2 rounded-lg bg-accent-pink/10">
                      <Terminal className="h-5 w-5 text-accent-pink" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <code className="font-mono text-sm font-medium text-accent-pink">{run.command}</code>
                        <Pill size="sm" variant="outline">
                          {ROLE_LABELS[run.mode]}
                        </Pill>
                      </div>

                      <div className="flex items-center gap-4 text-xs text-muted-foreground mb-3">
                        <span className="flex items-center gap-1">
                          <Clock className="h-3 w-3" />
                          {new Date(run.timestamp).toLocaleString()}
                        </span>
                      </div>

                      {/* Inputs */}
                      {run.inputs.length > 0 && (
                        <div className="mb-2">
                          <span className="text-xs text-muted-foreground">Inputs:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {run.inputs.map((input, i) => (
                              <Pill key={i} size="sm" variant="outline">
                                {input}
                              </Pill>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Artifacts Created */}
                      {createdArtifacts.length > 0 && (
                        <div className="mb-2">
                          <span className="text-xs text-muted-foreground">Created:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {createdArtifacts.map((artifact) => (
                              <Pill key={artifact?.id} size="sm" variant="status" status="success">
                                <FileText className="h-3 w-3" />
                                {artifact?.title.substring(0, 20)}
                              </Pill>
                            ))}
                          </div>
                        </div>
                      )}

                      {/* Exports */}
                      {createdExports.length > 0 && (
                        <div>
                          <span className="text-xs text-muted-foreground">Exported:</span>
                          <div className="flex flex-wrap gap-1 mt-1">
                            {createdExports.map((exp) => (
                              <Pill key={exp?.id} size="sm" variant="status" status="info">
                                <ArrowUpRight className="h-3 w-3" />
                                {exp?.destination}
                              </Pill>
                            ))}
                          </div>
                        </div>
                      )}
                    </div>
                    <ChevronRight className="h-4 w-4 text-muted-foreground" />
                  </div>
                </SurfaceCard>
              )
            })
        )}
      </div>
    </div>
  )
}
