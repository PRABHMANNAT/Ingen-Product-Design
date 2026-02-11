"use client"

import { KnowledgeGraph } from "@/components/ingen/knowledge-graph"
import { Button } from "@/components/ui/button"
import { Search, Plus, Map as MapIcon, Maximize2, ZoomIn, ZoomOut, Filter, Folder, FileText, Wrench } from "lucide-react"

export default function MapPage() {
  return (
    <div className="relative w-full h-[calc(100vh-64px)] bg-[#050505] overflow-hidden group">

      {/* 1. Canvas */}
      <div className="absolute inset-0 z-0">
        <KnowledgeGraph />
      </div>

      {/* 2. Top Bar Controls */}
      <div className="absolute top-6 left-6 right-6 flex items-center justify-between z-10 pointer-events-none">

        {/* Left: Zoom Controls */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <div className="bg-[#111] border border-white/10 rounded-lg flex items-center p-1">
            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-white hover:bg-white/5">
              <Search className="h-4 w-4" />
            </Button>
            <div className="w-[1px] h-4 bg-white/10 mx-1" />
            <span className="text-xs font-mono text-gray-500 px-2">100%</span>
            <div className="w-[1px] h-4 bg-white/10 mx-1" />
            <Button variant="ghost" size="icon" className="h-8 w-8 text-gray-400 hover:text-white hover:bg-white/5">
              <Maximize2 className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Right: Filter Pills */}
        <div className="flex items-center gap-2 pointer-events-auto">
          <Button variant="outline" size="sm" className="bg-[#111] border-white/10 text-white hover:bg-white/10 gap-2 h-9">
            <span>All</span>
          </Button>
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-white/5 gap-2 h-9">
            <Wrench className="h-3 w-3" />
            <span>Tools</span>
          </Button>
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-white/5 gap-2 h-9">
            <Folder className="h-3 w-3" />
            <span>Projects</span>
          </Button>
          <Button variant="ghost" size="sm" className="text-gray-400 hover:text-white hover:bg-white/5 gap-2 h-9">
            <FileText className="h-3 w-3" />
            <span>Artifacts</span>
          </Button>
        </div>
      </div>

      {/* 3. Bottom Status Bar */}
      <div className="absolute bottom-6 left-6 z-10 pointer-events-none">
        <div className="text-[10px] font-mono text-gray-600 flex gap-4">
          <span>7 tools</span>
          <span>•</span>
          <span>3 projects</span>
          <span>•</span>
          <span>1 artifacts</span>
          <span>•</span>
          <span>5 items</span>
        </div>
      </div>

    </div>
  )
}
