"use client"

import { useWizard } from "@/lib/wizard-context"
import { Switch } from "@/components/ui/switch"
import { Label } from "@/components/ui/label"
import Image from "next/image"

export function WizardHeader() {
  const { state, setGuidedMode } = useWizard()

  return (
    <header className="border-b border-border bg-card shadow-sm">
      <div className="mx-auto max-w-6xl px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-4">
            <Image
              src="/logo-safety-horizontal.jpeg"
              alt="Safety Support"
              width={180}
              height={48}
              className="h-11 w-auto object-contain"
              priority
            />
            <div className="hidden sm:block h-8 w-px bg-border" />
            <span className="hidden sm:block text-xs font-medium text-gold-dark tracking-widest uppercase">
              Implementación SST
            </span>
          </div>

          {/* Guided mode toggle */}
          {state.currentStep > 0 && state.currentStep < 6 && (
            <div className="flex items-center gap-3 bg-muted/70 px-4 py-2.5 rounded-lg border border-border">
              <Label 
                htmlFor="guided-mode" 
                className="text-sm font-medium text-muted-foreground cursor-pointer"
              >
                Asistencia guiada
              </Label>
              <Switch 
                id="guided-mode" 
                checked={state.guidedMode}
                onCheckedChange={setGuidedMode}
                className="data-[state=checked]:bg-gold"
              />
            </div>
          )}
        </div>
      </div>
    </header>
  )
}
