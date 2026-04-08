"use client"

import { useWizard } from "@/lib/wizard-context"
import { WizardNavigation } from "../wizard-navigation"
import { ContextualHelp } from "../contextual-help"
import { Check, X, HelpCircle, FileText, Users, ClipboardList, Stethoscope } from "lucide-react"
import { cn } from "@/lib/utils"

const statusOptions = [
  { value: "si" as const, label: "Si", icon: Check, color: "text-success border-success bg-success/10" },
  { value: "no" as const, label: "No", icon: X, color: "text-destructive border-destructive bg-destructive/10" },
  { value: "no_sabe" as const, label: "No estoy seguro", icon: HelpCircle, color: "text-muted-foreground border-border bg-muted" }
]

const statusItems = [
  {
    key: "risst" as const,
    title: "Reglamento Interno de SST (RISST)",
    description: "Documento que establece las normas de seguridad y salud internas de la empresa",
    icon: FileText,
    legalRef: "Ley 29783, Art. 34",
    note: "Obligatorio para empresas con 20 o mas trabajadores"
  },
  {
    key: "comiteOSupervisor" as const,
    title: "Comite o Supervisor de SST",
    description: "Organo responsable de asesorar y vigilar el cumplimiento del SGSST",
    icon: Users,
    legalRef: "Ley 29783, Art. 29-30",
    note: "Comite si tiene 20+ trabajadores, Supervisor si tiene menos de 20"
  },
  {
    key: "iperc" as const,
    title: "IPERC (Matriz de Riesgos)",
    description: "Identificacion de Peligros, Evaluacion de Riesgos y medidas de Control",
    icon: ClipboardList,
    legalRef: "Ley 29783, Art. 57",
    note: "Documento critico para cualquier empresa"
  },
  {
    key: "examenesMedicos" as const,
    title: "Examenes Medicos Ocupacionales",
    description: "Evaluaciones medicas de ingreso, periodicas y de retiro",
    icon: Stethoscope,
    legalRef: "Ley 29783, Art. 49",
    note: "Obligatorios para todos los trabajadores"
  }
]

export function StepStatus() {
  const { state, updateExistingImplementation, generateDiagnostic } = useWizard()
  const { existingImplementation, guidedMode } = state

  const validate = () => {
    // Generate diagnostic before moving to results
    generateDiagnostic()
    return true
  }

  return (
    <div className="pb-24">
      <div className="mx-auto max-w-3xl px-6 py-8">
        {/* Step Header */}
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-secondary/10 text-blue-secondary shadow-sm">
              <ClipboardList className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gold-dark uppercase tracking-widest mb-0.5">
                Paso 5 de 6
              </p>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary">
                Estado actual de implementacion
              </h2>
            </div>
          </div>
          
          {guidedMode && (
            <p className="text-muted-foreground leading-relaxed text-base pl-16">
              Indique que elementos de SST tiene actualmente implementados en su empresa.
              Esta informacion nos permite identificar las brechas criticas.
            </p>
          )}
        </div>

        {guidedMode && (
          <ContextualHelp type="tip" className="mb-8">
            <p className="font-semibold mb-1">Por que es importante</p>
            <p>
              Conocer su estado actual nos permite identificar las brechas criticas y 
              priorizar las acciones de implementacion segun su nivel de riesgo.
            </p>
          </ContextualHelp>
        )}

        {/* Status Items */}
        <div className="space-y-6">
          {statusItems.map((item) => {
            const Icon = item.icon
            const currentValue = existingImplementation[item.key]
            
            return (
              <div
                key={item.key}
                className="bg-card rounded-2xl border border-border p-6 shadow-sm hover:shadow-md transition-shadow"
              >
                <div className="flex flex-col lg:flex-row lg:items-start gap-6">
                  {/* Item Info */}
                  <div className="flex-1 space-y-3">
                    <div className="flex items-start gap-4">
                      <div className="w-12 h-12 rounded-xl bg-primary/5 border border-primary/10 flex items-center justify-center flex-shrink-0">
                        <Icon className="w-6 h-6 text-primary" />
                      </div>
                      <div className="flex-1">
                        <h3 className="text-lg font-semibold text-primary">
                          {item.title}
                        </h3>
                        <p className="text-muted-foreground mt-1">
                          {item.description}
                        </p>
                        {guidedMode && (
                          <div className="flex flex-wrap gap-3 mt-3">
                            <span className="inline-flex items-center px-2.5 py-1 bg-blue-secondary/10 text-blue-secondary rounded-md text-xs font-mono">
                              {item.legalRef}
                            </span>
                            <span className="text-xs text-muted-foreground italic">
                              {item.note}
                            </span>
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Options */}
                  <div className="flex gap-3 lg:flex-shrink-0">
                    {statusOptions.map((option) => {
                      const OptionIcon = option.icon
                      const isSelected = currentValue === option.value
                      
                      return (
                        <button
                          key={option.value}
                          type="button"
                          onClick={() => updateExistingImplementation({ [item.key]: option.value })}
                          className={cn(
                            "flex flex-col items-center justify-center px-4 py-3 rounded-xl border-2 transition-all min-w-[90px]",
                            isSelected
                              ? option.color
                              : "border-border bg-card hover:border-muted-foreground/30 hover:bg-muted/50"
                          )}
                        >
                          <OptionIcon className={cn(
                            "w-5 h-5 mb-1.5",
                            isSelected ? "" : "text-muted-foreground"
                          )} />
                          <span className={cn(
                            "text-sm font-medium",
                            isSelected ? "" : "text-muted-foreground"
                          )}>
                            {option.label}
                          </span>
                        </button>
                      )
                    })}
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Summary */}
        <div className="bg-muted/50 rounded-2xl border border-border p-6 mt-8">
          <h4 className="font-semibold text-primary mb-4">Resumen de respuestas</h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            {statusItems.map((item) => {
              const value = existingImplementation[item.key]
              const option = statusOptions.find(o => o.value === value)
              const OptionIcon = option?.icon || HelpCircle
              
              return (
                <div key={item.key} className="text-center">
                  <div className={cn(
                    "w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center",
                    value === "si" ? "bg-success/20 text-success" :
                    value === "no" ? "bg-destructive/20 text-destructive" :
                    "bg-muted text-muted-foreground"
                  )}>
                    <OptionIcon className="w-5 h-5" />
                  </div>
                  <p className="text-xs text-muted-foreground line-clamp-2">{item.title}</p>
                </div>
              )
            })}
          </div>
        </div>

        {guidedMode && (
          <ContextualHelp type="warning" className="mt-6">
            <p className="font-semibold mb-1">Siguiente paso</p>
            <p>
              Al continuar, generaremos su diagnostico personalizado con los documentos 
              requeridos, reglas aplicables y brechas criticas identificadas.
            </p>
          </ContextualHelp>
        )}
      </div>

      <WizardNavigation
        onNext={validate}
        nextLabel="Generar Diagnostico"
      />
    </div>
  )
}
