import { create } from "zustand"
import { persist } from "zustand/middleware"

// Types
export type RoleMode =
  | "founder"
  | "chief-of-staff"
  | "product-manager"
  | "engineering"
  | "design"
  | "sales"
  | "customer-success"
  | "it-admin"
  | "hr"
  | "legal"

export type CompanyStage = "idea" | "pre-seed" | "seed" | "series-a" | "growth" | "enterprise"

export type ItemStatus = "open" | "in-progress" | "blocked" | "done"
export type ApprovalStatus = "pending" | "approved" | "rejected"
export type DecisionStatus = "proposed" | "approved" | "deferred"
export type ConnectorStatus = "connected" | "disconnected" | "pending"

export interface Profile {
  selectedMode: RoleMode
  companyName: string
  stage: CompanyStage
  teamSize: number
  departments: string[]
  currentTools: string[]
  mainGoal: string
  hasSlack: boolean
  onboardingComplete: boolean
}

export interface Person {
  id: string
  name: string
  email: string
  role: RoleMode
  team: string
  avatar: string
}

export interface Room {
  id: string
  name: string
  goal: string
  icon: string
  members: string[]
  lastSummary: string
  nextAction: string
  tabs: ("chat" | "tasks" | "decisions" | "files" | "approvals" | "insights" | "playbook")[]
  unread: number
  pinned: boolean
  category: "team" | "project" | "topic" | "direct"
  isPrivate: boolean
  createdAt: string
  lastActivity: string
  mentions: number
  description?: string
  archived?: boolean
}

export interface Message {
  id: string
  roomId: string
  authorId: string
  content: string
  timestamp: string
  threadId?: string
  reactions: { emoji: string; userIds: string[] }[]
  mentions: string[]
  attachments: { name: string; type: string; url: string }[]
}

export interface Task {
  id: string
  title: string
  description: string
  status: ItemStatus
  priority: "low" | "medium" | "high" | "urgent"
  ownerId: string
  projectId: string
  roomId?: string
  dueDate: string
  createdAt: string
  createdFrom?: string
  tags: string[]
}

export interface Approval {
  id: string
  title: string
  description: string
  status: ApprovalStatus
  requesterId: string
  approverId: string
  projectId?: string
  createdAt: string
  resolvedAt?: string
  type: "design" | "legal" | "budget" | "technical" | "general"
}

export interface Decision {
  id: string
  title: string
  status: DecisionStatus
  ownerId: string
  impact: "low" | "medium" | "high" | "critical"
  rationale: string
  alternatives: string[]
  risks: string[]
  followUpActions: string[]
  sources: string[]
  createdAt: string
  createdFrom?: string
  projectId?: string
}

export interface Meeting {
  id: string
  title: string
  type: "standup" | "planning" | "review" | "one-on-one" | "all-hands" | "external"
  attendeeIds: string[]
  scheduledAt: string
  duration: number
  roomId?: string
  agendaItems: string[]
  notes?: string
  actionItems: string[]
  status: "scheduled" | "in-progress" | "completed" | "cancelled"
}

export interface Artifact {
  id: string
  type: "summary" | "brief" | "deck" | "weekly-os" | "decision" | "meeting-prep" | "followup"
  title: string
  content: string
  sources: string[]
  confidence: number
  createdAt: string
  createdBy: string
  mode: RoleMode
  projectId?: string
  slides?: { title: string; bullets: string[]; notes: string }[]
}

export interface Export {
  id: string
  artifactId: string
  destination: "notion" | "canva" | "gmail" | "calendar" | "pdf" | "link"
  status: "pending" | "completed" | "failed"
  urlStub: string
  createdAt: string
}

export interface Connector {
  id: string
  name: string
  icon: string
  status: ConnectorStatus
  scopes: string[]
  lastSync?: string
  isNative: boolean
}

export interface CommandRun {
  id: string
  command: string
  inputs: string[]
  artifactsCreated: string[]
  exportsExecuted: string[]
  timestamp: string
  mode: RoleMode
}

export interface AuditEvent {
  id: string
  type: string
  entityId: string
  entityType: string
  description: string
  timestamp: string
  userId: string
}

export interface GraphNode {
  id: string
  type: "tool" | "project" | "room" | "item" | "artifact"
  label: string
  data: Record<string, unknown>
}

export interface GraphEdge {
  id: string
  source: string
  target: string
  type: "shared-project" | "shared-owner" | "shared-tags" | "generated-from" | "exported-to"
}

interface INGENStore {
  // Profile
  profile: Profile
  setProfile: (profile: Partial<Profile>) => void

  // People
  people: Person[]
  addPerson: (person: Person) => void

  // Rooms
  rooms: Room[]
  addRoom: (room: Room) => void
  updateRoom: (id: string, updates: Partial<Room>) => void

  // Messages
  messages: Message[]
  addMessage: (message: Message) => void

  // Tasks
  tasks: Task[]
  addTask: (task: Task) => void
  updateTask: (id: string, updates: Partial<Task>) => void

  // Approvals
  approvals: Approval[]
  addApproval: (approval: Approval) => void
  updateApproval: (id: string, updates: Partial<Approval>) => void

  // Decisions
  decisions: Decision[]
  addDecision: (decision: Decision) => void
  updateDecision: (id: string, updates: Partial<Decision>) => void

  // Meetings
  meetings: Meeting[]
  addMeeting: (meeting: Meeting) => void
  updateMeeting: (id: string, updates: Partial<Meeting>) => void

  // Artifacts
  artifacts: Artifact[]
  addArtifact: (artifact: Artifact) => void

  // Exports
  exports: Export[]
  addExport: (exp: Export) => void

  // Connectors
  connectors: Connector[]
  updateConnector: (id: string, updates: Partial<Connector>) => void

  // Command Runs
  commandRuns: CommandRun[]
  addCommandRun: (run: CommandRun) => void

  // Audit
  auditEvents: AuditEvent[]
  addAuditEvent: (event: AuditEvent) => void

  // Graph
  graphNodes: GraphNode[]
  graphEdges: GraphEdge[]

  // UI State
  selectedRoomId: string | null
  setSelectedRoomId: (id: string | null) => void
  rightPanelOpen: boolean
  setRightPanelOpen: (open: boolean) => void
  commandPaletteOpen: boolean
  setCommandPaletteOpen: (open: boolean) => void
  guidedDemoActive: boolean
  setGuidedDemoActive: (active: boolean) => void
  guidedDemoStep: number
  setGuidedDemoStep: (step: number) => void
  sidebarExpanded: boolean
  setSidebarExpanded: (expanded: boolean) => void

  // Seed data
  seedData: () => void
  resetStore: () => void
}

const initialProfile: Profile = {
  selectedMode: "founder",
  companyName: "Acme Inc",
  stage: "seed",
  teamSize: 12,
  departments: ["product", "engineering", "design", "sales"],
  currentTools: [],
  mainGoal: "ship",
  hasSlack: false,
  onboardingComplete: false,
}

const initialConnectors: Connector[] = [
  {
    id: "ingen-rooms",
    name: "iNGEN Rooms",
    icon: "MessageSquare",
    status: "connected",
    scopes: ["read", "write"],
    isNative: true,
  },
  { id: "slack", name: "Slack", icon: "Hash", status: "disconnected", scopes: [], isNative: false },
  { id: "teams", name: "Microsoft Teams", icon: "Users", status: "disconnected", scopes: [], isNative: false },
  { id: "google", name: "Google Workspace", icon: "Mail", status: "disconnected", scopes: [], isNative: false },
  { id: "notion", name: "Notion", icon: "FileText", status: "disconnected", scopes: [], isNative: false },
  { id: "canva", name: "Canva", icon: "Palette", status: "disconnected", scopes: [], isNative: false },
  { id: "figma", name: "Figma", icon: "Figma", status: "disconnected", scopes: [], isNative: false },
  { id: "github", name: "GitHub", icon: "Github", status: "disconnected", scopes: [], isNative: false },
  { id: "linear", name: "Linear", icon: "Square", status: "disconnected", scopes: [], isNative: false },
  { id: "hubspot", name: "HubSpot CRM", icon: "Building", status: "disconnected", scopes: [], isNative: false },
  { id: "zendesk", name: "Zendesk", icon: "Headphones", status: "disconnected", scopes: [], isNative: false },
  { id: "sentry", name: "Sentry", icon: "AlertTriangle", status: "disconnected", scopes: [], isNative: false },
]

export const useINGENStore = create<INGENStore>()(
  persist(
    (set, get) => ({
      // Profile
      profile: initialProfile,
      setProfile: (updates) => set((state) => ({ profile: { ...state.profile, ...updates } })),

      // People
      people: [],
      addPerson: (person) => set((state) => ({ people: [...state.people, person] })),

      // Rooms
      rooms: [],
      addRoom: (room) => set((state) => ({ rooms: [...state.rooms, room] })),
      updateRoom: (id, updates) =>
        set((state) => ({
          rooms: state.rooms.map((r) => (r.id === id ? { ...r, ...updates } : r)),
        })),

      // Messages
      messages: [],
      addMessage: (message) => set((state) => ({ messages: [...state.messages, message] })),

      // Tasks
      tasks: [],
      addTask: (task) => set((state) => ({ tasks: [...state.tasks, task] })),
      updateTask: (id, updates) =>
        set((state) => ({
          tasks: state.tasks.map((t) => (t.id === id ? { ...t, ...updates } : t)),
        })),

      // Approvals
      approvals: [],
      addApproval: (approval) => set((state) => ({ approvals: [...state.approvals, approval] })),
      updateApproval: (id, updates) =>
        set((state) => ({
          approvals: state.approvals.map((a) => (a.id === id ? { ...a, ...updates } : a)),
        })),

      // Decisions
      decisions: [],
      addDecision: (decision) => set((state) => ({ decisions: [...state.decisions, decision] })),
      updateDecision: (id, updates) =>
        set((state) => ({
          decisions: state.decisions.map((d) => (d.id === id ? { ...d, ...updates } : d)),
        })),

      // Meetings
      meetings: [],
      addMeeting: (meeting) => set((state) => ({ meetings: [...state.meetings, meeting] })),
      updateMeeting: (id, updates) =>
        set((state) => ({
          meetings: state.meetings.map((m) => (m.id === id ? { ...m, ...updates } : m)),
        })),

      // Artifacts
      artifacts: [],
      addArtifact: (artifact) => set((state) => ({ artifacts: [...state.artifacts, artifact] })),

      // Exports
      exports: [],
      addExport: (exp) => set((state) => ({ exports: [...state.exports, exp] })),

      // Connectors
      connectors: initialConnectors,
      updateConnector: (id, updates) =>
        set((state) => ({
          connectors: state.connectors.map((c) => (c.id === id ? { ...c, ...updates } : c)),
        })),

      // Command Runs
      commandRuns: [],
      addCommandRun: (run) => set((state) => ({ commandRuns: [...state.commandRuns, run] })),

      // Audit
      auditEvents: [],
      addAuditEvent: (event) => set((state) => ({ auditEvents: [...state.auditEvents, event] })),

      // Graph
      graphNodes: [],
      graphEdges: [],

      // UI State
      selectedRoomId: null,
      setSelectedRoomId: (id) => set({ selectedRoomId: id }),
      rightPanelOpen: false,
      setRightPanelOpen: (open) => set({ rightPanelOpen: open }),
      commandPaletteOpen: false,
      setCommandPaletteOpen: (open) => set({ commandPaletteOpen: open }),
      guidedDemoActive: false,
      setGuidedDemoActive: (active) => set({ guidedDemoActive: active }),
      guidedDemoStep: 0,
      setGuidedDemoStep: (step) => set({ guidedDemoStep: step }),
      sidebarExpanded: false,
      setSidebarExpanded: (expanded) => set({ sidebarExpanded: expanded }),

      // Seed deterministic data
      seedData: () => {
        const currentMode = get().profile.selectedMode
        const people: Person[] = [
          {
            id: "p1",
            name: "Alex Chen",
            email: "alex@acme.com",
            role: "founder",
            team: "leadership",
            avatar: "/placeholder.svg?height=40&width=40",
          },
          {
            id: "p2",
            name: "Sarah Kim",
            email: "sarah@acme.com",
            role: "chief-of-staff",
            team: "leadership",
            avatar: "/placeholder.svg?height=40&width=40",
          },
          {
            id: "p3",
            name: "Mike Johnson",
            email: "mike@acme.com",
            role: "product-manager",
            team: "product",
            avatar: "/placeholder.svg?height=40&width=40",
          },
          {
            id: "p4",
            name: "Emily Davis",
            email: "emily@acme.com",
            role: "engineering",
            team: "engineering",
            avatar: "/placeholder.svg?height=40&width=40",
          },
          {
            id: "p5",
            name: "James Wilson",
            email: "james@acme.com",
            role: "design",
            team: "design",
            avatar: "/placeholder.svg?height=40&width=40",
          },
          {
            id: "p6",
            name: "Lisa Brown",
            email: "lisa@acme.com",
            role: "sales",
            team: "sales",
            avatar: "/placeholder.svg?height=40&width=40",
          },
          {
            id: "p7",
            name: "David Lee",
            email: "david@acme.com",
            role: "customer-success",
            team: "support",
            avatar: "/placeholder.svg?height=40&width=40",
          },
          {
            id: "p8",
            name: "Anna Martinez",
            email: "anna@acme.com",
            role: "it-admin",
            team: "ops",
            avatar: "/placeholder.svg?height=40&width=40",
          },
        ]

        const rooms: Room[] = [
          {
            id: "r1",
            name: "product",
            goal: "Ship v2.0 by Q1",
            icon: "Package",
            members: ["p1", "p3", "p4", "p5"],
            lastSummary: "Sprint 12 completed with 8 story points. API migration on track.",
            nextAction: "Review design specs for checkout flow",
            tabs: ["chat", "tasks", "decisions"],
            unread: 3,
            pinned: true,
            category: "team",
            isPrivate: false,
            createdAt: "2025-01-08T09:00:00Z",
            lastActivity: "2025-01-10T10:00:00Z",
            mentions: 0,
            description: "Product team room for discussing product development.",
            archived: false,
          },
          {
            id: "r2",
            name: "engineering",
            goal: "Zero critical bugs in prod",
            icon: "Code",
            members: ["p4", "p3", "p8"],
            lastSummary: "Resolved 3 P1 issues. Performance improvements deployed.",
            nextAction: "Code review for auth refactor",
            tabs: ["chat", "tasks", "decisions"],
            unread: 5,
            pinned: true,
            category: "team",
            isPrivate: false,
            createdAt: "2025-01-08T09:00:00Z",
            lastActivity: "2025-01-10T11:00:00Z",
            mentions: 0,
            description: "Engineering team room for discussing code and bugs.",
            archived: false,
          },
          {
            id: "r3",
            name: "sales",
            goal: "$500K ARR by end of quarter",
            icon: "TrendingUp",
            members: ["p6", "p1", "p2"],
            lastSummary: "Closed 2 enterprise deals. Pipeline at $1.2M.",
            nextAction: "Prep demo for Acme Corp",
            tabs: ["chat", "tasks", "decisions"],
            unread: 2,
            pinned: false,
            category: "team",
            isPrivate: false,
            createdAt: "2025-01-08T09:00:00Z",
            lastActivity: "2025-01-10T14:00:00Z",
            mentions: 0,
            description: "Sales team room for discussing deals and pipeline.",
            archived: false,
          },
          {
            id: "r4",
            name: "support",
            goal: "< 2hr first response time",
            icon: "Headphones",
            members: ["p7", "p4", "p3"],
            lastSummary: "CSAT at 94%. Ticket volume down 15%.",
            nextAction: "Update knowledge base articles",
            tabs: ["chat", "tasks", "decisions"],
            unread: 1,
            pinned: false,
            category: "team",
            isPrivate: false,
            createdAt: "2025-01-08T09:00:00Z",
            lastActivity: "2025-01-10T12:00:00Z",
            mentions: 0,
            description: "Support team room for discussing customer support issues.",
            archived: false,
          },
          {
            id: "r5",
            name: "investors",
            goal: "Close Series A by March",
            icon: "Briefcase",
            members: ["p1", "p2"],
            lastSummary: "Term sheet from Sequoia under review.",
            nextAction: "Send updated data room",
            tabs: ["chat", "tasks", "decisions"],
            unread: 0,
            pinned: true,
            category: "project",
            isPrivate: true,
            createdAt: "2025-01-08T09:00:00Z",
            lastActivity: "2025-01-10T16:00:00Z",
            mentions: 0,
            description: "Room for discussing Series A fundraising.",
            archived: false,
          },
          {
            id: "r6",
            name: "ops",
            goal: "Streamline all internal processes",
            icon: "Settings",
            members: ["p2", "p8", "p1"],
            lastSummary: "New expense policy approved. Vendor contracts renewed.",
            nextAction: "Finalize Q1 budget",
            tabs: ["chat", "tasks", "decisions"],
            unread: 0,
            pinned: false,
            category: "team",
            isPrivate: false,
            createdAt: "2025-01-08T09:00:00Z",
            lastActivity: "2025-01-10T13:00:00Z",
            mentions: 0,
            description: "Ops team room for discussing internal processes.",
            archived: false,
          },
        ]

        const messages: Message[] = [
          {
            id: "m1",
            roomId: "r1",
            authorId: "p3",
            content: "Just finished the PRD for the new checkout flow. Ready for review.",
            timestamp: "2025-01-10T09:00:00Z",
            reactions: [{ emoji: "👍", userIds: ["p1", "p4"] }],
            mentions: [],
            attachments: [],
          },
          {
            id: "m2",
            roomId: "r1",
            authorId: "p4",
            content: "Looking good! I have a few questions about the error handling states.",
            timestamp: "2025-01-10T09:15:00Z",
            reactions: [],
            mentions: ["p3"],
            attachments: [],
          },
          {
            id: "m3",
            roomId: "r1",
            authorId: "p5",
            content: "Design mockups are ready: https://figma.com/...",
            timestamp: "2025-01-10T10:00:00Z",
            reactions: [{ emoji: "🔥", userIds: ["p1", "p3", "p4"] }],
            mentions: [],
            attachments: [{ name: "checkout-v2.fig", type: "figma", url: "#" }],
          },
          {
            id: "m4",
            roomId: "r2",
            authorId: "p4",
            content: "Auth refactor PR is up. Need review from @mike before merge.",
            timestamp: "2025-01-10T11:00:00Z",
            reactions: [],
            mentions: ["p3"],
            attachments: [],
          },
          {
            id: "m5",
            roomId: "r2",
            authorId: "p3",
            content: "On it. Will review after standup.",
            timestamp: "2025-01-10T11:05:00Z",
            reactions: [{ emoji: "✅", userIds: ["p4"] }],
            mentions: [],
            attachments: [],
          },
          {
            id: "m6",
            roomId: "r3",
            authorId: "p6",
            content: "Big win! Acme Corp signed the contract. $120K ARR deal closed!",
            timestamp: "2025-01-10T14:00:00Z",
            reactions: [{ emoji: "🎉", userIds: ["p1", "p2", "p3"] }],
            mentions: [],
            attachments: [],
          },
          {
            id: "m7",
            roomId: "r5",
            authorId: "p1",
            content: "Call with Sequoia went well. They want to move forward with due diligence.",
            timestamp: "2025-01-10T16:00:00Z",
            reactions: [{ emoji: "🚀", userIds: ["p2"] }],
            mentions: [],
            attachments: [],
          },
          {
            id: "m8",
            roomId: "r5",
            authorId: "p2",
            content: "Data room updated. All financials and metrics are current.",
            timestamp: "2025-01-10T16:30:00Z",
            reactions: [],
            mentions: [],
            attachments: [],
          },
        ]

        const tasks: Task[] = [
          {
            id: "t1",
            title: "Review checkout flow PRD",
            description: "Go through the PRD and provide feedback",
            status: "open",
            priority: "high",
            ownerId: "p1",
            projectId: "proj1",
            roomId: "r1",
            dueDate: "2025-01-12",
            createdAt: "2025-01-10T09:00:00Z",
            tags: ["product", "review"],
          },
          {
            id: "t2",
            title: "Implement checkout API endpoints",
            description: "Build REST endpoints for new checkout flow",
            status: "in-progress",
            priority: "high",
            ownerId: "p4",
            projectId: "proj1",
            roomId: "r2",
            dueDate: "2025-01-15",
            createdAt: "2025-01-10T10:00:00Z",
            tags: ["engineering", "api"],
          },
          {
            id: "t3",
            title: "Design error states for checkout",
            description: "Create UI designs for all error scenarios",
            status: "done",
            priority: "medium",
            ownerId: "p5",
            projectId: "proj1",
            roomId: "r1",
            dueDate: "2025-01-11",
            createdAt: "2025-01-09T14:00:00Z",
            tags: ["design", "ux"],
          },
          {
            id: "t4",
            title: "Prep Acme Corp demo",
            description: "Prepare custom demo environment and slides",
            status: "open",
            priority: "urgent",
            ownerId: "p6",
            projectId: "proj2",
            roomId: "r3",
            dueDate: "2025-01-11",
            createdAt: "2025-01-10T15:00:00Z",
            tags: ["sales", "demo"],
          },
          {
            id: "t5",
            title: "Update data room for Series A",
            description: "Add latest metrics and financials",
            status: "done",
            priority: "high",
            ownerId: "p2",
            projectId: "proj3",
            roomId: "r5",
            dueDate: "2025-01-10",
            createdAt: "2025-01-09T10:00:00Z",
            tags: ["fundraising", "docs"],
          },
          {
            id: "t6",
            title: "Code review auth refactor",
            description: "Review PR #234 for security implications",
            status: "in-progress",
            priority: "high",
            ownerId: "p3",
            projectId: "proj1",
            roomId: "r2",
            dueDate: "2025-01-11",
            createdAt: "2025-01-10T11:00:00Z",
            tags: ["engineering", "review"],
          },
          {
            id: "t7",
            title: "Update knowledge base",
            description: "Add articles for new checkout features",
            status: "open",
            priority: "medium",
            ownerId: "p7",
            projectId: "proj1",
            roomId: "r4",
            dueDate: "2025-01-18",
            createdAt: "2025-01-10T12:00:00Z",
            tags: ["support", "docs"],
          },
          {
            id: "t8",
            title: "Finalize Q1 budget",
            description: "Complete budget allocation for all departments",
            status: "blocked",
            priority: "high",
            ownerId: "p8",
            projectId: "proj4",
            roomId: "r6",
            dueDate: "2025-01-14",
            createdAt: "2025-01-08T09:00:00Z",
            tags: ["ops", "finance"],
          },
          {
            id: "t9",
            title: "Write unit tests for checkout",
            description: "Achieve 80% coverage on new code",
            status: "open",
            priority: "medium",
            ownerId: "p4",
            projectId: "proj1",
            roomId: "r2",
            dueDate: "2025-01-16",
            createdAt: "2025-01-10T13:00:00Z",
            tags: ["engineering", "testing"],
          },
          {
            id: "t10",
            title: "Create investor update deck",
            description: "Monthly update for existing investors",
            status: "open",
            priority: "medium",
            ownerId: "p1",
            projectId: "proj3",
            roomId: "r5",
            dueDate: "2025-01-15",
            createdAt: "2025-01-10T08:00:00Z",
            tags: ["fundraising", "comms"],
          },
        ]

        const approvals: Approval[] = [
          {
            id: "a1",
            title: "New checkout design approval",
            description: "Final sign-off on checkout flow designs",
            status: "pending",
            requesterId: "p5",
            approverId: "p1",
            projectId: "proj1",
            createdAt: "2025-01-10T10:30:00Z",
            type: "design",
          },
          {
            id: "a2",
            title: "Q1 Marketing budget",
            description: "Approve $50K for Q1 marketing spend",
            status: "approved",
            requesterId: "p2",
            approverId: "p1",
            projectId: "proj4",
            createdAt: "2025-01-09T14:00:00Z",
            resolvedAt: "2025-01-09T16:00:00Z",
            type: "budget",
          },
          {
            id: "a3",
            title: "New vendor contract",
            description: "Annual contract with AWS for infrastructure",
            status: "pending",
            requesterId: "p8",
            approverId: "p1",
            projectId: "proj4",
            createdAt: "2025-01-10T09:00:00Z",
            type: "legal",
          },
        ]

        const decisions: Decision[] = [
          {
            id: "d1",
            title: "Adopt Stripe for payments",
            status: "approved",
            ownerId: "p1",
            impact: "high",
            rationale:
              "Best-in-class API, developer experience, and fraud protection. 2.9% + 30c per transaction is competitive.",
            alternatives: ["Adyen", "Square", "PayPal"],
            risks: ["Vendor lock-in", "Price increases"],
            followUpActions: ["Sign enterprise contract", "Begin integration"],
            sources: ["m1", "m3"],
            createdAt: "2025-01-08T10:00:00Z",
            projectId: "proj1",
          },
          {
            id: "d2",
            title: "Target Series A at $15M",
            status: "approved",
            ownerId: "p1",
            impact: "critical",
            rationale: "Based on current ARR trajectory and market conditions. Gives 24 months runway at planned burn.",
            alternatives: ["Bridge round", "Bootstrap longer"],
            risks: ["Dilution", "Market timing"],
            followUpActions: ["Finalize pitch deck", "Schedule partner meetings"],
            sources: ["m7", "m8"],
            createdAt: "2025-01-05T14:00:00Z",
            projectId: "proj3",
          },
          {
            id: "d3",
            title: "Hire 2 senior engineers",
            status: "proposed",
            ownerId: "p4",
            impact: "high",
            rationale: "Current team at capacity. Need to scale for Q2 roadmap.",
            alternatives: ["Contract developers", "Delay features"],
            risks: ["Hiring timeline", "Culture fit"],
            followUpActions: ["Post job listings", "Set up interview process"],
            sources: ["m4"],
            createdAt: "2025-01-10T11:00:00Z",
            projectId: "proj4",
          },
        ]

        const meetings: Meeting[] = [
          {
            id: "meet1",
            title: "Daily Standup",
            type: "standup",
            attendeeIds: ["p3", "p4", "p5"],
            scheduledAt: "2025-01-11T09:00:00Z",
            duration: 15,
            roomId: "r1",
            agendaItems: ["Blockers", "Progress updates", "Today's priorities"],
            actionItems: [],
            status: "scheduled",
          },
          {
            id: "meet2",
            title: "Sprint Planning",
            type: "planning",
            attendeeIds: ["p1", "p3", "p4", "p5"],
            scheduledAt: "2025-01-13T14:00:00Z",
            duration: 60,
            roomId: "r1",
            agendaItems: ["Sprint 13 goals", "Story point estimation", "Resource allocation"],
            actionItems: [],
            status: "scheduled",
          },
          {
            id: "meet3",
            title: "Investor Call - Sequoia",
            type: "external",
            attendeeIds: ["p1", "p2"],
            scheduledAt: "2025-01-12T10:00:00Z",
            duration: 45,
            roomId: "r5",
            agendaItems: ["Company overview", "Metrics deep dive", "Q&A"],
            actionItems: [],
            status: "scheduled",
          },
          {
            id: "meet4",
            title: "Weekly All-Hands",
            type: "all-hands",
            attendeeIds: ["p1", "p2", "p3", "p4", "p5", "p6", "p7", "p8"],
            scheduledAt: "2025-01-10T17:00:00Z",
            duration: 30,
            agendaItems: ["Week highlights", "Announcements", "Q&A"],
            notes: "Great week! Closed Acme deal, Sprint 12 completed successfully.",
            actionItems: ["Share recording", "Update wiki"],
            status: "completed",
          },
        ]

        const artifacts: Artifact[] = [
          {
            id: "art1",
            type: "weekly-os",
            title: "Weekly OS - Week of Jan 6",
            content: "Executive Summary: Strong week with key milestones hit across product and sales.",
            sources: ["m1", "m3", "m6", "m7"],
            confidence: 0.92,
            createdAt: "2025-01-10T18:00:00Z",
            createdBy: "p1",
            mode: "founder",
            slides: [
              {
                title: "Wins",
                bullets: ["Closed $120K Acme deal", "Sprint 12 completed", "Sequoia moving to DD"],
                notes: "Momentum is strong",
              },
              {
                title: "Risks",
                bullets: ["Q1 budget blocked", "Engineering capacity"],
                notes: "Need to resolve quickly",
              },
              { title: "Metrics", bullets: ["ARR: $380K (+15%)", "MRR: $32K", "Burn: $85K/mo"], notes: "On track" },
            ],
          },
          {
            id: "art2",
            type: "deck",
            title: "Board Deck - January 2025",
            content: "Monthly board update covering financials, product, and fundraising.",
            sources: ["art1", "d1", "d2"],
            confidence: 0.88,
            createdAt: "2025-01-10T19:00:00Z",
            createdBy: "p1",
            mode: "founder",
            slides: [
              {
                title: "Executive Summary",
                bullets: ["Strong Q4 close", "Series A on track", "Product v2.0 in development"],
                notes: "Keep it high level",
              },
              {
                title: "Key Metrics",
                bullets: ["$380K ARR", "94% retention", "12 team members"],
                notes: "Include YoY comparison",
              },
              {
                title: "Product Update",
                bullets: ["Checkout v2 shipping Q1", "API migration complete", "Mobile app in design"],
                notes: "Show roadmap visual",
              },
              {
                title: "Go-to-Market",
                bullets: ["2 enterprise deals closed", "Pipeline at $1.2M", "New partnership discussions"],
                notes: "Highlight momentum",
              },
              {
                title: "Financials",
                bullets: ["$85K monthly burn", "18 months runway", "Series A targeting $15M"],
                notes: "Show runway chart",
              },
              {
                title: "Ask",
                bullets: ["Series A intro requests", "Enterprise customer intros", "Advisory board candidates"],
                notes: "Be specific",
              },
            ],
          },
        ]

        set({
          people,
          rooms,
          messages,
          tasks,
          approvals,
          decisions,
          meetings,
          artifacts,
          profile: { ...initialProfile, selectedMode: currentMode, onboardingComplete: true },
        })
      },

      resetStore: () =>
        set({
          profile: initialProfile,
          people: [],
          rooms: [],
          messages: [],
          tasks: [],
          approvals: [],
          decisions: [],
          meetings: [],
          artifacts: [],
          exports: [],
          commandRuns: [],
          auditEvents: [],
          connectors: initialConnectors,
          graphNodes: [],
          graphEdges: [],
          selectedRoomId: null,
          rightPanelOpen: false,
          commandPaletteOpen: false,
          guidedDemoActive: false,
          guidedDemoStep: 0,
          sidebarExpanded: false,
        }),
    }),
    {
      name: "ingen-store",
    },
  ),
)
