"use client"

import { useWizard } from "@/lib/wizard-context"
import { WizardNavigation } from "../wizard-navigation"
import { ContextualHelp } from "../contextual-help"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Users, Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState, useEffect } from "react"

const umbrales = [
  {
    id: "menos20",
    range: "1 - 19",
    label: "Menos de 20 trabajadores",
    requirements: [
      { name: "Supervisor SST", required: true },
      { name: "Comité SST", required: false },
      { name: "RISST", required: false },
      { name: "Auditoría obligatoria", required: false },
      { name: "Médico ocupacional", required: false }
    ]
  },
  {
    id: "20mas",
    range: "20 - 49",
    label: "20 a 49 trabajadores",
    requirements: [
      { name: "Supervisor SST", required: false },
      { name: "Comité SST", required: true },
      { name: "RISST", required: true },
      { name: "Auditoría obligatoria", required: false },
      { name: "Médico ocupacional", required: false }
    ]
  },
  {
    id: "50mas",
    range: "50 - 99",
    label: "50 a 99 trabajadores",
    requirements: [
      { name: "Supervisor SST", required: false },
      { name: "Comité SST", required: true },
      { name: "RISST", required: true },
      { name: "Auditoría obligatoria", required: false },
      { name: "Médico ocupacional", required: true }
    ]
  },
  {
    id: "100mas",
    range: "100+",
    label: "100 o más trabajadores",
    requirements: [
      { name: "Supervisor SST", required: false },
      { name: "Comité SST", required: true },
      { name: "RISST", required: true },
      { name: "Auditoría obligatoria", required: true },
      { name: "Médico ocupacional", required: true }
    ]
  }
]

export function StepDimension() {
  const { state, updateDimension } = useWizard()
  const [error, setError] = useState<string | null>(null)
  const [inputValue, setInputValue] = useState(state.dimension.numeroTrabajadores?.toString() || "")

  useEffect(() => {
    const num = parseInt(inputValue)
    if (!isNaN(num) && num > 0) {
      let umbral: "menos20" | "20mas" | "50mas" | "100mas"
      if (num < 20) umbral = "menos20"
      else if (num < 50) umbral = "20mas"
      else if (num < 100) umbral = "50mas"
      else umbral = "100mas"
      
      updateDimension({ numeroTrabajadores: num, umbral })
    } else {
      updateDimension({ numeroTrabajadores: null, umbral: null })
    }
  }, [inputValue, updateDimension])

  const validate = () => {
    if (!state.dimension.numeroTrabajadores || state.dimension.numeroTrabajadores < 1) {
      setError("Ingresa el número de trabajadores")
      return false
    }
    setError(null)
    return true
  }

  const selectedUmbral = umbrales.find(u => u.id === state.dimension.umbral)

  return (
    <div className="pb-24">
      <div className="mx-auto max-w-3xl px-6 py-8">
        {/* Step header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
              <Users className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                Paso 2 de 6
              </p>
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                Dimensión de la empresa
              </h2>
            </div>
          </div>
          
          {state.guidedMode && (
            <p className="text-muted-foreground leading-relaxed">
              El número de trabajadores determina qué estructura organizacional de SST 
              es obligatoria. Ingresa el total de trabajadores en planilla.
            </p>
          )}
        </div>

        {/* Input */}
        <div className="space-y-2 mb-8">
          <Label htmlFor="trabajadores" className="text-sm font-medium">
            Número total de trabajadores <span className="text-destructive">*</span>
          </Label>
          <Input
            id="trabajadores"
            type="number"
            min="1"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Ej: 45"
            className={cn("max-w-xs text-lg", error ? "border-destructive" : "")}
          />
          {error && (
            <p className="text-sm text-destructive">{error}</p>
          )}
        </div>

        {/* Umbrales visualization */}
        <div className="mb-8">
          <h3 className="font-medium text-foreground mb-4">
            Umbrales legales según número de trabajadores
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {umbrales.map((umbral) => {
              const isSelected = state.dimension.umbral === umbral.id
              
              return (
                <div
                  key={umbral.id}
                  className={cn(
                    "rounded-xl border-2 p-5 transition-all",
                    isSelected 
                      ? "border-accent bg-accent/5 shadow-sm" 
                      : "border-border bg-card"
                  )}
                >
                  <div className="flex items-center justify-between mb-3">
                    <div>
                      <p className={cn(
                        "font-mono text-2xl font-bold",
                        isSelected ? "text-accent-foreground" : "text-foreground"
                      )}>
                        {umbral.range}
                      </p>
                      <p className="text-sm text-muted-foreground">{umbral.label}</p>
                    </div>
                    {isSelected && (
                      <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent text-accent-foreground">
                        <Check className="h-5 w-5" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-2">
                    {umbral.requirements.map((req, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-sm">
                        <div
                          className={cn(
                            "h-2 w-2 rounded-full",
                            req.required ? "bg-success" : "bg-border"
                          )}
                        />
                        <span className={cn(
                          req.required ? "text-foreground" : "text-muted-foreground"
                        )}>
                          {req.name}
                        </span>
                        {req.required && (
                          <span className="text-xs text-success font-medium">Obligatorio</span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              )
            })}
          </div>
        </div>

        {/* Selected umbral details */}
        {selectedUmbral && state.guidedMode && (
          <ContextualHelp type="observe">
            <p className="font-medium text-foreground mb-2">
              Con {state.dimension.numeroTrabajadores} trabajadores, la empresa:
            </p>
            <ul className="space-y-1">
              {selectedUmbral.requirements
                .filter(r => r.required)
                .map((req, idx) => (
                  <li key={idx}>• Debe contar con {req.name}</li>
                ))}
            </ul>
          </ContextualHelp>
        )}

        <ContextualHelp type="warning" className="mt-4">
          <p>
            Considera a todos los trabajadores en planilla, incluyendo personal a tiempo parcial. 
            No incluyas practicantes ni personal tercerizado, pero sí personal destacado.
          </p>
        </ContextualHelp>
      </div>

      <WizardNavigation onNext={validate} />
    </div>
  )
}
