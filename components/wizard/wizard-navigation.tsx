"use client"

import { useWizard } from "@/lib/wizard-context"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, RotateCcw, Download } from "lucide-react"

interface WizardNavigationProps {
  onNext?: () => boolean
  nextLabel?: string
  showBack?: boolean
  showReset?: boolean
}

export function WizardNavigation({ 
  onNext, 
  nextLabel = "Continuar",
  showBack = true,
  showReset = false
}: WizardNavigationProps) {
  const { state, nextStep, prevStep, resetWizard } = useWizard()

  const handleNext = () => {
    if (onNext) {
      const canProceed = onNext()
      if (canProceed) {
        nextStep()
      }
    } else {
      nextStep()
    }
  }

  return (
    <div className="sticky bottom-0 left-0 right-0 border-t border-border bg-card/95 backdrop-blur-sm z-10 shadow-[0_-4px_20px_rgba(0,0,0,0.05)]">
      <div className="mx-auto max-w-6xl px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            {showBack && state.currentStep > 1 && (
              <Button
                type="button"
                variant="outline"
                onClick={prevStep}
                className="gap-2 border-border hover:bg-muted hover:border-muted-foreground/30"
              >
                <ArrowLeft className="h-4 w-4" />
                <span className="hidden sm:inline">Atrás</span>
              </Button>
            )}
            {showReset && (
              <>
                <Button
                  type="button"
                  variant="outline"
                  onClick={resetWizard}
                  className="gap-2 border-border hover:bg-muted hover:border-muted-foreground/30"
                >
                  <RotateCcw className="h-4 w-4" />
                  <span className="hidden sm:inline">Nuevo diagnóstico</span>
                </Button>
                <Button
                  type="button"
                  variant="default"
                  className="gap-2 bg-gold hover:bg-gold-dark text-primary font-semibold"
                >
                  <Download className="h-4 w-4" />
                  <span className="hidden sm:inline">Descargar reporte</span>
                </Button>
              </>
            )}
          </div>
          
          {!showReset && (
            <Button
              type="button"
              onClick={handleNext}
              className="gap-2 bg-primary hover:bg-blue-secondary text-primary-foreground font-semibold shadow-md hover:shadow-lg transition-all"
            >
              {nextLabel}
              <ArrowRight className="h-4 w-4" />
            </Button>
          )}
        </div>
      </div>
    </div>
  )
}
