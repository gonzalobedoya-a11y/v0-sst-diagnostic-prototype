"use client"

import { useWizard } from "@/lib/wizard-context"
import { Shield } from "lucide-react"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"

export function WizardHeader() {
  const { state, setGuidedMode } = useWizard()

  return (
    <header className="border-b border-border bg-card">
      <div className="mx-auto max-w-6xl px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary">
              <Shield className="h-6 w-6 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-lg font-semibold text-primary">
                Safety Support
              </span>
              <span className="text-xs text-muted-foreground tracking-wide uppercase">
                Implementación SST
              </span>
            </div>
          </div>

          {/* Guided mode toggle */}
          {state.currentStep > 0 && state.currentStep < 6 && (
            <div className="flex items-center gap-3 bg-muted px-4 py-2 rounded-lg">
              <Label 
                htmlFor="guided-mode" 
                className="text-sm text-muted-foreground cursor-pointer"
              >
                Asistencia guiada
              </Label>
              <Switch 
                id="guided-mode" 
                checked={state.guidedMode}
                onCheckedChange={setGuidedMode}
                className="data-[state=checked]:bg-accent"
              />
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
