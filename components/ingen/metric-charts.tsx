"use client"

import { useTheme } from "next-themes"
import {
    Area,
    AreaChart,
    Bar,
    BarChart,
    CartesianGrid,
    ResponsiveContainer,
    Tooltip,
    XAxis,
    YAxis,
} from "recharts"

const REVENUE_DATA = [
    { month: "Jan", value: 320 },
    { month: "Feb", value: 380 },
    { month: "Mar", value: 450 },
    { month: "Apr", value: 420 },
    { month: "May", value: 550 },
    { month: "Jun", value: 680 },
]

const ACTIVITY_DATA = [
    { day: "Mon", created: 12, completed: 8 },
    { day: "Tue", created: 15, completed: 10 },
    { day: "Wed", created: 18, completed: 22 },
    { day: "Thu", created: 14, completed: 12 },
    { day: "Fri", created: 20, completed: 18 },
]

export function RevenueChart() {
    const { theme } = useTheme()
    const isDark = theme === "dark" || !theme // Default dark

    return (
        <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={REVENUE_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                            <stop offset="5%" stopColor="#3b82f6" stopOpacity={0.3} />
                            <stop offset="95%" stopColor="#3b82f6" stopOpacity={0} />
                        </linearGradient>
                    </defs>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#333" : "#eee"} />
                    <XAxis
                        dataKey="month"
                        stroke={isDark ? "#888" : "#999"}
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        stroke={isDark ? "#888" : "#999"}
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                        tickFormatter={(v) => `$${v}k`}
                    />
                    <Tooltip
                        contentStyle={{
                            backgroundColor: isDark ? "#1f1f23" : "#fff",
                            borderColor: isDark ? "#333" : "#eee",
                            borderRadius: "8px",
                            boxShadow: "0 4px 6px -1px rgba(0, 0, 0, 0.1)"
                        }}
                    />
                    <Area
                        type="monotone"
                        dataKey="value"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        fillOpacity={1}
                        fill="url(#colorValue)"
                    />
                </AreaChart>
            </ResponsiveContainer>
        </div>
    )
}

export function ActivityChart() {
    const { theme } = useTheme()
    const isDark = theme === "dark" || !theme

    return (
        <div className="h-[200px] w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={ACTIVITY_DATA} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
                    <CartesianGrid strokeDasharray="3 3" vertical={false} stroke={isDark ? "#333" : "#eee"} />
                    <XAxis
                        dataKey="day"
                        stroke={isDark ? "#888" : "#999"}
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                    />
                    <YAxis
                        stroke={isDark ? "#888" : "#999"}
                        fontSize={12}
                        tickLine={false}
                        axisLine={false}
                    />
                    <Tooltip
                        cursor={{ fill: 'transparent' }}
                        contentStyle={{
                            backgroundColor: isDark ? "#1f1f23" : "#fff",
                            borderColor: isDark ? "#333" : "#eee",
                            borderRadius: "8px"
                        }}
                    />
                    <Bar dataKey="created" fill="#a855f7" radius={[4, 4, 0, 0]} barSize={12} />
                    <Bar dataKey="completed" fill="#22c55e" radius={[4, 4, 0, 0]} barSize={12} />
                </BarChart>
            </ResponsiveContainer>
        </div>
    )
}
