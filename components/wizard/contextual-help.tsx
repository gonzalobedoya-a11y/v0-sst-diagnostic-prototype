"use client"

import { useWizard } from "@/lib/wizard-context"
import { Lightbulb, AlertTriangle, Eye } from "lucide-react"
import { cn } from "@/lib/utils"

interface ContextualHelpProps {
  type: "tip" | "warning" | "observe"
  children: React.ReactNode
  className?: string
}

const icons = {
  tip: Lightbulb,
  warning: AlertTriangle,
  observe: Eye
}

const styles = {
  tip: "bg-accent/10 border-accent/30 text-accent-foreground",
  warning: "bg-destructive/10 border-destructive/30 text-destructive",
  observe: "bg-secondary/10 border-secondary/30 text-secondary"
}

const labels = {
  tip: "Consejo",
  warning: "Error común",
  observe: "Qué observar"
}

export function ContextualHelp({ type, children, className }: ContextualHelpProps) {
  const { state } = useWizard()
  
  if (!state.guidedMode) return null

  const Icon = icons[type]

  return (
    <div
      className={cn(
        "flex items-start gap-3 rounded-lg border p-4 text-sm",
        styles[type],
        className
      )}
    >
      <Icon className="h-5 w-5 shrink-0 mt-0.5" />
      <div>
        <p className="font-medium mb-1">{labels[type]}</p>
        <div className="text-muted-foreground">{children}</div>
      </div>
    </div>
  )
}
