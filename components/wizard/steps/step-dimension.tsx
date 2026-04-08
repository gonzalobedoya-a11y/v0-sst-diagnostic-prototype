"use client"

import { useWizard } from "@/lib/wizard-context"
import { WizardNavigation } from "../wizard-navigation"
import { ContextualHelp } from "../contextual-help"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Users, Check } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

const umbrales = [
  {
    id: "menos20",
    range: "1 - 19",
    label: "Menos de 20 trabajadores",
    requirements: [
      { name: "Supervisor SST", required: true },
      { name: "Comite SST", required: false },
      { name: "RISST", required: false },
      { name: "Auditoria obligatoria", required: false },
      { name: "Medico ocupacional", required: false }
    ]
  },
  {
    id: "20mas",
    range: "20 - 49",
    label: "20 a 49 trabajadores",
    requirements: [
      { name: "Supervisor SST", required: false },
      { name: "Comite SST", required: true },
      { name: "RISST", required: true },
      { name: "Auditoria obligatoria", required: false },
      { name: "Medico ocupacional", required: false }
    ]
  },
  {
    id: "50mas",
    range: "50 - 99",
    label: "50 a 99 trabajadores",
    requirements: [
      { name: "Supervisor SST", required: false },
      { name: "Comite SST", required: true },
      { name: "RISST", required: true },
      { name: "Auditoria obligatoria", required: false },
      { name: "Medico ocupacional", required: true }
    ]
  },
  {
    id: "100mas",
    range: "100+",
    label: "100 o mas trabajadores",
    requirements: [
      { name: "Supervisor SST", required: false },
      { name: "Comite SST", required: true },
      { name: "RISST", required: true },
      { name: "Auditoria obligatoria", required: true },
      { name: "Medico ocupacional", required: true }
    ]
  }
]

export function StepDimension() {
  const { state, updateDimension } = useWizard()
  const [error, setError] = useState<string | null>(null)
  const [inputValue, setInputValue] = useState(state.dimension.trabajadores > 0 ? state.dimension.trabajadores.toString() : "")

  // Calculate umbral from input value locally
  const getUmbralFromValue = (value: string): "menos20" | "20mas" | "50mas" | "100mas" | "" => {
    const num = parseInt(value)
    if (isNaN(num) || num < 1) return ""
    if (num < 20) return "menos20"
    if (num < 50) return "20mas"
    if (num < 100) return "50mas"
    return "100mas"
  }

  const currentUmbral = getUmbralFromValue(inputValue)

  const handleInputChange = (value: string) => {
    setInputValue(value)
    if (error) setError(null)
  }

  const validate = () => {
    const num = parseInt(inputValue)
    if (isNaN(num) || num < 1) {
      setError("Ingresa el numero de trabajadores")
      return false
    }
    
    // Only update context when validating to continue
    const umbral = getUmbralFromValue(inputValue)
    updateDimension({ trabajadores: num, umbral })
    
    setError(null)
    return true
  }

  const selectedUmbral = umbrales.find(u => u.id === currentUmbral)

  return (
    <div className="pb-24">
      <div className="mx-auto max-w-3xl px-6 py-8">
        {/* Step header */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-secondary/10 text-blue-secondary shadow-sm">
              <Users className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gold-dark uppercase tracking-widest mb-0.5">
                Paso 2 de 6
              </p>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary">
                Dimension de la empresa
              </h2>
            </div>
          </div>
          
          {state.guidedMode && (
            <p className="text-muted-foreground leading-relaxed text-base pl-16">
              El numero de trabajadores determina que estructura organizacional de SST 
              es obligatoria. Ingresa el total de trabajadores en planilla.
            </p>
          )}
        </div>

        {/* Input */}
        <div className="bg-card rounded-2xl border border-border p-8 shadow-sm mb-8">
          <div className="space-y-2.5 max-w-sm">
            <Label htmlFor="trabajadores" className="text-sm font-semibold text-foreground">
              Numero total de trabajadores <span className="text-destructive">*</span>
            </Label>
            <Input
              id="trabajadores"
              type="number"
              min="1"
              value={inputValue}
              onChange={(e) => handleInputChange(e.target.value)}
              placeholder="Ej: 45"
              className={cn("h-14 text-xl font-semibold focus-visible:ring-gold", error ? "border-destructive" : "")}
            />
            {error && (
              <p className="text-sm text-destructive font-medium">{error}</p>
            )}
          </div>
        </div>

        {/* Umbrales visualization */}
        <div className="mb-8">
          <h3 className="font-semibold text-foreground mb-5 flex items-center gap-2">
            <span className="h-1 w-6 bg-gold rounded-full" />
            Umbrales legales segun numero de trabajadores
          </h3>
          
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {umbrales.map((umbral) => {
              const isSelected = currentUmbral === umbral.id
              
              return (
                <div
                  key={umbral.id}
                  className={cn(
                    "rounded-2xl border-2 p-6 transition-all",
                    isSelected 
                      ? "border-gold bg-gold/5 shadow-md ring-2 ring-gold/20" 
                      : "border-border bg-card"
                  )}
                >
                  <div className="flex items-center justify-between mb-4">
                    <div>
                      <p className={cn(
                        "font-mono text-3xl font-bold",
                        isSelected ? "text-primary" : "text-foreground"
                      )}>
                        {umbral.range}
                      </p>
                      <p className="text-sm text-muted-foreground">{umbral.label}</p>
                    </div>
                    {isSelected && (
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold text-primary shadow-sm">
                        <Check className="h-5 w-5" />
                      </div>
                    )}
                  </div>

                  <div className="space-y-2.5">
                    {umbral.requirements.map((req, idx) => (
                      <div key={idx} className="flex items-center gap-2.5 text-sm">
                        <div
                          className={cn(
                            "h-2.5 w-2.5 rounded-full",
                            req.required ? "bg-success" : "bg-border"
                          )}
                        />
                        <span className={cn(
                          req.required ? "text-foreground font-medium" : "text-muted-foreground"
                        )}>
                          {req.name}
                        </span>
                        {req.required && (
                          <span className="text-xs text-success font-semibold bg-success/10 px-1.5 py-0.5 rounded">Obligatorio</span>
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
            <p className="font-semibold text-foreground mb-2">
              Con {inputValue} trabajadores, la empresa:
            </p>
            <ul className="space-y-1.5">
              {selectedUmbral.requirements
                .filter(r => r.required)
                .map((req, idx) => (
                  <li key={idx} className="flex items-center gap-2">
                    <span className="text-success">•</span>
                    Debe contar con {req.name}
                  </li>
                ))}
            </ul>
          </ContextualHelp>
        )}

        <ContextualHelp type="warning" className="mt-5">
          <p>
            Considera a todos los trabajadores en planilla, incluyendo personal a tiempo parcial. 
            No incluyas practicantes ni personal tercerizado, pero si personal destacado.
          </p>
        </ContextualHelp>
      </div>

      <WizardNavigation onNext={validate} />
    </div>
  )
}
