import type { RoleMode } from "./store"

export interface RolePermissions {
  // Navigation access
  navItems: string[]
  // Features access
  features: {
    canCreateRooms: boolean
    canDeleteRooms: boolean
    canManageIntegrations: boolean
    canExportData: boolean
    canViewAnalytics: boolean
    canManageUsers: boolean
    canApproveDecisions: boolean
    canGenerateBoardDeck: boolean
    canAccessWeeklyOS: boolean
    canManageSettings: boolean
    canViewAllTasks: boolean
    canViewPipeline: boolean
    canViewFinancials: boolean
    canAccessAdminPanel: boolean
  }
  // AI features access
  aiFeatures: {
    summarize: boolean
    extractTasks: boolean
    generateDocs: boolean
    boardDeck: boolean
    weeklyReport: boolean
    salesInsights: boolean
    customerHealth: boolean
    codeReview: boolean
    designReview: boolean
    securityAudit: boolean
  }
  // Room categories visible
  roomCategories: string[]
  // Quick actions available
  quickActions: string[]
  // Dashboard widgets
  dashboardWidgets: string[]
}

export const ROLE_PERMISSIONS: Record<RoleMode, RolePermissions> = {
  founder: {
    navItems: [
      "home",
      "rooms",
      "work",
      "weekly",
      "decisions",
      "meetings",
      "library",
      "map",
      "commands",
      "integrations",
    ],
    features: {
      canCreateRooms: true,
      canDeleteRooms: true,
      canManageIntegrations: true,
      canExportData: true,
      canViewAnalytics: true,
      canManageUsers: true,
      canApproveDecisions: true,
      canGenerateBoardDeck: true,
      canAccessWeeklyOS: true,
      canManageSettings: true,
      canViewAllTasks: true,
      canViewPipeline: true,
      canViewFinancials: true,
      canAccessAdminPanel: true,
    },
    aiFeatures: {
      summarize: true,
      extractTasks: true,
      generateDocs: true,
      boardDeck: true,
      weeklyReport: true,
      salesInsights: true,
      customerHealth: true,
      codeReview: false,
      designReview: false,
      securityAudit: true,
    },
    roomCategories: ["teams", "projects", "topics", "executive"],
    quickActions: ["/weekly-os", "/board-deck", "/summarize", "/decision", "/investor-update"],
    dashboardWidgets: ["kpi-strip", "weekly-activity", "tasks-donut", "ai-brief", "feed", "rooms", "financials"],
  },
  "chief-of-staff": {
    navItems: [
      "home",
      "rooms",
      "work",
      "weekly",
      "decisions",
      "meetings",
      "library",
      "map",
      "commands",
      "integrations",
    ],
    features: {
      canCreateRooms: true,
      canDeleteRooms: false,
      canManageIntegrations: true,
      canExportData: true,
      canViewAnalytics: true,
      canManageUsers: false,
      canApproveDecisions: true,
      canGenerateBoardDeck: true,
      canAccessWeeklyOS: true,
      canManageSettings: false,
      canViewAllTasks: true,
      canViewPipeline: true,
      canViewFinancials: true,
      canAccessAdminPanel: false,
    },
    aiFeatures: {
      summarize: true,
      extractTasks: true,
      generateDocs: true,
      boardDeck: true,
      weeklyReport: true,
      salesInsights: false,
      customerHealth: false,
      codeReview: false,
      designReview: false,
      securityAudit: false,
    },
    roomCategories: ["teams", "projects", "topics", "executive"],
    quickActions: ["/summarize", "/extract-tasks", "/schedule", "/approve", "/status-update"],
    dashboardWidgets: ["kpi-strip", "weekly-activity", "tasks-donut", "ai-brief", "feed", "rooms", "initiatives"],
  },
  "product-manager": {
    navItems: ["home", "rooms", "work", "weekly", "decisions", "meetings", "library", "map", "commands"],
    features: {
      canCreateRooms: true,
      canDeleteRooms: false,
      canManageIntegrations: false,
      canExportData: true,
      canViewAnalytics: true,
      canManageUsers: false,
      canApproveDecisions: true,
      canGenerateBoardDeck: false,
      canAccessWeeklyOS: true,
      canManageSettings: false,
      canViewAllTasks: true,
      canViewPipeline: false,
      canViewFinancials: false,
      canAccessAdminPanel: false,
    },
    aiFeatures: {
      summarize: true,
      extractTasks: true,
      generateDocs: true,
      boardDeck: false,
      weeklyReport: true,
      salesInsights: false,
      customerHealth: false,
      codeReview: false,
      designReview: false,
      securityAudit: false,
    },
    roomCategories: ["teams", "projects", "topics"],
    quickActions: ["/brief", "/extract-tasks", "/summarize", "/triage", "/roadmap"],
    dashboardWidgets: ["kpi-strip", "weekly-activity", "tasks-donut", "ai-brief", "feed", "rooms", "roadmap"],
  },
  engineering: {
    navItems: ["home", "rooms", "work", "decisions", "meetings", "library", "map", "commands"],
    features: {
      canCreateRooms: true,
      canDeleteRooms: false,
      canManageIntegrations: false,
      canExportData: false,
      canViewAnalytics: false,
      canManageUsers: false,
      canApproveDecisions: false,
      canGenerateBoardDeck: false,
      canAccessWeeklyOS: false,
      canManageSettings: false,
      canViewAllTasks: false,
      canViewPipeline: false,
      canViewFinancials: false,
      canAccessAdminPanel: false,
    },
    aiFeatures: {
      summarize: true,
      extractTasks: true,
      generateDocs: true,
      boardDeck: false,
      weeklyReport: false,
      salesInsights: false,
      customerHealth: false,
      codeReview: true,
      designReview: false,
      securityAudit: false,
    },
    roomCategories: ["teams", "projects"],
    quickActions: ["/triage", "/summarize", "/extract-tasks", "/code-review", "/deploy"],
    dashboardWidgets: ["kpi-strip", "weekly-activity", "tasks-donut", "ai-brief", "feed", "rooms", "deployments"],
  },
  design: {
    navItems: ["home", "rooms", "work", "decisions", "meetings", "library", "commands"],
    features: {
      canCreateRooms: true,
      canDeleteRooms: false,
      canManageIntegrations: false,
      canExportData: true,
      canViewAnalytics: false,
      canManageUsers: false,
      canApproveDecisions: false,
      canGenerateBoardDeck: false,
      canAccessWeeklyOS: false,
      canManageSettings: false,
      canViewAllTasks: false,
      canViewPipeline: false,
      canViewFinancials: false,
      canAccessAdminPanel: false,
    },
    aiFeatures: {
      summarize: true,
      extractTasks: true,
      generateDocs: true,
      boardDeck: false,
      weeklyReport: false,
      salesInsights: false,
      customerHealth: false,
      codeReview: false,
      designReview: true,
      securityAudit: false,
    },
    roomCategories: ["teams", "projects"],
    quickActions: ["/brief", "/summarize", "/extract-tasks", "/design-review", "/assets"],
    dashboardWidgets: ["kpi-strip", "weekly-activity", "tasks-donut", "ai-brief", "feed", "rooms", "design-system"],
  },
  sales: {
    navItems: ["home", "rooms", "work", "meetings", "library", "commands"],
    features: {
      canCreateRooms: false,
      canDeleteRooms: false,
      canManageIntegrations: false,
      canExportData: true,
      canViewAnalytics: true,
      canManageUsers: false,
      canApproveDecisions: false,
      canGenerateBoardDeck: false,
      canAccessWeeklyOS: false,
      canManageSettings: false,
      canViewAllTasks: false,
      canViewPipeline: true,
      canViewFinancials: false,
      canAccessAdminPanel: false,
    },
    aiFeatures: {
      summarize: true,
      extractTasks: true,
      generateDocs: true,
      boardDeck: false,
      weeklyReport: false,
      salesInsights: true,
      customerHealth: false,
      codeReview: false,
      designReview: false,
      securityAudit: false,
    },
    roomCategories: ["teams", "projects"],
    quickActions: ["/send-followup", "/summarize", "/schedule", "/brief", "/proposal"],
    dashboardWidgets: ["kpi-strip", "weekly-activity", "pipeline", "ai-brief", "feed", "rooms", "deals"],
  },
  "customer-success": {
    navItems: ["home", "rooms", "work", "meetings", "library", "commands"],
    features: {
      canCreateRooms: false,
      canDeleteRooms: false,
      canManageIntegrations: false,
      canExportData: true,
      canViewAnalytics: true,
      canManageUsers: false,
      canApproveDecisions: false,
      canGenerateBoardDeck: false,
      canAccessWeeklyOS: false,
      canManageSettings: false,
      canViewAllTasks: false,
      canViewPipeline: false,
      canViewFinancials: false,
      canAccessAdminPanel: false,
    },
    aiFeatures: {
      summarize: true,
      extractTasks: true,
      generateDocs: true,
      boardDeck: false,
      weeklyReport: false,
      salesInsights: false,
      customerHealth: true,
      codeReview: false,
      designReview: false,
      securityAudit: false,
    },
    roomCategories: ["teams", "projects"],
    quickActions: ["/summarize", "/extract-tasks", "/schedule", "/health-check", "/qbr"],
    dashboardWidgets: ["kpi-strip", "weekly-activity", "health-scores", "ai-brief", "feed", "rooms", "renewals"],
  },
  "it-admin": {
    navItems: ["home", "rooms", "work", "library", "commands", "integrations"],
    features: {
      canCreateRooms: true,
      canDeleteRooms: true,
      canManageIntegrations: true,
      canExportData: true,
      canViewAnalytics: true,
      canManageUsers: true,
      canApproveDecisions: false,
      canGenerateBoardDeck: false,
      canAccessWeeklyOS: false,
      canManageSettings: true,
      canViewAllTasks: false,
      canViewPipeline: false,
      canViewFinancials: false,
      canAccessAdminPanel: true,
    },
    aiFeatures: {
      summarize: true,
      extractTasks: true,
      generateDocs: false,
      boardDeck: false,
      weeklyReport: false,
      salesInsights: false,
      customerHealth: false,
      codeReview: false,
      designReview: false,
      securityAudit: true,
    },
    roomCategories: ["teams", "topics"],
    quickActions: ["/security-audit", "/access-review", "/summarize", "/incident", "/deploy"],
    dashboardWidgets: ["kpi-strip", "weekly-activity", "security-status", "ai-brief", "feed", "rooms", "incidents"],
  },
  hr: {
    navItems: ["home", "rooms", "work", "meetings", "library", "commands"],
    features: {
      canCreateRooms: true,
      canDeleteRooms: false,
      canManageIntegrations: true,
      canExportData: true,
      canViewAnalytics: true,
      canManageUsers: true,
      canApproveDecisions: true,
      canGenerateBoardDeck: false,
      canAccessWeeklyOS: false,
      canManageSettings: true,
      canViewAllTasks: true,
      canViewPipeline: false,
      canViewFinancials: true,
      canAccessAdminPanel: false,
    },
    aiFeatures: {
      summarize: true,
      extractTasks: true,
      generateDocs: true,
      boardDeck: false,
      weeklyReport: false,
      salesInsights: false,
      customerHealth: false,
      codeReview: false,
      designReview: false,
      securityAudit: false,
    },
    roomCategories: ["teams", "topics"],
    quickActions: ["/summarize", "/extract-tasks", "/schedule", "/candidate-review", "/offer"],
    dashboardWidgets: ["kpi-strip", "weekly-activity", "hiring-pipeline", "ai-brief", "feed", "rooms"],
  },
  legal: {
    navItems: ["home", "rooms", "work", "meetings", "library", "commands"],
    features: {
      canCreateRooms: true,
      canDeleteRooms: false,
      canManageIntegrations: false,
      canExportData: true,
      canViewAnalytics: true,
      canManageUsers: false,
      canApproveDecisions: true,
      canGenerateBoardDeck: false,
      canAccessWeeklyOS: false,
      canManageSettings: true,
      canViewAllTasks: true,
      canViewPipeline: false,
      canViewFinancials: true,
      canAccessAdminPanel: false,
    },
    aiFeatures: {
      summarize: true,
      extractTasks: true,
      generateDocs: true,
      boardDeck: false,
      weeklyReport: false,
      salesInsights: false,
      customerHealth: false,
      codeReview: false,
      designReview: false,
      securityAudit: true,
    },
    roomCategories: ["teams", "topics"],
    quickActions: ["/summarize", "/extract-tasks", "/contract-review", "/approve", "/risk-assess"],
    dashboardWidgets: ["kpi-strip", "weekly-activity", "contract-status", "ai-brief", "feed", "rooms"],
  },
}

// Role-specific AI briefs
export const ROLE_AI_BRIEFS: Record<RoleMode, string> = {
  founder: `You have **2 investor meetings** this week. ARR grew **8%** MoM. **3 decisions** awaiting your approval. Team velocity is **up 12%** - consider expanding the engineering team.`,
  "chief-of-staff": `**5 cross-functional items** need coordination. Budget utilization at **42%** with Q4 approaching. **2 exec meetings** to prep. Consider scheduling the quarterly planning session.`,
  "product-manager": `Sprint velocity at **8 points** (team average). **12 bugs** in backlog, 3 are P1. **2 PRDs** pending review. User interviews scheduled for Thursday - prep questions ready.`,
  engineering: `**23 PRs** merged this week. Deployment scheduled for Friday. **3 code reviews** pending. P95 latency improved to **180ms**. Tech debt sprint planned for next week.`,
  design: `**12 screens** in progress for the new flow. **3 design reviews** scheduled. Component library has **3 new additions**. User research synthesis due by EOW.`,
  sales: `Pipeline at **$1.2M** with 3 deals in final stage. **2 demos** scheduled today. Win rate up to **32%**. Consider following up on the Acme Corp proposal - decision expected this week.`,
  "customer-success": `**3 accounts** flagged as at-risk. NPS trending **up to 72**. **2 QBRs** scheduled this week. Renewal for Enterprise Co. due in 30 days - schedule check-in.`,
  "it-admin": `System uptime at **99.9%**. **1 security incident** resolved. **3 access requests** pending approval. SSL certificates for 2 domains expire next month.`,
  hr: `**12 active** job openings. **5 offers** out this week. Employee engagement survey participation at **85%**. **3** performance reviews pending your approval.`,
  legal: `**5 contracts** under review. **2** NDAs sent for signature. **1** compliance audit scheduled for next week. Board resolutions for Q1 are ready for signature.`,
}

// Check if a role has access to a nav item
export function hasNavAccess(role: RoleMode, navId: string): boolean {
  return ROLE_PERMISSIONS[role].navItems.includes(navId)
}

// Check if a role has a specific feature
export function hasFeature(role: RoleMode, feature: keyof RolePermissions["features"]): boolean {
  return ROLE_PERMISSIONS[role].features[feature]
}

// Check if a role has access to an AI feature
export function hasAIFeature(role: RoleMode, feature: keyof RolePermissions["aiFeatures"]): boolean {
  return ROLE_PERMISSIONS[role].aiFeatures[feature]
}

// Get quick actions for a role
export function getQuickActions(role: RoleMode): string[] {
  return ROLE_PERMISSIONS[role].quickActions
}

// Get dashboard widgets for a role
export function getDashboardWidgets(role: RoleMode): string[] {
  return ROLE_PERMISSIONS[role].dashboardWidgets
}
