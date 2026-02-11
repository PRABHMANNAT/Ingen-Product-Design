"use client"

import { SuitePageLayout } from "@/components/ingen/suite-page-layout"
import { Button } from "@/components/ui/button"
import { Sparkles, Bot, Send, FileText } from "lucide-react"
import { Input } from "@/components/ui/input"
import { ScrollArea } from "@/components/ui/scroll-area"

export default function RoleBuilderPage() {
  return (
    <SuitePageLayout
      title="Role Builder"
      subtitle="HR SUITE"
      suite="hr"
      actions={
        <Button variant="outline" className="border-orange-500/20 text-orange-500 hover:bg-orange-500/10">
          <FileText className="h-4 w-4 mr-2" />
          Templates
        </Button>
      }
    >
      <div className="grid grid-cols-12 gap-6 h-[calc(100vh-12rem)]">
        {/* Chat Interface */}
        <div className="col-span-5 flex flex-col rounded-xl bg-white/5 border border-white/10 overflow-hidden">
          <div className="p-4 border-b border-white/10 bg-white/5 flex items-center gap-3">
            <div className="h-8 w-8 rounded-lg bg-orange-500/20 flex items-center justify-center">
              <Bot className="h-5 w-5 text-orange-400" />
            </div>
            <div>
              <h3 className="font-bold text-sm">Role Architect AI</h3>
              <p className="text-[10px] text-muted-foreground">Describe your ideal candidate</p>
            </div>
          </div>

          <ScrollArea className="flex-1 p-4">
            <div className="space-y-4">
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-orange-500/20 flex-shrink-0 flex items-center justify-center">
                  <Bot className="h-4 w-4 text-orange-400" />
                </div>
                <div className="bg-white/10 rounded-2xl rounded-tl-none p-3 text-sm text-balance">
                  Hi! I can help you draft a high-converting Job Description. What role are we hiring for today?
                </div>
              </div>
              <div className="flex gap-3 flex-row-reverse">
                <div className="h-8 w-8 rounded-full bg-white/10 flex-shrink-0 flex items-center justify-center">
                  <span className="text-xs font-bold">ME</span>
                </div>
                <div className="bg-orange-500/20 text-orange-100 rounded-2xl rounded-tr-none p-3 text-sm text-balance">
                  We need a Senior Product Designer who knows how to design for AI interfaces.
                </div>
              </div>
              <div className="flex gap-3">
                <div className="h-8 w-8 rounded-full bg-orange-500/20 flex-shrink-0 flex items-center justify-center">
                  <Bot className="h-4 w-4 text-orange-400" />
                </div>
                <div className="bg-white/10 rounded-2xl rounded-tl-none p-3 text-sm text-balance space-y-2">
                  <p>Got it. A Senior Product Designer for AI.</p>
                  <ul className="list-disc list-inside text-muted-foreground">
                    <li>Emphasis on generative UI patterns?</li>
                    <li>Is coding ability (React/Tailwind) required?</li>
                  </ul>
                </div>
              </div>
            </div>
          </ScrollArea>

          <div className="p-4 border-t border-white/10 bg-white/5">
            <div className="relative">
              <Input
                placeholder="Type your requirements..."
                className="bg-black/20 border-white/10 pr-12 focus-visible:ring-orange-500/50"
              />
              <Button size="icon" className="absolute right-1 top-1 h-8 w-8 bg-orange-500 hover:bg-orange-600 text-white">
                <Send className="h-4 w-4" />
              </Button>
            </div>
          </div>
        </div>

        {/* Preview Panel */}
        <div className="col-span-7 flex flex-col rounded-xl bg-white/5 border border-white/10 overflow-hidden relative group">
          <div className="absolute top-4 right-4 z-10 opacity-0 group-hover:opacity-100 transition-opacity">
            <Button size="sm" className="bg-orange-500 text-white shadow-lg">
              Export to PDF
            </Button>
          </div>

          <div className="flex-1 p-8 bg-white text-black font-sans overflow-auto mx-auto w-full max-w-2xl shadow-2xl my-4 rounded-sm">
            <div className="space-y-6">
              <div className="flex justify-between items-start border-b border-gray-200 pb-6">
                <div>
                  <h1 className="text-3xl font-black tracking-tighter text-gray-900">Senior Product Designer</h1>
                  <p className="text-gray-500 font-medium">Product • San Francisco • Full-time</p>
                </div>
                <div className="h-12 w-12 bg-black rounded-lg" />
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-gray-900">About the Role</h3>
                <p className="text-gray-600 leading-relaxed text-sm">
                  We are looking for a visionary Senior Product Designer to lead the user experience for our core AI products. You will define how humans interact with autonomous agents...
                </p>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-gray-900">Responsibilities</h3>
                <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                  <li>Design end-to-end flows for generative AI features.</li>
                  <li>Collaborate with engineers to prototype novel interactions.</li>
                  <li>Maintain and evolve the 'Cosmos' Design System.</li>
                </ul>
              </div>

              <div className="space-y-2">
                <h3 className="text-lg font-bold text-gray-900">Requirements</h3>
                <ul className="list-disc list-inside text-gray-600 text-sm space-y-1">
                  <li>5+ years of experience in product design.</li>
                  <li>Portfolio demonstrating complex system design.</li>
                  <li>Experience with LLM-based interfaces is a plus.</li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </div>
    </SuitePageLayout>
  )
}