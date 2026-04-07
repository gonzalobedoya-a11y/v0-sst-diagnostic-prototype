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
  tip: "bg-gold/10 border-gold/40",
  warning: "bg-destructive/10 border-destructive/40",
  observe: "bg-blue-secondary/10 border-blue-secondary/40"
}

const iconStyles = {
  tip: "bg-gold/20 text-gold-dark",
  warning: "bg-destructive/20 text-destructive",
  observe: "bg-blue-secondary/20 text-blue-secondary"
}

const labels = {
  tip: "Consejo",
  warning: "Error común",
  observe: "Qué observar"
}

const labelColors = {
  tip: "text-gold-dark",
  warning: "text-destructive",
  observe: "text-blue-secondary"
}

export function ContextualHelp({ type, children, className }: ContextualHelpProps) {
  const { state } = useWizard()
  
  if (!state.guidedMode) return null

  const Icon = icons[type]

  return (
    <div
      className={cn(
        "flex items-start gap-4 rounded-2xl border-2 p-5 text-sm",
        styles[type],
        className
      )}
    >
      <div className={cn("flex h-10 w-10 items-center justify-center rounded-xl shrink-0", iconStyles[type])}>
        <Icon className="h-5 w-5" />
      </div>
      <div>
        <p className={cn("font-semibold mb-1.5 text-base", labelColors[type])}>{labels[type]}</p>
        <div className="text-muted-foreground leading-relaxed">{children}</div>
      </div>
    </div>
  )
}
