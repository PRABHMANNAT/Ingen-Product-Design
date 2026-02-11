"use client"

import { useINGENStore } from "@/lib/store"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Pill } from "@/components/ingen/pill"
import { Button } from "@/components/ui/button"
import {
  GitBranch,
  GitPullRequest,
  GitMerge,
  Terminal,
  Clock,
  CheckCircle2,
  XCircle,
  Zap,
  Play,
  Bot,
  Server,
  Activity,
  Bug,
  Gauge,
  ExternalLink,
  RefreshCw,
  Shield,
  Flame,
} from "lucide-react"

// CI/CD Pipeline Status
function PipelineStatus() {
  const pipelines = [
    { name: "main", status: "success", commit: "feat: add auth", time: "2m ago", duration: "3m 24s" },
    { name: "staging", status: "running", commit: "fix: navbar", time: "5m ago", duration: "1m 12s" },
    { name: "feature/checkout", status: "failed", commit: "wip: checkout", time: "1h ago", duration: "4m 58s" },
  ]

  return (
    <div className="space-y-2">
      {pipelines.map((pipeline, i) => (
        <div
          key={i}
          className="flex items-center gap-3 p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer"
        >
          <div
            className={`w-3 h-3 rounded-full ${
              pipeline.status === "success"
                ? "bg-accent-green"
                : pipeline.status === "running"
                  ? "bg-accent-blue animate-pulse"
                  : "bg-accent-red"
            }`}
          />
          <div className="flex-1 min-w-0">
            <div className="flex items-center gap-2">
              <GitBranch className="h-3.5 w-3.5 text-muted-foreground" />
              <span className="text-sm font-bold">{pipeline.name}</span>
            </div>
            <p className="text-xs text-muted-foreground truncate">{pipeline.commit}</p>
          </div>
          <div className="text-right">
            <p className="text-xs font-bold">{pipeline.duration}</p>
            <p className="text-[10px] text-muted-foreground">{pipeline.time}</p>
          </div>
          {pipeline.status === "success" && <CheckCircle2 className="h-4 w-4 text-accent-green" />}
          {pipeline.status === "running" && <RefreshCw className="h-4 w-4 text-accent-blue animate-spin" />}
          {pipeline.status === "failed" && <XCircle className="h-4 w-4 text-accent-red" />}
        </div>
      ))}
    </div>
  )
}

// Pull Requests
function PullRequests() {
  const prs = [
    {
      id: 234,
      title: "feat: implement OAuth2 flow",
      author: "sarah",
      reviews: 2,
      approved: true,
      additions: 342,
      deletions: 28,
      comments: 5,
    },
    {
      id: 231,
      title: "fix: race condition in auth",
      author: "james",
      reviews: 1,
      approved: false,
      additions: 45,
      deletions: 12,
      comments: 8,
    },
    {
      id: 228,
      title: "refactor: extract utils",
      author: "emma",
      reviews: 3,
      approved: true,
      additions: 156,
      deletions: 289,
      comments: 2,
    },
  ]

  return (
    <div className="space-y-2">
      {prs.map((pr) => (
        <div key={pr.id} className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer group">
          <div className="flex items-start gap-3">
            <GitPullRequest className={`h-4 w-4 mt-0.5 ${pr.approved ? "text-accent-green" : "text-accent-purple"}`} />
            <div className="flex-1 min-w-0">
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold truncate">{pr.title}</span>
                <span className="text-xs text-muted-foreground">#{pr.id}</span>
              </div>
              <div className="flex items-center gap-3 mt-1.5 text-xs text-muted-foreground">
                <span>@{pr.author}</span>
                <span className="text-accent-green">+{pr.additions}</span>
                <span className="text-accent-red">-{pr.deletions}</span>
                <span className="flex items-center gap-1">
                  <CheckCircle2 className="h-3 w-3" /> {pr.reviews}
                </span>
              </div>
            </div>
            {pr.approved ? (
              <Pill size="sm" variant="status" status="success">
                Approved
              </Pill>
            ) : (
              <Pill size="sm" variant="status" status="warning">
                Review
              </Pill>
            )}
          </div>
        </div>
      ))}
    </div>
  )
}

// System Health Metrics
function SystemHealth() {
  const metrics = [
    { name: "API Latency", value: "45ms", status: "good", trend: "down" },
    { name: "Error Rate", value: "0.02%", status: "good", trend: "down" },
    { name: "CPU Usage", value: "34%", status: "good", trend: "stable" },
    { name: "Memory", value: "62%", status: "warning", trend: "up" },
  ]

  return (
    <div className="grid grid-cols-2 gap-3">
      {metrics.map((metric, i) => (
        <div key={i} className="p-3 rounded-lg bg-white/5">
          <div className="flex items-center justify-between mb-1">
            <span className="text-xs text-muted-foreground font-bold">{metric.name}</span>
            <div
              className={`w-2 h-2 rounded-full ${metric.status === "good" ? "bg-accent-green" : "bg-accent-amber"}`}
            />
          </div>
          <p className="text-xl font-black">{metric.value}</p>
        </div>
      ))}
    </div>
  )
}

// Tech Debt Tracker
function TechDebt() {
  const items = [
    { name: "Migrate to TypeScript strict", priority: "high", effort: "L", age: "45d" },
    { name: "Update React to v19", priority: "medium", effort: "M", age: "12d" },
    { name: "Refactor auth module", priority: "high", effort: "XL", age: "67d" },
  ]

  return (
    <div className="space-y-2">
      {items.map((item, i) => (
        <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/5">
          <div className={`w-1.5 h-8 rounded-full ${item.priority === "high" ? "bg-accent-red" : "bg-accent-amber"}`} />
          <div className="flex-1">
            <p className="text-sm font-bold">{item.name}</p>
            <div className="flex items-center gap-2 mt-0.5">
              <span className="text-[10px] text-muted-foreground">Effort: {item.effort}</span>
              <span className="text-[10px] text-muted-foreground">Age: {item.age}</span>
            </div>
          </div>
          <Pill size="sm" variant="status" status={item.priority === "high" ? "error" : "warning"}>
            {item.priority}
          </Pill>
        </div>
      ))}
    </div>
  )
}

// Deployment History
function DeploymentHistory() {
  const deployments = [
    { version: "v2.4.3", env: "production", status: "success", time: "Today 14:23", author: "sarah" },
    { version: "v2.4.2", env: "production", status: "success", time: "Yesterday", author: "james" },
    { version: "v2.4.3-rc1", env: "staging", status: "success", time: "Today 12:05", author: "sarah" },
  ]

  return (
    <div className="space-y-2">
      {deployments.map((deploy, i) => (
        <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/5">
          <Server className={`h-4 w-4 ${deploy.env === "production" ? "text-accent-green" : "text-accent-blue"}`} />
          <div className="flex-1">
            <div className="flex items-center gap-2">
              <span className="text-sm font-bold">{deploy.version}</span>
              <Pill size="sm" variant="outline">
                {deploy.env}
              </Pill>
            </div>
            <p className="text-xs text-muted-foreground">
              by @{deploy.author} • {deploy.time}
            </p>
          </div>
          <CheckCircle2 className="h-4 w-4 text-accent-green" />
        </div>
      ))}
    </div>
  )
}

// Sprint Progress
function SprintProgress() {
  const sprint = {
    name: "Sprint 24",
    daysLeft: 5,
    completed: 18,
    total: 24,
    velocity: 22,
  }

  const progress = (sprint.completed / sprint.total) * 100

  return (
    <div>
      <div className="flex items-center justify-between mb-3">
        <div>
          <p className="text-sm font-black">{sprint.name}</p>
          <p className="text-xs text-muted-foreground">{sprint.daysLeft} days remaining</p>
        </div>
        <div className="text-right">
          <p className="text-sm font-black">
            {sprint.completed}/{sprint.total}
          </p>
          <p className="text-xs text-muted-foreground">points completed</p>
        </div>
      </div>
      <div className="h-2 bg-white/10 rounded-full overflow-hidden">
        <div className="h-full bg-accent-blue rounded-full transition-all" style={{ width: `${progress}%` }} />
      </div>
      <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
        <span>Velocity: {sprint.velocity} pts/sprint</span>
        <span className={progress >= 75 ? "text-accent-green" : "text-accent-amber"}>
          {progress >= 75 ? "On Track" : "Behind"}
        </span>
      </div>
    </div>
  )
}

// On-Call Status
function OnCallStatus() {
  return (
    <div className="flex items-center gap-4 p-3 rounded-lg bg-white/5">
      <div className="w-10 h-10 rounded-full bg-accent-green/20 flex items-center justify-center">
        <Shield className="h-5 w-5 text-accent-green" />
      </div>
      <div className="flex-1">
        <p className="text-sm font-bold">On-Call: @james</p>
        <p className="text-xs text-muted-foreground">Next: @sarah (Tomorrow 9am)</p>
      </div>
      <div className="text-right">
        <p className="text-lg font-black text-accent-green">0</p>
        <p className="text-[10px] text-muted-foreground">Active Incidents</p>
      </div>
    </div>
  )
}

export default function EngineeringHomePage() {
  const { setCommandPaletteOpen } = useINGENStore()

  const quickActions = ["/deploy", "/create-pr", "/run-tests", "/check-logs"]

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black flex items-center gap-3">
            <Terminal className="h-8 w-8 text-accent-green" />
            Engineering Hub
          </h1>
          <p className="text-sm text-muted-foreground font-bold mt-1">
            3 PRs awaiting review • All systems operational
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="outline" size="sm" className="text-xs font-bold bg-transparent">
            <ExternalLink className="h-3 w-3 mr-1.5" />
            GitHub
          </Button>
          <Pill variant="outline" status="info">
            <Clock className="h-3 w-3" />
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
          </Pill>
        </div>
      </div>

      {/* On-Call & Health */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
        <OnCallStatus />
        <SurfaceCard className="p-4">
          <div className="flex items-center gap-2 mb-3">
            <Activity className="h-4 w-4 text-accent-green" />
            <span className="text-sm font-black">System Health</span>
            <Pill size="sm" variant="status" status="success" className="ml-auto">
              All Good
            </Pill>
          </div>
          <SystemHealth />
        </SurfaceCard>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left - CI/CD & Deployments */}
        <div className="space-y-4">
          <SurfaceCard className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Flame className="h-4 w-4 text-accent-amber" />
                <span className="text-sm font-black">CI/CD Pipelines</span>
              </div>
              <Button variant="ghost" size="sm" className="text-xs h-6">
                View All
              </Button>
            </div>
            <PipelineStatus />
          </SurfaceCard>

          <SurfaceCard className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <Server className="h-4 w-4 text-accent-green" />
              <span className="text-sm font-black">Recent Deployments</span>
            </div>
            <DeploymentHistory />
          </SurfaceCard>
        </div>

        {/* Middle - PRs */}
        <div className="space-y-4">
          <SurfaceCard className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <GitPullRequest className="h-4 w-4 text-accent-purple" />
                <span className="text-sm font-black">Pull Requests</span>
              </div>
              <Button variant="ghost" size="sm" className="text-xs h-6">
                + New PR
              </Button>
            </div>
            <PullRequests />
          </SurfaceCard>

          <SurfaceCard className="p-4 border-l-2 border-accent-pink">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-accent-pink/10">
                <Bot className="h-4 w-4 text-accent-pink" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-black mb-1">AI Code Review</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  PR <span className="text-foreground font-black">#234</span> looks good, found{" "}
                  <span className="text-foreground font-black">2 minor suggestions</span>. The auth refactor in{" "}
                  <span className="text-foreground font-black">#231</span> needs test coverage. Consider enabling{" "}
                  <span className="text-foreground font-black">strict mode</span> before the next release.
                </p>
              </div>
            </div>
          </SurfaceCard>
        </div>

        {/* Right - Sprint & Debt */}
        <div className="space-y-4">
          <SurfaceCard className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <Gauge className="h-4 w-4 text-accent-blue" />
              <span className="text-sm font-black">Sprint Progress</span>
            </div>
            <SprintProgress />
          </SurfaceCard>

          <SurfaceCard className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Bug className="h-4 w-4 text-accent-red" />
                <span className="text-sm font-black">Tech Debt</span>
              </div>
              <span className="text-xs text-muted-foreground font-bold">3 items</span>
            </div>
            <TechDebt />
          </SurfaceCard>

          <SurfaceCard className="p-4">
            <div className="flex items-center gap-2 mb-3">
              <Activity className="h-4 w-4 text-accent-blue" />
              <span className="text-sm font-black">Recent Commits</span>
            </div>
            <div className="space-y-2 text-xs">
              <div className="flex items-center gap-2 p-2 rounded bg-white/5">
                <GitMerge className="h-3.5 w-3.5 text-accent-purple" />
                <span className="text-muted-foreground truncate flex-1">feat: implement OAuth2</span>
                <span className="text-muted-foreground">2m</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded bg-white/5">
                <GitMerge className="h-3.5 w-3.5 text-accent-green" />
                <span className="text-muted-foreground truncate flex-1">fix: navbar responsive</span>
                <span className="text-muted-foreground">15m</span>
              </div>
              <div className="flex items-center gap-2 p-2 rounded bg-white/5">
                <GitMerge className="h-3.5 w-3.5 text-accent-blue" />
                <span className="text-muted-foreground truncate flex-1">chore: update deps</span>
                <span className="text-muted-foreground">1h</span>
              </div>
            </div>
          </SurfaceCard>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="flex items-center gap-2 flex-wrap">
        <span className="text-xs text-muted-foreground font-bold flex items-center gap-1">
          <Zap className="h-3 w-3 text-accent-pink" />
          Quick Run
        </span>
        {quickActions.map((action) => (
          <Button
            key={action}
            variant="outline"
            size="sm"
            className="text-xs bg-surface/50 border-border/50 hover:bg-surface hover:border-accent-green/50 font-bold"
            onClick={() => setCommandPaletteOpen(true)}
          >
            <Play className="h-3 w-3 mr-1" />
            {action}
          </Button>
        ))}
      </div>
    </div>
  )
}
