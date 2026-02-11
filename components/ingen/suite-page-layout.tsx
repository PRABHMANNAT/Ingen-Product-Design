"use client"

import type React from "react"
import { cn } from "@/lib/utils"

interface SuitePageLayoutProps {
    children: React.ReactNode
    title: string
    subtitle?: string
    suite: "hr" | "legal" | "design" | "sales"
    actions?: React.ReactNode
}

export function SuitePageLayout({ children, title, subtitle, suite, actions }: SuitePageLayoutProps) {
    const getThemeColors = () => {
        switch (suite) {
            case "hr":
                return {
                    gradient: "from-orange-500/10 via-orange-500/5 to-transparent",
                    text: "text-orange-500",
                    border: "border-orange-500/20",
                    bg: "bg-orange-500/10",
                }
            case "legal":
                return {
                    gradient: "from-blue-500/10 via-blue-500/5 to-transparent",
                    text: "text-blue-500",
                    border: "border-blue-500/20",
                    bg: "bg-blue-500/10",
                }
            case "design":
                return {
                    gradient: "from-purple-500/10 via-purple-500/5 to-transparent",
                    text: "text-purple-500",
                    border: "border-purple-500/20",
                    bg: "bg-purple-500/10",
                }
            case "sales":
                return {
                    gradient: "from-emerald-500/10 via-emerald-500/5 to-transparent",
                    text: "text-emerald-500",
                    border: "border-emerald-500/20",
                    bg: "bg-emerald-500/10",
                }
            default:
                return {
                    gradient: "from-gray-500/10 via-gray-500/5 to-transparent",
                    text: "text-gray-500",
                    border: "border-gray-500/20",
                    bg: "bg-gray-500/10",
                }
        }
    }

    const theme = getThemeColors()

    return (
        <div className="flex flex-col h-full space-y-6">
            <div className={cn("rounded-2xl p-6 -mx-2 -mt-2", "bg-gradient-to-b", theme.gradient)}>
                <div className="flex items-center justify-between">
                    <div className="space-y-1">
                        <h1 className="text-3xl font-black tracking-tighter">{title}</h1>
                        <p className={cn("text-sm font-medium uppercase tracking-widest", theme.text)}>
                            {subtitle || `${suite.toUpperCase()} SUITE`}
                        </p>
                    </div>
                    {actions && <div className="flex items-center gap-2">{actions}</div>}
                </div>
            </div>

            <div className="flex-1">{children}</div>
        </div>
    )
}
