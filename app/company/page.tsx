"use client"

import Link from "next/link"
import { useRouter } from "next/navigation"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Pill } from "@/components/ingen/pill"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import { ArrowRight, Zap, Mail, MapPin, Linkedin, Twitter } from "lucide-react"

const TEAM = [
  { name: "Alex Chen", role: "CEO & Co-founder", avatar: "/placeholder.svg?height=80&width=80" },
  { name: "Sarah Kim", role: "CTO & Co-founder", avatar: "/placeholder.svg?height=80&width=80" },
  { name: "Mike Johnson", role: "Head of Product", avatar: "/placeholder.svg?height=80&width=80" },
  { name: "Emily Davis", role: "Head of Engineering", avatar: "/placeholder.svg?height=80&width=80" },
]

export default function CompanyPage() {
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
            <Link href="/security" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
              Security
            </Link>
            <Link href="/company" className="text-sm text-foreground font-medium">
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
          <Pill variant="outline" status="info" className="mb-6">
            About Us
          </Pill>
          <h1 className="text-4xl md:text-5xl font-bold mb-6 text-balance">Building the future of work</h1>
          <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
            We believe companies deserve better tools. iNGEN was born from frustration with fragmented workflows and AI
            tools that felt like magic tricks instead of trusted partners.
          </p>
        </div>
      </section>

      {/* Mission */}
      <section className="pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <SurfaceCard variant="elevated" className="p-8">
            <h2 className="text-xl font-semibold mb-4">Our Mission</h2>
            <p className="text-muted-foreground leading-relaxed">
              To give every team, from two founders in a garage to thousand-person enterprises, the same operational
              clarity and AI-powered execution that was previously only available to the best-resourced companies. We
              are building the cockpit that makes running a company feel effortless.
            </p>
          </SurfaceCard>
        </div>
      </section>

      {/* Team */}
      <section className="pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <h2 className="text-2xl font-bold text-center mb-8">Leadership Team</h2>
          <div className="grid md:grid-cols-4 gap-4">
            {TEAM.map((member, i) => (
              <SurfaceCard key={i} variant="interactive" className="p-5 text-center">
                <img
                  src={member.avatar || "/placeholder.svg"}
                  alt={member.name}
                  className="w-16 h-16 rounded-full mx-auto mb-3 bg-surface-subtle"
                />
                <h3 className="font-semibold">{member.name}</h3>
                <p className="text-sm text-muted-foreground">{member.role}</p>
              </SurfaceCard>
            ))}
          </div>
        </div>
      </section>

      {/* Contact */}
      <section className="pb-20 px-6">
        <div className="max-w-4xl mx-auto">
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h2 className="text-2xl font-bold mb-4">Get in touch</h2>
              <p className="text-muted-foreground mb-6">
                Have questions? Want to learn more? Our team is here to help.
              </p>
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Mail className="h-5 w-5 text-accent-blue" />
                  <span>hello@ingen.io</span>
                </div>
                <div className="flex items-center gap-3">
                  <MapPin className="h-5 w-5 text-accent-blue" />
                  <span>San Francisco, CA</span>
                </div>
                <div className="flex items-center gap-4 pt-4">
                  <Button variant="outline" size="icon">
                    <Twitter className="h-4 w-4" />
                  </Button>
                  <Button variant="outline" size="icon">
                    <Linkedin className="h-4 w-4" />
                  </Button>
                </div>
              </div>
            </div>
            <SurfaceCard variant="default" className="p-6">
              <form className="space-y-4">
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Name</label>
                  <Input placeholder="Your name" className="bg-surface" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Email</label>
                  <Input type="email" placeholder="you@company.com" className="bg-surface" />
                </div>
                <div>
                  <label className="text-sm font-medium mb-1.5 block">Message</label>
                  <Textarea placeholder="How can we help?" className="bg-surface min-h-[100px]" />
                </div>
                <Button type="button" className="w-full bg-accent-blue hover:bg-accent-blue/90">
                  Send Message
                </Button>
              </form>
            </SurfaceCard>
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
