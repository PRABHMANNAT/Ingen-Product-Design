"use client"

import { useINGENStore } from "@/lib/store"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Pill } from "@/components/ingen/pill"
import { Button } from "@/components/ui/button"
import {
  ArrowUpRight,
  FileText,
  Palette,
  Mail,
  Calendar,
  Link2,
  Download,
  CheckCircle,
  Clock,
  XCircle,
  ExternalLink,
} from "lucide-react"

const DESTINATION_ICONS: Record<string, typeof FileText> = {
  notion: FileText,
  canva: Palette,
  gmail: Mail,
  calendar: Calendar,
  pdf: Download,
  link: Link2,
}

const DESTINATION_LABELS: Record<string, string> = {
  notion: "Notion Page",
  canva: "Canva Deck",
  gmail: "Gmail Draft",
  calendar: "Calendar Event",
  pdf: "PDF Export",
  link: "Share Link",
}

export default function ExportsPage() {
  const { exports, artifacts } = useINGENStore()

  const getStatusIcon = (status: string) => {
    switch (status) {
      case "completed":
        return CheckCircle
      case "pending":
        return Clock
      case "failed":
        return XCircle
      default:
        return Clock
    }
  }

  const getStatusColor = (status: string) => {
    switch (status) {
      case "completed":
        return "green"
      case "pending":
        return "amber"
      case "failed":
        return "red"
      default:
        return "muted"
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <ArrowUpRight className="h-6 w-6 text-accent-blue" />
            Exports & Handoffs
          </h1>
          <p className="text-sm text-muted-foreground">{exports.length} exports • Track all outbound artifacts</p>
        </div>
      </div>

      {/* Export List */}
      <div className="space-y-3">
        {exports.length === 0 ? (
          <SurfaceCard variant="subtle" className="p-12 text-center">
            <ArrowUpRight className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <h2 className="text-lg font-medium mb-2">No Exports Yet</h2>
            <p className="text-sm text-muted-foreground mb-4">
              Exports will appear here when you send artifacts to external tools
            </p>
            <Button variant="outline">Generate a Board Deck to export</Button>
          </SurfaceCard>
        ) : (
          exports.map((exp) => {
            const artifact = artifacts.find((a) => a.id === exp.artifactId)
            const DestIcon = DESTINATION_ICONS[exp.destination] || FileText
            const StatusIcon = getStatusIcon(exp.status)
            const statusColor = getStatusColor(exp.status)

            return (
              <SurfaceCard key={exp.id} variant="default" className="p-4">
                <div className="flex items-center gap-4">
                  <div className={`p-3 rounded-xl bg-accent-${statusColor}/10`}>
                    <StatusIcon className={`h-5 w-5 text-accent-${statusColor}`} />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium truncate">{artifact?.title || "Unknown Artifact"}</h3>
                      <Pill
                        size="sm"
                        variant="status"
                        status={exp.status === "completed" ? "success" : exp.status === "failed" ? "error" : "warning"}
                      >
                        {exp.status}
                      </Pill>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1">
                        <DestIcon className="h-3 w-3" />
                        {DESTINATION_LABELS[exp.destination]}
                      </span>
                      <span>{new Date(exp.createdAt).toLocaleString()}</span>
                    </div>
                  </div>
                  {exp.status === "completed" && exp.urlStub && (
                    <Button size="sm" variant="outline" className="gap-2 bg-transparent">
                      <ExternalLink className="h-3 w-3" />
                      Open
                    </Button>
                  )}
                </div>
              </SurfaceCard>
            )
          })
        )}
      </div>

      {/* Export Destinations */}
      <div className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground">Available Destinations</h2>
        <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
          {Object.entries(DESTINATION_LABELS).map(([key, label]) => {
            const Icon = DESTINATION_ICONS[key] || FileText
            return (
              <SurfaceCard key={key} variant="subtle" className="p-4 text-center">
                <Icon className="h-6 w-6 mx-auto mb-2 text-muted-foreground" />
                <p className="text-xs">{label}</p>
              </SurfaceCard>
            )
          })}
        </div>
      </div>
    </div>
  )
}
