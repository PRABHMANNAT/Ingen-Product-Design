
import { 
  Target, TrendingUp, AlertCircle, Briefcase, 
  Users, ChevronUp, ChevronDown, Brain, Zap, 
  ShieldCheck, Activity, DollarSign 
} from "lucide-react"

export const FOUNDER_DATA = {
  focusRadar: [
    { label: "Product Vision", value: 80, fullMark: 100 },
    { label: "Hiring", value: 65, fullMark: 100 },
    { label: "Fundraising", value: 40, fullMark: 100 },
    { label: "Sales", value: 90, fullMark: 100 },
    { label: "Ops", value: 50, fullMark: 100 },
    { label: "Marketing", value: 70, fullMark: 100 },
  ],
  topFocusActions: [
    { id: 1, type: "urgent", label: "Review pricing before shipment", impact: "High Leverage", icon: DollarSign, color: "text-blue-400" },
    { id: 2, type: "blocking", label: "Approve Hiring Batch #2", impact: "Unblocks 12 tasks", icon: Users, color: "text-emerald-400" },
    { id: 3, type: "critical", label: "Revisit runway assumptions", impact: "4 Warnings", icon: AlertCircle, color: "text-red-400" },
  ],
  leverage: {
    dependency: { current: 63, delta: -9, trend: "down" },
    clarity: { current: 88, delta: +8, trend: "up" },
    chaos: { current: 30, delta: -7, trend: "down" },
    momentum: { current: 74, delta: +9, trend: "up" },
  },
  attentionHeatmap: [
    { dept: "Engineering", load: 12, status: "Overloaded", color: "bg-red-500" },
    { dept: "Sales", load: 4, status: "Active", color: "bg-emerald-500" },
    { dept: "Legal", load: 2, status: "Stable", color: "bg-blue-500" },
    { dept: "Product", load: -18, status: "Starving", color: "bg-orange-500" },
  ],
  runway: {
    current: 13,
    hiringRamp: 8,
    fasterSales: 17,
    burnRate: 142000,
  },
  narrative: {
    status: "Stable",
    message: "Narrative is stable, no drift detected.",
    checks: [
      { label: "Feature Alignment", status: "pass" },
      { label: "Sales Script", status: "pass" },
      { label: "Internal Language", status: "pass" },
    ]
  },
  wellbeing: {
    meetingsPerWeek: 34,
    makerTime: 12, // percentage (low!)
    focusFragmentation: 68, // high!
    afterHours: 4,
  },
  truths: [
    { id: 1, statement: "Enterprise will pay $5k/mo", status: "unproven", confidence: 40 },
    { id: 2, statement: "Users need X to adopt", status: "false", confidence: 85 },
    { id: 3, statement: "Churn improving with fix", status: "verified", confidence: 98 },
  ],
  forecast: {
    shipping: "On Track",
    revenue: "Confidence Interval: $85k - $110k",
    summary: "You are on track if PRD-9 resolves by Wednesday and pricing experiment B outperforms by 12%."
  },
  phantom: {
    actions: [
      "Screening 4 Candidates for Head of Sales",
      "Drafting Q3 Investor Update",
      "Monitoring Server Load Spikes",
    ]
  }
}
