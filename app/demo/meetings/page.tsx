"use client"

import { useState } from "react"
import { useINGENStore } from "@/lib/store"
import { genMeetingPrep } from "@/lib/generators"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Pill } from "@/components/ingen/pill"
import { Button } from "@/components/ui/button"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import { Calendar, Clock, Users, FileText, Play, CheckCircle, Video, ChevronRight, Sparkles } from "lucide-react"
import { toast } from "sonner"

export default function MeetingsPage() {
  const { meetings, people, addArtifact, profile } = useINGENStore()
  const [expandedMeeting, setExpandedMeeting] = useState<string | null>(null)

  const upcomingMeetings = meetings.filter((m) => m.status === "scheduled")
  const pastMeetings = meetings.filter((m) => m.status === "completed")

  const handlePrepBrief = (meeting: (typeof meetings)[0]) => {
    const prep = genMeetingPrep({
      title: meeting.title,
      type: meeting.type,
      agendaItems: meeting.agendaItems,
    })

    addArtifact({
      id: `prep-${Date.now()}`,
      type: "meeting-prep",
      title: `Prep: ${meeting.title}`,
      content: prep,
      sources: [meeting.id],
      confidence: 0.85,
      createdAt: new Date().toISOString(),
      createdBy: "system",
      mode: profile.selectedMode,
    })

    toast.success("Meeting prep generated")
  }

  const getMeetingTypeIcon = (type: string) => {
    switch (type) {
      case "standup":
        return Clock
      case "all-hands":
        return Users
      case "external":
        return Video
      default:
        return Calendar
    }
  }

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <div className="flex items-center justify-between">
        <div>
          <h1 className="text-2xl font-bold flex items-center gap-2">
            <Calendar className="h-6 w-6 text-accent-blue" />
            Meetings
          </h1>
          <p className="text-sm text-muted-foreground">
            {upcomingMeetings.length} upcoming • {pastMeetings.length} completed
          </p>
        </div>
      </div>

      {/* Upcoming Meetings */}
      <div className="space-y-3">
        <h2 className="text-sm font-medium text-muted-foreground">Upcoming</h2>

        {upcomingMeetings.length === 0 ? (
          <SurfaceCard variant="subtle" className="p-8 text-center">
            <Calendar className="h-12 w-12 text-muted-foreground mx-auto mb-4 opacity-50" />
            <p className="text-muted-foreground">No upcoming meetings</p>
          </SurfaceCard>
        ) : (
          upcomingMeetings.map((meeting) => {
            const TypeIcon = getMeetingTypeIcon(meeting.type)
            const attendees = meeting.attendeeIds.map((id) => people.find((p) => p.id === id)).filter(Boolean)
            const isExpanded = expandedMeeting === meeting.id

            return (
              <SurfaceCard
                key={meeting.id}
                variant="interactive"
                className="p-4"
                onClick={() => setExpandedMeeting(isExpanded ? null : meeting.id)}
              >
                <div className="flex items-start gap-4">
                  <div className="p-2 rounded-lg bg-accent-blue/10">
                    <TypeIcon className="h-5 w-5 text-accent-blue" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-1">
                      <h3 className="font-medium">{meeting.title}</h3>
                      <Pill size="sm" variant="outline">
                        {meeting.type}
                      </Pill>
                    </div>
                    <div className="flex items-center gap-4 text-xs text-muted-foreground mb-2">
                      <span className="flex items-center gap-1">
                        <Clock className="h-3 w-3" />
                        {new Date(meeting.scheduledAt).toLocaleString("en-US", {
                          weekday: "short",
                          month: "short",
                          day: "numeric",
                          hour: "2-digit",
                          minute: "2-digit",
                        })}
                      </span>
                      <span>{meeting.duration} min</span>
                    </div>

                    {/* Attendees */}
                    <div className="flex items-center gap-2">
                      <div className="flex -space-x-2">
                        {attendees.slice(0, 4).map((person) => (
                          <Avatar key={person?.id} className="h-6 w-6 border-2 border-surface">
                            <AvatarImage src={person?.avatar || "/placeholder.svg"} />
                            <AvatarFallback className="text-[10px]">{person?.name.charAt(0)}</AvatarFallback>
                          </Avatar>
                        ))}
                      </div>
                      {attendees.length > 4 && (
                        <span className="text-xs text-muted-foreground">+{attendees.length - 4} more</span>
                      )}
                    </div>

                    {/* Expanded content */}
                    {isExpanded && (
                      <div className="mt-4 pt-4 border-t border-border/50 space-y-4">
                        {meeting.agendaItems.length > 0 && (
                          <div>
                            <h4 className="text-xs font-medium text-muted-foreground mb-2">Agenda</h4>
                            <ul className="space-y-1">
                              {meeting.agendaItems.map((item, i) => (
                                <li key={i} className="text-sm flex items-center gap-2">
                                  <ChevronRight className="h-3 w-3 text-muted-foreground" />
                                  {item}
                                </li>
                              ))}
                            </ul>
                          </div>
                        )}
                        <div className="flex gap-2">
                          <Button
                            size="sm"
                            variant="outline"
                            className="gap-2 bg-transparent"
                            onClick={(e) => {
                              e.stopPropagation()
                              handlePrepBrief(meeting)
                            }}
                          >
                            <Sparkles className="h-3 w-3" />
                            Prep Brief
                          </Button>
                          <Button size="sm" variant="outline" className="gap-2 bg-transparent">
                            <FileText className="h-3 w-3" />
                            Agenda
                          </Button>
                          <Button size="sm" className="gap-2 bg-accent-green hover:bg-accent-green/90">
                            <Play className="h-3 w-3" />
                            Join
                          </Button>
                        </div>
                      </div>
                    )}
                  </div>
                  <ChevronRight
                    className={`h-4 w-4 text-muted-foreground transition-transform ${isExpanded ? "rotate-90" : ""}`}
                  />
                </div>
              </SurfaceCard>
            )
          })
        )}
      </div>

      {/* Past Meetings */}
      {pastMeetings.length > 0 && (
        <div className="space-y-3">
          <h2 className="text-sm font-medium text-muted-foreground">Completed</h2>

          {pastMeetings.map((meeting) => {
            const TypeIcon = getMeetingTypeIcon(meeting.type)

            return (
              <SurfaceCard key={meeting.id} variant="subtle" className="p-4">
                <div className="flex items-center gap-4">
                  <div className="p-2 rounded-lg bg-accent-green/10">
                    <CheckCircle className="h-5 w-5 text-accent-green" />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <h3 className="font-medium">{meeting.title}</h3>
                      <Pill size="sm" variant="status" status="success">
                        Completed
                      </Pill>
                    </div>
                    <p className="text-xs text-muted-foreground">
                      {new Date(meeting.scheduledAt).toLocaleDateString()} •{meeting.actionItems.length} action items
                    </p>
                  </div>
                  <Button size="sm" variant="ghost" className="gap-2">
                    <FileText className="h-3 w-3" />
                    Notes
                  </Button>
                </div>
              </SurfaceCard>
            )
          })}
        </div>
      )}
    </div>
  )
}
