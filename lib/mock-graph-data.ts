
import {
    Github,
    Slack,
    Figma,
    Database,
    Mail,
    MessageSquare,
    Globe,
    Briefcase,
    Rocket,
    LayoutTemplate,
    FileText,
    BarChart,
    Code2
} from "lucide-react"

export const GRAPH_DATA = {
    nodes: [
        // Central Node
        { id: "core", label: "iNGEN AI", group: "core", val: 40 },

        // Tools
        { id: "slack", label: "Slack", sub: "1 items", group: "tool", icon: "Slack", val: 15 },
        { id: "google", label: "Google Workspace", sub: "2 items", group: "tool", icon: "Chrome", val: 15 },
        { id: "notion", label: "Notion", sub: "1 items", group: "tool", icon: "FileText", val: 15 },
        { id: "github", label: "GitHub", sub: "1 items", group: "tool", icon: "Github", val: 15 },
        { id: "figma", label: "Figma", sub: "0 items", group: "tool", icon: "Figma", val: 15 },
        { id: "hubspot", label: "HubSpot", sub: "0 items", group: "tool", icon: "Share2", val: 15 },
        { id: "zendesk", label: "Zendesk", sub: "0 items", group: "tool", icon: "MessageSquare", val: 15 },

        // Projects
        { id: "launch", label: "Product Launch", sub: "3 items", group: "project", icon: "Rocket", val: 20 },
        { id: "sales", label: "Enterprise Sales", sub: "0 items", group: "project", icon: "Briefcase", val: 20 },
        { id: "board", label: "Board Meeting", sub: "2 items", group: "project", icon: "BarChart", val: 20 },

        // Artifacts / Items (Smaller nodes connected to tools/projects)
        // Connecting to Notion
        { id: "report1", label: "Weekly Status", group: "item", type: "doc", val: 5 },

        // Connecting to Google
        { id: "doc1", label: "Q3 Financials", group: "item", type: "sheet", val: 5 },
        { id: "doc2", label: "Team Roster", group: "item", type: "sheet", val: 5 },

        // Connecting to Slack
        { id: "msg1", label: "#general update", group: "item", type: "msg", val: 5 },

        // Connecting to GitHub
        { id: "pr1", label: "Feat: Auth", group: "item", type: "pr", val: 5 },

        // Connecting to Product Launch
        { id: "task1", label: "Launch Keynote", group: "item", type: "task", val: 5 },
    ],
    links: [
        // Core connections
        { source: "core", target: "slack" },
        { source: "core", target: "google" },
        { source: "core", target: "notion" },
        { source: "core", target: "github" },
        { source: "core", target: "figma" },
        { source: "core", target: "hubspot" },
        { source: "core", target: "zendesk" },
        { source: "core", target: "launch" },
        { source: "core", target: "sales" },
        { source: "core", target: "board" },

        // Item connections
        { source: "notion", target: "report1" },
        { source: "google", target: "doc1" },
        { source: "google", target: "doc2" },
        { source: "slack", target: "msg1" },
        { source: "github", target: "pr1" },
        { source: "launch", target: "task1" },
    ]
}
