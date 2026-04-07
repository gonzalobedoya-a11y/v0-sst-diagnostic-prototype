"use client"

import { useWizard } from "@/lib/wizard-context"
import { WizardNavigation } from "../wizard-navigation"
import { ContextualHelp } from "../contextual-help"
import { AlertTriangle, Check, X, Minus, ChevronDown, ChevronUp } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"
import { Button } from "@/components/ui/button"

export function StepRisks() {
  const { state, updateRiskActivity, setAllRiskActivitiesNo } = useWizard()
  const [error, setError] = useState<string | null>(null)
  const [expandedCards, setExpandedCards] = useState<Set<string>>(new Set())
  const [noneSelected, setNoneSelected] = useState(false)

  const toggleExpand = (id: string) => {
    setExpandedCards(prev => {
      const newSet = new Set(prev)
      if (newSet.has(id)) {
        newSet.delete(id)
      } else {
        newSet.add(id)
      }
      return newSet
    })
  }

  const handleNoneSelected = () => {
    setNoneSelected(true)
    setAllRiskActivitiesNo()
  }

  const handleActivityChange = (id: string, value: "si" | "no") => {
    setNoneSelected(false)
    updateRiskActivity(id, value)
  }

  const validate = () => {
    const allAnswered = state.riskActivities.every(a => a.value !== null)
    if (!allAnswered && !noneSelected) {
      setError("Responde todas las actividades de riesgo o selecciona 'Ninguna aplica'")
      return false
    }
    setError(null)
    return true
  }

  const activeRisksCount = state.riskActivities.filter(a => a.value === "si").length

  return (
    <div className="pb-24">
      <div className="mx-auto max-w-3xl px-6 py-8">
        {/* Step header */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-destructive/10 text-destructive shadow-sm">
              <AlertTriangle className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gold-dark uppercase tracking-widest mb-0.5">
                Paso 4 de 6
              </p>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary">
                Actividades de riesgo
              </h2>
            </div>
          </div>
          
          {state.guidedMode && (
            <p className="text-muted-foreground leading-relaxed text-base pl-16">
              Identifica qué actividades de riesgo específicas realiza la empresa. 
              Cada actividad marcada activará documentación y controles adicionales.
            </p>
          )}
        </div>

        {error && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-xl text-destructive text-sm font-medium">
            {error}
          </div>
        )}

        {/* Summary badge */}
        {activeRisksCount > 0 && (
          <div className="mb-6 inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-gold/15 text-primary text-sm font-semibold border border-gold/30">
            <AlertTriangle className="h-4 w-4 text-gold-dark" />
            {activeRisksCount} {activeRisksCount === 1 ? 'actividad de riesgo identificada' : 'actividades de riesgo identificadas'}
          </div>
        )}

        {/* Risk activities */}
        <div className="space-y-4 mb-8">
          {state.riskActivities.map((activity) => {
            const isExpanded = expandedCards.has(activity.id) || state.guidedMode
            
            return (
              <div
                key={activity.id}
                className={cn(
                  "rounded-2xl border-2 overflow-hidden transition-all",
                  activity.value === "si" 
                    ? "border-gold bg-gold/5 shadow-md ring-2 ring-gold/20" 
                    : activity.value === "no"
                    ? "border-border bg-card"
                    : "border-border bg-card"
                )}
              >
                {/* Card header */}
                <div className="p-5">
                  <div className="flex items-start justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-2 mb-2">
                        <h4 className="font-semibold text-foreground text-base">
                          {activity.name}
                        </h4>
                        {!state.guidedMode && (
                          <button
                            type="button"
                            onClick={() => toggleExpand(activity.id)}
                            className="text-muted-foreground hover:text-foreground transition-colors"
                          >
                            {isExpanded ? (
                              <ChevronUp className="h-4 w-4" />
                            ) : (
                              <ChevronDown className="h-4 w-4" />
                            )}
                          </button>
                        )}
                      </div>
                      
                      {isExpanded && (
                        <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                          {activity.description}
                        </p>
                      )}
                    </div>

                    {/* Selection buttons */}
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleActivityChange(activity.id, "si")}
                        className={cn(
                          "flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 text-sm font-semibold transition-all",
                          activity.value === "si"
                            ? "border-success bg-success text-success-foreground shadow-sm"
                            : "border-border bg-card text-muted-foreground hover:border-success/50 hover:bg-success/5"
                        )}
                      >
                        <Check className="h-4 w-4" />
                        <span className="hidden sm:inline">Sí utiliza</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleActivityChange(activity.id, "no")}
                        className={cn(
                          "flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 text-sm font-semibold transition-all",
                          activity.value === "no"
                            ? "border-muted-foreground bg-muted text-foreground"
                            : "border-border bg-card text-muted-foreground hover:border-muted-foreground/50 hover:bg-muted/50"
                        )}
                      >
                        <X className="h-4 w-4" />
                        <span className="hidden sm:inline">No utiliza</span>
                      </button>
                    </div>
                  </div>

                  {/* Expanded content */}
                  {isExpanded && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-4 pt-4 border-t border-border">
                      <div className="bg-blue-secondary/5 rounded-xl p-4">
                        <p className="text-xs font-semibold text-blue-secondary uppercase tracking-wide mb-1.5">
                          Ejemplo
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {activity.example}
                        </p>
                      </div>
                      <div className="bg-destructive/5 rounded-xl p-4">
                        <p className="text-xs font-semibold text-destructive uppercase tracking-wide mb-1.5">
                          Error común
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {activity.commonError}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        {/* None option */}
        <div className="mb-8">
          <Button
            type="button"
            variant={noneSelected ? "default" : "outline"}
            onClick={handleNoneSelected}
            className={cn(
              "w-full justify-center gap-2 py-6 rounded-xl text-base font-semibold",
              noneSelected && "bg-muted text-foreground border-2 border-muted-foreground"
            )}
          >
            <Minus className="h-5 w-5" />
            Ninguna de las anteriores aplica a esta empresa
          </Button>
        </div>

        <ContextualHelp type="observe">
          <p>
            Pregunta directamente al responsable de operaciones o realiza una visita 
            de reconocimiento para verificar qué actividades se realizan efectivamente.
          </p>
        </ContextualHelp>
      </div>

      <WizardNavigation onNext={validate} />
    </div>
  )
}
