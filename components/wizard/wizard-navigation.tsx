"use client"

import { useWizard } from "@/lib/wizard-context"
import { Button } from "@/components/ui/button"
import { ArrowLeft, ArrowRight, RotateCcw } from "lucide-react"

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
    <div className="fixed bottom-0 left-0 right-0 border-t border-border bg-card z-10">
      <div className="mx-auto max-w-6xl px-6 py-4">
        <div className="flex items-center justify-between">
          <div>
            {showBack && state.currentStep > 1 && (
              <Button
                type="button"
                variant="outline"
                onClick={prevStep}
                className="gap-2"
              >
                <ArrowLeft className="h-4 w-4" />
                Atrás
              </Button>
            )}
            {showReset && (
              <Button
                type="button"
                variant="outline"
                onClick={resetWizard}
                className="gap-2"
              >
                <RotateCcw className="h-4 w-4" />
                Nuevo diagnóstico
              </Button>
            )}
          </div>
          
          {!showReset && (
            <Button
              type="button"
              onClick={handleNext}
              className="gap-2 bg-primary hover:bg-primary/90 text-primary-foreground"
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
