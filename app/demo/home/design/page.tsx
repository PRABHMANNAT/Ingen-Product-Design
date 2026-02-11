"use client"

import { useState } from "react"
import { useINGENStore } from "@/lib/store"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Pill } from "@/components/ingen/pill"
import { Button } from "@/components/ui/button"
import { motion, AnimatePresence } from "framer-motion"
import {
  Palette,
  Layers,
  Eye,
  Figma,
  Grid3X3,
  Type,
  Droplets,
  CheckCircle2,
  MessageSquare,
  Clock,
  ArrowRight,
  ExternalLink,
  Play,
  Zap,
  Component,
  PenTool,
  Layout,
  Monitor,
  Smartphone,
  Tablet,
  Bot,
  Users,
  Scan,
  Wand2,
  AlertTriangle,
  Move,
  History,
  FileCode,
  Image as ImageIcon,
  MousePointer2,
  Search,
  Check,
  X
} from "lucide-react"

// --- SUB-COMPONENTS ---

function AutoComponentBuilder({ onClose }: { onClose: () => void }) {
  const [step, setStep] = useState<'upload' | 'scanning' | 'code'>('upload')

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
      <motion.div initial={{ scale: 0.95 }} animate={{ scale: 1 }} className="bg-[#0a0f0d] border border-white/10 w-full max-w-4xl rounded-xl overflow-hidden shadow-2xl flex h-[600px]">
        {/* Left: Preview */}
        <div className="w-1/2 bg-white/5 border-r border-white/10 p-6 flex flex-col items-center justify-center relative">
          {step === 'upload' && (
            <div className="text-center space-y-4">
              <div className="w-20 h-20 bg-white/5 rounded-2xl flex items-center justify-center mx-auto border-2 border-dashed border-white/10">
                <ImageIcon className="h-8 w-8 text-muted-foreground" />
              </div>
              <div>
                <h3 className="font-bold text-lg">Drop Screenshot Here</h3>
                <p className="text-sm text-muted-foreground">or Paste (Cmd+V)</p>
              </div>
              <Button onClick={() => setStep('scanning')} className="bg-white text-black hover:bg-white/90">
                Simulate Upload
              </Button>
            </div>
          )}
          {(step === 'scanning' || step === 'code') && (
            <>
              <img src="/placeholder.svg?height=400&width=300" alt="Preview" className="rounded-lg shadow-2xl opacity-50" />
              {step === 'scanning' && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50 backdrop-blur-[2px]">
                  <div className="flex flex-col items-center gap-2">
                    <Scan className="h-8 w-8 text-emerald-500 animate-pulse" />
                    <span className="text-xs font-mono text-emerald-500">ANALYZING LAYOUT...</span>
                  </div>
                </div>
              )}
            </>
          )}
        </div>

        {/* Right: Code / Controls */}
        <div className="w-1/2 p-6 flex flex-col">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center gap-2">
              <Bot className="h-5 w-5 text-emerald-500" />
              <h2 className="font-bold">Component Blacksmith</h2>
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}><X className="h-4 w-4" /></Button>
          </div>

          {step === 'upload' && (
            <div className="space-y-4 text-sm text-muted-foreground">
              <p>I can verify spacing, identifying tokens, and generate production-ready React/Tailwind code from any visual input.</p>
              <ul className="space-y-2">
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> Auto-Token Matching</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> Responsive Layouts</li>
                <li className="flex items-center gap-2"><Check className="h-4 w-4 text-emerald-500" /> ShadCN Compatible</li>
              </ul>
            </div>
          )}

          {step === 'scanning' && setTimeout(() => setStep('code'), 2500) && (
            <div className="flex-1 space-y-2 font-mono text-xs text-green-400 p-4 bg-black rounded-lg border border-white/10 overflow-hidden">
              <div>{`> detecting_layers... DONE`}</div>
              <div>{`> matching_found: "Button (Primary)"`}</div>
              <div>{`> matching_found: "Card_Surface_02"`}</div>
              <div>{`> generating_jsx...`}</div>
              <div className="animate-pulse">_</div>
            </div>
          )}

          {step === 'code' && (
            <div className="flex-1 flex flex-col gap-4">
              <div className="p-4 bg-[#111] rounded-lg border border-white/10 font-mono text-xs text-white/70 h-64 overflow-y-auto">
                <span className="text-pink-400">export default</span> <span className="text-blue-400">function</span> <span className="text-yellow-400">PaymentCard</span>() {'{'}<br />
                &nbsp;&nbsp;<span className="text-pink-400">return</span> (<br />
                &nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-green-400">Card</span> className=<span className="text-orange-300">"p-6 bg-surface-01"</span>&gt;<br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&lt;<span className="text-green-400">h3</span>&gt;Plan Details&lt;/<span className="text-green-400">h3</span>&gt;<br />
                &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp;...<br />
                &nbsp;&nbsp;&nbsp;&nbsp;&lt;/<span className="text-green-400">Card</span>&gt;<br />
                &nbsp;&nbsp;)<br />
                {'}'}
              </div>
              <div className="grid grid-cols-2 gap-3">
                <Button className="w-full bg-[#1E1E1E] hover:bg-[#2C2C2C]"><Figma className="h-4 w-4 mr-2" /> Export to Figma</Button>
                <Button className="w-full bg-blue-600 hover:bg-blue-500"><FileCode className="h-4 w-4 mr-2" /> Copy React</Button>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    </motion.div>
  )
}

function QAScannerModule() {
  const issues = [
    { id: 1, type: "Contrast", desc: "Text on 'Secondary Button' fails AA", loc: "Checkout / Payment", sev: "high" },
    { id: 2, type: "Spacing", desc: "Inconsistent padding (24px vs 20px)", loc: "Settings / Profile", sev: "low" },
    { id: 3, type: "Shadow", desc: "Non-token shadow used: 0px 4px 12px...", loc: "Dashboard / Widget", sev: "med" },
  ]

  return (
    <SurfaceCard className="p-4">
      <div className="flex justify-between items-center mb-4">
        <div className="flex items-center gap-2">
          <Scan className="h-4 w-4 text-accent-amber" />
          <span className="text-sm font-black">Design QA Scanner</span>
        </div>
        <Button size="sm" variant="ghost" className="text-xs h-6">Run Scan</Button>
      </div>
      <div className="space-y-3">
        {issues.map(issue => (
          <div key={issue.id} className="flex gap-3 p-2 bg-white/5 rounded-lg border border-white/5 group hover:border-white/20 transition-colors">
            <div className={`w-1 h-full rounded-full ${issue.sev === 'high' ? 'bg-red-500' : issue.sev === 'med' ? 'bg-amber-500' : 'bg-blue-500'}`} />
            <div className="flex-1">
              <div className="flex justify-between">
                <span className="text-xs font-bold text-white">{issue.type} Issue</span>
                <span className="text-[10px] text-muted-foreground uppercase">{issue.loc}</span>
              </div>
              <p className="text-xs text-muted-foreground line-clamp-1">{issue.desc}</p>
            </div>
            <Button size="icon" variant="ghost" className="h-6 w-6 opacity-0 group-hover:opacity-100"><Wand2 className="h-3 w-3 text-emerald-400" /></Button>
          </div>
        ))}
        <div className="pt-2 text-center text-[10px] text-muted-foreground flex items-center justify-center gap-1">
          <CheckCircle2 className="h-3 w-3 text-emerald-500" />
          142 screens passed checks
        </div>
      </div>
    </SurfaceCard>
  )
}

function AtomicUpdateManager() {
  return (
    <SurfaceCard className="p-4">
      <div className="flex items-center gap-2 mb-4">
        <Grid3X3 className="h-4 w-4 text-accent-purple" />
        <span className="text-sm font-black">Atomic Update Manager</span>
      </div>
      <div className="bg-black/20 rounded-lg p-3 border border-white/10 mb-3">
        <div className="flex justify-between items-center mb-2">
          <span className="text-xs text-muted-foreground">Proposed Change:</span>
          <Pill size="sm" status="warning">Draft</Pill>
        </div>
        <div className="flex items-center gap-2 text-sm font-mono">
          <span className="w-4 h-4 rounded bg-blue-500 block" />
          <span className="line-through text-white/50">primary-500</span>
          <ArrowRight className="h-3 w-3 text-white/50" />
          <span className="w-4 h-4 rounded bg-indigo-500 block" />
          <span className="text-indigo-400">primary-new</span>
        </div>
      </div>
      <div className="space-y-2">
        <div className="text-[10px] font-bold uppercase tracking-wider text-muted-foreground">Predicted Impact</div>
        <div className="flex justify-between items-center text-xs p-2 bg-red-500/10 border border-red-500/20 rounded">
          <span className="text-red-300 font-bold">🚨 Breaks 3 Critical Screens</span>
          <span className="text-red-400 underline cursor-pointer">View</span>
        </div>
        <div className="flex justify-between items-center text-xs p-2 bg-emerald-500/10 border border-emerald-500/20 rounded">
          <span className="text-emerald-300 font-bold">Safe for 45 Components</span>
        </div>
      </div>
    </SurfaceCard>
  )
}

function VisualBugBoard() {
  const [active, setActive] = useState(false)
  return (
    <SurfaceCard className={`p-4 transition-colors ${active ? 'border-accent-pink' : ''}`}>
      <div className="flex justify-between items-center mb-2">
        <div className="flex items-center gap-2">
          <MousePointer2 className="h-4 w-4 text-accent-pink" />
          <span className="text-sm font-black">Visual Bug Board</span>
        </div>
        <Pill status={active ? "success" : "default"}>{active ? "Recording" : "Idle"}</Pill>
      </div>
      <p className="text-xs text-muted-foreground mb-4">
        Empower anyone to report UI bugs. Click anywhere on screen to capture.
      </p>
      <Button
        variant={active ? "default" : "outline"}
        className={`w-full text-xs font-bold ${active ? 'bg-pink-600 hover:bg-pink-700' : ''}`}
        onClick={() => setActive(!active)}
      >
        {active ? "Stop Capture Session" : "Start Capture Session"}
      </Button>

      {active && (
        <div className="mt-3 p-2 bg-accent-pink/10 rounded border border-accent-pink/20 text-[10px] text-pink-300 flex items-center gap-2">
          <div className="w-2 h-2 rounded-full bg-pink-500 animate-pulse" />
          Overlay Active: Click any element to file ticket.
        </div>
      )}
    </SurfaceCard>
  )
}

function BrandGuardian() {
  return (
    <SurfaceCard className="p-4 border-l-2 border-orange-500">
      <div className="flex items-start gap-3">
        <div className="p-2 bg-orange-500/10 rounded-lg">
          <Bot className="h-4 w-4 text-orange-500" />
        </div>
        <div className="flex-1">
          <div className="flex justify-between">
            <h3 className="text-sm font-black">Brand Guardian</h3>
            <span className="text-[10px] text-muted-foreground">Just now</span>
          </div>
          <p className="text-xs text-white/80 mt-1 mb-2">
            I detected a drift in <span className="font-bold text-white">"Settings / Billing"</span>.
            The shadow depth is too heavy (Material UI style), departing from our "Airy" vox system.
          </p>
          <div className="flex gap-2">
            <Button size="sm" variant="outline" className="h-6 text-[10px]">Ignore</Button>
            <Button size="sm" className="h-6 text-[10px] bg-orange-600 hover:bg-orange-500">Auto-Fix (Flat style)</Button>
          </div>
        </div>
      </div>
    </SurfaceCard>
  )
}

function CreativeKPIs() {
  return (
    <div className="grid grid-cols-4 gap-4 mb-6">
      {[
        { label: "Creative Intelligence", val: "84% Stable", color: "text-emerald-400", icon: Zap },
        { label: "Design Load", val: "Balanced", color: "text-blue-400", icon: Layers },
        { label: "System Cohesion", val: "Strong", color: "text-emerald-400", icon: Grid3X3 },
        { label: "Brand Drift", val: "0 Red Flags", color: "text-white", icon: AlertTriangle },
      ].map((stat, i) => (
        <SurfaceCard key={i} className="p-4 flex items-center justify-between">
          <div>
            <div className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider mb-1">{stat.label}</div>
            <div className={`text-xl font-black ${stat.color}`}>{stat.val}</div>
          </div>
          <stat.icon className="h-5 w-5 text-white/20" />
        </SurfaceCard>
      ))}
    </div>
  )
}

// --- MAIN PAGE ---

export default function DesignHomePage() {
  const { profile, setCommandPaletteOpen } = useINGENStore()
  const [showAutoBuilder, setShowAutoBuilder] = useState(false)

  const quickActions = ["/new-component", "/design-review", "/export-tokens", "/sync-figma"]

  return (
    <div className="max-w-7xl mx-auto space-y-6 pb-20">
      <AnimatePresence>
        {showAutoBuilder && <AutoComponentBuilder onClose={() => setShowAutoBuilder(false)} />}
      </AnimatePresence>

      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-black flex items-center gap-3">
            <Palette className="h-8 w-8 text-accent-purple" />
            Design Studio <span className="text-sm font-mono text-muted-foreground px-2 py-0.5 border border-white/10 rounded bg-white/5">v2.0</span>
          </h1>
          <p className="text-sm text-muted-foreground font-bold mt-1">Creative Operating System • Self-Healing Active</p>
        </div>
        <div className="flex items-center gap-3">
          <Button
            className="bg-white text-black hover:bg-white/90 font-bold"
            onClick={() => setShowAutoBuilder(true)}
          >
            <Wand2 className="h-4 w-4 mr-2" /> Auto-Build Component
          </Button>
          <Pill variant="outline" status="info">
            <Clock className="h-3 w-3" />
            {new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" })}
          </Pill>
        </div>
      </div>

      {/* V2 KPIs */}
      <CreativeKPIs />

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">

        {/* Left: System Core */}
        <div className="space-y-6">
          <SurfaceCard className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Grid3X3 className="h-4 w-4 text-purple-400" />
                <span className="text-sm font-black">System Core</span>
              </div>
              <Pill size="sm" variant="status" status="success">v3.2 Live</Pill>
            </div>
            <div className="grid grid-cols-2 gap-3 mb-4">
              <div className="p-3 bg-white/5 rounded-lg text-center cursor-pointer hover:bg-white/10 transition-colors">
                <Type className="h-6 w-6 mx-auto mb-2 text-white/50" />
                <div className="text-xs font-bold">Typography</div>
              </div>
              <div className="p-3 bg-white/5 rounded-lg text-center cursor-pointer hover:bg-white/10 transition-colors">
                <Droplets className="h-6 w-6 mx-auto mb-2 text-blue-400" />
                <div className="text-xs font-bold">Color Tokens</div>
              </div>
              <div className="p-3 bg-white/5 rounded-lg text-center cursor-pointer hover:bg-white/10 transition-colors">
                <Move className="h-6 w-6 mx-auto mb-2 text-indigo-400" />
                <div className="text-xs font-bold">Motion</div>
              </div>
              <div className="p-3 bg-white/5 rounded-lg text-center cursor-pointer hover:bg-white/10 transition-colors">
                <Layers className="h-6 w-6 mx-auto mb-2 text-white/50" />
                <div className="text-xs font-bold">Shadows</div>
              </div>
            </div>
            <AtomicUpdateManager />
          </SurfaceCard>
        </div>

        {/* Middle: Quality & Guardrails */}
        <div className="space-y-6">
          <BrandGuardian />
          <QAScannerModule />
          <SurfaceCard className="p-4">
            <div className="flex items-center gap-2 mb-4">
              <FileCode className="h-4 w-4 text-blue-400" />
              <span className="text-sm font-black">Design Contracts</span>
            </div>
            <div className="space-y-2">
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/5 border border-white/5">
                <div>
                  <p className="text-xs font-bold">Checkout V2 Scope</p>
                  <p className="text-[10px] text-muted-foreground">Requested by Product (Alex)</p>
                </div>
                <Button size="sm" className="h-7 text-[10px] bg-blue-600 hover:bg-blue-500">Sign Contract</Button>
              </div>
              <div className="flex items-center justify-between p-2.5 rounded-lg bg-white/5 border border-white/5">
                <div>
                  <p className="text-xs font-bold">Mobile Nav Handoff</p>
                  <p className="text-[10px] text-muted-foreground">Engineering Pending</p>
                </div>
                <Pill size="sm" status="warning">Awaiting Dev</Pill>
              </div>
            </div>
          </SurfaceCard>
        </div>

        {/* Right: Ops & Feedback */}
        <div className="space-y-6">
          <VisualBugBoard />
          <SurfaceCard className="p-4">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-2">
                <Users className="h-4 w-4 text-white" />
                <span className="text-sm font-black">Stakeholder Reviews</span>
              </div>
              <Button size="sm" variant="ghost" className="h-6 text-xs">Enter Theater</Button>
            </div>
            <div className="space-y-3">
              {[
                { title: "Landing Page Pitch", status: "approved", time: "2h ago" },
                { title: "Dashboard V2", status: "pending", time: "5h ago" },
                { title: "Icon Set Proposal", status: "rejected", time: "1d ago" },
              ].map((rev, i) => (
                <div key={i} className="flex items-center justify-between p-2 hover:bg-white/5 rounded cursor-pointer transition-colors">
                  <div>
                    <p className="text-xs font-bold">{rev.title}</p>
                    <p className="text-[10px] text-muted-foreground">{rev.time}</p>
                  </div>
                  <span className={`text-[10px] font-bold uppercase ${rev.status === 'approved' ? 'text-emerald-400' :
                      rev.status === 'rejected' ? 'text-red-400' : 'text-amber-400'
                    }`}>
                    {rev.status}
                  </span>
                </div>
              ))}
            </div>
          </SurfaceCard>

          <SurfaceCard className="p-4 bg-gradient-to-br from-purple-900/20 to-blue-900/20 border-purple-500/20">
            <div className="flex items-center gap-2 mb-2">
              <Wand2 className="h-4 w-4 text-purple-400" />
              <span className="text-sm font-black text-white">Design CTO</span>
            </div>
            <p className="text-xs text-muted-foreground mb-3">AI Stylist for high-level direction.</p>
            <div className="grid grid-cols-2 gap-2">
              <Button variant="outline" className="w-full text-[10px] h-8">Generate Moodboard</Button>
              <Button variant="outline" className="w-full text-[10px] h-8">Motion Recipes</Button>
            </div>
          </SurfaceCard>
        </div>

      </div>

      {/* Quick Actions Footer */}
      <div className="flex items-center gap-2 flex-wrap pt-4 border-t border-white/10">
        <span className="text-xs text-muted-foreground font-bold flex items-center gap-1">
          <Zap className="h-3 w-3 text-accent-pink" />
          Quick Run
        </span>
        {quickActions.map((action) => (
          <Button
            key={action}
            variant="outline"
            size="sm"
            className="text-xs bg-surface/50 border-border/50 hover:bg-surface hover:border-accent-purple/50 font-bold"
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
