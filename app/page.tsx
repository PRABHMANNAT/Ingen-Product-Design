"use client"

import { useState, useRef, useEffect } from "react"
import Link from "next/link"
import Image from "next/image"
import { motion, AnimatePresence } from "framer-motion"
import { ArrowRight, Check, Play, Server, Lock, Command, Users, Gavel, Palette, TrendingUp, Building, Zap } from "lucide-react"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { Separator } from "@/components/ui/separator"
import { cn } from "@/lib/utils"
import { useINGENStore } from "@/lib/store"

// Components
import { WatchDemoModal } from "@/components/ingen/watch-demo-modal"
import { AccessForm } from "@/components/ingen/access-form"
import { SystemInterventions } from "@/components/ingen/system-interventions"
import { BuildOfficeModal } from "@/components/ingen/build-office-modal"
import { SocialProof } from "@/components/ingen/social-proof"
import { ProductArchitecture } from "@/components/ingen/architecture"
import { TrustLayer } from "@/components/ingen/trust-layer"
import { Flywheel } from "@/components/ingen/flywheel"
import { KeyMoments } from "@/components/ingen/moments"
import { Calculator } from "@/components/ingen/calculator"
import { FounderStandards } from "@/components/ingen/founder-standards"
import { FounderLetter } from "@/components/ingen/founder-letter"
import { BeforeAfter } from "@/components/ingen/before-after"
import { DemoBridge } from "@/components/ingen/demo-bridge"
import { SiteFooter } from "@/components/ingen/site-footer"

// --- Helper Components ---

const Section = ({
  children,
  className,
  id
}: {
  children: React.ReactNode
  className?: string
  id?: string
}) => (
  <section id={id} className={cn("py-24 px-6 md:px-12 max-w-7xl mx-auto relative", className)}>
    {children}
  </section>
)

const FadeIn = ({ children, delay = 0, className }: { children: React.ReactNode, delay?: number, className?: string }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-50px" }}
    transition={{ duration: 0.6, delay, ease: "easeOut" }}
    className={className}
  >
    {children}
  </motion.div>
)

// --- Data ---

const ROLE_PREVIEWS = [
  { id: 'founder', label: 'Founder / CEO', icon: Command, color: 'text-white' },
  { id: 'product', label: 'Product', icon: Server, color: 'text-purple-400' },
  { id: 'design', label: 'Design', icon: Palette, color: 'text-pink-400' },
  { id: 'sales', label: 'Sales', icon: TrendingUp, color: 'text-emerald-400' },
  { id: 'hr', label: 'HR', icon: Users, color: 'text-orange-400' },
  { id: 'legal', label: 'Legal', icon: Gavel, color: 'text-blue-400' },
]

export default function LandingPage() {
  const { setProfile } = useINGENStore()
  const [isBuildOfficeOpen, setIsBuildOfficeOpen] = useState(false)

  // AI Command Palette State
  const [aiInput, setAiInput] = useState("")
  const [aiResponse, setAiResponse] = useState("")
  const [isAiLoading, setIsAiLoading] = useState(false)

  const handleAiCommand = async (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && aiInput.trim()) {
      setIsAiLoading(true);
      setAiResponse("");

      try {
        const response = await fetch('/api/ai', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ prompt: aiInput, mode: 'console' }),
        });

        if (!response.ok) throw new Error('Failed');

        if (response.body) {
          const reader = response.body.getReader();
          const decoder = new TextDecoder();

          while (true) {
            const { done, value } = await reader.read();
            if (done) break;
            const text = decoder.decode(value, { stream: true });
            setAiResponse((prev) => prev + text);
          }
        }
      } catch (error) {
        setAiResponse("Error: Neural Link Offline. Check configuration.");
      } finally {
        setIsAiLoading(false);
      }
    }
  }

  const handleRoleSelect = (roleId: any) => {
    setProfile({
      name: "Demo User",
      role: roleId,
      company: "Acme Inc.",
      selectedMode: roleId
    })
  }

  return (
    <div className="min-h-screen bg-black text-white font-sans selection:bg-white/20 overflow-x-hidden">
      <SystemInterventions />

      {/* (0) NAVIGATION */}
      <nav className="fixed top-0 left-0 right-0 z-50 border-b border-white/5 bg-black/80 backdrop-blur-xl supports-[backdrop-filter]:bg-black/60">
        <div className="max-w-7xl mx-auto px-6 h-16 flex items-center justify-between">
          <div className="flex items-center gap-8">
            <Link href="/" className="flex items-center gap-3 group">
              <div className="relative">
                <Image
                  src="/ingen-logo-v2.jpg"
                  alt="iNGEN Logo"
                  width={32}
                  height={32}
                  className="rounded-lg transition-transform duration-300 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-white/20 rounded-lg opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              </div>
              <span className="text-sm font-bold tracking-tight text-gray-200">iNGEN</span>
            </Link>

            <div className="hidden md:flex items-center gap-6">
              <Link href="#product" className="text-xs font-medium text-gray-400 hover:text-white transition-colors">Product</Link>
              <Link href="#pricing" className="text-xs font-medium text-gray-400 hover:text-white transition-colors">Pricing</Link>
              <Link href="#trust" className="text-xs font-medium text-gray-400 hover:text-white transition-colors">Security</Link>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <div className="hidden md:flex items-center gap-6">
              <Link href="#access" className="flex items-center text-xs font-mono text-gray-400 hover:text-white transition-colors">
                <Lock className="h-3 w-3 mr-1.5 text-emerald-500" /> Request Access
              </Link>
              <button
                onClick={() => setIsBuildOfficeOpen(true)}
                className="flex items-center gap-2 px-4 py-1.5 rounded-full bg-indigo-500/10 border border-indigo-500/30 hover:border-indigo-500/60 hover:bg-indigo-500/20 transition-all group"
              >
                <span className="text-xs font-bold text-indigo-100 group-hover:text-white tracking-wide">Build My Office</span>
              </button>
              <WatchDemoModal>
                <div className="flex items-center px-3 py-1.5 rounded-full bg-white/5 hover:bg-white/10 border border-white/10 transition-all cursor-pointer group">
                  <Play className="h-3 w-3 mr-2 fill-white text-white group-hover:scale-110 transition-transform" />
                  <span className="text-xs font-bold tracking-wide">Watch Demo</span>
                </div>
              </WatchDemoModal>
            </div>
            <Button size="sm" className="bg-white text-black hover:bg-gray-200 text-xs font-bold h-8" asChild>
              <Link href="/demo/home">Login</Link>
            </Button>
          </div>
        </div>
      </nav>

      <main className="pt-16">

        {/* (1) HERO */}
        <Section className="py-32 md:py-48 text-center flex flex-col items-center">
          <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20 pointer-events-none" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-indigo-500/10 rounded-full blur-[100px] pointer-events-none" />



          <FadeIn delay={0.1}>
            <h1 className="text-5xl md:text-7xl lg:text-8xl font-black tracking-tighter text-white mb-8 max-w-5xl mx-auto leading-[0.9]">
              Your Entire Company.<br />
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-white to-indigo-300 animate-pulse-slow">
                One Command Away.
              </span>
            </h1>
          </FadeIn>

          <FadeIn delay={0.2}>
            <p className="text-lg md:text-xl text-gray-400 max-w-2xl mx-auto mb-12 leading-relaxed font-light">
              The AI-Powered Digital Office that enables founders to incorporate, hire, build, sell, and scale from a single engine.
            </p>
          </FadeIn>

          <FadeIn delay={0.3} className="flex flex-col sm:flex-row items-center gap-4 justify-center w-full max-w-md mx-auto sm:max-w-none">
            <Button size="lg" className="h-14 px-8 bg-zinc-900 border border-white/20 text-white hover:bg-zinc-800 rounded-lg backdrop-blur-sm transition-all hover:scale-105" onClick={() => {
              const cmdInput = document.getElementById('hero-cmd-input')
              if (cmdInput) cmdInput.focus()
            }}>
              Open Command
              <kbd className="ml-3 px-2 py-0.5 bg-white/10 rounded text-xs text-gray-400 font-mono">⌘K</kbd>
            </Button>

            <Button
              onClick={() => setIsBuildOfficeOpen(true)}
              size="lg"
              className="relative h-14 px-8 bg-zinc-950 border border-indigo-500/50 text-white hover:bg-black font-bold tracking-wide transition-all shadow-[0_0_30px_rgba(99,102,241,0.3)] hover:shadow-[0_0_50px_rgba(99,102,241,0.5)] rounded-lg group overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-indigo-600/20 to-purple-600/20 opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
              <div className="absolute inset-0 bg-[url('/grid.svg')] opacity-20" />
              <div className="relative flex items-center gap-2">
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-white to-indigo-200">
                  Build My Office
                </span>
              </div>
            </Button>

            <WatchDemoModal>
              <Button size="lg" variant="ghost" className="h-14 px-8 text-gray-400 hover:text-white font-medium tracking-wide">
                Watch 45-Second Demo
              </Button>
            </WatchDemoModal>
          </FadeIn>
        </Section>

        <Separator className="bg-white/5 max-w-7xl mx-auto" />

        {/* (2) CHAOS */}
        <Section className="py-32">
          <div className="grid md:grid-cols-2 gap-16 items-start">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-bold tracking-tight text-white mb-6">
                Startups Fail From <span className="text-red-500">Chaos</span>,<br />Not Competition.
              </h2>
            </FadeIn>
            <div className="grid gap-8">
              {["Operational fragmentation slows execution", "Founders manage tools instead of building companies", "Lack of clarity leads to poor decisions"].map((item, i) => (
                <FadeIn key={i} delay={i * 0.1 + 0.2}>
                  <div className="flex items-start gap-4 p-6 rounded-2xl bg-white/5 border border-white/5">
                    <div className="h-8 w-8 rounded-full bg-red-500/10 flex items-center justify-center border border-red-500/20 flex-shrink-0">
                      <span className="text-red-400 font-bold text-sm">!</span>
                    </div>
                    <p className="text-gray-200 font-medium pt-1">{item}</p>
                  </div>
                </FadeIn>
              ))}
            </div>
          </div>
        </Section>

        {/* (3) BEFORE / AFTER */}
        <BeforeAfter />

        {/* (4) ARCHITECTURE */}
        <ProductArchitecture />

        {/* (5) ROLE ENTRY */}
        <Section className="py-24 flex flex-col items-center">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold tracking-tight text-white mb-4">Start Your Experience</h2>
            <p className="text-gray-400">Select a role to enter the simulation.</p>
          </div>
          <div className="flex flex-wrap justify-center gap-4 max-w-5xl">
            {ROLE_PREVIEWS.map((role, i) => (
              <FadeIn key={role.id} delay={i * 0.05}>
                <Link
                  href={`/demo/home`}
                  onClick={() => handleRoleSelect(role.id)}
                  className="flex items-center gap-3 px-6 py-4 bg-zinc-900 border border-white/10 rounded-xl hover:bg-zinc-800 hover:border-white/20 transition-all duration-200 group min-w-[200px]"
                >
                  <role.icon className={cn("h-5 w-5 transition-colors", role.color)} />
                  <span className="font-bold text-sm text-gray-200 group-hover:text-white">{role.label}</span>
                  <ArrowRight className="h-4 w-4 ml-auto text-gray-600 group-hover:text-white opacity-0 group-hover:opacity-100 transition-all" />
                </Link>
              </FadeIn>
            ))}
          </div>
        </Section>

        {/* (6) BUILD YOUR OFFICE */}
        <Section id="build-office" className="py-32 relative">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[1000px] h-[600px] bg-indigo-500/10 rounded-full blur-[120px] pointer-events-none" />
          <div className="text-center mb-24 relative z-10">
            <FadeIn>
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-indigo-500/30 bg-indigo-500/5 mb-8 backdrop-blur-sm">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-indigo-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-indigo-500"></span>
                </span>
                <span className="text-[10px] uppercase tracking-widest text-indigo-300 font-bold">Signature Engine</span>
              </div>
              <h2 className="text-5xl md:text-7xl font-black tracking-tighter text-white mb-6">
                Build Your Office.<br />
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-300 via-white to-indigo-300">In Real Time.</span>
              </h2>
              <p className="text-xl text-gray-400 max-w-2xl mx-auto font-light leading-relaxed mb-6">
                Paste your messy idea. Get departments, roles, rituals, and hiring plan in under 3 minutes.
              </p>
              <div className="flex flex-col md:flex-row justify-center gap-8 text-sm font-mono text-gray-500">
                <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-emerald-500 rounded-full" /> Setup: 2m 30s</span>
                <span className="flex items-center gap-2"><div className="w-1.5 h-1.5 bg-indigo-500 rounded-full" /> Tools Replaced: 4.7 Avg</span>
              </div>
            </FadeIn>
          </div>

          <div className="grid md:grid-cols-3 gap-8 max-w-6xl mx-auto relative z-10">
            <div className="hidden md:block absolute top-1/2 left-0 w-full h-px bg-gradient-to-r from-transparent via-indigo-500/30 to-transparent -translate-y-1/2 z-0" />
            {[
              { step: "01", title: "Describe", desc: "Tell us what you're building in plain English.", icon: Building, color: "from-blue-500/20 to-indigo-500/20" },
              { step: "02", title: "Approve", desc: "Review your AI-generated office blueprint.", icon: Check, color: "from-indigo-500/20 to-purple-500/20" },
              { step: "03", title: "Operate", desc: "Enter your cockpit and run your company.", icon: Zap, color: "from-purple-500/20 to-pink-500/20" },
            ].map((item, i) => (
              <FadeIn key={i} delay={i * 0.15}>
                <div className="relative group h-full cursor-default">
                  <div className="absolute inset-0 bg-gradient-to-br from-white/5 to-transparent rounded-3xl p-[1px]">
                    <div className="h-full bg-black/90 backdrop-blur-xl rounded-3xl p-8 relative overflow-hidden text-center md:text-left">
                      <div className={cn("absolute inset-0 bg-gradient-to-br opacity-0 group-hover:opacity-100 transition-opacity duration-700", item.color)} />
                      <div className="relative z-10">
                        <div className="h-14 w-14 rounded-2xl bg-white/5 flex items-center justify-center border border-white/10 mb-6 mx-auto md:mx-0">
                          <item.icon className="h-6 w-6 text-white" />
                        </div>
                        <h3 className="text-2xl font-bold text-white mb-2">{item.title}</h3>
                        <p className="text-gray-400 leading-relaxed font-light">{item.desc}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </FadeIn>
            ))}
          </div>

          <FadeIn delay={0.6} className="text-center mt-20">
            <Button
              onClick={() => setIsBuildOfficeOpen(true)}
              size="lg"
              className="h-14 px-10 bg-white text-black hover:bg-gray-200 text-base font-bold tracking-wide rounded-full shadow-[0_0_40px_rgba(255,255,255,0.3)] hover:shadow-[0_0_60px_rgba(255,255,255,0.5)] transition-all duration-300 scale-100 hover:scale-105"
            >
              Start Building <ArrowRight className="h-5 w-5 ml-2" />
            </Button>
          </FadeIn>
        </Section>

        {/* (7) FLYWHEEL */}
        <Flywheel />

        {/* (8) KEY MOMENTS */}
        <KeyMoments />

        {/* (9) PRICING */}
        <Section id="pricing" className="py-32">
          <div className="text-center mb-24">
            <FadeIn>
              <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-6">Scale Your Ambition.</h2>
              <p className="text-gray-400">Transparent tiers. No hidden fees.</p>
            </FadeIn>
          </div>
          <FadeIn delay={0.1}>
            <div className="grid md:grid-cols-4 gap-6 max-w-7xl mx-auto items-stretch">
              {[
                { tier: "Solo Builder", price: "Free", desc: "For validation", features: ["Core Modules", "1 User"], color: "border-white/10" },
                { tier: "Early Team", price: "$299", desc: "For MVP", features: ["HR & Sales", "5 Users", "Basic Analytics"], color: "border-indigo-500/30", glow: "shadow-indigo-500/20" },
                { tier: "Growth Mode", price: "$899", desc: "For traction", features: ["Full Suite", "Unlimited Users", "Forge Access"], color: "border-purple-500/50", glow: "shadow-purple-500/30", popular: true },
                { tier: "Enterprise", price: "Custom", desc: "For scale", features: ["SAML SSO", "Audit Logs", "Dedicated Support"], color: "border-emerald-500/30", glow: "shadow-emerald-500/20" },
              ].map((item, i) => (
                <div key={i} className={cn("relative p-8 bg-zinc-900/40 backdrop-blur-xl border rounded-[2rem] flex flex-col transition-all duration-500 hover:-translate-y-2 group overflow-hidden", item.color, item.popular ? "bg-zinc-900/60 shadow-2xl ring-1 ring-purple-500/20" : "hover:bg-zinc-900/60")}>
                  {item.popular && (
                    <div className="absolute top-0 left-1/2 -translate-x-1/2 px-4 py-1 bg-purple-500/20 border-b border-x border-purple-500/30 rounded-b-xl text-[10px] font-bold text-purple-300 tracking-widest uppercase">Most Popular</div>
                  )}
                  <div className={cn("absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-[2rem]", item.glow ? `shadow-[inset_0_0_80px_rgba(0,0,0,0)] ${item.glow}` : "")} />
                  <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">{item.tier}</h3>
                  <div className="mb-2">
                    <span className="text-4xl font-black text-white">{item.price}</span>
                    {item.price !== "Free" && item.price !== "Custom" && <span className="text-gray-500 text-sm">/mo</span>}
                  </div>
                  <p className="text-sm text-gray-400 mb-8 border-b border-white/5 pb-8">{item.desc}</p>
                  <ul className="space-y-4 mb-8 flex-1">
                    {item.features.map((feat, j) => (
                      <li key={j} className="flex items-center gap-3 text-sm font-medium text-gray-300"><Check className="h-4 w-4 text-white/50" />{feat}</li>
                    ))}
                  </ul>
                  <Button className={cn("w-full font-bold", item.popular ? "bg-white text-black hover:bg-gray-200" : "bg-white/5 hover:bg-white/10 text-white")} asChild>
                    <Link href="#access">Select Plan</Link>
                  </Button>
                </div>
              ))}
            </div>
          </FadeIn>
        </Section>

        {/* (10) CALCULATOR */}
        <Calculator />

        {/* (11) SECURITY & TRUST */}
        <TrustLayer />

        {/* (12) FOUNDER STANDARDS */}
        <FounderStandards />

        {/* (13) ACCESS FORM */}
        <Section id="access" className="py-32 flex flex-col items-center text-center">
          <FadeIn>
            <div className="mx-auto w-16 h-16 bg-white/5 rounded-2xl flex items-center justify-center border border-white/10 mb-8 rotate-3 shadow-[0_0_40px_rgba(255,255,255,0.05)]">
              <Lock className="h-8 w-8 text-gray-300" />
            </div>
            <h2 className="text-4xl md:text-5xl font-black tracking-tighter text-white mb-6">Limited Access. Maximum Impact.</h2>
            <p className="text-lg text-gray-400 max-w-2xl mx-auto mb-4">
              We are not pursuing mass adoption. We are curating high-intent companies that will define their markets.
            </p>
            <p className="text-sm text-indigo-400 font-medium mb-12">
              We only onboard founders at key inflection points: incorporation → MVP → traction → scale.
            </p>
          </FadeIn>
          <FadeIn delay={0.2} className="w-full">
            <AccessForm />
          </FadeIn>
          <FadeIn delay={0.3} className="mt-6">
            <p className="text-[10px] uppercase tracking-widest text-gray-600 font-bold">Only apply if you ship more than you speak.</p>
          </FadeIn>
        </Section>

        {/* (14) SOCIAL PROOF */}
        <SocialProof />

        {/* (15) FOUNDER LETTER */}
        <FounderLetter />

        {/* (16) DEMO BRIDGE */}
        <DemoBridge onBuild={() => setIsBuildOfficeOpen(true)} />

      </main>

      {/* (17) FOOTER */}
      <SiteFooter />

      {/* MODALS */}

      <BuildOfficeModal isOpen={isBuildOfficeOpen} onClose={() => setIsBuildOfficeOpen(false)} />
    </div>
  )
}
