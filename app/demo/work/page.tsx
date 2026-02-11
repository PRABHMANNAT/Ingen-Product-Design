"use client"

import { useState } from "react"
import { useINGENStore, type ItemStatus, type ApprovalStatus } from "@/lib/store"
import { ROLE_LABELS } from "@/lib/generators"
import { hasFeature } from "@/lib/role-permissions"
import { SurfaceCard } from "@/components/ingen/surface-card"
import { Pill } from "@/components/ingen/pill"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import {
  CheckSquare,
  Plus,
  Clock,
  AlertCircle,
  CheckCircle,
  XCircle,
  User,
  Calendar,
  ShieldCheck,
  Lock,
  Eye,
} from "lucide-react"
import { toast } from "sonner"

const TASK_COLUMNS: { status: ItemStatus; label: string; icon: typeof Clock }[] = [
  { status: "open", label: "Open", icon: Clock },
  { status: "in-progress", label: "In Progress", icon: AlertCircle },
  { status: "blocked", label: "Blocked", icon: XCircle },
  { status: "done", label: "Done", icon: CheckCircle },
]

const APPROVAL_COLUMNS: { status: ApprovalStatus; label: string }[] = [
  { status: "pending", label: "Pending" },
  { status: "approved", label: "Approved" },
  { status: "rejected", label: "Rejected" },
]

export default function WorkPage() {
  const { tasks, approvals, people, profile, updateTask, updateApproval, addTask, addApproval, addAuditEvent } =
    useINGENStore()
  const [taskDialogOpen, setTaskDialogOpen] = useState(false)
  const [approvalDialogOpen, setApprovalDialogOpen] = useState(false)
  const [newTask, setNewTask] = useState({
    title: "",
    priority: "medium" as "low" | "medium" | "high" | "urgent",
    ownerId: "p1",
  })
  const [newApproval, setNewApproval] = useState({
    title: "",
    type: "general" as "design" | "legal" | "budget" | "technical" | "general",
    approverId: "p1",
  })

  const role = profile.selectedMode
  const canViewAllTasks = hasFeature(role, "canViewAllTasks")
  const canApproveDecisions = hasFeature(role, "canApproveDecisions")

  const visibleTasks = canViewAllTasks ? tasks : tasks.filter((t) => t.ownerId === "p1" || t.assigneeId === "p1")

  const handleCreateTask = () => {
    if (!newTask.title.trim()) {
      toast.error("Please enter a task title")
      return
    }

    const dueDate = new Date()
    dueDate.setDate(dueDate.getDate() + 3)

    addTask({
      id: `task-${Date.now()}`,
      title: newTask.title,
      description: "",
      status: "open",
      priority: newTask.priority,
      ownerId: newTask.ownerId,
      projectId: "proj1",
      dueDate: dueDate.toISOString().split("T")[0],
      createdAt: new Date().toISOString(),
      tags: [],
    })

    addAuditEvent({
      id: `audit-${Date.now()}`,
      type: "task_created",
      entityId: `task-${Date.now()}`,
      entityType: "task",
      description: `Created task: ${newTask.title}`,
      timestamp: new Date().toISOString(),
      userId: "p1",
    })

    setNewTask({ title: "", priority: "medium", ownerId: "p1" })
    setTaskDialogOpen(false)
    toast.success("Task created")
  }

  const handleCreateApproval = () => {
    if (!newApproval.title.trim()) {
      toast.error("Please enter an approval title")
      return
    }

    addApproval({
      id: `approval-${Date.now()}`,
      title: newApproval.title,
      description: "",
      status: "pending",
      requesterId: "p1",
      approverId: newApproval.approverId,
      createdAt: new Date().toISOString(),
      type: newApproval.type,
    })

    setNewApproval({ title: "", type: "general", approverId: "p1" })
    setApprovalDialogOpen(false)
    toast.success("Approval request created")
  }

  const handleTaskStatusChange = (taskId: string, newStatus: ItemStatus) => {
    updateTask(taskId, { status: newStatus })
    toast.success(`Task moved to ${newStatus}`)
  }

  const handleApprovalAction = (approvalId: string, action: "approved" | "rejected") => {
    if (!canApproveDecisions) {
      toast.error("You don't have permission to approve/reject")
      return
    }
    updateApproval(approvalId, {
      status: action,
      resolvedAt: new Date().toISOString(),
    })
    toast.success(`Approval ${action}`)
  }

  return (
    <div className="space-y-6">
      <Tabs defaultValue="tasks">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-black flex items-center gap-2">
              <CheckSquare className="h-6 w-6 text-accent-blue" />
              Work
            </h1>
            <p className="text-sm text-muted-foreground font-bold">
              {visibleTasks.length} tasks • {approvals.filter((a) => a.status === "pending").length} pending approvals
              {!canViewAllTasks && " (showing your tasks only)"}
            </p>
          </div>
          <div className="flex items-center gap-2">
            {!canViewAllTasks && (
              <Pill variant="outline" status="info" className="mr-2">
                <Eye className="h-3 w-3" />
                My Tasks Only
              </Pill>
            )}
            <TabsList className="bg-surface/50">
              <TabsTrigger value="tasks" className="gap-2 font-bold">
                <CheckSquare className="h-3.5 w-3.5" />
                Tasks
              </TabsTrigger>
              <TabsTrigger value="approvals" className="gap-2 font-bold">
                <ShieldCheck className="h-3.5 w-3.5" />
                Approvals
              </TabsTrigger>
            </TabsList>
          </div>
        </div>

        {/* Tasks Tab */}
        <TabsContent value="tasks" className="space-y-4">
          <div className="flex justify-end">
            <Dialog open={taskDialogOpen} onOpenChange={setTaskDialogOpen}>
              <DialogTrigger asChild>
                <Button className="gap-2 bg-accent-blue hover:bg-accent-blue/90 font-bold">
                  <Plus className="h-4 w-4" />
                  Add Task
                </Button>
              </DialogTrigger>
              <DialogContent className="bg-popover border-border/50">
                <DialogHeader>
                  <DialogTitle className="font-black">Create Task</DialogTitle>
                </DialogHeader>
                <div className="space-y-4 pt-4">
                  <div>
                    <Label className="font-bold">Task Title</Label>
                    <Input
                      value={newTask.title}
                      onChange={(e) => setNewTask({ ...newTask, title: e.target.value })}
                      placeholder="What needs to be done?"
                      className="mt-1.5 bg-surface"
                    />
                  </div>
                  <div>
                    <Label className="font-bold">Priority</Label>
                    <Select
                      value={newTask.priority}
                      onValueChange={(v) => setNewTask({ ...newTask, priority: v as typeof newTask.priority })}
                    >
                      <SelectTrigger className="mt-1.5 bg-surface">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        <SelectItem value="low">Low</SelectItem>
                        <SelectItem value="medium">Medium</SelectItem>
                        <SelectItem value="high">High</SelectItem>
                        <SelectItem value="urgent">Urgent</SelectItem>
                      </SelectContent>
                    </Select>
                  </div>
                  <div>
                    <Label className="font-bold">Assignee</Label>
                    <Select value={newTask.ownerId} onValueChange={(v) => setNewTask({ ...newTask, ownerId: v })}>
                      <SelectTrigger className="mt-1.5 bg-surface">
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {people.map((person) => (
                          <SelectItem key={person.id} value={person.id}>
                            {person.name}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>
                  <Button
                    onClick={handleCreateTask}
                    className="w-full bg-accent-blue hover:bg-accent-blue/90 font-bold"
                  >
                    Create Task
                  </Button>
                </div>
              </DialogContent>
            </Dialog>
          </div>

          {/* Task Board */}
          <div className="grid grid-cols-4 gap-4">
            {TASK_COLUMNS.map((column) => {
              const columnTasks = visibleTasks.filter((t) => t.status === column.status)
              const Icon = column.icon

              return (
                <div key={column.status} className="space-y-3">
                  <div className="flex items-center gap-2 px-2">
                    <Icon
                      className={`h-4 w-4 ${
                        column.status === "done"
                          ? "text-accent-green"
                          : column.status === "blocked"
                            ? "text-accent-red"
                            : column.status === "in-progress"
                              ? "text-accent-blue"
                              : "text-muted-foreground"
                      }`}
                    />
                    <span className="text-sm font-black">{column.label}</span>
                    <span className="text-xs text-muted-foreground font-bold">({columnTasks.length})</span>
                  </div>

                  <div className="space-y-2 min-h-[200px]">
                    {columnTasks.map((task) => {
                      const owner = people.find((p) => p.id === task.ownerId)
                      return (
                        <SurfaceCard key={task.id} variant="default" className="p-3">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <span className="text-sm font-black line-clamp-2">{task.title}</span>
                            <Pill
                              size="sm"
                              variant="status"
                              status={
                                task.priority === "urgent" ? "error" : task.priority === "high" ? "warning" : "default"
                              }
                            >
                              {task.priority}
                            </Pill>
                          </div>
                          <div className="flex items-center justify-between text-xs text-muted-foreground font-bold">
                            <span className="flex items-center gap-1">
                              <User className="h-3 w-3" />
                              {owner?.name.split(" ")[0]}
                            </span>
                            <span className="flex items-center gap-1">
                              <Calendar className="h-3 w-3" />
                              {new Date(task.dueDate).toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                            </span>
                          </div>
                          {column.status !== "done" && (
                            <Select
                              value={task.status}
                              onValueChange={(v) => handleTaskStatusChange(task.id, v as ItemStatus)}
                            >
                              <SelectTrigger className="mt-2 h-7 text-xs bg-surface/50 font-bold">
                                <SelectValue />
                              </SelectTrigger>
                              <SelectContent>
                                {TASK_COLUMNS.map((col) => (
                                  <SelectItem key={col.status} value={col.status}>
                                    {col.label}
                                  </SelectItem>
                                ))}
                              </SelectContent>
                            </Select>
                          )}
                        </SurfaceCard>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </TabsContent>

        {/* Approvals Tab */}
        <TabsContent value="approvals" className="space-y-4">
          <div className="flex justify-between items-center">
            {!canApproveDecisions && (
              <Pill variant="outline" status="warning">
                <Lock className="h-3 w-3" />
                Approval actions restricted - {ROLE_LABELS[role]}
              </Pill>
            )}
            <div className="ml-auto">
              <Dialog open={approvalDialogOpen} onOpenChange={setApprovalDialogOpen}>
                <DialogTrigger asChild>
                  <Button className="gap-2 bg-accent-blue hover:bg-accent-blue/90 font-bold">
                    <Plus className="h-4 w-4" />
                    Request Approval
                  </Button>
                </DialogTrigger>
                <DialogContent className="bg-popover border-border/50">
                  <DialogHeader>
                    <DialogTitle className="font-black">Request Approval</DialogTitle>
                  </DialogHeader>
                  <div className="space-y-4 pt-4">
                    <div>
                      <Label className="font-bold">What needs approval?</Label>
                      <Input
                        value={newApproval.title}
                        onChange={(e) => setNewApproval({ ...newApproval, title: e.target.value })}
                        placeholder="e.g., Q1 marketing budget"
                        className="mt-1.5 bg-surface"
                      />
                    </div>
                    <div>
                      <Label className="font-bold">Type</Label>
                      <Select
                        value={newApproval.type}
                        onValueChange={(v) => setNewApproval({ ...newApproval, type: v as typeof newApproval.type })}
                      >
                        <SelectTrigger className="mt-1.5 bg-surface">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          <SelectItem value="general">General</SelectItem>
                          <SelectItem value="design">Design</SelectItem>
                          <SelectItem value="legal">Legal</SelectItem>
                          <SelectItem value="budget">Budget</SelectItem>
                          <SelectItem value="technical">Technical</SelectItem>
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="font-bold">Approver</Label>
                      <Select
                        value={newApproval.approverId}
                        onValueChange={(v) => setNewApproval({ ...newApproval, approverId: v })}
                      >
                        <SelectTrigger className="mt-1.5 bg-surface">
                          <SelectValue />
                        </SelectTrigger>
                        <SelectContent>
                          {people.map((person) => (
                            <SelectItem key={person.id} value={person.id}>
                              {person.name}
                            </SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <Button
                      onClick={handleCreateApproval}
                      className="w-full bg-accent-blue hover:bg-accent-blue/90 font-bold"
                    >
                      Request Approval
                    </Button>
                  </div>
                </DialogContent>
              </Dialog>
            </div>
          </div>

          {/* Approval Pipeline */}
          <div className="grid grid-cols-3 gap-4">
            {APPROVAL_COLUMNS.map((column) => {
              const columnApprovals = approvals.filter((a) => a.status === column.status)

              return (
                <div key={column.status} className="space-y-3">
                  <div className="flex items-center gap-2 px-2">
                    <div
                      className={`w-2 h-2 rounded-full ${
                        column.status === "approved"
                          ? "bg-accent-green"
                          : column.status === "rejected"
                            ? "bg-accent-red"
                            : "bg-accent-amber"
                      }`}
                    />
                    <span className="text-sm font-black">{column.label}</span>
                    <span className="text-xs text-muted-foreground font-bold">({columnApprovals.length})</span>
                  </div>

                  <div className="space-y-2 min-h-[200px]">
                    {columnApprovals.map((approval) => {
                      const requester = people.find((p) => p.id === approval.requesterId)
                      const approver = people.find((p) => p.id === approval.approverId)

                      return (
                        <SurfaceCard key={approval.id} variant="default" className="p-3">
                          <div className="flex items-start justify-between gap-2 mb-2">
                            <span className="text-sm font-black line-clamp-2">{approval.title}</span>
                            <Pill size="sm" variant="outline">
                              {approval.type}
                            </Pill>
                          </div>
                          <div className="text-xs text-muted-foreground space-y-1 font-bold">
                            <p>From: {requester?.name}</p>
                            <p>To: {approver?.name}</p>
                          </div>
                          {column.status === "pending" && canApproveDecisions && (
                            <div className="flex gap-2 mt-3">
                              <Button
                                size="sm"
                                className="flex-1 h-7 bg-accent-green hover:bg-accent-green/90 font-bold"
                                onClick={() => handleApprovalAction(approval.id, "approved")}
                              >
                                Approve
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="flex-1 h-7 bg-transparent font-bold"
                                onClick={() => handleApprovalAction(approval.id, "rejected")}
                              >
                                Reject
                              </Button>
                            </div>
                          )}
                          {column.status === "pending" && !canApproveDecisions && (
                            <div className="mt-3 text-xs text-muted-foreground flex items-center gap-1 font-bold">
                              <Lock className="h-3 w-3" />
                              Awaiting approver action
                            </div>
                          )}
                        </SurfaceCard>
                      )
                    })}
                  </div>
                </div>
              )
            })}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  )
}
