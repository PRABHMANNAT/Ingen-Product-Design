"use client"

import { useINGENStore } from "@/lib/store"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Pill } from "@/components/ingen/pill"
import { Button } from "@/components/ui/button"
import {
  Heart,
  AlertTriangle,
  CheckCircle2,
  Clock,
  Calendar,
  Phone,
  Mail,
  ArrowRight,
  Play,
  Zap,
  Bot,
  Star,
  Activity,
  RefreshCw,
  BarChart3,
} from "lucide-react"

// Health Score Distribution
function HealthDistribution() {
  const segments = [
    { label: "Healthy", count: 45, percentage: 60, color: "#10b981" },
    { label: "At Risk", count: 22, percentage: 29, color: "#f59e0b" },
    { label: "Critical", count: 8, percentage: 11, color: "#ef4444" },
  ]

  return (
    <div className="space-y-3">
      {segments.map((segment, i) => (
        <div key={i}>
          <div className="flex items-center justify-between mb-1">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full" style={{ backgroundColor: segment.color }} />
              <span className="text-sm font-bold">{segment.label}</span>
            </div>
            <span className="text-sm font-black">
              {segment.count} <span className="text-muted-foreground font-normal text-xs">({segment.percentage}%)</span>
            </span>
          </div>
          <div className="h-2 bg-white/10 rounded-full overflow-hidden">
            <div
              className="h-full rounded-full"
              style={{ width: `${segment.percentage}%`, backgroundColor: segment.color }}
            />
          </div>
        </div>
      ))}
    </div>
  )
}

// At-Risk Accounts
function AtRiskAccounts() {
  const accounts = [
    { name: "TechCorp", health: 32, mrr: "$4.2K", reason: "No login 14d", daysSince: 14, trend: "down" },
    { name: "StartupXYZ", health: 45, mrr: "$2.8K", reason: "Support tickets", daysSince: 7, trend: "down" },
    { name: "BigEnterprise", health: 28, mrr: "$12K", reason: "Champion left", daysSince: 3, trend: "critical" },
  ]

  return (
    <div className="space-y-2">
      {accounts.map((account, i) => (
        <div key={i} className="p-3 rounded-lg bg-white/5 hover:bg-white/10 transition-colors cursor-pointer">
          <div className="flex items-start justify-between mb-2">
            <div>
              <p className="text-sm font-black">{account.name}</p>
              <p className="text-xs text-muted-foreground">{account.reason}</p>
            </div>
            <div className="text-right">
              <p className={`text-lg font-black ${account.health >= 50 ? "text-accent-amber" : "text-accent-red"}`}>
                {account.health}
              </p>
              <p className="text-xs text-muted-foreground">{account.mrr}/mo</p>
            </div>
          </div>
          <div className="flex items-center justify-between">
            <Pill size="sm" variant="status" status={account.trend === "critical" ? "error" : "warning"}>
              {account.daysSince}d since activity
            </Pill>
            <ArrowRight className="h-3.5 w-3.5 text-muted-foreground" />
          </div>
        </div>
      ))}
    </div>
  )
}

// Renewal Pipeline
function RenewalPipeline() {
  const renewals = [
    { name: "Acme Corp", date: "Jan 15", value: "$24K", status: "confirmed", health: 92 },
    { name: "TechStart", date: "Jan 22", value: "$8.4K", status: "at-risk", health: 58 },
    { name: "GlobalInc", date: "Feb 1", value: "$36K", status: "pending", health: 78 },
  ]

  return (
    <div className="space-y-2">
      {renewals.map((renewal, i) => (
        <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/5">
          <div
            className={`w-10 h-10 rounded-lg flex items-center justify-center text-sm font-black ${
              renewal.status === "confirmed"
                ? "bg-accent-green/20 text-accent-green"
                : renewal.status === "at-risk"
                  ? "bg-accent-red/20 text-accent-red"
                  : "bg-accent-blue/20 text-accent-blue"
            }`}
          >
            {renewal.health}
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold">{renewal.name}</p>
            <p className="text-xs text-muted-foreground">Renews {renewal.date}</p>
          </div>
          <div className="text-right">
            <p className="text-sm font-black text-accent-green">{renewal.value}</p>
            <Pill
              size="sm"
              variant="status"
              status={renewal.status === "confirmed" ? "success" : renewal.status === "at-risk" ? "error" : "info"}
            >
              {renewal.status}
            </Pill>
          </div>
        </div>
      ))}
    </div>
  )
}

// NPS Trend
function NPSTrend() {
  const score = 72
  const trend = "+8"
  const responses = 124

  const radius = 40
  const circumference = 2 * Math.PI * radius
  const strokeDashoffset = circumference - ((score + 100) / 200) * circumference

  return (
    <div className="flex items-center gap-6">
      <div className="relative">
        <svg width="100" height="100" className="transform -rotate-90">
          <circle cx="50" cy="50" r={radius} fill="none" stroke="rgba(255,255,255,0.1)" strokeWidth="8" />
          <circle
            cx="50"
            cy="50"
            r={radius}
            fill="none"
            stroke={score >= 50 ? "#10b981" : score >= 0 ? "#f59e0b" : "#ef4444"}
            strokeWidth="8"
            strokeLinecap="round"
            strokeDasharray={circumference}
            strokeDashoffset={strokeDashoffset}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-2xl font-black">{score}</span>
          <span className="text-[10px] text-muted-foreground font-bold">NPS</span>
        </div>
      </div>
      <div className="flex-1 space-y-2">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold">Trend</span>
          <span className="text-xs font-black text-accent-green">{trend} pts</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold">Responses</span>
          <span className="text-xs font-black">{responses}</span>
        </div>
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold">Grade</span>
          <Pill size="sm" variant="status" status="success">
            Excellent
          </Pill>
        </div>
      </div>
    </div>
  )
}

// Today's Touchpoints
function TodayTouchpoints() {
  const touchpoints = [
    { type: "call", customer: "TechCorp", reason: "Health check", time: "10:00 AM", status: "upcoming" },
    { type: "email", customer: "StartupXYZ", reason: "Onboarding follow-up", time: "11:30 AM", status: "done" },
    { type: "meeting", customer: "BigEnterprise", reason: "QBR", time: "2:00 PM", status: "upcoming" },
  ]

  return (
    <div className="space-y-2">
      {touchpoints.map((tp, i) => (
        <div key={i} className="flex items-center gap-3 p-2.5 rounded-lg bg-white/5">
          <div
            className={`w-8 h-8 rounded-lg flex items-center justify-center ${
              tp.type === "call"
                ? "bg-accent-green/20"
                : tp.type === "email"
                  ? "bg-accent-blue/20"
                  : "bg-accent-purple/20"
            }`}
          >
            {tp.type === "call" && <Phone className="h-4 w-4 text-accent-green" />}
            {tp.type === "email" && <Mail className="h-4 w-4 text-accent-blue" />}
            {tp.type === "meeting" && <Calendar className="h-4 w-4 text-accent-purple" />}
          </div>
          <div className="flex-1">
            <p className="text-sm font-bold">{tp.customer}</p>
            <p className="text-xs text-muted-foreground">
              {tp.reason} • {tp.time}
            </p>
          </div>
          {tp.status === "done" ? (
            <CheckCircle2 className="h-4 w-4 text-accent-green" />
          ) : (
            <Clock className="h-4 w-4 text-muted-foreground" />
          )}
        </div>
      ))}
    </div>
  )
}

// Churn Metrics
function ChurnMetrics() {
  return (
    <div className="grid grid-cols-2 gap-3">
      <div className="p-3 rounded-lg bg-white/5">
        <p className="text-xs text-muted-foreground font-bold">Logo Churn</p>
        <p className="text-xl font-black">2.1%</p>
        <p className="text-xs text-accent-green font-bold">-0.3% MoM</p>
      </div>
      <div className="p-3 rounded-lg bg-white/5">
        <p className="text-xs text-muted-foreground font-bold">Revenue Churn</p>
        <p className="text-xl font-black">1.8%</p>
        <p className="text-xs text-accent-green font-bold">-0.5% MoM</p>
      </div>
      <div className="p-3 rounded-lg bg-white/5">
        <p className="text-xs text-muted-foreground font-bold">Net Retention</p>
        <p className="text-xl font-black">112%</p>
        <p className="text-xs text-accent-green font-bold">+4% MoM</p>
      </div>
      <div className="p-3 rounded-lg bg-white/5">
        <p className="text-xs text-muted-foreground font-bold">Expansion</p>
        <p className="text-xl font-black">$18K</p>
        <p className="text-xs text-accent-green font-bold">This month</p>
      </div>
    </div>
  )
}

export default function CustomerSuccessHomePage() {
  const { setCommandPaletteOpen } = useINGENStore()

  const quickActions = ["/health-check", "/schedule-qbr", "/send-survey", "/flag-risk"]

  return (
    <div className="max-w-6xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black flex items-center gap-3">
            <Heart className="h-8 w-8 text-accent-pink" />
            Customer Success
          </h1>
          <p className="text-sm text-muted-foreground font-bold mt-1">75 accounts • 8 need attention today</p>
        </div>
        <Pill variant="outline" status="info">
          <Clock className="h-3 w-3" />
          {new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
        </Pill>
      </div>

      {/* KPIs */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
        <SurfaceCard className="p-4">
          <div className="flex items-center justify-between mb-2">
            <Heart className="h-4 w-4 text-accent-green" />
            <Pill size="sm" variant="status" status="success">
              +5
            </Pill>
          </div>
          <p className="text-2xl font-black">78</p>
          <p className="text-xs text-muted-foreground font-bold">Avg Health Score</p>
        </SurfaceCard>
        <SurfaceCard className="p-4">
          <div className="flex items-center justify-between mb-2">
            <RefreshCw className="h-4 w-4 text-accent-blue" />
            <Pill size="sm" variant="status" status="info">
              $68K
            </Pill>
          </div>
          <p className="text-2xl font-black">12</p>
          <p className="text-xs text-muted-foreground font-bold">Renewals This Month</p>
        </SurfaceCard>
        <SurfaceCard className="p-4">
          <div className="flex items-center justify-between mb-2">
            <AlertTriangle className="h-4 w-4 text-accent-amber" />
            <Pill size="sm" variant="status" status="warning">
              -2
            </Pill>
          </div>
          <p className="text-2xl font-black">8</p>
          <p className="text-xs text-muted-foreground font-bold">At-Risk Accounts</p>
        </SurfaceCard>
        <SurfaceCard className="p-4">
          <div className="flex items-center justify-between mb-2">
            <Star className="h-4 w-4 text-accent-amber" />
            <Pill size="sm" variant="status" status="success">
              +8
            </Pill>
          </div>
          <p className="text-2xl font-black">72</p>
          <p className="text-xs text-muted-foreground font-bold">NPS Score</p>
        </SurfaceCard>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Left - Health & Churn */}
        <div className="space-y-4">
          <SurfaceCard className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <Activity className="h-4 w-4 text-accent-green" />
              <span className="text-sm font-black">Health Distribution</span>
            </div>
            <HealthDistribution />
          </SurfaceCard>

          <SurfaceCard className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <BarChart3 className="h-4 w-4 text-accent-blue" />
              <span className="text-sm font-black">Retention Metrics</span>
            </div>
            <ChurnMetrics />
          </SurfaceCard>
        </div>

        {/* Middle - At-Risk & NPS */}
        <div className="space-y-4">
          <SurfaceCard className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-4 w-4 text-accent-red" />
                <span className="text-sm font-black">At-Risk Accounts</span>
              </div>
              <Button variant="ghost" size="sm" className="text-xs h-6">
                View All
              </Button>
            </div>
            <AtRiskAccounts />
          </SurfaceCard>

          <SurfaceCard className="p-4 border-l-2 border-accent-pink">
            <div className="flex items-start gap-3">
              <div className="p-2 rounded-lg bg-accent-pink/10">
                <Bot className="h-4 w-4 text-accent-pink" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-black mb-1">AI Health Monitor</p>
                <p className="text-xs text-muted-foreground leading-relaxed">
                  <span className="text-foreground font-black">BigEnterprise</span> shows churn risk - champion left
                  last week. Schedule exec intro ASAP. <span className="text-foreground font-black">TechCorp</span>{" "}
                  hasn't logged in for 14 days - consider sending re-engagement email.{" "}
                  <span className="text-foreground font-black">3 renewals</span> need attention this week.
                </p>
              </div>
            </div>
          </SurfaceCard>
        </div>

        {/* Right - Renewals & Touchpoints */}
        <div className="space-y-4">
          <SurfaceCard className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <Star className="h-4 w-4 text-accent-amber" />
              <span className="text-sm font-black">NPS Score</span>
            </div>
            <NPSTrend />
          </SurfaceCard>

          <SurfaceCard className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <RefreshCw className="h-4 w-4 text-accent-green" />
                <span className="text-sm font-black">Upcoming Renewals</span>
              </div>
              <span className="text-xs text-muted-foreground font-bold">$68K ARR</span>
            </div>
            <RenewalPipeline />
          </SurfaceCard>

          <SurfaceCard className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <Calendar className="h-4 w-4 text-accent-blue" />
              <span className="text-sm font-black">Today's Touchpoints</span>
            </div>
            <TodayTouchpoints />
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
            className="text-xs bg-surface/50 border-border/50 hover:bg-surface hover:border-accent-pink/50 font-bold"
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
