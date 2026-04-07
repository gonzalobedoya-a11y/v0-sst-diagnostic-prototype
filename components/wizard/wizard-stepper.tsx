"use client"

import { useWizard } from "@/lib/wizard-context"
import { Check } from "lucide-react"
import { cn } from "@/lib/utils"

const steps = [
  { id: 1, name: "Identificación", shortName: "Empresa" },
  { id: 2, name: "Dimensión", shortName: "Tamaño" },
  { id: 3, name: "Sector", shortName: "Actividad" },
  { id: 4, name: "Riesgos", shortName: "Riesgos" },
  { id: 5, name: "Estado actual", shortName: "Estado" },
  { id: 6, name: "Diagnóstico", shortName: "Resultado" }
]

export function WizardStepper() {
  const { state } = useWizard()
  const currentStep = state.currentStep

  if (currentStep === 0) return null

  return (
    <div className="border-b border-border bg-gradient-to-b from-card to-muted/30">
      <div className="mx-auto max-w-6xl px-6 py-6">
        <nav aria-label="Progreso del diagnóstico">
          <ol className="flex items-center justify-between">
            {steps.map((step, index) => {
              const stepNumber = index + 1
              const isCompleted = currentStep > stepNumber
              const isCurrent = currentStep === stepNumber

              return (
                <li key={step.id} className="flex items-center flex-1">
                  <div className="flex flex-col items-center gap-2.5 flex-1">
                    <div
                      className={cn(
                        "flex h-11 w-11 items-center justify-center rounded-full border-2 text-sm font-semibold shadow-sm transition-all",
                        isCompleted && "border-success bg-success text-success-foreground",
                        isCurrent && "border-gold bg-gold text-primary ring-4 ring-gold/20",
                        !isCompleted && !isCurrent && "border-border bg-card text-muted-foreground"
                      )}
                    >
                      {isCompleted ? (
                        <Check className="h-5 w-5" />
                      ) : (
                        <span>{stepNumber}</span>
                      )}
                    </div>
                    <div className="text-center">
                      <p
                        className={cn(
                          "text-sm font-medium hidden sm:block transition-colors",
                          isCurrent ? "text-primary" : isCompleted ? "text-success" : "text-muted-foreground"
                        )}
                      >
                        {step.name}
                      </p>
                      <p
                        className={cn(
                          "text-xs sm:hidden transition-colors",
                          isCurrent ? "text-primary font-medium" : isCompleted ? "text-success" : "text-muted-foreground"
                        )}
                      >
                        {step.shortName}
                      </p>
                    </div>
                  </div>
                  {index < steps.length - 1 && (
                    <div
                      className={cn(
                        "h-0.5 flex-1 mx-3 rounded-full transition-colors",
                        currentStep > stepNumber ? "bg-success" : "bg-border"
                      )}
                    />
                  )}
                </li>
              )
            })}
          </ol>
        </nav>
      </div>
    </div>
  )
}
