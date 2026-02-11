"use client"

import { useState, useEffect, useRef } from "react"
import { useINGENStore, type CompanyStage } from "@/lib/store"
import { genOnboardingSuite, genWeeklyOS } from "@/lib/generators"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ArrowUp, Sparkles, Building2, CheckCircle, Zap } from "lucide-react"
import { Pill } from "@/components/ingen/pill"

interface Message {
    id: string
    role: "ai" | "user"
    content: string
    timestamp: string
}

interface OnboardingChatProps {
    onComplete: () => void
}

export function OnboardingChat({ onComplete }: OnboardingChatProps) {
    const { setProfile, seedData, addRoom, addArtifact, profile } = useINGENStore()
    const [messages, setMessages] = useState<Message[]>([])
    const [input, setInput] = useState("")
    const [isTyping, setIsTyping] = useState(false)
    const [stage, setStage] = useState<"intro" | "details" | "confirmation">("intro")
    const scrollRef = useRef<HTMLDivElement>(null)

    // Extracted data state
    const [config, setConfig] = useState({
        companyName: "",
        description: "",
        departments: [] as string[],
        mainGoal: "ship",
    })

    useEffect(() => {
        // Initial greeting
        setTimeout(() => {
            addMessage("ai", "Welcome to iNGEN. I'm your Architect. Tell me about the company you want to build. What's your vision?")
        }, 500)
    }, [])

    useEffect(() => {
        if (scrollRef.current) {
            scrollRef.current.scrollTop = scrollRef.current.scrollHeight
        }
    }, [messages, isTyping])

    const addMessage = (role: "ai" | "user", content: string) => {
        setMessages((prev) => [
            ...prev,
            {
                id: Math.random().toString(36).substring(7),
                role,
                content,
                timestamp: new Date().toISOString(),
            },
        ])
    }

    const parseInput = (text: string) => {
        const lower = text.toLowerCase()
        const newConfig = { ...config }

        // Simple keyword extraction heuristics
        if (!config.companyName) {
            // First sentence or bit usually contains the name if prompted
            // A naive extraction assuming "I want to build [Name]" or just "[Name]"
            // For demo, we'll try to find capitalized words if possible, or just take the first few words.
            // This is a "5 year old" prompt, so let's be generous.
            if (lower.includes("called")) {
                newConfig.companyName = text.split("called")[1].split(" ")[1]?.replace(/[^a-zA-Z]/g, "") || "MyStartup"
            } else {
                // Fallback if no specific name detected, extracting first noun-phrase
                newConfig.companyName = "Future Corp"
            }
        }

        // Departments
        const depts = new Set(newConfig.departments)
        if (lower.includes("app") || lower.includes("tech") || lower.includes("software")) {
            depts.add("engineering")
            depts.add("product")
            depts.add("design")
        }
        if (lower.includes("sell") || lower.includes("market") || lower.includes("customers")) {
            depts.add("sales")
            depts.add("marketing")
            depts.add("customer-success")
        }
        if (lower.includes("people") || lower.includes("hiring")) {
            depts.add("hr")
        }

        // Goal
        if (lower.includes("money") || lower.includes("investor") || lower.includes("fund")) {
            newConfig.mainGoal = "raise"
        } else if (lower.includes("sell") || lower.includes("revenue")) {
            newConfig.mainGoal = "sell"
        } else {
            newConfig.mainGoal = "ship" // Default to building
        }

        newConfig.description = text
        newConfig.departments = Array.from(depts)

        // Default fallback if nothing extracted
        if (newConfig.departments.length === 0) {
            newConfig.departments = ["product", "engineering", "design"]
        }

        // Capitalize name properly if we used fallback
        if (newConfig.companyName === "Future Corp" && text.length < 20 && !lower.includes("want")) {
            newConfig.companyName = text // Assume short input is the name
        }

        return newConfig
    }

    const handleSubmit = async (e?: React.FormEvent) => {
        e?.preventDefault()
        if (!input.trim()) return

        const userText = input
        setInput("")
        addMessage("user", userText)
        setIsTyping(true)

        // Simulate AI processing
        setTimeout(() => {
            const newConfig = parseInput(userText)
            setConfig(prev => ({ ...prev, ...newConfig }))

            if (stage === "intro") {
                setStage("details")
                const deptString = newConfig.departments.map(d => d.charAt(0).toUpperCase() + d.slice(1)).join(", ")
                addMessage("ai", `I see! "${newConfig.companyName}" sounds ambitious. Based on that, I'm setting up your ${deptString} departments. \n\nShall I construct your digital office now?`)
            } else if (stage === "details") {
                setStage("confirmation")
                addMessage("ai", "Understood. Laying the bricks... connecting integrations... assigning agents...")

                // Actually perform the setup
                setTimeout(() => {
                    finalizeSetup(newConfig)
                }, 1500)
            }

            setIsTyping(false)
        }, 1200)
    }

    const finalizeSetup = (finalConfig: typeof config) => {
        // 1. Update Profile
        setProfile({
            companyName: finalConfig.companyName,
            stage: "seed",
            teamSize: 5,
            departments: finalConfig.departments,
            currentTools: ["slack", "notion"],
            mainGoal: finalConfig.mainGoal,
            hasSlack: false, // Default to iNGEN rooms
            onboardingComplete: true
        })

        // 2. Generate Suite
        const suite = genOnboardingSuite({
            companyName: finalConfig.companyName,
            stage: "seed",
            departments: finalConfig.departments,
            mainGoal: finalConfig.mainGoal
        })

        // 3. Add Rooms
        suite.rooms.forEach((roomName, i) => {
            addRoom({
                id: `onboard-room-${i}-${Date.now()}`,
                name: roomName,
                goal: `${roomName} collaboration space`,
                icon: "MessageSquare",
                members: ["p1", "p2", "p3"],
                lastSummary: "Room initialized by Architect.",
                nextAction: "Introduce the team",
                tabs: ["chat", "tasks", "decisions"],
                unread: 1,
                pinned: i < 3,
                category: "team",
                isPrivate: false,
                createdAt: new Date().toISOString(),
                lastActivity: new Date().toISOString(),
                mentions: 0
            })
        })

        // 4. Seed other data
        seedData()

        // 5. Generate Weekly OS artifact
        const weeklyOS = genWeeklyOS(profile.selectedMode, ["architect-onboarding"])
        addArtifact(weeklyOS)

        onComplete()
    }

    return (
        <div className="flex flex-col h-[600px] w-full max-w-2xl mx-auto bg-surface-subtle/50 rounded-2xl border border-border/50 overflow-hidden shadow-2xl relative">
            {/* Header */}
            <div className="h-14 border-b border-border/50 bg-surface/80 backdrop-blur flex items-center px-6 gap-3">
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-accent-blue to-accent-pink flex items-center justify-center shadow-lg shadow-accent-blue/20">
                    <Sparkles className="h-4 w-4 text-white" />
                </div>
                <div>
                    <h3 className="font-bold text-sm">Architect</h3>
                    <p className="text-[10px] uppercase tracking-wider text-muted-foreground font-bold">iNGEN Intelligence</p>
                </div>
            </div>

            {/* Messages */}
            <ScrollArea className="flex-1 p-6" ref={scrollRef}>
                <div className="space-y-6">
                    {messages.map((msg) => (
                        <div
                            key={msg.id}
                            className={`flex gap-4 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
                        >
                            <Avatar className="h-8 w-8 mt-1 border border-border/50 shadow-sm">
                                {msg.role === "ai" ? (
                                    <div className="h-full w-full bg-gradient-to-br from-accent-blue to-accent-pink flex items-center justify-center">
                                        <Sparkles className="h-4 w-4 text-white" />
                                    </div>
                                ) : (
                                    <AvatarImage src="/avatar-placeholder.png" /* In a real app */ />
                                )}
                                {msg.role === "user" && <AvatarFallback className="bg-surface-elevated font-black text-xs">YOU</AvatarFallback>}
                            </Avatar>

                            <div className={`flex flex-col gap-1 max-w-[80%] ${msg.role === "user" ? "items-end" : "items-start"}`}>
                                <div
                                    className={`px-4 py-3 rounded-2xl shadow-sm text-sm leading-relaxed ${msg.role === "user"
                                            ? "bg-accent-blue text-white rounded-br-sm"
                                            : "bg-surface-elevated border border-border/50 rounded-bl-sm"
                                        }`}
                                >
                                    <span className="whitespace-pre-wrap">{msg.content}</span>
                                </div>
                                <span className="text-[10px] text-muted-foreground opacity-50 px-1">
                                    {new Date(msg.timestamp).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                                </span>
                            </div>
                        </div>
                    ))}

                    {isTyping && (
                        <div className="flex gap-4">
                            <Avatar className="h-8 w-8 mt-1 border border-border/50">
                                <div className="h-full w-full bg-gradient-to-br from-accent-blue to-accent-pink flex items-center justify-center">
                                    <Sparkles className="h-4 w-4 text-white" />
                                </div>
                            </Avatar>
                            <div className="bg-surface-elevated border border-border/50 px-4 py-3 rounded-2xl rounded-bl-sm flex items-center gap-1.5">
                                <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.3s]"></span>
                                <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce [animation-delay:-0.15s]"></span>
                                <span className="w-1.5 h-1.5 bg-muted-foreground rounded-full animate-bounce"></span>
                            </div>
                        </div>
                    )}
                </div>
            </ScrollArea>

            {/* Input Area */}
            <div className="p-4 border-t border-border/50 bg-surface/50 backdrop-blur-sm">
                <form onSubmit={handleSubmit} className="relative flex items-center gap-2">
                    <Input
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Type your vision..."
                        className="pr-12 h-12 rounded-xl bg-surface border-border/50 shadow-inner focus-visible:ring-accent-blue/50 italic"
                        autoFocus
                    />
                    <Button
                        type="submit"
                        size="icon"
                        className="absolute right-1.5 top-1.5 h-9 w-9 bg-accent-blue hover:bg-accent-blue/90 shadow-md shadow-accent-blue/20 transition-all hover:scale-105 active:scale-95"
                        disabled={!input.trim() || isTyping}
                    >
                        <ArrowUp className="h-4 w-4" />
                    </Button>
                </form>
                <div className="flex justify-center mt-3 gap-4 text-[10px] text-muted-foreground font-bold opacity-60">
                    <span className="flex items-center gap-1"><Zap className="h-3 w-3" /> AUTO-CONFIG</span>
                    <span className="flex items-center gap-1"><Building2 className="h-3 w-3" /> TEAM-ALLOCATION</span>
                    <span className="flex items-center gap-1"><CheckCircle className="h-3 w-3" /> COMPLIANCE</span>
                </div>
            </div>
        </div>
    )
}
