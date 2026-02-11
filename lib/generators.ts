import type { RoleMode, Artifact, Task, Decision, Room } from "./store"

// Deterministic output generators
export function genSummary(mode: RoleMode, sources: string[]): string {
  const templates: Record<RoleMode, string> = {
    founder:
      "This week showed strong execution across key initiatives. Revenue momentum continues with notable wins in enterprise sales. Product development remains on track for Q1 milestones. Team alignment is high with clear priorities established.",
    "chief-of-staff":
      "Operations running smoothly with all cross-functional initiatives on schedule. Key blockers identified and escalated appropriately. Budget tracking shows healthy variance. Action items from last week 85% complete.",
    "product-manager":
      "Sprint velocity maintained at 8 story points. Feature backlog groomed and prioritized. User feedback incorporated into Q2 roadmap. Technical debt addressed in 2 key areas.",
    engineering:
      "Code quality metrics improving - test coverage now at 78%. Two P1 bugs resolved. Infrastructure costs optimized by 12%. CI/CD pipeline improvements deployed.",
    design:
      "Design system expanded with 3 new components. User research completed for checkout flow. Accessibility audit findings addressed. Brand guidelines updated.",
    sales:
      "Pipeline grew by $200K this week. Two deals moved to negotiation stage. Demo completion rate at 65%. New lead qualification process showing results.",
    "customer-success":
      "NPS score at 72, up from 68. Churn risk identified in 2 accounts - mitigation plans in place. Onboarding time reduced by 20%. Knowledge base expanded.",
    "it-admin":
      "System uptime at 99.9%. Security audit completed with no critical findings. 3 vendor renewals processed. Access reviews completed for all departments.",
    hr: "Hired 3 new engineers this week. Employee engagement survey launched with 85% participation. Performance review cycle initiated.",
    legal:
      "Reviewing Series A term sheet. Updated privacy policy for GDPR compliance. 2 vendor contracts approved. Trademark application filed.",
  }

  const confidence = Math.min(0.95, 0.6 + sources.length * 0.08)
  return `${templates[mode]}\n\n[Based on ${sources.length} sources | Confidence: ${(confidence * 100).toFixed(0)}%]`
}

export function genBrief(mode: RoleMode, context: string): string {
  const intros: Record<RoleMode, string> = {
    founder:
      "**Strategic Brief**\n\nThis brief synthesizes the current state of company operations and highlights key decision points requiring attention.",
    "chief-of-staff":
      "**Executive Operations Brief**\n\nComprehensive overview of cross-functional activities, resource allocation, and organizational priorities.",
    "product-manager":
      "**Product Brief**\n\nSummary of product development status, user feedback themes, and upcoming milestone targets.",
    engineering:
      "**Technical Brief**\n\nEngineering update covering system health, development progress, and technical initiatives.",
    design:
      "**Design Brief**\n\nDesign progress report including completed work, in-flight projects, and upcoming priorities.",
    sales: "**Sales Brief**\n\nPipeline analysis, deal progress, and go-to-market activity summary.",
    "customer-success":
      "**Customer Brief**\n\nCustomer health overview, engagement metrics, and account risk assessment.",
    "it-admin": "**IT Operations Brief**\n\nSystems status, security posture, and infrastructure updates.",
    hr: "**People Operations Brief**\n\nHiring pipeline, employee engagement, and culture initiatives.",
    legal: "**Legal Brief**\n\nContract status, compliance updates, and risk assessment.",
  }

  return `${intros[mode]}\n\n${context}\n\n**Next Steps:**\n1. Review highlighted action items\n2. Address any blockers\n3. Confirm priorities with stakeholders`
}

export function genWeeklyOS(mode: RoleMode, sources: string[]): Artifact {
  const now = new Date().toISOString()
  const weekStart = new Date()
  weekStart.setDate(weekStart.getDate() - weekStart.getDay())

  const modeSpecificSlides: Record<RoleMode, { title: string; bullets: string[]; notes: string }[]> = {
    founder: [
      {
        title: "Executive Summary",
        bullets: [
          "Revenue on track for Q1 targets",
          "Product v2.0 development ahead of schedule",
          "Series A conversations progressing",
        ],
        notes: "Keep high-level, focus on momentum",
      },
      {
        title: "Key Wins",
        bullets: [
          "Closed enterprise deal worth $120K ARR",
          "Completed Sprint 12 with all committed stories",
          "Positive signal from lead investor",
        ],
        notes: "Celebrate team wins",
      },
      {
        title: "Risks & Blockers",
        bullets: ["Engineering capacity constrained", "Q1 budget approval pending", "Key hire still in pipeline"],
        notes: "Be transparent about challenges",
      },
      {
        title: "Metrics Dashboard",
        bullets: ["ARR: $380K (↑15% MoM)", "Burn Rate: $85K/month", "Runway: 18 months"],
        notes: "Include trend indicators",
      },
      {
        title: "Decisions Needed",
        bullets: ["Approve hiring plan for Q1", "Finalize Series A terms", "Select payment processor"],
        notes: "Clear asks with deadlines",
      },
      {
        title: "Next Week Priorities",
        bullets: ["Investor data room updates", "Sprint 13 kickoff", "Q1 budget finalization"],
        notes: "Aligned with company goals",
      },
    ],
    "chief-of-staff": [
      {
        title: "Operations Overview",
        bullets: [
          "All departments on track",
          "Cross-functional initiatives 85% complete",
          "Resource utilization optimal",
        ],
        notes: "Operational health check",
      },
      {
        title: "Action Item Status",
        bullets: ["12 of 14 items completed", "2 items escalated", "New items logged: 8"],
        notes: "Track completion rate",
      },
      {
        title: "Budget & Resources",
        bullets: ["Q1 budget utilization: 42%", "Headcount: 12/15 planned", "Vendor spend on track"],
        notes: "Financial health",
      },
      {
        title: "Upcoming Deadlines",
        bullets: ["Board materials due Friday", "Q1 planning complete by 15th", "Vendor renewals: 3 pending"],
        notes: "Nothing falls through cracks",
      },
      {
        title: "Team Updates",
        bullets: ["Engineering: Sprint 12 complete", "Sales: Pipeline growing", "Support: CSAT at 94%"],
        notes: "Department snapshots",
      },
      {
        title: "Next Week Focus",
        bullets: ["Board prep support", "Q1 kickoff coordination", "New hire onboarding"],
        notes: "Priority alignment",
      },
    ],
    "product-manager": [
      {
        title: "Sprint Summary",
        bullets: ["Velocity: 8 story points", "Completion rate: 100%", "Carryover: 0 stories"],
        notes: "Team performing well",
      },
      {
        title: "Feature Progress",
        bullets: ["Checkout v2: 60% complete", "API migration: Done", "Mobile app: In design"],
        notes: "Roadmap status",
      },
      {
        title: "User Feedback",
        bullets: ["Top request: Faster checkout", "NPS improved to 72", "Support tickets down 15%"],
        notes: "Voice of customer",
      },
      {
        title: "Technical Health",
        bullets: ["Bug backlog: 12 items", "Test coverage: 78%", "Performance: P95 < 200ms"],
        notes: "Quality metrics",
      },
      {
        title: "Blockers",
        bullets: ["Design review pending", "API rate limits hit", "Third-party integration delayed"],
        notes: "Need resolution",
      },
      {
        title: "Next Sprint Goals",
        bullets: ["Complete checkout UI", "Begin mobile development", "Address tech debt items"],
        notes: "Clear objectives",
      },
    ],
    engineering: [
      {
        title: "Development Summary",
        bullets: ["PRs merged: 23", "Code reviews completed: 31", "Build success rate: 98%"],
        notes: "Healthy velocity",
      },
      {
        title: "System Health",
        bullets: ["Uptime: 99.9%", "Error rate: 0.02%", "P95 latency: 180ms"],
        notes: "All green",
      },
      {
        title: "Completed Work",
        bullets: ["Auth refactor deployed", "Database optimization done", "CI/CD improvements live"],
        notes: "Ship highlights",
      },
      {
        title: "In Progress",
        bullets: ["Checkout API endpoints", "Payment integration", "Mobile API layer"],
        notes: "Current focus",
      },
      {
        title: "Technical Debt",
        bullets: ["Legacy API deprecated", "Test coverage improved", "Documentation updated"],
        notes: "Continuous improvement",
      },
      {
        title: "Next Week",
        bullets: ["Complete checkout backend", "Security audit prep", "Performance optimization"],
        notes: "Clear priorities",
      },
    ],
    design: [
      {
        title: "Design Summary",
        bullets: ["Screens delivered: 12", "Components created: 3", "Reviews completed: 8"],
        notes: "Productive week",
      },
      {
        title: "Completed Work",
        bullets: ["Checkout flow finalized", "Error states designed", "Mobile wireframes done"],
        notes: "Delivered value",
      },
      {
        title: "In Progress",
        bullets: ["Design system expansion", "User testing prep", "Brand refresh concepts"],
        notes: "Current projects",
      },
      {
        title: "User Research",
        bullets: ["5 interviews completed", "Usability issues identified", "Recommendations documented"],
        notes: "Insights gathered",
      },
      {
        title: "Design System",
        bullets: ["3 new components added", "Documentation updated", "Figma library synced"],
        notes: "Foundation work",
      },
      {
        title: "Next Week",
        bullets: ["Mobile app designs", "User testing sessions", "Design review with eng"],
        notes: "Upcoming priorities",
      },
    ],
    sales: [
      {
        title: "Pipeline Summary",
        bullets: ["Total pipeline: $1.2M", "New opportunities: 5", "Deals closed: 2"],
        notes: "Strong momentum",
      },
      {
        title: "Wins This Week",
        bullets: ["Acme Corp: $120K ARR", "TechStart: $45K ARR", "Upsell: GlobalCo +$30K"],
        notes: "Celebrate wins",
      },
      {
        title: "Active Deals",
        bullets: ["Enterprise Co: Negotiation", "ScaleUp Inc: Demo scheduled", "Growth Ltd: Proposal sent"],
        notes: "Pipeline movement",
      },
      {
        title: "Metrics",
        bullets: ["Win rate: 32%", "Avg deal size: $65K", "Sales cycle: 45 days"],
        notes: "Track trends",
      },
      {
        title: "Challenges",
        bullets: ["Competitor pressure on pricing", "Long procurement cycles", "Need more case studies"],
        notes: "Obstacles to address",
      },
      {
        title: "Next Week",
        bullets: ["3 demos scheduled", "Proposal follow-ups", "QBR preparation"],
        notes: "Sales activities",
      },
    ],
    "customer-success": [
      {
        title: "Customer Health",
        bullets: ["Healthy accounts: 85%", "At-risk accounts: 3", "Churned: 0"],
        notes: "Retention focus",
      },
      {
        title: "Engagement Metrics",
        bullets: ["NPS: 72 (↑4)", "CSAT: 94%", "Response time: 1.8 hrs"],
        notes: "Strong performance",
      },
      {
        title: "Support Summary",
        bullets: ["Tickets resolved: 156", "First contact resolution: 78%", "Escalations: 2"],
        notes: "Efficient support",
      },
      {
        title: "At-Risk Accounts",
        bullets: ["Account A: Low usage", "Account B: Billing issues", "Account C: Feature gaps"],
        notes: "Mitigation plans active",
      },
      {
        title: "Expansion Opportunities",
        bullets: ["Account X: Upsell ready", "Account Y: New use case", "Account Z: Team growth"],
        notes: "Revenue potential",
      },
      {
        title: "Next Week",
        bullets: ["QBRs with top accounts", "Risk mitigation calls", "Knowledge base updates"],
        notes: "Customer focus",
      },
    ],
    "it-admin": [
      {
        title: "Systems Overview",
        bullets: ["Uptime: 99.9%", "Incidents: 1 (resolved)", "Security score: A"],
        notes: "All systems nominal",
      },
      {
        title: "Security Status",
        bullets: ["Audit completed", "No critical findings", "Patches current"],
        notes: "Strong posture",
      },
      {
        title: "Infrastructure",
        bullets: ["Cloud costs: -12% MoM", "Storage: 65% utilized", "Compute: Optimized"],
        notes: "Cost efficiency",
      },
      {
        title: "Access Management",
        bullets: ["Reviews completed: 100%", "New accounts: 3", "Deprovisioned: 1"],
        notes: "Access hygiene",
      },
      {
        title: "Vendor Management",
        bullets: ["Renewals processed: 3", "New vendors: 1", "Cost savings: $15K"],
        notes: "Vendor health",
      },
      {
        title: "Next Week",
        bullets: ["DR test scheduled", "New tool rollout", "Policy updates"],
        notes: "Planned activities",
      },
    ],
    hr: [
      {
        title: "Hiring Summary",
        bullets: ["Offers accepted: 3", "Pipeline Candidates: 15", "Interviews conducted: 12"],
        notes: "Hitting Q1 targets",
      },
      {
        title: "Employee Engagement",
        bullets: ["Survey participation: 85%", "NPS: 42", "Mood: Optimistic"],
        notes: "Culture health check",
      },
      {
        title: "Performance Reviews",
        bullets: ["Self-reviews complete: 100%", "Manager reviews due: Friday", "Calibration scheduled"],
        notes: "Cycle on track",
      },
    ],
    legal: [
      {
        title: "Contract Review",
        bullets: ["MSA for Acme Corp: Approved", "Vendor agreements: 2 pending", "NDA templates updated"],
        notes: "Clear backlog",
      },
      {
        title: "Compliance Status",
        bullets: ["GDPR Audit: Passed", "SOC2 Prep: 60%", "Employee handbook updated"],
        notes: "Risk mitigation",
      },
      {
        title: "IP Strategy",
        bullets: ["Trademark filling: Submitted", "Patent search: Completed", "Brand protection monitoring"],
        notes: "Asset protection",
      },
    ],
  }

  return {
    id: `weekly-${Date.now()}`,
    type: "weekly-os",
    title: `Weekly OS - Week of ${weekStart.toLocaleDateString("en-US", { month: "short", day: "numeric" })}`,
    content: genSummary(mode, sources),
    sources,
    confidence: Math.min(0.95, 0.6 + sources.length * 0.08),
    createdAt: now,
    createdBy: "system",
    mode,
    slides: modeSpecificSlides[mode],
  }
}

export function genDeck(mode: RoleMode, weeklyOS: Artifact): Artifact {
  const now = new Date().toISOString()

  return {
    id: `deck-${Date.now()}`,
    type: "deck",
    title: `Board Deck - ${new Date().toLocaleDateString("en-US", { month: "long", year: "numeric" })}`,
    content: `Generated from ${weeklyOS.title}. This deck provides a comprehensive overview for board presentation.`,
    sources: [weeklyOS.id, ...weeklyOS.sources],
    confidence: weeklyOS.confidence * 0.95,
    createdAt: now,
    createdBy: "system",
    mode,
    slides:
      weeklyOS.slides?.map((slide) => ({
        ...slide,
        notes: `Board context: ${slide.notes}`,
      })) || [],
  }
}

export function genTasks(mode: RoleMode, sources: string[], context: string): Partial<Task>[] {
  const baseTasks: Record<RoleMode, Partial<Task>[]> = {
    founder: [
      { title: "Review and approve Q1 budget", priority: "high", tags: ["finance", "approval"] },
      { title: "Prepare for investor meeting", priority: "urgent", tags: ["fundraising"] },
      { title: "Sign off on product roadmap", priority: "medium", tags: ["product", "strategy"] },
    ],
    "chief-of-staff": [
      { title: "Coordinate cross-functional sync", priority: "high", tags: ["ops", "coordination"] },
      { title: "Update board materials", priority: "urgent", tags: ["board", "docs"] },
      { title: "Process vendor contracts", priority: "medium", tags: ["legal", "vendors"] },
    ],
    "product-manager": [
      { title: "Write PRD for new feature", priority: "high", tags: ["product", "docs"] },
      { title: "Conduct user interviews", priority: "medium", tags: ["research", "users"] },
      { title: "Prioritize backlog for next sprint", priority: "high", tags: ["planning"] },
    ],
    engineering: [
      { title: "Review pull request", priority: "high", tags: ["code", "review"] },
      { title: "Fix production bug", priority: "urgent", tags: ["bug", "prod"] },
      { title: "Update documentation", priority: "low", tags: ["docs"] },
    ],
    design: [
      { title: "Create mockups for feature", priority: "high", tags: ["design", "ui"] },
      { title: "Conduct usability test", priority: "medium", tags: ["research", "ux"] },
      { title: "Update design system", priority: "low", tags: ["system", "components"] },
    ],
    sales: [
      { title: "Follow up with prospect", priority: "urgent", tags: ["sales", "outreach"] },
      { title: "Prepare demo presentation", priority: "high", tags: ["demo", "sales"] },
      { title: "Update CRM records", priority: "low", tags: ["admin", "crm"] },
    ],
    "customer-success": [
      { title: "Reach out to at-risk account", priority: "urgent", tags: ["retention", "risk"] },
      { title: "Conduct QBR with customer", priority: "high", tags: ["qbr", "customer"] },
      { title: "Update knowledge base article", priority: "medium", tags: ["support", "docs"] },
    ],
    "it-admin": [
      { title: "Complete security audit", priority: "high", tags: ["security", "audit"] },
      { title: "Process access requests", priority: "medium", tags: ["access", "admin"] },
      { title: "Update system documentation", priority: "low", tags: ["docs", "systems"] },
    ],
    hr: [
      { title: "Finalize offer for Senior Eng", priority: "urgent", tags: ["hiring", "offer"] },
      { title: "Launch engagement survey", priority: "high", tags: ["culture", "survey"] },
      { title: "Update benefits guide", priority: "medium", tags: ["benefits", "admin"] },
    ],
    legal: [
      { title: "Review Term Sheet", priority: "urgent", tags: ["fundraising", "contracts"] },
      { title: "Update Privacy Policy", priority: "high", tags: ["compliance", "policy"] },
      { title: "File trademark application", priority: "medium", tags: ["ip", "admin"] },
    ],
  }

  const dueDate = new Date()
  dueDate.setDate(dueDate.getDate() + 3)

  return baseTasks[mode].map((task, index) => ({
    ...task,
    id: `task-gen-${Date.now()}-${index}`,
    status: "open" as const,
    dueDate: dueDate.toISOString().split("T")[0],
    createdAt: new Date().toISOString(),
    createdFrom: sources.join(", "),
    description: `Auto-generated from: ${context.substring(0, 100)}...`,
  }))
}

export function genDecision(mode: RoleMode, title: string, context: string): Partial<Decision> {
  return {
    id: `decision-${Date.now()}`,
    title,
    status: "proposed",
    impact: "medium",
    rationale: `Based on analysis of current context: ${context.substring(0, 200)}...`,
    alternatives: ["Alternative approach A", "Alternative approach B", "Status quo"],
    risks: ["Implementation complexity", "Resource requirements", "Timeline impact"],
    followUpActions: ["Gather additional input", "Create implementation plan", "Schedule review"],
    sources: [],
    createdAt: new Date().toISOString(),
  }
}

export function genMeetingPrep(meeting: { title: string; type: string; agendaItems: string[] }): string {
  return `# Meeting Prep: ${meeting.title}

## Agenda
${meeting.agendaItems.map((item, i) => `${i + 1}. ${item}`).join("\n")}

## Pre-Read Materials
- Review previous meeting notes
- Check relevant metrics and updates
- Prepare questions and discussion points

## Objectives
- Align on key decisions
- Identify blockers and dependencies
- Confirm next steps and owners

## Notes Template
- Key discussion points:
- Decisions made:
- Action items:
- Follow-ups needed:`
}

export function genFollowup(mode: RoleMode, context: string): string {
  const templates: Record<RoleMode, string> = {
    founder: `Hi team,

Following up on our recent discussion. Here are the key takeaways and next steps:

**Summary:**
${context}

**Action Items:**
1. [Owner] - Task description - Due date
2. [Owner] - Task description - Due date

**Next Steps:**
- Schedule follow-up for [date]
- Review progress in next sync

Let me know if you have any questions.

Best,
[Name]`,
    "chief-of-staff": `Team,

Quick follow-up on action items from our sync:

${context}

Please confirm receipt and update status by EOD.

Thanks,
[Name]`,
    "product-manager": `Hi all,

Summary of our product discussion:

${context}

Next steps captured in Linear/Jira. Please review and add any missing items.

Thanks,
[Name]`,
    engineering: `Team,

Tech sync follow-up:

${context}

PRs and tasks updated. Let's sync again if blockers arise.

[Name]`,
    design: `Hi team,

Design review notes:

${context}

Figma updated with latest feedback. Ready for next round when you are.

[Name]`,
    sales: `Hi [Prospect],

Great speaking with you today! As discussed:

${context}

I'll send over the proposal by [date]. Looking forward to our next conversation.

Best,
[Name]`,
    "customer-success": `Hi [Customer],

Thank you for the productive QBR. Here's what we covered:

${context}

We're committed to your success. Let's connect again in [timeframe].

Best,
[Name]`,
    "it-admin": `Team,

IT update summary:

${context}

All changes documented in the wiki. Reach out with any questions.

[Name]`,
    hr: `Team,

People Ops update:

${context}

Let me know if you have questions about the new policies.

[Name]`,
    legal: `Team,

Legal update:

${context}

Please review the attached documents by EOD.

[Name]`,
  }

  return templates[mode]
}

export function genOnboardingSuite(profile: {
  companyName: string
  stage: string
  departments: string[]
  mainGoal: string
}): {
  rooms: string[]
  connectors: string[]
  pinnedCommands: string[]
  templates: string[]
} {
  const baseRooms = ["general", "announcements"]
  const departmentRooms = profile.departments.map((d) => d.toLowerCase())

  const goalRooms: Record<string, string[]> = {
    ship: ["product", "engineering", "design"],
    raise: ["investors", "fundraising"],
    sell: ["sales", "marketing", "customers"],
    hire: ["recruiting", "hr", "culture"],
  }

  const rooms = [...new Set([...baseRooms, ...departmentRooms, ...(goalRooms[profile.mainGoal] || [])])]

  const connectors = ["ingen-rooms", "google"]
  if (profile.departments.includes("engineering")) connectors.push("github", "linear")
  if (profile.departments.includes("design")) connectors.push("figma", "canva")
  if (profile.departments.includes("sales")) connectors.push("hubspot")

  const pinnedCommands = ["/summarize", "/extract-tasks"]
  if (profile.mainGoal === "raise") pinnedCommands.push("/board-deck", "/weekly-os")
  if (profile.mainGoal === "ship") pinnedCommands.push("/brief", "/triage")
  if (profile.mainGoal === "sell") pinnedCommands.push("/send-followup", "/schedule")

  const templates = ["weekly-update", "decision-log"]
  if (profile.stage === "seed" || profile.stage === "series-a") templates.push("investor-update", "board-deck")

  return { rooms, connectors, pinnedCommands, templates }
}

export const ROLE_LABELS: Record<RoleMode, string> = {
  founder: "Founder / CEO",
  "chief-of-staff": "Chief of Staff",
  "product-manager": "Product Manager",
  engineering: "Engineering",
  design: "Design",
  sales: "Sales",
  "customer-success": "Customer Success",
  "it-admin": "IT Admin",
  hr: "Head of People",
  legal: "General Counsel",
}

export const ROLE_DESCRIPTIONS: Record<RoleMode, string> = {
  founder: "Run your startup from a single cockpit. Investor updates, team alignment, and strategic decisions.",
  "chief-of-staff": "Keep the organization running smoothly. Cross-functional coordination and executive support.",
  "product-manager": "Ship great products. Roadmaps, sprints, and user feedback in one place.",
  engineering: "Build with confidence. Code reviews, deployments, and technical decisions streamlined.",
  design: "Create beautiful experiences. Design reviews, user research, and asset management.",
  sales: "Close more deals. Pipeline management, customer communications, and sales intelligence.",
  "customer-success": "Delight customers. Health scores, QBRs, and proactive engagement.",
  "it-admin": "Secure and scale. Access management, vendor oversight, and infrastructure monitoring.",
  hr: "Build a world-class team. Recruiting, culture, and performance management.",
  legal: "Scale with confidence. Contracts, compliance, and IP strategy.",
}

export const ROLE_KPI_TEMPLATES: Record<
  RoleMode,
  { label: string; value: string; trend: "up" | "down" | "neutral" }[]
> = {
  founder: [
    { label: "ARR", value: "$380K", trend: "up" },
    { label: "Runway", value: "18 mo", trend: "neutral" },
    { label: "Team", value: "12", trend: "up" },
    { label: "NPS", value: "72", trend: "up" },
  ],
  "chief-of-staff": [
    { label: "Action Items", value: "85%", trend: "up" },
    { label: "Budget Util", value: "42%", trend: "neutral" },
    { label: "Headcount", value: "12/15", trend: "up" },
    { label: "Initiatives", value: "8 active", trend: "neutral" },
  ],
  "product-manager": [
    { label: "Velocity", value: "8 pts", trend: "up" },
    { label: "Bug Backlog", value: "12", trend: "down" },
    { label: "Coverage", value: "78%", trend: "up" },
    { label: "NPS", value: "72", trend: "up" },
  ],
  engineering: [
    { label: "PRs Merged", value: "23", trend: "up" },
    { label: "Uptime", value: "99.9%", trend: "up" },
    { label: "P95 Latency", value: "180ms", trend: "down" },
    { label: "Coverage", value: "78%", trend: "up" },
  ],
  design: [
    { label: "Screens", value: "12", trend: "up" },
    { label: "Components", value: "3 new", trend: "up" },
    { label: "Reviews", value: "8", trend: "neutral" },
    { label: "Interviews", value: "5", trend: "up" },
  ],
  sales: [
    { label: "Pipeline", value: "$1.2M", trend: "up" },
    { label: "Closed", value: "$165K", trend: "up" },
    { label: "Win Rate", value: "32%", trend: "up" },
    { label: "Cycle", value: "45 days", trend: "down" },
  ],
  "customer-success": [
    { label: "NPS", value: "72", trend: "up" },
    { label: "CSAT", value: "94%", trend: "up" },
    { label: "At Risk", value: "3", trend: "down" },
    { label: "Response", value: "1.8 hrs", trend: "down" },
  ],
  "it-admin": [
    { label: "Uptime", value: "99.9%", trend: "up" },
    { label: "Security", value: "A", trend: "neutral" },
    { label: "Incidents", value: "1", trend: "down" },
    { label: "Cost Δ", value: "-12%", trend: "down" },
  ],
  hr: [
    { label: "Pipeline", value: "15", trend: "up" },
    { label: "Accepted", value: "3", trend: "up" },
    { label: "eNPS", value: "42", trend: "up" },
    { label: "Retention", value: "98%", trend: "neutral" },
  ],
  legal: [
    { label: "Contracts", value: "5", trend: "down" },
    { label: "Risk Score", value: "Low", trend: "neutral" },
    { label: "IP Assets", value: "12", trend: "up" },
    { label: "Spend", value: "$5K", trend: "down" },
  ],
}

export const ROLE_QUICK_COMMANDS: Record<RoleMode, string[]> = {
  founder: ["/weekly-os", "/board-deck", "/summarize", "/decision"],
  "chief-of-staff": ["/summarize", "/extract-tasks", "/schedule", "/approve"],
  "product-manager": ["/brief", "/extract-tasks", "/summarize", "/triage"],
  engineering: ["/triage", "/summarize", "/extract-tasks", "/brief"],
  design: ["/brief", "/summarize", "/extract-tasks", "/decision"],
  sales: ["/send-followup", "/summarize", "/schedule", "/brief"],
  "customer-success": ["/summarize", "/send-followup", "/extract-tasks", "/triage"],
  "it-admin": ["/triage", "/summarize", "/approve", "/extract-tasks"],
  hr: ["/summarize", "/schedule", "/extract-tasks", "/brief"],
  legal: ["/brief", "/summarize", "/approve", "/extract-tasks"],
}

export function generateRooms(): Room[] {
  return [
    // Team rooms
    {
      id: "r1",
      name: "engineering",
      goal: "Core engineering team discussions and standups",
      description: "Core engineering team discussions and standups",
      icon: "code",
      members: ["p1", "p2", "p3", "p4"],
      lastSummary: "Discussed Q4 roadmap priorities",
      nextAction: "Review PR #342",
      tabs: ["chat", "tasks", "decisions", "files"],
      unread: 3,
      pinned: true,
      category: "team",
      isPrivate: false,
      createdAt: "2024-01-15T10:00:00Z",
      lastActivity: new Date().toISOString(),
      mentions: 1,
    },
    {
      id: "r2",
      name: "design",
      goal: "Design team collaboration and reviews",
      description: "Design team collaboration and reviews",
      icon: "palette",
      members: ["p1", "p3", "p5"],
      lastSummary: "Finalized new brand guidelines",
      nextAction: "Upload final assets to Figma",
      tabs: ["chat", "tasks", "files"],
      unread: 0,
      pinned: true,
      category: "team",
      isPrivate: false,
      createdAt: "2024-01-15T10:00:00Z",
      lastActivity: "2024-12-10T14:30:00Z",
      mentions: 0,
    },
    {
      id: "r3",
      name: "sales",
      goal: "Sales team updates and deal tracking",
      description: "Sales team updates and deal tracking",
      icon: "trending-up",
      members: ["p1", "p4", "p6"],
      lastSummary: "Q4 pipeline review complete",
      nextAction: "Follow up with Acme Corp",
      tabs: ["chat", "tasks", "approvals"],
      unread: 5,
      pinned: false,
      category: "team",
      isPrivate: false,
      createdAt: "2024-02-01T10:00:00Z",
      lastActivity: new Date().toISOString(),
      mentions: 2,
    },
    // Project rooms
    {
      id: "r4",
      name: "product-launch-q1",
      goal: "Q1 2025 product launch coordination",
      description: "Cross-functional coordination for our Q1 product launch",
      icon: "rocket",
      members: ["p1", "p2", "p3", "p4", "p5"],
      lastSummary: "Launch timeline confirmed for March 15",
      nextAction: "Finalize press release",
      tabs: ["chat", "tasks", "decisions", "files"],
      unread: 2,
      pinned: true,
      category: "project",
      isPrivate: false,
      createdAt: "2024-11-01T10:00:00Z",
      lastActivity: new Date().toISOString(),
      mentions: 0,
    },
    {
      id: "r5",
      name: "mobile-app-v2",
      goal: "Mobile app redesign project",
      description: "Complete redesign of our mobile application",
      icon: "smartphone",
      members: ["p1", "p2", "p5"],
      lastSummary: "User testing scheduled for next week",
      nextAction: "Prepare test scenarios",
      tabs: ["chat", "tasks", "decisions"],
      unread: 0,
      pinned: false,
      category: "project",
      isPrivate: false,
      createdAt: "2024-10-15T10:00:00Z",
      lastActivity: "2024-12-09T16:00:00Z",
      mentions: 0,
    },
    {
      id: "r6",
      name: "api-migration",
      goal: "API v3 migration project",
      description: "Migration to new API architecture",
      icon: "server",
      members: ["p1", "p2", "p4"],
      lastSummary: "Phase 1 migration complete",
      nextAction: "Begin Phase 2 planning",
      tabs: ["chat", "tasks", "decisions", "files"],
      unread: 1,
      pinned: false,
      category: "project",
      isPrivate: true,
      createdAt: "2024-09-01T10:00:00Z",
      lastActivity: "2024-12-10T11:00:00Z",
      mentions: 0,
    },
    // Topic rooms
    {
      id: "r7",
      name: "general",
      goal: "Company-wide announcements and discussions",
      description: "Company-wide announcements and general discussions",
      icon: "megaphone",
      members: ["p1", "p2", "p3", "p4", "p5", "p6"],
      lastSummary: "Holiday schedule announced",
      nextAction: "",
      tabs: ["chat"],
      unread: 0,
      pinned: false,
      category: "topic",
      isPrivate: false,
      createdAt: "2024-01-01T10:00:00Z",
      lastActivity: "2024-12-08T09:00:00Z",
      mentions: 0,
    },
    {
      id: "r8",
      name: "random",
      goal: "Off-topic chat and fun stuff",
      description: "Water cooler chat, memes, and random discussions",
      icon: "coffee",
      members: ["p1", "p2", "p3", "p4", "p5", "p6"],
      lastSummary: "",
      nextAction: "",
      tabs: ["chat"],
      unread: 8,
      pinned: false,
      category: "topic",
      isPrivate: false,
      createdAt: "2024-01-01T10:00:00Z",
      lastActivity: new Date().toISOString(),
      mentions: 0,
    },
    {
      id: "r9",
      name: "hiring",
      goal: "Recruiting coordination and candidate discussions",
      description: "Coordinate on open roles and candidate evaluations",
      icon: "users",
      members: ["p1", "p3", "p6"],
      lastSummary: "3 candidates moving to final round",
      nextAction: "Schedule panel interviews",
      tabs: ["chat", "tasks", "files"],
      unread: 0,
      pinned: false,
      category: "topic",
      isPrivate: true,
      createdAt: "2024-03-01T10:00:00Z",
      lastActivity: "2024-12-09T14:00:00Z",
      mentions: 0,
    },
    {
      id: "r10",
      name: "leadership",
      goal: "Executive team discussions",
      description: "Strategic planning and leadership sync",
      icon: "crown",
      members: ["p1", "p6"],
      lastSummary: "Board meeting prep complete",
      nextAction: "Review Q1 budget",
      tabs: ["chat", "decisions", "files"],
      unread: 1,
      pinned: true,
      category: "topic",
      isPrivate: true,
      createdAt: "2024-01-01T10:00:00Z",
      lastActivity: new Date().toISOString(),
      mentions: 1,
    },
  ]
}
