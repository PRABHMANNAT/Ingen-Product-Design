"use client"

import { useEffect, useRef, useState, useMemo } from "react"
import { useTheme } from "next-themes"
import dynamic from "next/dynamic"
import { GRAPH_DATA } from "@/lib/mock-graph-data"

// Dynamically import to avoid SSR
const ForceGraph2D = dynamic(() => import("react-force-graph-2d"), { ssr: false })

export function KnowledgeGraph() {
    const containerRef = useRef<HTMLDivElement>(null)
    const [dimensions, setDimensions] = useState({ width: 1000, height: 800 })
    const { theme } = useTheme()
    const fgRef = useRef<any>()

    useEffect(() => {
        if (containerRef.current) {
            setDimensions({
                width: containerRef.current.clientWidth,
                height: containerRef.current.clientHeight,
            })
            // Optional: Listen to resize
            const ro = new ResizeObserver((entries) => {
                const entry = entries[0]
                setDimensions({
                    width: entry.contentRect.width,
                    height: entry.contentRect.height,
                })
            })
            ro.observe(containerRef.current)
            return () => ro.disconnect()
        }
    }, [])

    // Image Cache
    const imgs = useMemo(() => {
        if (typeof window === 'undefined') return {}
        const cache: Record<string, HTMLImageElement> = {}
        GRAPH_DATA.nodes.forEach(node => {
            if (node.imgUrl) {
                const img = new Image()
                img.src = node.imgUrl
                cache[node.id] = img
            }
        })
        return cache
    }, [])

    // Custom Background for Depth
    // We render this div behind the canvas
    const backgroundStyle = {
        background: `radial-gradient(circle at 50% 50%, #1a1b26 0%, #050505 60%)`, // Ocean/Space depth
        position: 'absolute' as 'absolute',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 0
    }


    // Physics Config
    useEffect(() => {
        if (fgRef.current) {
            // Apply forces for spacing
            fgRef.current.d3Force('charge')?.strength(-2000) // Strong repulsion
            fgRef.current.d3Force('link')?.distance(200) // Longer links
            fgRef.current.d3Force('collide')?.radius(80) // Prevent overlap

            // Re-heat simulation
            fgRef.current.d3ReheatSimulation()
        }
    }, [fgRef])

    return (
        <div ref={containerRef} className="w-full h-full min-h-[600px] relative overflow-hidden bg-[#050505]">

            {/* Deep Space Background */}
            <div style={backgroundStyle} />
            <div className="absolute inset-0 z-0 bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 brightness-100 contrast-150 mix-blend-overlay pointer-events-none"></div>

            {/* Graph Canvas */}
            <ForceGraph2D
                ref={fgRef}
                width={dimensions.width}
                height={dimensions.height}
                graphData={GRAPH_DATA}
                backgroundColor="transparent" // Allow CSS background to show

                // Physics - Floating in Space
                d3AlphaDecay={0.01} // Very low drag -> floating
                d3VelocityDecay={0.4} // But some friction -> control
                cooldownTicks={100}

                // Links
                linkColor={() => "rgba(70, 130, 255, 0.15)"} // Blueish links
                linkWidth={1.5}
                linkDirectionalParticles={4}
                linkDirectionalParticleSpeed={0.003} // Slow, elegant data flow
                linkDirectionalParticleWidth={3}
                linkDirectionalParticleColor={() => "#60A5FA"} // Blue-400

                // Nodes
                nodeRelSize={6}
                nodeCanvasObject={(node: any, ctx: CanvasRenderingContext2D, globalScale: number) => {
                    // Safety check for initial render (physics calculating)
                    if (!Number.isFinite(node.x) || !Number.isFinite(node.y)) return;

                    const label = node.label || ""
                    const sub = node.sub || ""
                    const isCore = node.group === 'core'
                    const isItem = node.group === 'item'

                    // Core Node (iNGEN AI)
                    if (isCore) {
                        const size = 40
                        const time = Date.now() / 1000

                        // Complex Glowing Aura
                        const glowSize = size + Math.sin(time) * 5 + 10
                        const gradient = ctx.createRadialGradient(node.x, node.y, size, node.x, node.y, glowSize)
                        gradient.addColorStop(0, "rgba(255, 255, 255, 0.4)")
                        gradient.addColorStop(1, "rgba(255, 255, 255, 0)")

                        ctx.fillStyle = gradient
                        ctx.beginPath()
                        ctx.arc(node.x, node.y, glowSize, 0, 2 * Math.PI)
                        ctx.fill()

                        // Solid Core
                        ctx.beginPath()
                        ctx.arc(node.x, node.y, size, 0, 2 * Math.PI)
                        ctx.fillStyle = "#ffffff"
                        ctx.shadowBlur = 20
                        ctx.shadowColor = "#ffffff"
                        ctx.fill()

                        // Rings
                        ctx.shadowBlur = 0
                        ctx.strokeStyle = "rgba(0,0,0,0.1)"
                        ctx.lineWidth = 1
                        ctx.stroke()

                        // Text
                        ctx.textAlign = 'center'
                        ctx.textBaseline = 'middle'
                        ctx.fillStyle = "#000000"
                        ctx.font = `800 12px Inter, system-ui, sans-serif`
                        ctx.fillText("iNGEN", node.x, node.y - 6)
                        ctx.font = `600 10px Inter, system-ui, sans-serif`
                        ctx.fillText("AI", node.x, node.y + 6)

                        // Sparkle (Gold)
                        ctx.font = `16px Inter`
                        ctx.fillStyle = "#FFD700"
                        ctx.fillText("✨", node.x, node.y - 22)
                    }

                    // Tool/Project Nodes (Glass Cards)
                    else if (!isItem) {
                        // Drawing "High Res" cards
                        // Increase size for legibility
                        const width = 160
                        const height = 54
                        const radius = 16
                        const x = node.x - width / 2
                        const y = node.y - height / 2

                        // 1. Drop Shadow
                        ctx.shadowColor = "rgba(0, 0, 0, 0.6)"
                        ctx.shadowBlur = 25
                        ctx.shadowOffsetX = 0
                        ctx.shadowOffsetY = 8

                        // 2. Card Background (Dark Glass)
                        ctx.beginPath()
                        ctx.roundRect(x, y, width, height, radius)
                        ctx.fillStyle = "#0A0A0B"
                        ctx.fill()
                        ctx.shadowBlur = 0 // Reset shadow for stroke

                        // 3. Border Stroke (Gradient simulation via stroke style)
                        ctx.lineWidth = 1.5
                        ctx.strokeStyle = "rgba(255, 255, 255, 0.15)"
                        ctx.stroke()

                        // 4. Accent Line (Top)
                        ctx.beginPath()
                        ctx.moveTo(x + radius, y)
                        ctx.lineTo(x + width - radius, y)
                        ctx.lineWidth = 1
                        ctx.strokeStyle = "rgba(255, 255, 255, 0.3)" // Top highlight
                        ctx.stroke()

                        // Image / Icon
                        const img = imgs[node.id]
                        if (img && img.complete) {
                            ctx.save()
                            ctx.beginPath()
                            ctx.arc(x + 28, y + 27, 14, 0, 2 * Math.PI)
                            ctx.closePath()
                            ctx.clip()
                            ctx.drawImage(img, x + 14, y + 13, 28, 28)
                            ctx.restore()
                        } else {
                            // Fallback Circle
                            ctx.beginPath()
                            ctx.arc(x + 28, y + 27, 14, 0, 2 * Math.PI)
                            ctx.fillStyle = "#161618"
                            ctx.fill()
                            ctx.strokeStyle = "#333"
                            ctx.stroke()

                            const icon = node.group === 'project' ? "🚀" : "⚡️"
                            ctx.textAlign = 'center'
                            ctx.textBaseline = 'middle'
                            ctx.font = "14px Inter"
                            ctx.fillStyle = "#fff"
                            ctx.fillText(icon, x + 28, y + 27)
                        }


                        // Label
                        ctx.textAlign = 'left'
                        ctx.textBaseline = 'alphabetic'
                        ctx.fillStyle = "#ffffff"
                        ctx.font = `600 13px Inter, system-ui, sans-serif` // Much bigger
                        ctx.fillText(label, x + 54, y + 24)

                        // Subtext
                        ctx.fillStyle = "#6B7280" // Gray-500
                        ctx.font = `500 10px Inter, system-ui, sans-serif`
                        ctx.fillText(sub, x + 54, y + 40)

                        // Active Indicator dot
                        if (node.val > 15) {
                            ctx.beginPath()
                            ctx.arc(x + width - 14, y + 14, 3, 0, 2 * Math.PI)
                            ctx.fillStyle = "#10B981" // Emerald-500
                            ctx.fill()
                            // Glow for dot
                            ctx.shadowColor = "#10B981"
                            ctx.shadowBlur = 8
                            ctx.fill()
                            ctx.shadowBlur = 0
                        }
                    }

                    // Item Nodes (Sleek Pills)
                    else {
                        const width = 110
                        const height = 28
                        const radius = 14 // Fully rounded
                        const x = node.x - width / 2
                        const y = node.y - height / 2

                        // Pill Body
                        ctx.shadowColor = "rgba(0,0,0,0.5)"
                        ctx.shadowBlur = 10

                        ctx.beginPath()
                        ctx.roundRect(x, y, width, height, radius)
                        ctx.fillStyle = "#18181B" // Zinc-900
                        ctx.lineWidth = 1
                        ctx.strokeStyle = "#27272A" // Zinc-800
                        ctx.fill()
                        ctx.stroke()
                        ctx.shadowBlur = 0

                        // Text
                        ctx.textAlign = 'center'
                        ctx.textBaseline = 'middle'
                        ctx.fillStyle = "#A1A1AA" // Zinc-400
                        ctx.font = `500 10px Inter, system-ui, sans-serif`

                        let displayText = label
                        if (node.type === 'report') displayText = "📄 " + label
                        if (node.type === 'msg') displayText = "💬 " + label
                        if (node.type === 'pr') displayText = "code " + label
                        if (node.type === 'task') displayText = "✅ " + label

                        ctx.fillText(displayText, node.x, node.y)
                    }
                }}

                // Interaction
                enableNodeDrag={true}
                onNodeDragEnd={node => {
                    node.fx = node.x;
                    node.fy = node.y;
                }}
            />
        </div>
    )
}
