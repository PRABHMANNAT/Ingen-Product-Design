"use client"

import { useEffect, useRef, useState, useMemo } from "react"
import { useTheme } from "next-themes"
import dynamic from "next/dynamic"
import { useINGENStore } from "@/lib/store"

// Dynamically import ForeGraph to avoid SSR issues
const ForceGraph2D = dynamic(() => import("react-force-graph-2d"), { ssr: false })

interface GraphNode {
    id: string
    group: string
    label: string
    val: number
    color?: string
    artifact?: any // Store full artifact data if needed
}

interface GraphLink {
    source: string
    target: string
    color?: string
    width?: number
}

interface LibraryGraphProps {
    onNodeClick: (artifact: any) => void
}

const TYPE_COLORS: Record<string, string> = {
    summary: "#3b82f6", // blue
    brief: "#a855f7", // purple
    deck: "#ec4899", // pink
    "weekly-os": "#f59e0b", // amber
    decision: "#22c55e", // green
    "meeting-prep": "#ef4444", // red
    followup: "#06b6d4", // cyan
    hub: "#ffffff", // white for hubs
}

export function LibraryGraph({ onNodeClick }: LibraryGraphProps) {
    const { theme } = useTheme()
    const containerRef = useRef<HTMLDivElement>(null)
    const { artifacts } = useINGENStore()
    const [dimensions, setDimensions] = useState({ width: 800, height: 600 })

    useEffect(() => {
        if (containerRef.current) {
            setDimensions({
                width: containerRef.current.clientWidth,
                height: containerRef.current.clientHeight,
            })
        }

        const handleResize = () => {
            if (containerRef.current) {
                setDimensions({
                    width: containerRef.current.clientWidth,
                    height: containerRef.current.clientHeight,
                })
            }
        }

        window.addEventListener('resize', handleResize)
        return () => window.removeEventListener('resize', handleResize)
    }, [])

    const graphData = useMemo(() => {
        const nodes: GraphNode[] = []
        const links: GraphLink[] = []
        const typesPresent = new Set<string>()

        // 1. Create Artifact Nodes
        artifacts.forEach((art) => {
            nodes.push({
                id: art.id,
                group: "artifact",
                label: art.title.length > 20 ? art.title.substring(0, 20) + "..." : art.title,
                val: 8 + (art.content.length / 500), // Size based on content length
                color: TYPE_COLORS[art.type] || "#ccc",
                artifact: art,
            })
            typesPresent.add(art.type)
        })

        // 2. Create "Hub" Nodes for each Type (to create constellations)
        typesPresent.forEach(type => {
            const hubId = `hub-${type}`
            nodes.push({
                id: hubId,
                group: "hub",
                label: type.toUpperCase(),
                val: 15, // Larger hub
                color: TYPE_COLORS[type] || "#ccc"
            })

            // Link artifacts to their Hub
            artifacts.filter(a => a.type === type).forEach(art => {
                links.push({
                    source: hubId,
                    target: art.id,
                    color: (TYPE_COLORS[type] || "#ccc") + "40", // transparent link
                    width: 1
                })
            })
        })

        // 3. Create Inter-Artifact Links (Simulating citations/references)
        // In a real app, this would be based on actual references. 
        // For the demo, we'll link artifacts that share keywords or valid refs.
        for (let i = 0; i < artifacts.length; i++) {
            for (let j = i + 1; j < artifacts.length; j++) {
                const a1 = artifacts[i]
                const a2 = artifacts[j]

                // Link if they share a source ID
                const sharedSource = a1.sources?.some(s => a2.sources?.includes(s))
                if (sharedSource) {
                    links.push({
                        source: a1.id,
                        target: a2.id,
                        color: "#ffffff20",
                        width: 0.5
                    })
                }
            }
        }

        return { nodes, links }
    }, [artifacts])

    const bgColor = theme === "dark" || !theme ? "#000000" : "#ffffff"
    const textColor = theme === "dark" || !theme ? "rgba(255,255,255,0.8)" : "rgba(0,0,0,0.8)"

    return (
        <div ref={containerRef} className="w-full h-full min-h-[600px] border border-border/50 rounded-xl overflow-hidden bg-background relative group">
            <ForceGraph2D
                width={dimensions.width}
                height={dimensions.height}
                graphData={graphData}
                nodeLabel="label"
                nodeRelSize={6}
                backgroundColor={bgColor}
                linkColor="color"
                linkWidth="width"
                nodeCanvasObject={(node, ctx, globalScale) => {
                    const label = node.label;
                    const fontSize = 12 / globalScale;
                    ctx.font = `${fontSize}px Sans-Serif`;

                    // Draw Glow
                    if (node.val > 10) {
                        ctx.shadowColor = node.color || "#ccc";
                        ctx.shadowBlur = 15;
                    } else {
                        ctx.shadowBlur = 0;
                    }

                    // Draw Circle
                    ctx.fillStyle = node.color || "#ccc";
                    ctx.beginPath();
                    ctx.arc(node.x!, node.y!, node.val > 10 ? 4 : 3, 0, 2 * Math.PI, false);
                    ctx.fill();

                    // Reset shadow for text
                    ctx.shadowBlur = 0;

                    // Draw Label
                    if (globalScale > 1.5 || node.group === "hub") {
                        ctx.textAlign = 'center';
                        ctx.textBaseline = 'middle';
                        ctx.fillStyle = textColor;
                        ctx.fillText(label, node.x!, node.y! + 8);
                    }
                }}
                onNodeClick={(node) => {
                    if (node.group === "artifact" && node.artifact) {
                        onNodeClick(node.artifact)
                    }
                }}
                enableNodeDrag={true}
                cooldownTicks={100}
            />

            <div className="absolute bottom-4 left-4 pointer-events-none">
                <div className="px-3 py-1 rounded-full bg-surface/80 backdrop-blur border border-border/50 text-xs font-bold text-muted-foreground flex items-center gap-2">
                    <span className="relative flex h-2 w-2">
                        <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-accent-blue opacity-75"></span>
                        <span className="relative inline-flex rounded-full h-2 w-2 bg-accent-blue"></span>
                    </span>
                    Knowledge Graph Active
                </div>
            </div>
        </div>
    )
}
