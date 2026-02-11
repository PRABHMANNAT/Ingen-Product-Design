"use client"

import type React from "react"
import { useState, useEffect, useRef } from "react"
import { useParams } from "next/navigation"
import { useINGENStore } from "@/lib/store"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Pill } from "@/components/ingen/pill"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Progress } from "@/components/ui/progress"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Hash,
  Send,
  Paperclip,
  AtSign,
  CheckSquare,
  FileText,
  MoreHorizontal,
  RefreshCw,
  Smile,
  MessageSquare,
  Sparkles,
  Zap,
  Brain,
  Target,
  AlertTriangle,
  Clock,
  TrendingUp,
  Users,
  Calendar,
  ListTodo,
  FileSearch,
  Lightbulb,
  Bot,
  Wand2,
  PenLine,
  Shield,
  Bookmark,
  Reply,
  Bell,
  Search,
  ChevronDown,
  Eye,
  EyeOff,
  Link,
  Layers,
  GitBranch,
  Activity,
  Gauge,
  Archive,
  Network,
  Cpu,
  Database,
  Globe,
  UserPlus,
  Mail,
  Mic,
  Share2,
  X,
  Plus,
  Edit3,
  Save,
  AlertCircle,
  HelpCircle,
} from "lucide-react"

// AI Feature Categories
const AI_FEATURES = {
  summarization: [
    {
      id: "summarize-thread",
      name: "Summarize Thread",
      icon: FileText,
      description: "AI summary of conversation",
      shortcut: "⌘S",
    },
    { id: "summarize-day", name: "Daily Digest", icon: Calendar, description: "What happened today", shortcut: "⌘D" },
    { id: "summarize-week", name: "Weekly Recap", icon: TrendingUp, description: "Week's key moments" },
    { id: "catch-up", name: "Smart Catch-Up", icon: Zap, description: "Personalized summary since last visit" },
    { id: "tldr", name: "TL;DR Mode", icon: Brain, description: "Ultra-brief summaries" },
  ],
  extraction: [
    { id: "extract-tasks", name: "Extract Tasks", icon: CheckSquare, description: "Find action items", shortcut: "⌘T" },
    { id: "extract-decisions", name: "Extract Decisions", icon: Target, description: "Identify decisions made" },
    { id: "extract-questions", name: "Find Questions", icon: HelpCircle, description: "Unanswered questions" },
    { id: "extract-deadlines", name: "Find Deadlines", icon: Clock, description: "Dates and timelines" },
    { id: "extract-blockers", name: "Find Blockers", icon: AlertTriangle, description: "Risks and blockers" },
    { id: "extract-links", name: "Extract Links", icon: Link, description: "All shared resources" },
    { id: "extract-people", name: "Who's Involved", icon: Users, description: "Key stakeholders" },
  ],
  generation: [
    { id: "draft-response", name: "Draft Response", icon: PenLine, description: "AI-suggested reply", shortcut: "⌘R" },
    { id: "draft-summary", name: "Draft Summary", icon: FileText, description: "Share-ready summary" },
    { id: "draft-agenda", name: "Generate Agenda", icon: ListTodo, description: "Meeting agenda from chat" },
    { id: "draft-email", name: "Draft Email", icon: Mail, description: "Email from conversation" },
    { id: "draft-doc", name: "Create Doc", icon: FileText, description: "Document from discussion" },
    { id: "draft-prd", name: "Draft PRD", icon: Layers, description: "Product requirements" },
    { id: "draft-brief", name: "Create Brief", icon: FileSearch, description: "Executive brief" },
  ],
  analysis: [
    { id: "sentiment", name: "Sentiment Analysis", icon: TrendingUp, description: "Team mood tracker" },
    { id: "topics", name: "Topic Clustering", icon: Network, description: "Conversation themes" },
    { id: "engagement", name: "Engagement Stats", icon: Activity, description: "Who's active" },
    { id: "risk-scan", name: "Risk Scanner", icon: Shield, description: "Detect issues early" },
    { id: "priority", name: "Priority Scoring", icon: Gauge, description: "What matters most" },
    { id: "dependency", name: "Dependency Map", icon: GitBranch, description: "What blocks what" },
    { id: "timeline", name: "Timeline View", icon: Calendar, description: "Chronological events" },
  ],
  automation: [
    { id: "auto-tag", name: "Auto-Tag Messages", icon: Bookmark, description: "Smart categorization" },
    { id: "auto-assign", name: "Auto-Assign Tasks", icon: UserPlus, description: "Suggest owners" },
    { id: "auto-remind", name: "Smart Reminders", icon: Bell, description: "Follow-up nudges" },
    { id: "auto-archive", name: "Auto-Archive", icon: Archive, description: "Clean old threads" },
    { id: "auto-escalate", name: "Auto-Escalate", icon: AlertCircle, description: "Flag urgent items" },
    { id: "auto-translate", name: "Auto-Translate", icon: Globe, description: "Real-time translation" },
    { id: "auto-transcribe", name: "Transcribe Audio", icon: Mic, description: "Voice to text" },
  ],
  intelligence: [
    { id: "smart-search", name: "Semantic Search", icon: Search, description: "Find by meaning" },
    { id: "smart-suggest", name: "Smart Suggestions", icon: Lightbulb, description: "Contextual ideas" },
    { id: "smart-complete", name: "Auto-Complete", icon: Wand2, description: "Finish your thoughts" },
    { id: "smart-format", name: "Auto-Format", icon: Edit3, description: "Clean up messages" },
    { id: "smart-link", name: "Link Suggestions", icon: Link, description: "Related resources" },
    { id: "smart-mention", name: "Mention Suggestions", icon: AtSign, description: "Who to include" },
    { id: "knowledge-base", name: "Knowledge Graph", icon: Database, description: "Team knowledge" },
  ],
}

// Simulated AI responses
const AI_RESPONSES = {
  summary:
    "The team discussed Q1 roadmap priorities. Key decisions: (1) Launch MVP by Feb 15, (2) Hire 2 engineers, (3) Postpone mobile app. Sarah raised concerns about timeline. Marcus committed to specs by Friday.",
  tasks: [
    { title: "Finalize Q1 roadmap", owner: "Sarah", due: "Tomorrow", priority: "urgent" },
    { title: "Write technical specs", owner: "Marcus", due: "Friday", priority: "high" },
    { title: "Schedule investor update", owner: "Alex", due: "Next week", priority: "medium" },
  ],
  decisions: [
    { title: "MVP launch date set to Feb 15", status: "approved", confidence: 95 },
    { title: "Hiring 2 senior engineers", status: "approved", confidence: 88 },
    { title: "Mobile app postponed to Q2", status: "pending", confidence: 72 },
  ],
  sentiment: { positive: 65, neutral: 25, negative: 10, trend: "improving" },
  risks: [
    { title: "Timeline too aggressive", severity: "high", mitigation: "Add buffer days" },
    { title: "Resource constraints", severity: "medium", mitigation: "Prioritize features" },
  ],
  smartReplies: [
    "Sounds good, I'll get started on this right away.",
    "Can we schedule a quick sync to discuss the details?",
    "I have some concerns about the timeline - let's chat.",
    "Great idea! I'll loop in the design team.",
  ],
}

export default function RoomPage() {
  const params = useParams()
  const roomId = params.id as string
  const [newMessage, setNewMessage] = useState("")
  const [isLoading, setIsLoading] = useState(true)
  const [activeAIPanel, setActiveAIPanel] = useState<string | null>(null)
  const [aiProcessing, setAiProcessing] = useState(false)
  const [aiResults, setAiResults] = useState<any>(null)
  const [showAIBar, setShowAIBar] = useState(true)
  const [selectedMessages, setSelectedMessages] = useState<string[]>([])
  const [aiMode, setAiMode] = useState<"assist" | "copilot" | "auto">("assist")
  const [showSmartReplies, setShowSmartReplies] = useState(true)
  const messagesEndRef = useRef<HTMLDivElement>(null)

  const {
    rooms,
    messages,
    people,
    tasks,
    decisions,
    addMessage,
    addTask,
    addDecision,
    setRightPanelOpen,
    addArtifact,
  } = useINGENStore()

  useEffect(() => {
    if (rooms.length > 0) {
      setIsLoading(false)
    }
  }, [rooms, roomId])

  const room = rooms.find((r) => r.id === roomId)
  const roomMessages = messages.filter((m) => m.roomId === roomId)
  const roomTasks = tasks.filter((t) => t.roomId === roomId)
  const roomDecisions = decisions.filter((d) => d.projectId === "proj1")

  const runAIFeature = async (featureId: string) => {
    setAiProcessing(true)
    setActiveAIPanel(featureId)

    // Simulate AI processing
    await new Promise((resolve) => setTimeout(resolve, 1500))

    let result: any = null

    switch (featureId) {
      case "summarize-thread":
      case "summarize-day":
      case "catch-up":
      case "tldr":
        result = { type: "summary", content: AI_RESPONSES.summary }
        break
      case "extract-tasks":
        result = { type: "tasks", items: AI_RESPONSES.tasks }
        break
      case "extract-decisions":
        result = { type: "decisions", items: AI_RESPONSES.decisions }
        break
      case "sentiment":
        result = { type: "sentiment", data: AI_RESPONSES.sentiment }
        break
      case "risk-scan":
      case "extract-blockers":
        result = { type: "risks", items: AI_RESPONSES.risks }
        break
      case "draft-response":
        result = { type: "smartReplies", items: AI_RESPONSES.smartReplies }
        break
      default:
        result = { type: "generic", message: "AI analysis complete. Found 12 insights across 47 messages." }
    }

    setAiResults(result)
    setAiProcessing(false)
  }

  const handleSendMessage = () => {
    if (!newMessage.trim()) return

    addMessage({
      id: `msg-${Date.now()}`,
      roomId,
      authorId: "p1",
      content: newMessage,
      timestamp: new Date().toISOString(),
      reactions: [],
      mentions: [],
      attachments: [],
    })

    setNewMessage("")
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault()
      handleSendMessage()
    }
  }

  const handleSmartReply = (reply: string) => {
    setNewMessage(reply)
  }

  const handleSaveAsArtifact = (title: string, content: any) => {
    addArtifact({
      id: `art-${Date.now()}`,
      type: "analysis",
      title,
      content: JSON.stringify(content),
      createdAt: new Date().toISOString(),
      createdBy: "AI",
      status: "draft",
    })
  }

  const handleConvertToTask = (task: any) => {
    addTask({
      id: `task-${Date.now()}`,
      title: task.title,
      status: "open",
      priority: task.priority,
      ownerId: "p1",
      roomId,
      dueDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      tags: ["ai-extracted"],
    })
  }

  const handleConvertToDecision = (decision: any) => {
    addDecision({
      id: `dec-${Date.now()}`,
      title: decision.title,
      summary: `AI-extracted decision with ${decision.confidence}% confidence`,
      status: decision.status,
      dateLogged: new Date().toISOString(),
      ownerId: "p1",
      projectId: "proj1",
      rationale: "Extracted from room conversation by AI",
      risks: [],
      actions: [],
    })
  }

  const getStatusPillStatus = (status: string): "success" | "error" | "active" | "default" => {
    switch (status) {
      case "done":
        return "success"
      case "blocked":
        return "error"
      case "in_progress":
        return "active"
      default:
        return "default"
    }
  }

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="animate-pulse text-muted-foreground">Loading room...</div>
      </div>
    )
  }

  if (!room) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="text-center">
          <p className="text-muted-foreground mb-2">Room not found</p>
          <p className="text-xs text-muted-foreground">Room ID: {roomId}</p>
        </div>
      </div>
    )
  }

  return (
    <div className="max-w-6xl mx-auto">
      {/* Room Header */}
      <div className="mb-4">
        <div className="flex items-center justify-between mb-2">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-lg bg-accent-blue/10 flex items-center justify-center">
              <Hash className="h-5 w-5 text-accent-blue" />
            </div>
            <div>
              <h1 className="text-xl font-black">#{room.name}</h1>
              <p className="text-sm text-muted-foreground">{room.goal}</p>
            </div>
          </div>
          <div className="flex items-center gap-2">
            {/* AI Mode Selector */}
            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button variant="outline" size="sm" className="gap-2 bg-transparent">
                  <Sparkles className="h-3.5 w-3.5 text-accent-pink" />
                  AI: {aiMode.charAt(0).toUpperCase() + aiMode.slice(1)}
                  <ChevronDown className="h-3 w-3" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-surface border-border/50">
                <DropdownMenuItem onClick={() => setAiMode("assist")}>
                  <Lightbulb className="h-4 w-4 mr-2" />
                  Assist Mode
                  <span className="text-xs text-muted-foreground ml-auto">On-demand AI</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setAiMode("copilot")}>
                  <Bot className="h-4 w-4 mr-2" />
                  Copilot Mode
                  <span className="text-xs text-muted-foreground ml-auto">Proactive suggestions</span>
                </DropdownMenuItem>
                <DropdownMenuItem onClick={() => setAiMode("auto")}>
                  <Cpu className="h-4 w-4 mr-2" />
                  Auto Mode
                  <span className="text-xs text-muted-foreground ml-auto">Full automation</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
            <Button variant="outline" size="sm" onClick={() => setShowAIBar(!showAIBar)}>
              {showAIBar ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
            </Button>
          </div>
        </div>
      </div>

      {/* AI Quick Actions Bar */}
      {showAIBar && (
        <SurfaceCard variant="subtle" className="p-3 mb-4">
          <div className="flex items-center gap-2 overflow-x-auto pb-1">
            <div className="flex items-center gap-1.5 pr-3 border-r border-border/50">
              <Sparkles className="h-4 w-4 text-accent-pink" />
              <span className="text-xs font-bold text-muted-foreground">AI ACTIONS</span>
            </div>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 text-xs shrink-0"
              onClick={() => runAIFeature("summarize-thread")}
            >
              <FileText className="h-3.5 w-3.5" />
              Summarize
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 text-xs shrink-0"
              onClick={() => runAIFeature("extract-tasks")}
            >
              <CheckSquare className="h-3.5 w-3.5" />
              Extract Tasks
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 text-xs shrink-0"
              onClick={() => runAIFeature("extract-decisions")}
            >
              <Target className="h-3.5 w-3.5" />
              Find Decisions
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 text-xs shrink-0"
              onClick={() => runAIFeature("risk-scan")}
            >
              <Shield className="h-3.5 w-3.5" />
              Risk Scan
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 text-xs shrink-0"
              onClick={() => runAIFeature("sentiment")}
            >
              <TrendingUp className="h-3.5 w-3.5" />
              Sentiment
            </Button>
            <Button
              variant="ghost"
              size="sm"
              className="gap-1.5 text-xs shrink-0"
              onClick={() => runAIFeature("catch-up")}
            >
              <Zap className="h-3.5 w-3.5" />
              Catch Up
            </Button>
            <div className="ml-auto pl-3 border-l border-border/50">
              <DropdownMenu>
                <DropdownMenuTrigger asChild>
                  <Button variant="ghost" size="sm" className="gap-1.5 text-xs">
                    <MoreHorizontal className="h-3.5 w-3.5" />
                    50+ More
                  </Button>
                </DropdownMenuTrigger>
                <DropdownMenuContent align="end" className="bg-surface border-border/50 w-72 max-h-96 overflow-y-auto">
                  {Object.entries(AI_FEATURES).map(([category, features]) => (
                    <div key={category}>
                      <div className="px-2 py-1.5 text-xs font-bold text-muted-foreground uppercase tracking-wider">
                        {category}
                      </div>
                      {features.map((feature) => (
                        <DropdownMenuItem key={feature.id} onClick={() => runAIFeature(feature.id)}>
                          <feature.icon className="h-4 w-4 mr-2 text-accent-pink" />
                          <div className="flex-1">
                            <div className="font-medium">{feature.name}</div>
                            <div className="text-xs text-muted-foreground">{feature.description}</div>
                          </div>
                          {feature.shortcut && (
                            <span className="text-xs text-muted-foreground">{feature.shortcut}</span>
                          )}
                        </DropdownMenuItem>
                      ))}
                      <DropdownMenuSeparator />
                    </div>
                  ))}
                </DropdownMenuContent>
              </DropdownMenu>
            </div>
          </div>
        </SurfaceCard>
      )}

      {/* AI Results Panel */}
      {activeAIPanel && (
        <SurfaceCard variant="default" className="p-4 mb-4 border-accent-pink/30">
          <div className="flex items-center justify-between mb-3">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-accent-pink/10 flex items-center justify-center">
                <Sparkles className="h-4 w-4 text-accent-pink" />
              </div>
              <div>
                <h3 className="font-bold text-sm">AI Analysis</h3>
                <p className="text-xs text-muted-foreground">{aiProcessing ? "Processing..." : "Results ready"}</p>
              </div>
            </div>
            <div className="flex items-center gap-2">
              {!aiProcessing && aiResults && (
                <>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5 text-xs bg-transparent"
                    onClick={() => handleSaveAsArtifact("AI Analysis", aiResults)}
                  >
                    <Save className="h-3 w-3" />
                    Save
                  </Button>
                  <Button variant="outline" size="sm" className="gap-1.5 text-xs bg-transparent">
                    <Share2 className="h-3 w-3" />
                    Share
                  </Button>
                </>
              )}
              <Button variant="ghost" size="icon" className="h-7 w-7" onClick={() => setActiveAIPanel(null)}>
                <X className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {aiProcessing ? (
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-sm text-muted-foreground">
                <RefreshCw className="h-4 w-4 animate-spin" />
                AI is analyzing {roomMessages.length} messages...
              </div>
              <Progress value={66} className="h-1" />
            </div>
          ) : (
            aiResults && (
              <div className="space-y-3">
                {aiResults.type === "summary" && (
                  <div className="bg-surface/50 rounded-lg p-3">
                    <p className="text-sm">{aiResults.content}</p>
                  </div>
                )}

                {aiResults.type === "tasks" && (
                  <div className="space-y-2">
                    {aiResults.items.map((task: any, i: number) => (
                      <div key={i} className="flex items-center justify-between bg-surface/50 rounded-lg p-3">
                        <div className="flex items-center gap-3">
                          <CheckSquare className="h-4 w-4 text-accent-blue" />
                          <div>
                            <p className="text-sm font-medium">{task.title}</p>
                            <p className="text-xs text-muted-foreground">
                              {task.owner} - Due: {task.due}
                            </p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Pill
                            size="sm"
                            variant="status"
                            status={
                              task.priority === "urgent" ? "error" : task.priority === "high" ? "warning" : "default"
                            }
                          >
                            {task.priority}
                          </Pill>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs bg-transparent"
                            onClick={() => handleConvertToTask(task)}
                          >
                            <Plus className="h-3 w-3 mr-1" />
                            Add
                          </Button>
                        </div>
                      </div>
                    ))}
                    <Button variant="outline" size="sm" className="w-full text-xs gap-1.5 bg-transparent">
                      <Plus className="h-3 w-3" />
                      Add All Tasks
                    </Button>
                  </div>
                )}

                {aiResults.type === "decisions" && (
                  <div className="space-y-2">
                    {aiResults.items.map((decision: any, i: number) => (
                      <div key={i} className="flex items-center justify-between bg-surface/50 rounded-lg p-3">
                        <div className="flex items-center gap-3">
                          <Target className="h-4 w-4 text-accent-green" />
                          <div>
                            <p className="text-sm font-medium">{decision.title}</p>
                            <p className="text-xs text-muted-foreground">Confidence: {decision.confidence}%</p>
                          </div>
                        </div>
                        <div className="flex items-center gap-2">
                          <Pill
                            size="sm"
                            variant="status"
                            status={decision.status === "approved" ? "success" : "warning"}
                          >
                            {decision.status}
                          </Pill>
                          <Button
                            size="sm"
                            variant="outline"
                            className="text-xs bg-transparent"
                            onClick={() => handleConvertToDecision(decision)}
                          >
                            <Plus className="h-3 w-3 mr-1" />
                            Log
                          </Button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}

                {aiResults.type === "sentiment" && (
                  <div className="space-y-3">
                    <div className="grid grid-cols-4 gap-3">
                      <div className="bg-accent-green/10 rounded-lg p-3 text-center">
                        <p className="text-2xl font-black text-accent-green">{aiResults.data.positive}%</p>
                        <p className="text-xs text-muted-foreground">Positive</p>
                      </div>
                      <div className="bg-surface/50 rounded-lg p-3 text-center">
                        <p className="text-2xl font-black">{aiResults.data.neutral}%</p>
                        <p className="text-xs text-muted-foreground">Neutral</p>
                      </div>
                      <div className="bg-accent-red/10 rounded-lg p-3 text-center">
                        <p className="text-2xl font-black text-accent-red">{aiResults.data.negative}%</p>
                        <p className="text-xs text-muted-foreground">Negative</p>
                      </div>
                      <div className="bg-accent-blue/10 rounded-lg p-3 text-center">
                        <TrendingUp className="h-6 w-6 mx-auto text-accent-blue" />
                        <p className="text-xs text-muted-foreground capitalize">{aiResults.data.trend}</p>
                      </div>
                    </div>
                  </div>
                )}

                {aiResults.type === "risks" && (
                  <div className="space-y-2">
                    {aiResults.items.map((risk: any, i: number) => (
                      <div key={i} className="bg-surface/50 rounded-lg p-3">
                        <div className="flex items-center gap-2 mb-2">
                          <AlertTriangle
                            className={`h-4 w-4 ${risk.severity === "high" ? "text-accent-red" : "text-accent-yellow"}`}
                          />
                          <p className="text-sm font-medium">{risk.title}</p>
                          <Pill size="sm" variant="status" status={risk.severity === "high" ? "error" : "warning"}>
                            {risk.severity}
                          </Pill>
                        </div>
                        <p className="text-xs text-muted-foreground">Mitigation: {risk.mitigation}</p>
                      </div>
                    ))}
                  </div>
                )}

                {aiResults.type === "smartReplies" && (
                  <div className="space-y-2">
                    <p className="text-xs text-muted-foreground mb-2">Click to use as your reply:</p>
                    {aiResults.items.map((reply: string, i: number) => (
                      <Button
                        key={i}
                        variant="outline"
                        className="w-full justify-start text-left h-auto py-2 text-sm bg-transparent"
                        onClick={() => {
                          handleSmartReply(reply)
                          setActiveAIPanel(null)
                        }}
                      >
                        <Reply className="h-3.5 w-3.5 mr-2 shrink-0" />
                        {reply}
                      </Button>
                    ))}
                  </div>
                )}

                {aiResults.type === "generic" && (
                  <div className="bg-surface/50 rounded-lg p-3">
                    <p className="text-sm">{aiResults.message}</p>
                  </div>
                )}
              </div>
            )
          )}
        </SurfaceCard>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4">
        {/* Main Chat Area */}
        <div className="lg:col-span-2">
          <Tabs defaultValue="chat" className="space-y-4">
            <TabsList className="bg-surface/50">
              <TabsTrigger value="chat" className="gap-2">
                <MessageSquare className="h-3.5 w-3.5" />
                Chat
              </TabsTrigger>
              <TabsTrigger value="tasks" className="gap-2">
                <CheckSquare className="h-3.5 w-3.5" />
                Tasks
              </TabsTrigger>
              <TabsTrigger value="decisions" className="gap-2">
                <FileText className="h-3.5 w-3.5" />
                Decisions
              </TabsTrigger>
              <TabsTrigger value="insights" className="gap-2">
                <Brain className="h-3.5 w-3.5 text-accent-pink" />
                AI Insights
              </TabsTrigger>
            </TabsList>

            {/* Chat Tab */}
            <TabsContent value="chat" className="space-y-4">
              <SurfaceCard variant="subtle" className="p-4 min-h-[400px] max-h-[500px] overflow-y-auto">
                <div className="space-y-4">
                  {roomMessages.length === 0 ? (
                    <div className="text-center py-8">
                      <Bot className="h-12 w-12 mx-auto mb-3 text-accent-pink/50" />
                      <p className="text-muted-foreground mb-2">No messages yet</p>
                      <p className="text-xs text-muted-foreground">AI is ready to help analyze your conversations</p>
                    </div>
                  ) : (
                    roomMessages.map((message) => {
                      const author = people.find((p) => p.id === message.authorId)
                      return (
                        <div key={message.id} className="group flex gap-3">
                          <Avatar className="h-8 w-8">
                            <AvatarImage src={author?.avatar || "/placeholder.svg"} />
                            <AvatarFallback>{author?.name?.charAt(0) || "?"}</AvatarFallback>
                          </Avatar>
                          <div className="flex-1">
                            <div className="flex items-center gap-2 mb-1">
                              <span className="text-sm font-bold">{author?.name || "Unknown"}</span>
                              <span className="text-xs text-muted-foreground">
                                {new Date(message.timestamp).toLocaleTimeString([], {
                                  hour: "2-digit",
                                  minute: "2-digit",
                                })}
                              </span>
                            </div>
                            <p className="text-sm">{message.content}</p>
                            {message.reactions && message.reactions.length > 0 && (
                              <div className="flex gap-1 mt-2">
                                {message.reactions.map((reaction, i) => (
                                  <span key={i} className="text-xs bg-surface px-2 py-0.5 rounded-full">
                                    {reaction.emoji} {reaction.userIds.length}
                                  </span>
                                ))}
                              </div>
                            )}
                            {/* Message AI Actions */}
                            <div className="hidden group-hover:flex items-center gap-1 mt-2">
                              <Button variant="ghost" size="icon" className="h-6 w-6" title="Convert to task">
                                <CheckSquare className="h-3 w-3" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-6 w-6" title="Log as decision">
                                <FileText className="h-3 w-3" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-6 w-6" title="AI summarize">
                                <Sparkles className="h-3 w-3 text-accent-pink" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-6 w-6" title="React">
                                <Smile className="h-3 w-3" />
                              </Button>
                              <Button variant="ghost" size="icon" className="h-6 w-6">
                                <MoreHorizontal className="h-3 w-3" />
                              </Button>
                            </div>
                          </div>
                        </div>
                      )
                    })
                  )}
                  <div ref={messagesEndRef} />
                </div>
              </SurfaceCard>

              {/* Smart Replies */}
              {showSmartReplies && roomMessages.length > 0 && (
                <div className="flex items-center gap-2 overflow-x-auto pb-1">
                  <Sparkles className="h-3.5 w-3.5 text-accent-pink shrink-0" />
                  {AI_RESPONSES.smartReplies.slice(0, 3).map((reply, i) => (
                    <Button
                      key={i}
                      variant="outline"
                      size="sm"
                      className="text-xs shrink-0 max-w-48 truncate bg-transparent"
                      onClick={() => handleSmartReply(reply)}
                    >
                      {reply}
                    </Button>
                  ))}
                </div>
              )}

              {/* Message Input */}
              <SurfaceCard variant="subtle" className="p-3">
                <div className="flex items-center gap-2">
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <Paperclip className="h-4 w-4" />
                  </Button>
                  <Button variant="ghost" size="icon" className="h-8 w-8">
                    <AtSign className="h-4 w-4" />
                  </Button>
                  <Button
                    variant="ghost"
                    size="icon"
                    className="h-8 w-8"
                    onClick={() => runAIFeature("draft-response")}
                    title="AI Draft"
                  >
                    <Sparkles className="h-4 w-4 text-accent-pink" />
                  </Button>
                  <Input
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    onKeyDown={handleKeyDown}
                    placeholder={`Message #${room.name}... (type /ai for AI commands)`}
                    className="flex-1 bg-transparent border-0 focus-visible:ring-0"
                  />
                  <Button
                    size="icon"
                    className="h-8 w-8 bg-accent-blue hover:bg-accent-blue/90"
                    onClick={handleSendMessage}
                    disabled={!newMessage.trim()}
                  >
                    <Send className="h-4 w-4" />
                  </Button>
                </div>
              </SurfaceCard>
            </TabsContent>

            {/* Tasks Tab */}
            <TabsContent value="tasks" className="space-y-3">
              <div className="flex items-center justify-between mb-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5 bg-transparent"
                  onClick={() => runAIFeature("extract-tasks")}
                >
                  <Sparkles className="h-3.5 w-3.5 text-accent-pink" />
                  AI Extract Tasks
                </Button>
                <Button variant="outline" size="sm" className="gap-1.5 bg-transparent">
                  <Plus className="h-3.5 w-3.5" />
                  Add Task
                </Button>
              </div>
              {roomTasks.length === 0 ? (
                <SurfaceCard variant="subtle" className="p-8 text-center">
                  <CheckSquare className="h-12 w-12 mx-auto mb-3 text-muted-foreground/50" />
                  <p className="text-muted-foreground mb-2">No tasks in this room</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5 bg-transparent"
                    onClick={() => runAIFeature("extract-tasks")}
                  >
                    <Sparkles className="h-3.5 w-3.5 text-accent-pink" />
                    Extract from conversation
                  </Button>
                </SurfaceCard>
              ) : (
                roomTasks.map((task) => {
                  const owner = people.find((p) => p.id === task.ownerId)
                  return (
                    <SurfaceCard key={task.id} variant="interactive" className="p-4">
                      <div className="flex items-start gap-3">
                        <CheckSquare
                          className={`h-5 w-5 mt-0.5 ${
                            task.status === "done"
                              ? "text-accent-green"
                              : task.status === "blocked"
                                ? "text-accent-red"
                                : "text-muted-foreground"
                          }`}
                        />
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-1">
                            <span className="font-bold">{task.title}</span>
                            <Pill
                              size="sm"
                              variant="status"
                              status={
                                task.priority === "urgent" ? "error" : task.priority === "high" ? "warning" : "default"
                              }
                            >
                              {task.priority}
                            </Pill>
                          </div>
                          <p className="text-xs text-muted-foreground">
                            {owner?.name || "Unassigned"} - Due {new Date(task.dueDate).toLocaleDateString()}
                          </p>
                        </div>
                        <Pill size="sm" variant="status" status={getStatusPillStatus(task.status)}>
                          {task.status.replace("_", " ")}
                        </Pill>
                      </div>
                    </SurfaceCard>
                  )
                })
              )}
            </TabsContent>

            {/* Decisions Tab */}
            <TabsContent value="decisions" className="space-y-3">
              <div className="flex items-center justify-between mb-2">
                <Button
                  variant="outline"
                  size="sm"
                  className="gap-1.5 bg-transparent"
                  onClick={() => runAIFeature("extract-decisions")}
                >
                  <Sparkles className="h-3.5 w-3.5 text-accent-pink" />
                  AI Find Decisions
                </Button>
                <Button variant="outline" size="sm" className="gap-1.5 bg-transparent">
                  <Plus className="h-3.5 w-3.5" />
                  Log Decision
                </Button>
              </div>
              {roomDecisions.length === 0 ? (
                <SurfaceCard variant="subtle" className="p-8 text-center">
                  <Target className="h-12 w-12 mx-auto mb-3 text-muted-foreground/50" />
                  <p className="text-muted-foreground mb-2">No decisions logged yet</p>
                  <Button
                    variant="outline"
                    size="sm"
                    className="gap-1.5 bg-transparent"
                    onClick={() => runAIFeature("extract-decisions")}
                  >
                    <Sparkles className="h-3.5 w-3.5 text-accent-pink" />
                    Extract from conversation
                  </Button>
                </SurfaceCard>
              ) : (
                roomDecisions.map((decision) => (
                  <SurfaceCard key={decision.id} variant="interactive" className="p-4">
                    <div className="flex items-start gap-3">
                      <FileText className="h-5 w-5 mt-0.5 text-accent-blue" />
                      <div className="flex-1">
                        <h3 className="font-bold mb-1">{decision.title}</h3>
                        <p className="text-sm text-muted-foreground mb-2">{decision.summary}</p>
                        <div className="flex items-center gap-2">
                          <Pill
                            size="sm"
                            variant="status"
                            status={
                              decision.status === "approved"
                                ? "success"
                                : decision.status === "pending"
                                  ? "warning"
                                  : "default"
                            }
                          >
                            {decision.status}
                          </Pill>
                          <span className="text-xs text-muted-foreground">
                            {new Date(decision.dateLogged).toLocaleDateString()}
                          </span>
                        </div>
                      </div>
                    </div>
                  </SurfaceCard>
                ))
              )}
            </TabsContent>

            {/* AI Insights Tab */}
            <TabsContent value="insights" className="space-y-4">
              <SurfaceCard variant="default" className="p-4 border-accent-pink/20">
                <div className="flex items-center gap-2 mb-4">
                  <Brain className="h-5 w-5 text-accent-pink" />
                  <h3 className="font-bold">AI Room Intelligence</h3>
                </div>
                <div className="grid grid-cols-2 gap-3">
                  {Object.entries(AI_FEATURES).map(([category, features]) => (
                    <SurfaceCard key={category} variant="subtle" className="p-3">
                      <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-2">
                        {category}
                      </h4>
                      <div className="space-y-1">
                        {features.slice(0, 3).map((feature) => (
                          <Button
                            key={feature.id}
                            variant="ghost"
                            size="sm"
                            className="w-full justify-start text-xs h-7 gap-1.5"
                            onClick={() => runAIFeature(feature.id)}
                          >
                            <feature.icon className="h-3 w-3 text-accent-pink" />
                            {feature.name}
                          </Button>
                        ))}
                        {features.length > 3 && (
                          <p className="text-xs text-muted-foreground pl-2">+{features.length - 3} more</p>
                        )}
                      </div>
                    </SurfaceCard>
                  ))}
                </div>
              </SurfaceCard>
            </TabsContent>
          </Tabs>
        </div>

        {/* Right Sidebar - AI Assistant */}
        <div className="space-y-4">
          <SurfaceCard variant="default" className="p-4 border-accent-pink/20">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-accent-pink/10 flex items-center justify-center">
                <Bot className="h-4 w-4 text-accent-pink" />
              </div>
              <div>
                <h3 className="font-bold text-sm">AI Assistant</h3>
                <p className="text-xs text-muted-foreground">Always watching, always helping</p>
              </div>
            </div>

            <div className="space-y-3">
              <div className="bg-surface/50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <Lightbulb className="h-4 w-4 text-accent-yellow" />
                  <span className="text-xs font-bold">Suggestion</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  I noticed 3 action items discussed but not tracked. Want me to extract them as tasks?
                </p>
                <Button size="sm" variant="outline" className="mt-2 w-full text-xs gap-1.5 bg-transparent">
                  <CheckSquare className="h-3 w-3" />
                  Extract Tasks
                </Button>
              </div>

              <div className="bg-surface/50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <AlertTriangle className="h-4 w-4 text-accent-yellow" />
                  <span className="text-xs font-bold">Alert</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  A deadline mentioned 2 days ago hasn&apos;t been acknowledged. Should I create a reminder?
                </p>
                <Button size="sm" variant="outline" className="mt-2 w-full text-xs gap-1.5 bg-transparent">
                  <Bell className="h-3 w-3" />
                  Set Reminder
                </Button>
              </div>

              <div className="bg-surface/50 rounded-lg p-3">
                <div className="flex items-center gap-2 mb-2">
                  <TrendingUp className="h-4 w-4 text-accent-green" />
                  <span className="text-xs font-bold">Insight</span>
                </div>
                <p className="text-xs text-muted-foreground">
                  Team sentiment is 78% positive this week, up from 65% last week.
                </p>
              </div>
            </div>
          </SurfaceCard>

          {/* Quick AI Actions */}
          <SurfaceCard variant="subtle" className="p-4">
            <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Quick Actions</h4>
            <div className="grid grid-cols-2 gap-2">
              <Button
                variant="outline"
                size="sm"
                className="text-xs gap-1.5 bg-transparent"
                onClick={() => runAIFeature("summarize-day")}
              >
                <FileText className="h-3 w-3" />
                Daily Digest
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-xs gap-1.5 bg-transparent"
                onClick={() => runAIFeature("draft-agenda")}
              >
                <ListTodo className="h-3 w-3" />
                Make Agenda
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-xs gap-1.5 bg-transparent"
                onClick={() => runAIFeature("auto-tag")}
              >
                <Bookmark className="h-3 w-3" />
                Auto-Tag
              </Button>
              <Button
                variant="outline"
                size="sm"
                className="text-xs gap-1.5 bg-transparent"
                onClick={() => runAIFeature("smart-search")}
              >
                <Search className="h-3 w-3" />
                Smart Search
              </Button>
            </div>
          </SurfaceCard>

          {/* Room Stats */}
          <SurfaceCard variant="subtle" className="p-4">
            <h4 className="text-xs font-bold text-muted-foreground uppercase tracking-wider mb-3">Room Analytics</h4>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Messages today</span>
                <span className="text-sm font-bold">{roomMessages.length}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Active participants</span>
                <span className="text-sm font-bold">{new Set(roomMessages.map((m) => m.authorId)).size}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">AI extractions</span>
                <span className="text-sm font-bold">12</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-xs text-muted-foreground">Response time</span>
                <span className="text-sm font-bold text-accent-green">2.3min avg</span>
              </div>
            </div>
          </SurfaceCard>
        </div>
      </div>
    </div>
  )
}
