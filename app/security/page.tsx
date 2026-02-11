"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Pill } from "@/components/ingen/pill"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Shield, Lock, Eye, FileSearch, Server, KeyRound, CheckCircle, Database } from "lucide-react"

const SECURITY_FEATURES = [
  {
    icon: Lock,
    title: "Encryption at Rest & Transit",
    description: "AES-256 encryption for stored data. TLS 1.3 for all data in transit.",
  },
  {
    icon: KeyRound,
    title: "SSO & SAML",
    description: "Enterprise authentication with Okta, Azure AD, Google Workspace, and more.",
  },
  {
    icon: Eye,
    title: "Full Audit Logs",
    description: "Every action logged with timestamp, user, and context for complete traceability.",
  },
  {
    icon: Database,
    title: "Data Minimization",
    description: "We store metadata and embeddings, not your raw content. Fetch on demand.",
  },
  {
    icon: Server,
    title: "SOC 2 Type II",
    description: "Independently audited security controls and processes.",
  },
  {
    icon: FileSearch,
    title: "Source Transparency",
    description: "Every AI output shows exactly which sources were used and confidence levels.",
  },
]

const COMPLIANCE = ["SOC 2 Type II", "GDPR Compliant", "CCPA Compliant", "HIPAA Ready", "ISO 27001", "Privacy Shield"]

export default function SecurityPage() {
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
            <Link href="/product" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Product
            </Link>
            <Link href="/pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Pricing
            </Link>
            <Link href="/security" className="text-sm text-foreground font-medium">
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
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Pill variant="outline" status="success" className="mb-6">
            <Shield className="h-3 w-3" />
            Enterprise Security
          </Pill>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Trust built into every layer</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            iNGEN is designed for enterprises that demand the highest security standards. Every AI output is
            transparent, auditable, and controlled.
          </p>
        </div>
      </section>

      {/* Security Features */}
      <section className="pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
            {SECURITY_FEATURES.map((feature, i) => (
              <SurfaceCard key={i} variant="default" className="p-5">
                <feature.icon className="h-8 w-8 text-accent-green mb-4" />
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground">{feature.description}</p>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </section>

      {/* Trust Layer Explainer */}
      <section className="pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <SurfaceCard variant="elevated" className="p-8">
            <div className="flex items-start gap-4 mb-6">
              <div className="w-12 h-12 rounded-xl bg-accent-amber/10 flex items-center justify-center flex-shrink-0">
                <Eye className="h-6 w-6 text-accent-amber" />
              </div>
              <div>
                <h2 className="text-xl font-semibold mb-2">The Trust Layer</h2>
                <p className="text-muted-foreground">
                  Every AI-generated output in iNGEN includes complete transparency
                </p>
              </div>
            </div>
            <div className="grid md:grid-cols-3 gap-4">
              <div className="p-4 rounded-lg bg-surface-subtle">
                <h4 className="font-medium mb-2">Sources Used</h4>
                <p className="text-sm text-muted-foreground">
                  See exactly which rooms, messages, docs, and meetings informed the output
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface-subtle">
                <h4 className="font-medium mb-2">Confidence Score</h4>
                <p className="text-sm text-muted-foreground">
                  Deterministic confidence based on source coverage and recency
                </p>
              </div>
              <div className="p-4 rounded-lg bg-surface-subtle">
                <h4 className="font-medium mb-2">Audit Trail</h4>
                <p className="text-sm text-muted-foreground">
                  Complete timeline of who ran what, when, and what was generated
                </p>
              </div>
            </div>
          </SurfaceCard>
        </div>
      </section>

      {/* Compliance Badges */}
      <section className="pb-20 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-xl font-semibold mb-6">Compliance & Certifications</h2>
          <div className="flex flex-wrap justify-center gap-3">
            {COMPLIANCE.map((cert, i) => (
              <Pill key={i} variant="outline" size="lg" className="gap-2">
                <CheckCircle className="h-3.5 w-3.5 text-accent-green" />
                {cert}
              </Pill>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="pb-20 px-6">
        <div className="max-w-3xl mx-auto text-center">
          <SurfaceCard variant="elevated" glow="green" className="p-8">
            <h2 className="text-2xl font-bold mb-4">Questions about security?</h2>
            <p className="text-muted-foreground mb-6">Our team is ready to discuss your specific requirements</p>
            <div className="flex items-center justify-center gap-4">
              <Button size="lg" onClick={() => router.push("/company")} variant="outline">
                Contact Security Team
              </Button>
              <Button
                size="lg"
                onClick={() => router.push("/demo/onboarding")}
                className="gap-2 bg-accent-blue hover:bg-accent-blue/90"
              >
                Try Demo
                <ArrowRight className="h-4 w-4" />
              </Button>
            </div>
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
