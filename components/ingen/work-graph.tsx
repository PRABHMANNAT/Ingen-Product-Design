"use client"

import { useEffect, useRef, useState, useMemo } from "react"
import { useTheme } from "next-themes"
import dynamic from "next/dynamic"
import { useINGENStore, type RoleMode } from "@/lib/store"

// Dynamically import ForeGraph to avoid SSR issues
const ForceGraph2D = dynamic(() => import("react-force-graph-2d"), { ssr: false })

interface GraphNode {
    id: string
    group: string
    label: string
    val: number
    color?: string
}

interface GraphLink {
    source: string
    target: string
    color?: string
}

const NODE_COLORS = {
    room: "#3b82f6", // blue-500
    person: "#a855f7", // purple-500
    artifact: "#ec4899", // pink-500
    task: "#f59e0b", // amber-500
    decision: "#22c55e", // green-500
    meeting: "#ef4444", // red-500
}

export function WorkGraph() {
    const { theme } = useTheme()
    const containerRef = useRef<HTMLDivElement>(null)
    const { rooms, people, artifacts, tasks, decisions, meetings } = useINGENStore()
    const [dimensions, setDimensions] = useState({ width: 800, height: 600 })

    useEffect(() => {
        if (containerRef.current) {
            setDimensions({
                width: containerRef.current.clientWidth,
                height: containerRef.current.clientHeight,
            })
        }
    }, [])

    const graphData = useMemo(() => {
        const nodes: GraphNode[] = []
        const links: GraphLink[] = []

        // Rooms (Central hubs)
        rooms.forEach((room) => {
            nodes.push({
                id: room.id,
                group: "room",
                label: `#${room.name}`,
                val: 20 + (room.members?.length || 0) * 2,
                color: NODE_COLORS.room,
            })
        })

        // People
        people.forEach((person) => {
            nodes.push({
                id: person.id,
                group: "person",
                label: person.name,
                val: 10,
                color: NODE_COLORS.person,
            })
            // Link person to their role/team room if it matches, simplistic logic
            const teamRoom = rooms.find(r => r.name.includes(person.team?.toLowerCase() || ""))
            if (teamRoom) {
                links.push({ source: person.id, target: teamRoom.id })
            }
        })


        // Artifacts
        artifacts.forEach((art) => {
            nodes.push({
                id: art.id,
                group: "artifact",
                label: art.title.length > 15 ? art.title.substring(0, 15) + "..." : art.title,
                val: 8,
                color: NODE_COLORS.artifact,
            })
            // Link to creator if exists
            if (people.find(p => p.id === art.createdBy)) {
                links.push({ source: art.id, target: art.createdBy })
            }
        })

        // Connect artifacts to sources
        artifacts.forEach(art => {
            art.sources?.forEach(sourceId => {
                // Check if source node exists to avoid graph crash
                if (nodes.find(n => n.id === sourceId)) {
                    links.push({ source: art.id, target: sourceId })
                }
            })
        })

        // Tasks -> Rooms
        tasks.forEach(task => {
            // Only show high priority or done tasks to reduce clutter
            if (task.priority === "urgent" || task.priority === "high") {
                nodes.push({
                    id: task.id,
                    group: "task",
                    label: task.title.substring(0, 10) + "...",
                    val: 5,
                    color: NODE_COLORS.task
                })
                if (task.roomId) links.push({ source: task.id, target: task.roomId })
                if (task.ownerId) links.push({ source: task.id, target: task.ownerId })
            }
        })

        return { nodes, links }
    }, [rooms, people, artifacts, tasks, decisions, meetings])

    // Theme-aware colors
    const bgColor = theme === "dark" || !theme ? "#09090b" : "#ffffff" // zinc-950 or white
    const linkColor = theme === "dark" || !theme ? "rgba(255,255,255,0.2)" : "rgba(0,0,0,0.1)"
    const textColor = theme === "dark" || !theme ? "rgba(255,255,255,0.8)" : "rgba(0,0,0,0.8)"

    return (
        <div ref={containerRef} className="w-full h-full min-h-[600px] border border-border/50 rounded-xl overflow-hidden bg-background relative">
            <ForceGraph2D
                width={dimensions.width}
                height={dimensions.height}
                graphData={graphData}
                nodeLabel="label"
                nodeRelSize={6}
                backgroundColor={bgColor}
                linkColor={() => linkColor}
                nodeCanvasObject={(node, ctx, globalScale) => {
                    const label = node.label;
                    const fontSize = 12 / globalScale;
                    ctx.font = `${fontSize}px Sans-Serif`;
                    const textWidth = ctx.measureText(label).width;
                    const bckgDimensions = [textWidth, fontSize].map(n => n + fontSize * 0.2); // some padding

                    // Draw Circle
                    ctx.fillStyle = node.color || "#ccc";
                    ctx.beginPath();
                    ctx.arc(node.x!, node.y!, 5, 0, 2 * Math.PI, false);
                    ctx.fill();

                    // Draw Label
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'middle';
                    ctx.fillStyle = textColor;
                    ctx.fillText(label, node.x!, node.y! + 8);

                    // Active glow effect for important nodes
                    if (node.val > 15) {
                        ctx.shadowColor = node.color || "#ccc";
                        ctx.shadowBlur = 10;
                    } else {
                        ctx.shadowBlur = 0;
                    }
                }}
                enableNodeDrag={true}
                cooldownTicks={100}
                onEngineStop={() => { }}
            />

            <div className="absolute bottom-4 right-4 bg-surface/80 backdrop-blur p-3 rounded-lg border border-border/50 text-xs space-y-1 shadow-lg pointer-events-none">
                <div className="font-bold mb-2">Legend</div>
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ background: NODE_COLORS.room }}></div> Room</div>
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ background: NODE_COLORS.person }}></div> Person</div>
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ background: NODE_COLORS.artifact }}></div> Artifact</div>
                <div className="flex items-center gap-2"><div className="w-2 h-2 rounded-full" style={{ background: NODE_COLORS.task }}></div> Task</div>
            </div>
        </div>
    )
}
