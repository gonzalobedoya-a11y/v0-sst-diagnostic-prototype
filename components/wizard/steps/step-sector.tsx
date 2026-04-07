"use client"

import { useWizard } from "@/lib/wizard-context"
import { WizardNavigation } from "../wizard-navigation"
import { ContextualHelp } from "../contextual-help"
import { 
  Factory, 
  HardHat, 
  Mountain, 
  Zap, 
  Fish, 
  Wheat,
  ShoppingCart,
  Briefcase,
  Stethoscope,
  Truck,
  Bed,
  GraduationCap,
  Check,
  AlertTriangle
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

const sectores = [
  { id: "manufactura", name: "Manufactura", icon: Factory, altoRiesgo: true },
  { id: "construccion", name: "Construcción", icon: HardHat, altoRiesgo: true },
  { id: "mineria", name: "Minería", icon: Mountain, altoRiesgo: true },
  { id: "electricidad", name: "Electricidad / Energía", icon: Zap, altoRiesgo: true },
  { id: "pesca", name: "Pesca", icon: Fish, altoRiesgo: true },
  { id: "agricultura", name: "Agricultura", icon: Wheat, altoRiesgo: true },
  { id: "comercio", name: "Comercio", icon: ShoppingCart, altoRiesgo: false },
  { id: "servicios", name: "Servicios / Oficinas", icon: Briefcase, altoRiesgo: false },
  { id: "salud", name: "Salud", icon: Stethoscope, altoRiesgo: true },
  { id: "transporte", name: "Transporte / Logística", icon: Truck, altoRiesgo: true },
  { id: "hoteleria", name: "Hotelería / Restaurantes", icon: Bed, altoRiesgo: false },
  { id: "educacion", name: "Educación", icon: GraduationCap, altoRiesgo: false }
]

export function StepSector() {
  const { state, updateSector } = useWizard()
  const [error, setError] = useState<string | null>(null)

  const handleSelect = (sectorId: string) => {
    const sector = sectores.find(s => s.id === sectorId)
    if (sector) {
      updateSector({ sector: sectorId, esAltoRiesgo: sector.altoRiesgo })
    }
  }

  const validate = () => {
    if (!state.sector.sector) {
      setError("Selecciona el sector de la empresa")
      return false
    }
    setError(null)
    return true
  }

  return (
    <div className="pb-24">
      <div className="mx-auto max-w-4xl px-6 py-8">
        {/* Step header */}
        <div className="mb-8">
          <div className="flex items-center gap-3 mb-4">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-secondary/10 text-secondary">
              <Briefcase className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-medium text-muted-foreground uppercase tracking-wide">
                Paso 3 de 6
              </p>
              <h2 className="font-serif text-2xl font-semibold text-foreground">
                Actividad económica / Sector
              </h2>
            </div>
          </div>
          
          {state.guidedMode && (
            <p className="text-muted-foreground leading-relaxed">
              El sector determina si la actividad es clasificada como alto riesgo según 
              la normativa peruana, lo cual afecta las obligaciones de SST.
            </p>
          )}
        </div>

        {error && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-lg text-destructive text-sm">
            {error}
          </div>
        )}

        {/* Legend */}
        <div className="flex items-center gap-6 mb-6 text-sm">
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-destructive" />
            <span className="text-muted-foreground">Alto riesgo (SCTR obligatorio)</span>
          </div>
          <div className="flex items-center gap-2">
            <div className="h-3 w-3 rounded-full bg-muted-foreground" />
            <span className="text-muted-foreground">Riesgo moderado</span>
          </div>
        </div>

        {/* Sector grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mb-8">
          {sectores.map((sector) => {
            const Icon = sector.icon
            const isSelected = state.sector.sector === sector.id
            
            return (
              <button
                key={sector.id}
                type="button"
                onClick={() => handleSelect(sector.id)}
                className={cn(
                  "relative flex flex-col items-center justify-center gap-3 p-6 rounded-xl border-2 transition-all text-center",
                  isSelected 
                    ? "border-accent bg-accent/5 shadow-md" 
                    : "border-border bg-card hover:border-accent/50 hover:bg-card/80",
                  sector.altoRiesgo && !isSelected && "border-l-4 border-l-destructive"
                )}
              >
                {isSelected && (
                  <div className="absolute top-2 right-2 flex h-6 w-6 items-center justify-center rounded-full bg-accent text-accent-foreground">
                    <Check className="h-4 w-4" />
                  </div>
                )}
                
                {sector.altoRiesgo && (
                  <div className="absolute top-2 left-2">
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                  </div>
                )}

                <div className={cn(
                  "flex h-14 w-14 items-center justify-center rounded-xl",
                  isSelected 
                    ? "bg-accent text-accent-foreground" 
                    : "bg-secondary/10 text-secondary"
                )}>
                  <Icon className="h-7 w-7" />
                </div>
                
                <span className={cn(
                  "text-sm font-medium",
                  isSelected ? "text-foreground" : "text-muted-foreground"
                )}>
                  {sector.name}
                </span>
              </button>
            )
          })}
        </div>

        {/* SCTR Warning */}
        {state.sector.esAltoRiesgo && (
          <div className="p-5 bg-destructive/10 border border-destructive/30 rounded-xl mb-6">
            <div className="flex items-start gap-3">
              <AlertTriangle className="h-6 w-6 text-destructive shrink-0 mt-0.5" />
              <div>
                <h4 className="font-semibold text-destructive mb-1">
                  SCTR Obligatorio
                </h4>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  El sector seleccionado está clasificado como <strong>actividad de alto riesgo</strong> según 
                  el DS 009-97-SA. La empresa está obligada a contratar el Seguro Complementario de 
                  Trabajo de Riesgo (SCTR) para todos sus trabajadores.
                </p>
                <p className="text-xs font-mono text-muted-foreground mt-2">
                  Ref: Ley 26790, DS 009-97-SA
                </p>
              </div>
            </div>
          </div>
        )}

        <ContextualHelp type="tip">
          <p>
            Si la empresa realiza múltiples actividades, selecciona la que representa 
            la mayor parte de sus operaciones o la que genere mayores riesgos.
          </p>
        </ContextualHelp>
      </div>

      <WizardNavigation onNext={validate} />
    </div>
  )
}
