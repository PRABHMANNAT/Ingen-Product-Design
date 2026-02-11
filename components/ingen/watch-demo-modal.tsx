"use client"

import { Play } from "lucide-react"
import Image from "next/image"
import {
    Dialog,
    DialogContent,
    DialogTrigger,
} from "@/components/ui/dialog"

interface WatchDemoModalProps {
    children: React.ReactNode
}

export function WatchDemoModal({ children }: WatchDemoModalProps) {
    return (
        <Dialog>
            <DialogTrigger asChild>
                {children}
            </DialogTrigger>
            <DialogContent className="sm:max-w-[800px] border-white/10 bg-zinc-950 p-0 overflow-hidden">
                <div className="aspect-video bg-black flex items-center justify-center relative">
                    {/* Fallback layout for demo video */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-20">
                        <Image
                            src="/ingen-logo-v2.jpg"
                            width={100}
                            height={100}
                            alt="Background"
                            className="grayscale blur-xl"
                        />
                    </div>
                    <div className="text-center z-10 space-y-4">
                        <div className="h-16 w-16 bg-white/10 rounded-full flex items-center justify-center mx-auto ring-1 ring-white/20">
                            <Play className="h-6 w-6 text-white ml-1" />
                        </div>
                        <p className="text-muted-foreground text-sm font-medium">Interactive Demo Walkthrough</p>
                    </div>
                </div>
            </DialogContent>
        </Dialog>
    )
}
