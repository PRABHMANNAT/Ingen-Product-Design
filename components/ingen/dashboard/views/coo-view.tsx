
"use client"

import { 
  Briefcase, Users, Code2, Megaphone, Scale, 
  DollarSign, RefreshCw, AlertCircle, CheckCircle, 
  ArrowRight
} from "lucide-react"
import { cn } from "@/lib/utils"

const DEPARTMENTS = [
  { id: "product", label: "Product", icon: Code2, status: "Sprint Blocked", color: "text-red-400", meta: "v2.1 Release Risk" },
  { id: "sales", label: "Sales", icon: Briefcase, status: "On Track", color: "text-emerald-400", meta: "$1.2M Pipeline" },
  { id: "marketing", label: "Marketing", icon: Megaphone, status: "Active", color: "text-blue-400", meta: "Q3 Campaign Live" },
  { id: "hr", label: "People", icon: Users, status: "Hiring (4)", color: "text-purple-400", meta: "Head of Eng Open" },
  { id: "legal", label: "Legal", icon: Scale, status: "Reviewing", color: "text-yellow-400", meta: "Term Sheet B" },
  { id: "finance", label: "Finance", icon: DollarSign, status: "Stable", color: "text-gray-400", meta: "13mo Runway" },
]

export function COOView() {
  return (
    <div className="space-y-8 animate-in fade-in duration-500">
       <div className="flex items-center justify-between">
          <h2 className="text-xl font-bold text-white">Department Sync Hub</h2>
          <button className="flex items-center gap-2 text-xs font-bold bg-white/5 border border-white/10 px-4 py-2 rounded-lg hover:bg-white/10 transition-colors">
             <RefreshCw className="h-3 w-3" /> Reconnect All
          </button>
       </div>

       <div className="grid md:grid-cols-3 gap-6">
          {DEPARTMENTS.map((dept) => (
             <div key={dept.id} className="bg-zinc-900/50 border border-white/5 p-6 rounded-2xl group hover:border-white/10 transition-colors relative overflow-hidden">
                <div className="flex items-start justify-between mb-8">
                   <div className={cn("p-3 rounded-xl bg-black/40 border border-white/5", dept.color)}>
                      <dept.icon className="h-6 w-6" />
                   </div>
                   <div className={cn("text-xs font-mono font-bold px-2 py-1 rounded bg-black/40", dept.color)}>
                      {dept.status}
                   </div>
                </div>

                <div className="space-y-1">
                   <h3 className="text-lg font-bold text-white">{dept.label}</h3>
                   <p className="text-sm text-gray-500">{dept.meta}</p>
                </div>

                <div className="mt-8 pt-6 border-t border-white/5 flex items-center justify-between">
                   <div className="flex -space-x-2">
                      {[1,2,3].map(i => (
                         <div key={i} className="h-6 w-6 rounded-full bg-zinc-800 border border-black" />
                      ))}
                   </div>
                   <button className="text-xs font-bold text-gray-400 group-hover:text-white flex items-center gap-1 transition-colors">
                      Inspect <ArrowRight className="h-3 w-3" />
                   </button>
                </div>
             </div>
          ))}
       </div>
    </div>
  )
}
