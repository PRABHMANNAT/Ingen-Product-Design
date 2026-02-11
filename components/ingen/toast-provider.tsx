"use client"

import { Toaster as SonnerToaster } from "sonner"

export function ToastProvider() {
  return (
    <SonnerToaster
      theme="dark"
      position="bottom-right"
      toastOptions={{
        classNames: {
          toast: "bg-surface border-border/50 text-foreground",
          title: "text-foreground font-medium",
          description: "text-muted-foreground",
          success: "border-accent-green/30",
          error: "border-accent-red/30",
        },
      }}
    />
  )
}
