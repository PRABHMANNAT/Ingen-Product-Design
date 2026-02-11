"use client"

import { useState } from "react"
import { useINGENStore } from "@/lib/store"
import { ROLE_LABELS } from "@/lib/generators"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Pill } from "@/components/ingen/pill"
import { ArtifactDrawer } from "@/components/ingen/artifact-drawer"
import { LibraryGraph } from "@/components/ingen/library-graph"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Library, FileText, Presentation, Calendar, Filter, Search, ChevronRight, LayoutGrid, List as ListIcon, Share2 } from "lucide-react"
import { Input } from "@/components/ui/input"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"

type ArtifactType = "all" | "summary" | "brief" | "deck" | "weekly-os" | "decision" | "meeting-prep" | "followup"

const TYPE_ICONS: Record<string, typeof FileText> = {
  summary: FileText,
  brief: FileText,
  deck: Presentation,
  "weekly-os": Calendar,
  decision: FileText,
  "meeting-prep": FileText,
  followup: FileText,
}

const TYPE_LABELS: Record<string, string> = {
  summary: "Summary",
  brief: "Brief",
  deck: "Board Deck",
  "weekly-os": "Weekly OS",
  decision: "Decision",
  "meeting-prep": "Meeting Prep",
  followup: "Follow-up",
}

export default function LibraryPage() {
  const { artifacts } = useINGENStore()
  const [filter, setFilter] = useState<ArtifactType>("all")
  const [search, setSearch] = useState("")
  const [selectedArtifact, setSelectedArtifact] = useState<(typeof artifacts)[0] | null>(null)
  const [drawerOpen, setDrawerOpen] = useState(false)
  const [viewMode, setViewMode] = useState<"graph" | "list">("graph")

  const filteredArtifacts = artifacts
    .filter((a) => filter === "all" || a.type === filter)
    .filter((a) => a.title.toLowerCase().includes(search.toLowerCase()))
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())

  const handleArtifactClick = (artifact: (typeof artifacts)[0]) => {
    setSelectedArtifact(artifact)
    setDrawerOpen(true)
  }

  return (
    <div className="max-w-6xl mx-auto space-y-6 h-[calc(100vh-140px)] flex flex-col">
      {/* Header */}
      <div className="flex items-center justify-between flex-none">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Library className="h-6 w-6 text-accent-blue" />
            Knowledge Graph
          </h1>
          <p className="text-sm text-muted-foreground">
            {viewMode === "graph" ? "Visualizing the neural network of company intelligence." : `${artifacts.length} artifacts generated`}
          </p>
        </div>
        <div className="flex items-center gap-2">
          {viewMode === "list" && (
            <>
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                <Input
                  placeholder="Search artifacts..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  className="pl-9 w-48 bg-surface"
                />
              </div>
              <Select value={filter} onValueChange={(v) => setFilter(v as ArtifactType)}>
                <SelectTrigger className="w-32 bg-surface">
                  <Filter className="h-3.5 w-3.5 mr-2" />
                  <SelectValue />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="all">All Types</SelectItem>
                  <SelectItem value="weekly-os">Weekly OS</SelectItem>
                  <SelectItem value="deck">Board Decks</SelectItem>
                  <SelectItem value="brief">Briefs</SelectItem>
                  <SelectItem value="summary">Summaries</SelectItem>
                  <SelectItem value="decision">Decisions</SelectItem>
                  <SelectItem value="meeting-prep">Meeting Prep</SelectItem>
                </SelectContent>
              </Select>
            </>
          )}

          <div className="bg-surface p-1 rounded-lg border border-border flex items-center gap-1">
            <Button
              variant={viewMode === "graph" ? "secondary" : "ghost"}
              size="sm"
              className="h-8 px-2"
              onClick={() => setViewMode("graph")}
            >
              <Share2 className="h-4 w-4 mr-2" />
              Graph
            </Button>
            <Button
              variant={viewMode === "list" ? "secondary" : "ghost"}
              size="sm"
              className="h-8 px-2"
              onClick={() => setViewMode("list")}
            >
              <ListIcon className="h-4 w-4 mr-2" />
              List
            </Button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 min-h-0 relative">
        <AnimatePresence mode="wait">
          {viewMode === "graph" ? (
            <motion.div
              key="graph"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 1.05 }}
              transition={{ duration: 0.3 }}
              className="h-full w-full"
            >
              <LibraryGraph onNodeClick={handleArtifactClick} />
            </motion.div>
          ) : (
            <motion.div
              key="list"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3 }}
              className="h-full overflow-auto space-y-3 pb-4"
            >
              {filteredArtifacts.length === 0 ? (
                <SurfaceCard variant="subtle" className="p-12 text-center">
                  <Library className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
                  <h2 className="text-lg font-medium mb-2">No Artifacts Found</h2>
                  <p className="text-sm text-muted-foreground">
                    {artifacts.length === 0 ? "Run commands to generate artifacts" : "Try a different filter or search term"}
                  </p>
                </SurfaceCard>
              ) : (
                filteredArtifacts.map((artifact) => {
                  const Icon = TYPE_ICONS[artifact.type] || FileText

                  return (
                    <SurfaceCard
                      key={artifact.id}
                      variant="interactive"
                      className="p-4"
                      onClick={() => handleArtifactClick(artifact)}
                    >
                      <div className="flex items-center gap-4">
                        <div className="p-2 rounded-lg bg-accent-blue/10">
                          <Icon className="h-5 w-5 text-accent-blue" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center gap-2 mb-1">
                            <h3 className="font-medium truncate">{artifact.title}</h3>
                            <Pill size="sm" variant="outline">
                              {TYPE_LABELS[artifact.type] || artifact.type}
                            </Pill>
                          </div>
                          <div className="flex items-center gap-4 text-xs text-muted-foreground">
                            <span>{ROLE_LABELS[artifact.mode]} mode</span>
                            <span>{new Date(artifact.createdAt).toLocaleDateString()}</span>
                            <span>{artifact.sources?.length || 0} sources</span>
                            <span>{Math.round(artifact.confidence * 100)}% confidence</span>
                          </div>
                        </div>
                        <ChevronRight className="h-4 w-4 text-muted-foreground" />
                      </div>
                    </SurfaceCard>
                  )
                })
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Artifact Drawer */}
      <ArtifactDrawer open={drawerOpen} onOpenChange={setDrawerOpen} artifact={selectedArtifact} />
    </div>
  )
}
