"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Pill } from "@/components/ingen/pill"
import { Button } from "@/components/ui/button"
import { ArrowRight, Zap, Check, Building, Users, Rocket } from "lucide-react"

const TIERS = [
  {
    name: "Pilot",
    description: "For startups exploring the future of work",
    price: "Free",
    period: "30 days",
    icon: Rocket,
    features: [
      "Up to 10 team members",
      "All core modules",
      "Native communications",
      "AI command system",
      "Basic integrations",
      "Email support",
    ],
    cta: "Start Pilot",
    highlighted: false,
  },
  {
    name: "Growth",
    description: "For scaling teams with serious ambitions",
    price: "$29",
    period: "per user/month",
    icon: Users,
    features: [
      "Unlimited team members",
      "All Pilot features",
      "Advanced analytics",
      "Priority integrations",
      "Custom templates",
      "Slack & Teams sync",
      "Priority support",
    ],
    cta: "Start Growth",
    highlighted: true,
  },
  {
    name: "Enterprise",
    description: "For organizations with complex needs",
    price: "Custom",
    period: "contact us",
    icon: Building,
    features: [
      "Everything in Growth",
      "SSO & SAML",
      "Advanced permissions",
      "Custom SLAs",
      "Dedicated success manager",
      "On-premise option",
      "Custom integrations",
      "Audit logs & compliance",
    ],
    cta: "Contact Sales",
    highlighted: false,
  },
]

export default function PricingPage() {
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
            <Link href="/pricing" className="text-sm text-foreground font-medium">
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
      <section className="pt-32 pb-16 px-6">
        <div className="max-w-4xl mx-auto text-center">
          <Pill variant="outline" status="success" className="mb-6">
            <Check className="h-3 w-3" />
            Simple Pricing
          </Pill>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Start free, scale as you grow</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            No hidden fees. No credit card required. Just powerful tools to run your company.
          </p>
        </div>
      </section>

      {/* Pricing Grid */}
      <section className="pb-20 px-6">
        <div className="max-w-5xl mx-auto">
          <div className="grid md:grid-cols-3 gap-6">
            {TIERS.map((tier) => (
              <SurfaceCard
                key={tier.name}
                variant={tier.highlighted ? "elevated" : "default"}
                glow={tier.highlighted ? "blue" : undefined}
                className="p-6 relative"
              >
                {tier.highlighted && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Pill variant="filled" status="info" size="sm">
                      Most Popular
                    </Pill>
                  </div>
                )}
                <div className="w-10 h-10 rounded-xl bg-accent-blue/10 flex items-center justify-center mb-4">
                  <tier.icon className="h-5 w-5 text-accent-blue" />
                </div>
                <h3 className="text-xl font-semibold mb-1">{tier.name}</h3>
                <p className="text-sm text-muted-foreground mb-4">{tier.description}</p>
                <div className="mb-6">
                  <span className="text-3xl font-bold">{tier.price}</span>
                  <span className="text-sm text-muted-foreground ml-2">{tier.period}</span>
                </div>
                <ul className="space-y-3 mb-6">
                  {tier.features.map((feature, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm">
                      <Check className="h-4 w-4 text-accent-green flex-shrink-0" />
                      <span>{feature}</span>
                    </li>
                  ))}
                </ul>
                <Button
                  className={`w-full ${tier.highlighted ? "bg-accent-blue hover:bg-accent-blue/90" : ""}`}
                  variant={tier.highlighted ? "default" : "outline"}
                  onClick={() => router.push("/demo/onboarding")}
                >
                  {tier.cta}
                </Button>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="pb-20 px-6">
        <div className="max-w-3xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">Frequently Asked</h2>
          <div className="space-y-4">
            {[
              {
                q: "Do I need a credit card to start?",
                a: "No. The Pilot tier is completely free for 30 days with no credit card required.",
              },
              {
                q: "Can I switch plans anytime?",
                a: "Yes. Upgrade or downgrade at any time. Changes take effect on your next billing cycle.",
              },
              {
                q: "What integrations are included?",
                a: "All plans include Slack, Teams, Google Workspace, Notion, and more. Enterprise adds custom integrations.",
              },
              {
                q: "Is my data secure?",
                a: "Absolutely. We use enterprise-grade encryption, SOC 2 compliance, and data minimization practices.",
              },
            ].map((faq, i) => (
              <SurfaceCard key={i} variant="subtle" className="p-5">
                <h3 className="font-semibold mb-2">{faq.q}</h3>
                <p className="text-sm text-muted-foreground">{faq.a}</p>
              </SurfaceCard>
            ))}
          </div>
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
