"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Plus } from "lucide-react"
import { DragDropContext, Droppable, Draggable } from "@hello-pangea/dnd"
import { useState } from "react"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { ScrollArea } from "@/components/ui/scroll-area"

const INITIAL_COLUMNS = {
  applied: {
    id: "applied",
    title: "Applied",
    candidates: [
      { id: "c1", name: "Sarah Miller", role: "Senior Frontend Engineer", score: 92, avatar: "/avatars/01.png" },
      { id: "c2", name: "David Chen", role: "Product Designer", score: 85, avatar: "/avatars/02.png" },
      { id: "c3", name: "Amanda Low", role: "Product Manager", score: 78, avatar: "/avatars/03.png" },
    ],
  },
  screening: {
    id: "screening",
    title: "Screening",
    candidates: [
      { id: "c4", name: "James Wilson", role: "Backend Engineer", score: 88, avatar: "/avatars/04.png" },
    ],
  },
  interview: {
    id: "interview",
    title: "Interview",
    candidates: [
      { id: "c5", name: "Emily Davis", role: "Head of Marketing", score: 95, avatar: "/avatars/05.png" },
      { id: "c6", name: "Michael Brown", role: "Sales Director", score: 90, avatar: "/avatars/06.png" },
    ],
  },
  offer: {
    id: "offer",
    title: "Offer",
    candidates: [
      { id: "c7", name: "Jessica Taylor", role: "Lead Designer", score: 98, avatar: "/avatars/07.png" },
    ],
  },
  hired: {
    id: "hired",
    title: "Hired",
    candidates: [],
  },
}

export default function TalentRadarPage() {
  const [columns, setColumns] = useState(INITIAL_COLUMNS)

  // Use simple non-dnd version for now if dnd library causes issues, 
  // but let's try to build a clean static grid first since drag-drop adds complexity.
  // Actually, for a premium feel, let's just use a nice flex layout without the heavy DND library for this demo step to ensure stability, 
  // unless explicitly requested to be functional. The user asked to "fill placeholder text".

  return (
    <SuitePageLayout
      title="Talent Radar"
      subtitle="HR SUITE"
      suite="hr"
      actions={
        <Button className="bg-orange-500 hover:bg-orange-600 text-white gap-2 font-bold shadow-lg shadow-orange-500/20">
          <Plus className="h-4 w-4" />
          Add Candidate
        </Button>
      }
    >
      <div className="grid grid-cols-5 gap-4 h-[calc(100vh-12rem)]">
        {Object.values(columns).map((column) => (
          <div key={column.id} className="flex flex-col h-full rounded-xl bg-white/5 border border-white/10 overflow-hidden">
            {/* Column Header */}
            <div className="p-3 border-b border-white/10 flex items-center justify-between bg-white/5">
              <span className="font-bold text-sm tracking-wide">{column.title}</span>
              <span className="bg-white/10 text-xs px-2 py-0.5 rounded-full font-mono text-muted-foreground">
                {column.candidates.length}
              </span>
            </div>

            {/* Candidates List */}
            <ScrollArea className="flex-1 p-3">
              <div className="space-y-3">
                {column.candidates.map((candidate) => (
                  <div
                    key={candidate.id}
                    className="p-3 rounded-lg bg-card/50 border border-white/5 hover:border-orange-500/50 hover:bg-white/5 transition-all cursor-pointer group"
                  >
                    <div className="flex items-start justify-between mb-2">
                      <Avatar className="h-8 w-8 rounded-lg border border-white/10">
                        <AvatarImage src={candidate.avatar} />
                        <AvatarFallback className="rounded-lg bg-orange-500/20 text-orange-400 text-xs">
                          {candidate.name.substring(0, 2).toUpperCase()}
                        </AvatarFallback>
                      </Avatar>
                      <div className="px-1.5 py-0.5 rounded text-[10px] font-black bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
                        {candidate.score}%
                      </div>
                    </div>
                    <div>
                      <h4 className="font-bold text-sm text-foreground group-hover:text-orange-400 transition-colors">
                        {candidate.name}
                      </h4>
                      <p className="text-xs text-muted-foreground mt-0.5">{candidate.role}</p>
                    </div>
                  </div>
                ))}
                {column.candidates.length === 0 && (
                  <div className="h-24 flex items-center justify-center border border-dashed border-white/5 rounded-lg">
                    <span className="text-xs text-muted-foreground/30">Empty</span>
                  </div>
                )}
              </div>
            </ScrollArea>
          </div>
        ))}
      </div>
    </SuitePageLayout>
  )
}