"use client"

import { useState, useMemo } from "react"
import Link from "next/link"
import { useRouter } from "next/navigation"
import { useINGENStore } from "@/lib/store"
import { hasFeature, ROLE_PERMISSIONS } from "@/lib/role-permissions"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Pill } from "@/components/ingen/pill"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from "@/components/ui/dialog"
import { Label } from "@/components/ui/label"
import { Textarea } from "@/components/ui/textarea"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Switch } from "@/components/ui/switch"
import {
  Hash,
  Plus,
  Search,
  Users,
  Lock,
  Bell,
  BellOff,
  Star,
  StarOff,
  MoreHorizontal,
  FolderKanban,
  MessageCircle,
  Briefcase,
  Check,
  X,
  AtSign,
  Globe,
  ShieldAlert,
} from "lucide-react"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

const CATEGORY_CONFIG = {
  team: { icon: Users, label: "Teams", color: "text-accent-blue", bgColor: "bg-accent-blue/10" },
  project: { icon: FolderKanban, label: "Projects", color: "text-accent-green", bgColor: "bg-accent-green/10" },
  topic: { icon: MessageCircle, label: "Topics", color: "text-accent-pink", bgColor: "bg-accent-pink/10" },
  direct: { icon: Briefcase, label: "Direct", color: "text-accent-yellow", bgColor: "bg-accent-yellow/10" },
  executive: { icon: ShieldAlert, label: "Executive", color: "text-accent-purple", bgColor: "bg-accent-purple/10" },
}

export default function RoomsPage() {
  const router = useRouter()
  const { rooms, people, profile, addRoom, updateRoom } = useINGENStore()
  const [searchQuery, setSearchQuery] = useState("")
  const [activeTab, setActiveTab] = useState("all")
  const [createDialogOpen, setCreateDialogOpen] = useState(false)
  const [newRoom, setNewRoom] = useState({
    name: "",
    description: "",
    category: "project" as "team" | "project" | "topic" | "direct",
    isPrivate: false,
  })

  const role = profile.selectedMode
  const permissions = ROLE_PERMISSIONS[role]
  const canCreateRooms = hasFeature(role, "canCreateRooms")
  const canDeleteRooms = hasFeature(role, "canDeleteRooms")
  const allowedCategories = permissions.roomCategories

  // Filter rooms by role's allowed categories
  const accessibleRooms = useMemo(() => {
    return rooms.filter((room) => {
      const roomCategory = room.category || "topic"
      // Executive rooms only visible to founder and chief-of-staff
      if (roomCategory === "executive" && !allowedCategories.includes("executive")) {
        return false
      }
      return true
    })
  }, [rooms, allowedCategories])

  // Filter and organize rooms
  const filteredRooms = useMemo(() => {
    let result = accessibleRooms.filter((room) => !room.archived)

    // Search filter
    if (searchQuery) {
      const query = searchQuery.toLowerCase()
      result = result.filter(
        (r) =>
          r.name.toLowerCase().includes(query) ||
          r.goal?.toLowerCase().includes(query) ||
          r.description?.toLowerCase().includes(query),
      )
    }

    // Tab filter
    if (activeTab !== "all") {
      if (activeTab === "pinned") {
        result = result.filter((r) => r.pinned)
      } else if (activeTab === "unread") {
        result = result.filter((r) => r.unread > 0 || r.mentions > 0)
      } else {
        result = result.filter((r) => r.category === activeTab)
      }
    }

    // Sort: pinned first, then by last activity
    return result.sort((a, b) => {
      if (a.pinned && !b.pinned) return -1
      if (!a.pinned && b.pinned) return 1
      return new Date(b.lastActivity || b.createdAt).getTime() - new Date(a.lastActivity || a.createdAt).getTime()
    })
  }, [accessibleRooms, searchQuery, activeTab])

  // Group rooms by category
  const roomsByCategory = useMemo(() => {
    const grouped: Record<string, typeof rooms> = {}
    filteredRooms.forEach((room) => {
      const cat = room.category || "topic"
      if (!grouped[cat]) grouped[cat] = []
      grouped[cat].push(room)
    })
    return grouped
  }, [filteredRooms])

  // Stats
  const totalUnread = accessibleRooms.reduce((sum, r) => sum + (r.unread || 0), 0)
  const totalMentions = accessibleRooms.reduce((sum, r) => sum + (r.mentions || 0), 0)
  const joinedRooms = accessibleRooms.filter((r) => r.members?.includes("p1")).length

  const handleCreateRoom = () => {
    if (!newRoom.name.trim() || !canCreateRooms) return

    const room = {
      id: `r-${Date.now()}`,
      name: newRoom.name.toLowerCase().replace(/\s+/g, "-"),
      goal: newRoom.description,
      description: newRoom.description,
      icon: "hash",
      members: ["p1"],
      lastSummary: "",
      nextAction: "",
      tabs: ["chat", "tasks", "decisions", "files"] as const,
      unread: 0,
      pinned: false,
      category: newRoom.category,
      isPrivate: newRoom.isPrivate,
      createdAt: new Date().toISOString(),
      lastActivity: new Date().toISOString(),
      mentions: 0,
    }

    addRoom(room)
    setCreateDialogOpen(false)
    setNewRoom({ name: "", description: "", category: "project", isPrivate: false })
    router.push(`/demo/room/${room.id}`)
  }

  const handleTogglePin = (roomId: string, currentPinned: boolean) => {
    updateRoom(roomId, { pinned: !currentPinned })
  }

  const handleJoinRoom = (roomId: string) => {
    const room = rooms.find((r) => r.id === roomId)
    if (room) {
      updateRoom(roomId, { members: [...(room.members || []), "p1"] })
    }
  }

  const handleLeaveRoom = (roomId: string) => {
    const room = rooms.find((r) => r.id === roomId)
    if (room) {
      updateRoom(roomId, { members: room.members?.filter((m) => m !== "p1") || [] })
    }
  }

  const handleDeleteRoom = (roomId: string) => {
    if (!canDeleteRooms) return
    updateRoom(roomId, { archived: true })
  }

  const isJoined = (room: (typeof rooms)[0]) => room.members?.includes("p1")

  // Filter tabs based on allowed categories
  const visibleTabs = [
    { id: "all", icon: Globe, label: "All" },
    { id: "pinned", icon: Star, label: "Pinned" },
    { id: "unread", icon: Bell, label: "Unread", badge: totalUnread },
    ...(allowedCategories.includes("teams") ? [{ id: "team", icon: Users, label: "Teams" }] : []),
    ...(allowedCategories.includes("projects") ? [{ id: "project", icon: FolderKanban, label: "Projects" }] : []),
    ...(allowedCategories.includes("topics") ? [{ id: "topic", icon: MessageCircle, label: "Topics" }] : []),
    ...(allowedCategories.includes("executive") ? [{ id: "executive", icon: ShieldAlert, label: "Executive" }] : []),
  ]

  return (
    <div className="max-w-6xl mx-auto">
      {/* Header */}
      <div className="mb-8">
        <div className="flex items-center justify-between mb-4">
          <div>
            <h1 className="text-2xl font-black mb-1">Rooms</h1>
            <p className="text-muted-foreground font-bold">Collaborate across teams and projects</p>
          </div>
          {canCreateRooms ? (
            <Dialog open={createDialogOpen} onOpenChange={setCreateDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 bg-accent-blue hover:bg-accent-blue/90 font-bold">
                  <Plus className="h-4 w-4" />
                  Create Room
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-surface border-border/50">
                <DialogHeader>
                  <DialogTitle className="font-black">Create a new room</DialogTitle>
                  <DialogDescription className="font-bold">
                    Rooms help organize conversations around teams, projects, or topics.
                  </DialogDescription>
                </DialogHeader>
                <div className="space-y-4 py-4">
                  <div className="space-y-2">
                    <Label className="font-bold">Room name</Label>
                    <div className="flex items-center gap-2">
                      <Hash className="h-4 w-4 text-muted-foreground" />
                      <Input
                        placeholder="e.g. product-launch"
                        value={newRoom.name}
                        onChange={(e) => setNewRoom({ ...newRoom, name: e.target.value })}
                        className="flex-1"
                      />
                    </div>
                  </div>
                  <div className="space-y-2">
                    <Label className="font-bold">Description</Label>
                    <Textarea
                      placeholder="What is this room about?"
                      value={newRoom.description}
                      onChange={(e) => setNewRoom({ ...newRoom, description: e.target.value })}
                      rows={2}
                    />
                  </div>
                  <div className="space-y-2">
                    <Label className="font-bold">Category</Label>
                    <Select
                      value={newRoom.category}
                      onValueChange={(v) => setNewRoom({ ...newRoom, category: v as typeof newRoom.category })}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="team">
                          <div className="flex items-center gap-2">
                            <Users className="h-4 w-4 text-accent-blue" />
                            <span className="font-bold">Team</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="project">
                          <div className="flex items-center gap-2">
                            <FolderKanban className="h-4 w-4 text-accent-green" />
                            <span className="font-bold">Project</span>
                          </div>
                        </SelectItem>
                        <SelectItem value="topic">
                          <div className="flex items-center gap-2">
                            <MessageCircle className="h-4 w-4 text-accent-pink" />
                            <span className="font-bold">Topic</span>
                          </div>
                        </SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div className="flex items-center justify-between">
                    <div className="space-y-0.5">
                      <Label className="font-bold">Private room</Label>
                      <p className="text-xs text-muted-foreground font-bold">Only invited members can see and join</p>
                    </div>
                    <Switch
                      checked={newRoom.isPrivate}
                      onCheckedChange={(v) => setNewRoom({ ...newRoom, isPrivate: v })}
                    />
                  </div>
                </div>
                <DialogFooter>
                  <Button variant="outline" onClick={() => setCreateDialogOpen(false)} className="font-bold">
                    Cancel
                  </Button>
                  <Button
                    onClick={handleCreateRoom}
                    disabled={!newRoom.name.trim()}
                    className="bg-accent-blue hover:bg-accent-blue/90 font-bold"
                  >
                    Create Room
                  </Button>
                </DialogFooter>
              </DialogContent>
            </Dialog>
          ) : (
            <Pill variant="outline" status="warning">
              <Lock className="h-3 w-3" />
              Room creation restricted
            </Pill>
          )}
        </div>

        {/* Stats Bar */}
        <div className="flex items-center gap-6 mb-6">
          <div className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-accent-blue/10 flex items-center justify-center">
              <Hash className="h-4 w-4 text-accent-blue" />
            </div>
            <div>
              <p className="text-lg font-black">{joinedRooms}</p>
              <p className="text-xs text-muted-foreground font-bold">Joined</p>
            </div>
          </div>
          {totalUnread > 0 && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-accent-yellow/10 flex items-center justify-center">
                <Bell className="h-4 w-4 text-accent-yellow" />
              </div>
              <div>
                <p className="text-lg font-black">{totalUnread}</p>
                <p className="text-xs text-muted-foreground font-bold">Unread</p>
              </div>
            </div>
          )}
          {totalMentions > 0 && (
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-accent-red/10 flex items-center justify-center">
                <AtSign className="h-4 w-4 text-accent-red" />
              </div>
              <div>
                <p className="text-lg font-black">{totalMentions}</p>
                <p className="text-xs text-muted-foreground font-bold">Mentions</p>
              </div>
            </div>
          )}
        </div>

        {/* Search and Filter */}
        <div className="flex items-center gap-4">
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
            <Input
              placeholder="Search rooms..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-10 bg-surface/50"
            />
          </div>
        </div>
      </div>

      {/* Tabs */}
      <Tabs value={activeTab} onValueChange={setActiveTab} className="space-y-6">
        <TabsList className="bg-surface/50">
          {visibleTabs.map((tab) => (
            <TabsTrigger key={tab.id} value={tab.id} className="gap-2 font-bold">
              <tab.icon className="h-3.5 w-3.5" />
              {tab.label}
              {"badge" in tab && tab.badge > 0 && (
                <span className="ml-1 text-xs bg-accent-red text-white px-1.5 py-0.5 rounded-full font-black">
                  {tab.badge}
                </span>
              )}
            </TabsTrigger>
          ))}
        </TabsList>

        <TabsContent value={activeTab} className="space-y-6">
          {activeTab === "all" ? (
            // Grouped view for "All" tab
            Object.entries(roomsByCategory).map(([category, categoryRooms]) => {
              const config = CATEGORY_CONFIG[category as keyof typeof CATEGORY_CONFIG] || CATEGORY_CONFIG.topic
              const Icon = config.icon
              return (
                <div key={category}>
                  <div className="flex items-center gap-2 mb-3">
                    <Icon className={`h-4 w-4 ${config.color}`} />
                    <h2 className="text-sm font-black uppercase tracking-wider text-muted-foreground">
                      {config.label}
                    </h2>
                    <span className="text-xs text-muted-foreground font-bold">({categoryRooms.length})</span>
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {categoryRooms.map((room) => (
                      <RoomCard
                        key={room.id}
                        room={room}
                        people={people}
                        isJoined={isJoined(room)}
                        canDelete={canDeleteRooms}
                        onJoin={() => handleJoinRoom(room.id)}
                        onLeave={() => handleLeaveRoom(room.id)}
                        onTogglePin={() => handleTogglePin(room.id, room.pinned)}
                        onDelete={() => handleDeleteRoom(room.id)}
                      />
                    ))}
                  </div>
                </div>
              )
            })
          ) : (
            // Flat list for filtered tabs
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {filteredRooms.map((room) => (
                <RoomCard
                  key={room.id}
                  room={room}
                  people={people}
                  isJoined={isJoined(room)}
                  canDelete={canDeleteRooms}
                  onJoin={() => handleJoinRoom(room.id)}
                  onLeave={() => handleLeaveRoom(room.id)}
                  onTogglePin={() => handleTogglePin(room.id, room.pinned)}
                  onDelete={() => handleDeleteRoom(room.id)}
                />
              ))}
            </div>
          )}

          {filteredRooms.length === 0 && (
            <SurfaceCard variant="subtle" className="p-12 text-center">
              <Hash className="h-12 w-12 mx-auto mb-4 text-muted-foreground/50" />
              <p className="text-muted-foreground mb-4 font-bold">No rooms found</p>
              {canCreateRooms && (
                <Button onClick={() => setCreateDialogOpen(true)} className="gap-2 font-bold">
                  <Plus className="h-4 w-4" />
                  Create your first room
                </Button>
              )}
            </SurfaceCard>
          )}
        </TabsContent>
      </Tabs>
    </div>
  )
}

// Room Card Component
function RoomCard({
  room,
  people,
  isJoined,
  canDelete,
  onJoin,
  onLeave,
  onTogglePin,
  onDelete,
}: {
  room: any
  people: any[]
  isJoined: boolean
  canDelete: boolean
  onJoin: () => void
  onLeave: () => void
  onTogglePin: () => void
  onDelete: () => void
}) {
  const config = CATEGORY_CONFIG[room.category as keyof typeof CATEGORY_CONFIG] || CATEGORY_CONFIG.topic
  const Icon = config.icon
  const memberAvatars = room.members?.slice(0, 4).map((mId: string) => people.find((p) => p.id === mId)) || []

  return (
    <SurfaceCard variant="interactive" className="p-4 group relative">
      <Link href={`/demo/room/${room.id}`} className="absolute inset-0 z-0" />

      <div className="relative z-10 pointer-events-none">
        <div className="flex items-start justify-between mb-3">
          <div className="flex items-center gap-3">
            <div className={`w-10 h-10 rounded-lg ${config.bgColor} flex items-center justify-center`}>
              {room.isPrivate ? (
                <Lock className={`h-5 w-5 ${config.color}`} />
              ) : (
                <Hash className={`h-5 w-5 ${config.color}`} />
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-black">#{room.name}</h3>
                {room.pinned && <Star className="h-3 w-3 text-accent-yellow fill-accent-yellow" />}
              </div>
              <p className="text-xs text-muted-foreground line-clamp-1 font-bold">
                {room.goal || room.description || "No description"}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 pointer-events-auto">
            {(room.unread > 0 || room.mentions > 0) && (
              <div className="flex items-center gap-1">
                {room.mentions > 0 && (
                  <span className="text-xs bg-accent-red text-white px-1.5 py-0.5 rounded-full font-black">
                    @{room.mentions}
                  </span>
                )}
                {room.unread > 0 && room.mentions === 0 && (
                  <span className="text-xs bg-accent-blue text-white px-1.5 py-0.5 rounded-full font-black">
                    {room.unread}
                  </span>
                )}
              </div>
            )}

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <Button
                  variant="ghost"
                  size="icon"
                  className="h-8 w-8 opacity-0 group-hover:opacity-100 transition-opacity"
                >
                  <MoreHorizontal className="h-4 w-4" />
                </Button>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="bg-surface border-border/50">
                <DropdownMenuItem onClick={onTogglePin}>
                  {room.pinned ? (
                    <>
                      <StarOff className="h-4 w-4 mr-2" />
                      <span className="font-bold">Unpin room</span>
                    </>
                  ) : (
                    <>
                      <Star className="h-4 w-4 mr-2" />
                      <span className="font-bold">Pin room</span>
                    </>
                  )}
                </DropdownMenuItem>
                <DropdownMenuItem>
                  <BellOff className="h-4 w-4 mr-2" />
                  <span className="font-bold">Mute notifications</span>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                {isJoined ? (
                  <DropdownMenuItem onClick={onLeave} className="text-accent-red">
                    <X className="h-4 w-4 mr-2" />
                    <span className="font-bold">Leave room</span>
                  </DropdownMenuItem>
                ) : (
                  <DropdownMenuItem onClick={onJoin}>
                    <Check className="h-4 w-4 mr-2" />
                    <span className="font-bold">Join room</span>
                  </DropdownMenuItem>
                )}
                {canDelete && (
                  <>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={onDelete} className="text-accent-red">
                      <X className="h-4 w-4 mr-2" />
                      <span className="font-bold">Delete room</span>
                    </DropdownMenuItem>
                  </>
                )}
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </div>

        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="flex -space-x-2">
              {memberAvatars.map((member: any, i: number) => (
                <Avatar key={i} className="h-6 w-6 border-2 border-surface">
                  <AvatarImage src={member?.avatar || "/placeholder.svg"} />
                  <AvatarFallback className="text-[10px] font-black">{member?.name?.charAt(0) || "?"}</AvatarFallback>
                </Avatar>
              ))}
            </div>
            {room.members?.length > 4 && (
              <span className="text-xs text-muted-foreground font-bold">+{room.members.length - 4}</span>
            )}
          </div>
          {!isJoined && (
            <Button
              size="sm"
              variant="outline"
              className="pointer-events-auto font-bold bg-transparent"
              onClick={(e) => {
                e.preventDefault()
                onJoin()
              }}
            >
              Join
            </Button>
          )}
        </div>
      </div>
    </SurfaceCard>
  )
}
