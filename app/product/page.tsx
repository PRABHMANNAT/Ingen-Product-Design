"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Pill } from "@/components/ingen/pill"
import { Button } from "@/components/ui/button"
import {
  ArrowRight,
  Zap,
  Command,
  MessageSquare,
  LayoutDashboard,
  Shield,
  Workflow,
  GitBranch,
  Calendar,
  FileText,
  Users,
  TrendingUp,
} from "lucide-react"

const MODULES = [
  {
    id: "cockpit",
    title: "Role Cockpits",
    description:
      "Tailored home views for every role in your company. See exactly what matters to you, when it matters.",
    icon: LayoutDashboard,
    features: ["KPI dashboards", "Today feed", "Quick actions", "Role-specific widgets"],
    color: "blue",
  },
  {
    id: "comms",
    title: "Native Communications",
    description: "Modern, Gen-Z-native messaging built for work. Rooms, threads, and slash commands.",
    icon: MessageSquare,
    features: ["Smart rooms", "Thread conversations", "Slash commands", "Message actions"],
    color: "green",
  },
  {
    id: "orchestrator",
    title: "AI Orchestrator",
    description: "One command system to rule them all. Turn conversations into briefs, decks, and decisions.",
    icon: Command,
    features: ["Natural language commands", "Template library", "Multi-step workflows", "Source tracking"],
    color: "pink",
  },
  {
    id: "trust",
    title: "Trust Layer",
    description: "Every AI output shows sources, confidence, and full audit trail. Enterprise-ready by default.",
    icon: Shield,
    features: ["Source citations", "Confidence scores", "Audit logs", "Data minimization"],
    color: "amber",
  },
]

const CAPABILITIES = [
  {
    title: "Weekly OS",
    description: "Generate weekly status updates in seconds",
    icon: Calendar,
  },
  {
    title: "Board Decks",
    description: "Create investor-ready presentations",
    icon: FileText,
  },
  {
    title: "Decision Log",
    description: "Track and document key decisions",
    icon: GitBranch,
  },
  {
    title: "Work Graph",
    description: "Visualize connections across your company",
    icon: Workflow,
  },
  {
    title: "Approvals",
    description: "Route requests to the right people",
    icon: Users,
  },
  {
    title: "Analytics",
    description: "Outcome metrics, not chat counts",
    icon: TrendingUp,
  },
]

export default function ProductPage() {
  const router = useRouter()

  return (
    <div className="min-h-screen">
      {/* Navigation */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-border/50 bg-background/80 backdrop-blur-xl">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-accent-blue to-accent-pink flex items-center justify-center">
              <Zap className="h-4 w-4 text-white" />
            </div>
            <span className="text-lg font-semibold">iNGEN</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <Link href="/product" className="text-sm text-foreground font-medium">
              Product
            </Link>
            <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </Link>
            <Link href="/security" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Security
            </Link>
            <Link href="/company" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Company
            </Link>
          </div>

          <Button
            onClick={() => router.push("/demo/onboarding")}
            className="gap-2 bg-accent-blue hover:bg-accent-blue/90"
          >
            Start Demo
            <ArrowRight className="h-4 w-4" />
          </Button>
        </div>
      </nav>

      {/* Hero */}
      <section className="pt-32 pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Pill variant="outline" status="info" className="mb-6">
            <Workflow className="h-3 w-3" />
            Product Overview
          </Pill>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Four modules, one cockpit</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            iNGEN combines communications, AI orchestration, role-specific dashboards, and enterprise trust into a
            single platform.
          </p>
        </div>
      </section>

      {/* Modules Grid */}
      <section className="pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="grid md:grid-cols-2 gap-6">
            {MODULES.map((module) => (
              <SurfaceCard key={module.id} variant="elevated" className="p-6">
                <div className="flex items-start gap-4">
                  <div
                    className={`w-12 h-12 rounded-xl bg-accent-${module.color}/10 flex items-center justify-center flex-shrink-0`}
                  >
                    <module.icon className={`h-6 w-6 text-accent-${module.color}`} />
                  </div>
                  <div className="flex-1">
                    <h3 className="text-lg font-semibold mb-2">{module.title}</h3>
                    <p className="text-sm text-muted-foreground mb-4">{module.description}</p>
                    <div className="flex flex-wrap gap-2">
                      {module.features.map((feature, i) => (
                        <Pill key={i} variant="outline" size="sm">
                          {feature}
                        </Pill>
                      ))}
                    </div>
                  </div>
                </div>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </section>

      {/* Capabilities */}
      <section className="pb-20 px-6">
        <div className="max-w-6xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold mb-4">Built-in capabilities</h2>
            <p className="text-muted-foreground">Everything you need to run your company</p>
          </div>
          <div className="grid md:grid-cols-3 gap-4">
            {CAPABILITIES.map((cap, i) => (
              <SurfaceCard key={i} variant="interactive" className="p-5">
                <cap.icon className="h-6 w-6 text-accent-blue mb-3" />
                <h3 className="font-semibold mb-1">{cap.title}</h3>
                <p className="text-sm text-muted-foreground">{cap.description}</p>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <SurfaceCard variant="elevated" glow="blue" className="p-8">
            <h2 className="text-2xl font-bold mb-4">See it in action</h2>
            <p className="text-muted-foreground mb-6">Try the full demo experience</p>
            <Button
              size="lg"
              onClick={() => router.push("/demo/onboarding")}
              className="gap-2 bg-accent-blue hover:bg-accent-blue/90"
            >
              Start Demo
              <ArrowRight className="h-4 w-4" />
            </Button>
          </SurfaceCard>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-border/50 py-12 px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <div className="w-6 h-6 rounded-lg bg-gradient-to-br from-accent-blue to-accent-pink flex items-center justify-center">
              <Zap className="h-3 w-3 text-white" />
            </div>
            <span className="text-sm font-medium">iNGEN</span>
          </div>
          <p className="text-sm text-muted-foreground">© 2025 iNGEN. All rights reserved.</p>
        </div>
      </footer>
    </div>
  )
}
