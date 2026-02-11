"use client"

import { useState } from "react"
import { useINGENStore, type DecisionStatus } from "@/lib/store"
import { genDecision } from "@/lib/generators"
import { hasFeature } from "@/lib/role-permissions"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Pill } from "@/components/ingen/pill"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  AlertTriangle,
  Plus,
  Filter,
  ChevronRight,
  CheckCircle,
  Clock,
  XCircle,
  FileText,
  User,
  Lock,
  Eye,
} from "lucide-react"
import { toast } from "sonner"

const STATUS_CONFIG: Record<DecisionStatus, { label: string; color: string; icon: typeof CheckCircle }> = {
  proposed: { label: "Proposed", color: "amber", icon: Clock },
  approved: { label: "Approved", color: "green", icon: CheckCircle },
  deferred: { label: "Deferred", color: "muted", icon: XCircle },
}

export default function DecisionsPage() {
  const { decisions, addDecision, updateDecision, people, profile, addAuditEvent } = useINGENStore()
  const [filter, setFilter] = useState<DecisionStatus | "all">("all")
  const [dialogOpen, setDialogOpen] = useState(false)
  const [selectedDecision, setSelectedDecision] = useState<(typeof decisions)[0] | null>(null)
  const [newDecision, setNewDecision] = useState({
    title: "",
    rationale: "",
    impact: "medium" as "low" | "medium" | "high" | "critical",
  })

  const role = profile.selectedMode
  const canApproveDecisions = hasFeature(role, "canApproveDecisions")

  const filteredDecisions = filter === "all" ? decisions : decisions.filter((d) => d.status === filter)

  const handleCreateDecision = () => {
    if (!newDecision.title.trim()) {
      toast.error("Please enter a decision title")
      return
    }

    const decision = genDecision(profile.selectedMode, newDecision.title, newDecision.rationale)
    addDecision({
      ...decision,
      ownerId: "p1",
      impact: newDecision.impact,
    } as (typeof decisions)[0])

    addAuditEvent({
      id: `audit-${Date.now()}`,
      type: "decision_created",
      entityId: decision.id!,
      entityType: "decision",
      description: `Created decision: ${newDecision.title}`,
      timestamp: new Date().toISOString(),
      userId: "p1",
    })

    setNewDecision({ title: "", rationale: "", impact: "medium" })
    setDialogOpen(false)
    toast.success("Decision logged")
  }

  const handleApproveDecision = (decisionId: string) => {
    if (!canApproveDecisions) {
      toast.error("You don't have permission to approve decisions")
      return
    }
    updateDecision(decisionId, { status: "approved" })
    toast.success("Decision approved")
  }

  const handleDeferDecision = (decisionId: string) => {
    if (!canApproveDecisions) {
      toast.error("You don't have permission to defer decisions")
      return
    }
    updateDecision(decisionId, { status: "deferred" })
    toast.success("Decision deferred")
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-accent-amber" />
            Decision Log
          </h1>
          <p className="text-sm text-muted-foreground font-bold">{decisions.length} decisions tracked</p>
        </div>
        <div className="flex items-center gap-2">
          {!canApproveDecisions && (
            <Pill variant="outline" status="warning" className="mr-2">
              <Eye className="h-3 w-3" />
              View Only
            </Pill>
          )}
          <Select value={filter} onValueChange={(v) => setFilter(v as DecisionStatus | "all")}>
            <SelectTrigger className="w-32 bg-surface">
              <Filter className="h-3.5 w-3.5 mr-2" />
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="all">All</SelectItem>
              <SelectItem value="proposed">Proposed</SelectItem>
              <SelectItem value="approved">Approved</SelectItem>
              <SelectItem value="deferred">Deferred</SelectItem>
            </SelectContent>
          </Select>

          <Dialog open={dialogOpen} onOpenChange={setDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-accent-blue hover:bg-accent-blue/90 font-bold">
                <Plus className="h-4 w-4" />
                Add Decision
              </Button>
            </DialogTrigger>
            <DialogContent className="bg-popover border-border/50">
              <DialogHeader>
                <DialogTitle className="font-black">Log New Decision</DialogTitle>
              </DialogHeader>
              <div className="space-y-4 pt-4">
                <div>
                  <Label className="font-bold">Decision Title</Label>
                  <Input
                    value={newDecision.title}
                    onChange={(e) => setNewDecision({ ...newDecision, title: e.target.value })}
                    placeholder="e.g., Approve Q1 budget"
                    className="mt-1.5 bg-surface"
                  />
                </div>
                <div>
                  <Label className="font-bold">Rationale</Label>
                  <Textarea
                    value={newDecision.rationale}
                    onChange={(e) => setNewDecision({ ...newDecision, rationale: e.target.value })}
                    placeholder="Why is this decision being made?"
                    className="mt-1.5 bg-surface min-h-[100px]"
                  />
                </div>
                <div>
                  <Label className="font-bold">Impact Level</Label>
                  <Select
                    value={newDecision.impact}
                    onValueChange={(v) => setNewDecision({ ...newDecision, impact: v as typeof newDecision.impact })}
                  >
                    <SelectTrigger className="mt-1.5 bg-surface">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      <SelectItem value="low">Low</SelectItem>
                      <SelectItem value="medium">Medium</SelectItem>
                      <SelectItem value="high">High</SelectItem>
                      <SelectItem value="critical">Critical</SelectItem>
                    </SelectContent>
                  </Select>
                </div>
                <Button
                  onClick={handleCreateDecision}
                  className="w-full bg-accent-blue hover:bg-accent-blue/90 font-bold"
                >
                  Log Decision
                </Button>
              </div>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Decision List */}
      <div className="space-y-3">
        {filteredDecisions.length === 0 ? (
          <SurfaceCard variant="subtle" className="p-8 text-center">
            <AlertTriangle className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground font-bold">No decisions found</p>
          </SurfaceCard>
        ) : (
          filteredDecisions.map((decision) => {
            const owner = people.find((p) => p.id === decision.ownerId)
            const config = STATUS_CONFIG[decision.status]
            const StatusIcon = config.icon

            return (
              <SurfaceCard
                key={decision.id}
                variant="interactive"
                className="p-4"
                onClick={() => setSelectedDecision(selectedDecision?.id === decision.id ? null : decision)}
              >
                <div className="flex items-start gap-4">
                  <div className={`p-2 rounded-lg bg-accent-${config.color}/10`}>
                    <StatusIcon className={`h-5 w-5 text-accent-${config.color}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-black">{decision.title}</h3>
                      <Pill
                        size="sm"
                        variant="status"
                        status={
                          decision.status === "approved"
                            ? "success"
                            : decision.status === "proposed"
                              ? "warning"
                              : "default"
                        }
                      >
                        {config.label}
                      </Pill>
                      <Pill size="sm" variant="outline">
                        {decision.impact} impact
                      </Pill>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground font-bold">
                      <span className="flex items-center gap-1">
                        <User className="h-3 w-3" />
                        {owner?.name || "Unknown"}
                      </span>
                      <span>{new Date(decision.createdAt).toLocaleDateString()}</span>
                    </div>

                    {/* Expanded content */}
                    {selectedDecision?.id === decision.id && (
                      <div className="mt-4 pt-4 border-t border-border/50 space-y-4">
                        <div>
                          <h4 className="text-xs font-black text-muted-foreground mb-1">Rationale</h4>
                          <p className="text-sm font-bold">{decision.rationale}</p>
                        </div>
                        {decision.alternatives.length > 0 && (
                          <div>
                            <h4 className="text-xs font-black text-muted-foreground mb-1">Alternatives Considered</h4>
                            <ul className="text-sm space-y-1">
                              {decision.alternatives.map((alt, i) => (
                                <li key={i} className="flex items-center gap-2 font-bold">
                                  <ChevronRight className="h-3 w-3 text-muted-foreground" />
                                  {alt}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {decision.risks.length > 0 && (
                          <div>
                            <h4 className="text-xs font-black text-muted-foreground mb-1">Risks</h4>
                            <ul className="text-sm space-y-1">
                              {decision.risks.map((risk, i) => (
                                <li key={i} className="flex items-center gap-2 text-accent-amber font-bold">
                                  <AlertTriangle className="h-3 w-3" />
                                  {risk}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {decision.followUpActions.length > 0 && (
                          <div>
                            <h4 className="text-xs font-black text-muted-foreground mb-1">Follow-up Actions</h4>
                            <ul className="text-sm space-y-1">
                              {decision.followUpActions.map((action, i) => (
                                <li key={i} className="flex items-center gap-2 font-bold">
                                  <CheckCircle className="h-3 w-3 text-accent-green" />
                                  {action}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        {decision.sources.length > 0 && (
                          <div className="flex items-center gap-2">
                            <FileText className="h-3 w-3 text-muted-foreground" />
                            <span className="text-xs text-muted-foreground font-bold">Sources:</span>
                            {decision.sources.map((src, i) => (
                              <Pill key={i} size="sm" variant="outline">
                                {src}
                              </Pill>
                            ))}
                          </div>
                        )}

                        {decision.status === "proposed" && canApproveDecisions && (
                          <div className="flex gap-2 pt-2">
                            <Button
                              size="sm"
                              className="bg-accent-green hover:bg-accent-green/90 font-bold"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleApproveDecision(decision.id)
                              }}
                            >
                              <CheckCircle className="h-3 w-3 mr-1" />
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="bg-transparent font-bold"
                              onClick={(e) => {
                                e.stopPropagation()
                                handleDeferDecision(decision.id)
                              }}
                            >
                              <XCircle className="h-3 w-3 mr-1" />
                              Defer
                            </Button>
                          </div>
                        )}
                        {decision.status === "proposed" && !canApproveDecisions && (
                          <Pill variant="outline" status="warning" className="mt-2">
                            <Lock className="h-3 w-3" />
                            Approval restricted to Founder, Chief of Staff, and PM roles
                          </Pill>
                        )}
                      </div>
                    )}
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 text-muted-foreground transition-transform ${
                      selectedDecision?.id === decision.id ? "rotate-90" : ""
                    }`}
                  />
                </div>
              </SurfaceCard>
            )
          })
        )}
      </div>
    </div>
  )
}
