"use client"

import { useINGENStore } from "@/lib/store"
import { ROLE_KPI_TEMPLATES } from "@/lib/generators"
import { SurfaceCard } from "./surface-card"
import { TrendingUp, TrendingDown, Minus } from "lucide-react"

function MiniSparkline({ data, trend }: { data: number[]; trend: "up" | "down" | "neutral" }) {
  const max = Math.max(...data)
  const min = Math.min(...data)
  const range = max - min || 1
  const height = 32
  const width = 64

  const points = data
    .map((value, index) => {
      const x = (index / (data.length - 1)) * width
      const y = height - ((value - min) / range) * height
      return `${x},${y}`
    })
    .join(" ")

  const color = trend === "up" ? "#10b981" : trend === "down" ? "#ef4444" : "#6b7280"

  return (
    <svg width={width} height={height} className="overflow-visible">
      <defs>
        <linearGradient id={`gradient-${trend}`} x1="0%" y1="0%" x2="0%" y2="100%">
          <stop offset="0%" stopColor={color} stopOpacity="0.3" />
          <stop offset="100%" stopColor={color} stopOpacity="0" />
        </linearGradient>
      </defs>
      {/* Area fill */}
      <polygon points={`0,${height} ${points} ${width},${height}`} fill={`url(#gradient-${trend})`} />
      {/* Line */}
      <polyline
        points={points}
        fill="none"
        stroke={color}
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
      {/* End dot */}
      <circle cx={width} cy={height - ((data[data.length - 1] - min) / range) * height} r="3" fill={color} />
    </svg>
  )
}

function generateSparklineData(trend: "up" | "down" | "neutral"): number[] {
  const base = 50
  const data: number[] = []
  let value = base

  for (let i = 0; i < 7; i++) {
    const noise = (Math.random() - 0.5) * 10
    if (trend === "up") {
      value += Math.random() * 5 + noise
    } else if (trend === "down") {
      value -= Math.random() * 5 + noise
    } else {
      value += noise
    }
    data.push(Math.max(10, value))
  }

  return data
}

export function KPIStrip() {
  const { profile } = useINGENStore()
  const kpis = ROLE_KPI_TEMPLATES[profile.selectedMode] || []

  return (
    <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
      {kpis.map((kpi, i) => {
        const sparklineData = generateSparklineData(kpi.trend)

        return (
          <SurfaceCard key={i} variant="subtle" className="p-4 relative overflow-hidden">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <span className="text-xs text-muted-foreground">{kpi.label}</span>
                <p className="text-2xl font-black mt-1">{kpi.value}</p>
                <div className="flex items-center gap-1 mt-1">
                  {kpi.trend === "up" && <TrendingUp className="h-3 w-3 text-accent-green" />}
                  {kpi.trend === "down" && <TrendingDown className="h-3 w-3 text-accent-red" />}
                  {kpi.trend === "neutral" && <Minus className="h-3 w-3 text-muted-foreground" />}
                  <span
                    className={`text-xs ${
                      kpi.trend === "up"
                        ? "text-accent-green"
                        : kpi.trend === "down"
                          ? "text-accent-red"
                          : "text-muted-foreground"
                    }`}
                  >
                    {kpi.trend === "up" ? "+12%" : kpi.trend === "down" ? "-8%" : "0%"}
                  </span>
                </div>
              </div>
              <div className="absolute bottom-2 right-2 opacity-80">
                <MiniSparkline data={sparklineData} trend={kpi.trend} />
              </div>
            </div>
          </SurfaceCard>
        )
      })}
    </div>
  )
}
