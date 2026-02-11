"use client"

import { useState } from "react"
import { useINGENStore, type ConnectorStatus } from "@/lib/store"
import { ROLE_LABELS } from "@/lib/generators"
import { hasFeature } from "@/lib/role-permissions"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Pill } from "@/components/ingen/pill"
import { Button } from "@/components/ui/button"
import { Checkbox } from "@/components/ui/checkbox"
import { Label } from "@/components/ui/label"
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "@/components/ui/dialog"
import {
  Settings,
  Check,
  X,
  RefreshCw,
  ExternalLink,
  MessageSquare,
  Hash,
  Users,
  Mail,
  FileText,
  Palette,
  Figma,
  Github,
  Square,
  Building,
  Headphones,
  AlertTriangle,
  Lock,
} from "lucide-react"
import { toast } from "sonner"

const CONNECTOR_ICONS: Record<string, typeof MessageSquare> = {
  "ingen-rooms": MessageSquare,
  slack: Hash,
  teams: Users,
  google: Mail,
  notion: FileText,
  canva: Palette,
  figma: Figma,
  github: Github,
  linear: Square,
  hubspot: Building,
  zendesk: Headphones,
  sentry: AlertTriangle,
}

const CONNECTOR_SCOPES: Record<string, string[]> = {
  slack: ["channels:read", "channels:write", "messages:read", "messages:write"],
  teams: ["channels:read", "messages:read", "messages:send"],
  google: ["gmail.read", "calendar.read", "drive.read"],
  notion: ["read", "write", "search"],
  canva: ["design:read", "design:write", "export"],
  figma: ["file:read", "comments:read", "webhooks"],
  github: ["repo", "issues:read", "pull_request:read"],
  linear: ["read", "write", "issues"],
  hubspot: ["contacts", "deals", "companies"],
  zendesk: ["tickets:read", "tickets:write", "users:read"],
  sentry: ["event:read", "project:read", "alerts"],
}

export default function IntegrationsPage() {
  const { connectors, profile, updateConnector, addAuditEvent } = useINGENStore()
  const [connectDialog, setConnectDialog] = useState<string | null>(null)
  const [selectedScopes, setSelectedScopes] = useState<string[]>([])

  const role = profile.selectedMode
  const canManageIntegrations = hasFeature(role, "canManageIntegrations")

  const connector = connectors.find((c) => c.id === connectDialog)
  const availableScopes = connectDialog ? CONNECTOR_SCOPES[connectDialog] || [] : []

  const handleConnect = () => {
    if (!connectDialog || !canManageIntegrations) return

    updateConnector(connectDialog, {
      status: "connected",
      scopes: selectedScopes,
      lastSync: new Date().toISOString(),
    })

    addAuditEvent({
      id: `audit-${Date.now()}`,
      type: "connector_connected",
      entityId: connectDialog,
      entityType: "connector",
      description: `Connected ${connector?.name} with ${selectedScopes.length} scopes`,
      timestamp: new Date().toISOString(),
      userId: "p1",
    })

    setConnectDialog(null)
    setSelectedScopes([])
    toast.success(`${connector?.name} connected successfully`)
  }

  const handleDisconnect = (connectorId: string) => {
    if (!canManageIntegrations) {
      toast.error("You don't have permission to manage integrations")
      return
    }
    const conn = connectors.find((c) => c.id === connectorId)
    updateConnector(connectorId, {
      status: "disconnected",
      scopes: [],
      lastSync: undefined,
    })
    toast.success(`${conn?.name} disconnected`)
  }

  const openConnectDialog = (connectorId: string) => {
    if (!canManageIntegrations) {
      toast.error("You don't have permission to manage integrations")
      return
    }
    const conn = connectors.find((c) => c.id === connectorId)
    setSelectedScopes(conn?.scopes || [])
    setConnectDialog(connectorId)
  }

  const getStatusColor = (status: ConnectorStatus) => {
    switch (status) {
      case "connected":
        return "green"
      case "pending":
        return "amber"
      default:
        return "muted"
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-black flex items-center gap-2">
            <Settings className="h-6 w-6 text-accent-blue" />
            Integrations
          </h1>
          <p className="text-sm text-muted-foreground font-bold">
            {connectors.filter((c) => c.status === "connected").length} connected • {connectors.length} available
          </p>
        </div>
        {!canManageIntegrations && (
          <Pill variant="outline" status="warning">
            <Lock className="h-3 w-3" />
            View Only - {ROLE_LABELS[role]}
          </Pill>
        )}
      </div>

      {/* Native Integration */}
      <div className="space-y-3">
        <h2 className="text-sm font-black text-muted-foreground">Native</h2>
        {connectors
          .filter((c) => c.isNative)
          .map((conn) => {
            const Icon = CONNECTOR_ICONS[conn.id] || Settings
            return (
              <SurfaceCard key={conn.id} variant="elevated" glow="green" className="p-4">
                <div className="flex items-center gap-4">
                  <div className="p-3 rounded-xl bg-accent-green/10">
                    <Icon className="h-6 w-6 text-accent-green" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-black">{conn.name}</h3>
                      <Pill size="sm" variant="status" status="success">
                        <Check className="h-3 w-3" />
                        Active
                      </Pill>
                    </div>
                    <p className="text-xs text-muted-foreground font-bold">
                      Built-in communications • No setup required
                    </p>
                  </div>
                </div>
              </SurfaceCard>
            )
          })}
      </div>

      {/* External Integrations */}
      <div className="space-y-3">
        <h2 className="text-sm font-black text-muted-foreground">External Connectors</h2>
        <div className="grid md:grid-cols-2 gap-3">
          {connectors
            .filter((c) => !c.isNative)
            .map((conn) => {
              const Icon = CONNECTOR_ICONS[conn.id] || Settings
              const isConnected = conn.status === "connected"

              return (
                <SurfaceCard key={conn.id} variant={isConnected ? "default" : "subtle"} className="p-4">
                  <div className="flex items-start gap-3">
                    <div className={`p-2 rounded-lg ${isConnected ? "bg-accent-green/10" : "bg-surface"}`}>
                      <Icon className={`h-5 w-5 ${isConnected ? "text-accent-green" : "text-muted-foreground"}`} />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center gap-2 mb-1">
                        <h3 className="font-black">{conn.name}</h3>
                        <Pill size="sm" variant="status" status={isConnected ? "success" : "default"}>
                          {conn.status}
                        </Pill>
                      </div>
                      {isConnected && conn.lastSync && (
                        <p className="text-xs text-muted-foreground mb-2 font-bold">
                          Last sync: {new Date(conn.lastSync).toLocaleString()}
                        </p>
                      )}
                      {isConnected && conn.scopes.length > 0 && (
                        <div className="flex flex-wrap gap-1 mb-2">
                          {conn.scopes.slice(0, 2).map((scope, i) => (
                            <Pill key={i} size="sm" variant="outline">
                              {scope}
                            </Pill>
                          ))}
                          {conn.scopes.length > 2 && (
                            <Pill size="sm" variant="outline">
                              +{conn.scopes.length - 2}
                            </Pill>
                          )}
                        </div>
                      )}
                      <div className="flex gap-2">
                        {isConnected ? (
                          <>
                            <Button size="sm" variant="outline" className="gap-1 h-7 bg-transparent font-bold">
                              <RefreshCw className="h-3 w-3" />
                              Sync
                            </Button>
                            {canManageIntegrations ? (
                              <Button
                                size="sm"
                                variant="ghost"
                                className="gap-1 h-7 text-accent-red font-bold"
                                onClick={() => handleDisconnect(conn.id)}
                              >
                                <X className="h-3 w-3" />
                                Disconnect
                              </Button>
                            ) : (
                              <Button size="sm" variant="ghost" className="gap-1 h-7 font-bold" disabled>
                                <Lock className="h-3 w-3" />
                                Restricted
                              </Button>
                            )}
                          </>
                        ) : canManageIntegrations ? (
                          <Button
                            size="sm"
                            className="gap-1 h-7 bg-accent-blue hover:bg-accent-blue/90 font-bold"
                            onClick={() => openConnectDialog(conn.id)}
                          >
                            <ExternalLink className="h-3 w-3" />
                            Connect
                          </Button>
                        ) : (
                          <Button size="sm" className="gap-1 h-7 font-bold" disabled>
                            <Lock className="h-3 w-3" />
                            Connect (Restricted)
                          </Button>
                        )}
                      </div>
                    </div>
                  </div>
                </SurfaceCard>
              )
            })}
        </div>
      </div>

      {/* Connect Dialog */}
      <Dialog open={!!connectDialog} onOpenChange={() => setConnectDialog(null)}>
        <DialogContent className="bg-popover border-border/50">
          <DialogHeader>
            <DialogTitle className="font-black">Connect {connector?.name}</DialogTitle>
          </DialogHeader>
          <div className="space-y-4 pt-4">
            <p className="text-sm text-muted-foreground font-bold">
              Select the permissions you want to grant iNGEN for {connector?.name}:
            </p>

            <div className="space-y-3">
              {availableScopes.map((scope) => (
                <div key={scope} className="flex items-center gap-3">
                  <Checkbox
                    id={scope}
                    checked={selectedScopes.includes(scope)}
                    onCheckedChange={(checked) => {
                      if (checked) {
                        setSelectedScopes([...selectedScopes, scope])
                      } else {
                        setSelectedScopes(selectedScopes.filter((s) => s !== scope))
                      }
                    }}
                  />
                  <Label htmlFor={scope} className="text-sm cursor-pointer font-bold">
                    {scope}
                  </Label>
                </div>
              ))}
            </div>

            <SurfaceCard variant="subtle" className="p-3">
              <p className="text-xs text-muted-foreground font-bold">
                iNGEN uses data minimization. We store metadata and embeddings only, fetching content on demand. Your
                data stays secure.
              </p>
            </SurfaceCard>

            <div className="flex gap-2">
              <Button
                className="flex-1 bg-accent-blue hover:bg-accent-blue/90 font-bold"
                onClick={handleConnect}
                disabled={selectedScopes.length === 0}
              >
                Authorize & Connect
              </Button>
              <Button variant="outline" onClick={() => setConnectDialog(null)} className="font-bold">
                Cancel
              </Button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </div>
  )
}
