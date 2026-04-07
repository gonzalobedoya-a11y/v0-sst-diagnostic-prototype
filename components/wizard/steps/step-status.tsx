"use client"

import { useWizard } from "@/lib/wizard-context"
import { WizardNavigation } from "../wizard-navigation"
import { ContextualHelp } from "../contextual-help"
import { ClipboardCheck, Check, X, FileText, Users, FileSearch, Stethoscope } from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

interface StatusItem {
  id: keyof typeof statusItems
  name: string
  description: string
  howToVerify: string
  commonError: string
  icon: React.ElementType
}

const statusItems: Record<string, StatusItem> = {
  risst: {
    id: "risst",
    name: "Reglamento Interno de SST (RISST)",
    description: "Documento que establece las normas y procedimientos de seguridad que deben cumplir todos los trabajadores de la empresa.",
    howToVerify: "Solicita una copia del RISST vigente. Debe estar aprobado por el Comité/Supervisor SST y entregado a cada trabajador con cargo firmado.",
    commonError: "Confundir el RISST con el Reglamento Interno de Trabajo (RIT). El RISST es específico de seguridad y salud.",
    icon: FileText
  },
  comiteOSupervisor: {
    id: "comiteOSupervisor",
    name: "Comité o Supervisor de SST",
    description: "Órgano de vigilancia del sistema de gestión de SST. Puede ser un Comité (20+ trabajadores) o un Supervisor (menos de 20).",
    howToVerify: "Solicita el acta de instalación del Comité o el acta de designación del Supervisor. Verifica que esté vigente (máximo 2 años).",
    commonError: "Asumir que el comité está vigente sin verificar las fechas. La gestión del comité dura máximo 2 años.",
    icon: Users
  },
  iperc: {
    id: "iperc",
    name: "IPERC (Matriz de riesgos)",
    description: "Identificación de Peligros, Evaluación de Riesgos y determinación de Controles. Es la base del sistema de gestión de SST.",
    howToVerify: "Solicita la matriz IPERC actualizada. Debe incluir todos los puestos de trabajo y estar firmada por el responsable de SST.",
    commonError: "Tener un IPERC genérico o desactualizado que no refleja los riesgos reales de la operación actual.",
    icon: FileSearch
  },
  examenesMedicos: {
    id: "examenesMedicos",
    name: "Exámenes médicos ocupacionales",
    description: "Evaluaciones médicas periódicas para detectar efectos del trabajo en la salud de los trabajadores.",
    howToVerify: "Solicita el programa de exámenes médicos y los certificados de aptitud de los trabajadores. Verifica que sean recientes.",
    commonError: "Solo realizar exámenes de ingreso y omitir los periódicos y de retiro que también son obligatorios.",
    icon: Stethoscope
  }
}

export function StepStatus() {
  const { state, updateExistingImplementation, generateDiagnostic } = useWizard()
  const [error, setError] = useState<string | null>(null)

  const items = Object.values(statusItems)
  const implementation = state.existingImplementation

  const handleChange = (id: string, value: "si" | "no") => {
    updateExistingImplementation({ [id]: value })
  }

  const validate = () => {
    const allAnswered = items.every(item => implementation[item.id as keyof typeof implementation] !== null)
    if (!allAnswered) {
      setError("Responde todas las preguntas sobre el estado actual")
      return false
    }
    setError(null)
    generateDiagnostic()
    return true
  }

  const answeredCount = items.filter(item => implementation[item.id as keyof typeof implementation] !== null).length

  return (
    <div className="pb-24">
      <div className="mx-auto max-w-3xl px-6 py-8">
        {/* Step header */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-secondary/10 text-blue-secondary shadow-sm">
              <ClipboardCheck className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gold-dark uppercase tracking-widest mb-0.5">
                Paso 5 de 6
              </p>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary">
                Estado actual de implementación
              </h2>
            </div>
          </div>
          
          {state.guidedMode && (
            <p className="text-muted-foreground leading-relaxed text-base pl-16">
              Indica qué elementos del SGSST ya tiene implementados la empresa. 
              Esto nos permite identificar brechas y priorizar la implementación.
            </p>
          )}
        </div>

        {/* Progress indicator */}
        <div className="mb-8 bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-3 text-sm">
            <span className="font-semibold text-foreground">{answeredCount} de {items.length}</span>
            <span className="text-muted-foreground">respondidas</span>
            <div className="flex-1 h-2 bg-muted rounded-full overflow-hidden">
              <div 
                className="h-full bg-gold transition-all rounded-full"
                style={{ width: `${(answeredCount / items.length) * 100}%` }}
              />
            </div>
          </div>
        </div>

        {error && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-xl text-destructive text-sm font-medium">
            {error}
          </div>
        )}

        {/* Status items */}
        <div className="space-y-5 mb-8">
          {items.map((item) => {
            const Icon = item.icon
            const value = implementation[item.id as keyof typeof implementation]
            
            return (
              <div
                key={item.id}
                className={cn(
                  "rounded-2xl border-2 overflow-hidden transition-all",
                  value === "si" 
                    ? "border-success bg-success/5 shadow-md ring-2 ring-success/20" 
                    : value === "no"
                    ? "border-destructive/50 bg-destructive/5"
                    : "border-border bg-card"
                )}
              >
                <div className="p-5">
                  {/* Header */}
                  <div className="flex items-start gap-4 mb-4">
                    <div className={cn(
                      "flex h-14 w-14 items-center justify-center rounded-xl shrink-0 transition-all",
                      value === "si" 
                        ? "bg-success/20 text-success" 
                        : value === "no"
                        ? "bg-destructive/20 text-destructive"
                        : "bg-blue-secondary/10 text-blue-secondary"
                    )}>
                      <Icon className="h-7 w-7" />
                    </div>
                    
                    <div className="flex-1">
                      <h4 className="font-semibold text-foreground text-base mb-1.5">
                        ¿Tiene {item.name}?
                      </h4>
                      {state.guidedMode && (
                        <p className="text-sm text-muted-foreground leading-relaxed">
                          {item.description}
                        </p>
                      )}
                    </div>

                    {/* Selection buttons */}
                    <div className="flex items-center gap-2 shrink-0">
                      <button
                        type="button"
                        onClick={() => handleChange(item.id, "si")}
                        className={cn(
                          "flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 text-sm font-semibold transition-all",
                          value === "si"
                            ? "border-success bg-success text-success-foreground shadow-sm"
                            : "border-border bg-card text-muted-foreground hover:border-success/50 hover:bg-success/5"
                        )}
                      >
                        <Check className="h-4 w-4" />
                        <span className="hidden sm:inline">Sí tiene</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => handleChange(item.id, "no")}
                        className={cn(
                          "flex items-center gap-2 px-4 py-2.5 rounded-xl border-2 text-sm font-semibold transition-all",
                          value === "no"
                            ? "border-destructive bg-destructive text-destructive-foreground shadow-sm"
                            : "border-border bg-card text-muted-foreground hover:border-destructive/50 hover:bg-destructive/5"
                        )}
                      >
                        <X className="h-4 w-4" />
                        <span className="hidden sm:inline">No tiene</span>
                      </button>
                    </div>
                  </div>

                  {/* Expanded details */}
                  {state.guidedMode && (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pt-4 border-t border-border">
                      <div className="bg-blue-secondary/5 rounded-xl p-4">
                        <p className="text-xs font-semibold text-blue-secondary uppercase tracking-wide mb-1.5">
                          Cómo verificarlo
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {item.howToVerify}
                        </p>
                      </div>
                      <div className="bg-destructive/5 rounded-xl p-4">
                        <p className="text-xs font-semibold text-destructive uppercase tracking-wide mb-1.5">
                          Error común
                        </p>
                        <p className="text-sm text-muted-foreground">
                          {item.commonError}
                        </p>
                      </div>
                    </div>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <ContextualHelp type="tip">
          <p>
            No te conformes con respuestas verbales. Solicita siempre evidencia documental: 
            actas, registros firmados, constancias de entrega o certificados vigentes.
          </p>
        </ContextualHelp>
      </div>

      <WizardNavigation 
        onNext={validate} 
        nextLabel="Generar diagnóstico"
      />
    </div>
  )
}
