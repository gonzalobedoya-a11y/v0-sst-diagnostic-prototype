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
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-secondary/10 text-blue-secondary shadow-sm">
              <Briefcase className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gold-dark uppercase tracking-widest mb-0.5">
                Paso 3 de 6
              </p>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary">
                Actividad económica / Sector
              </h2>
            </div>
          </div>
          
          {state.guidedMode && (
            <p className="text-muted-foreground leading-relaxed text-base pl-16">
              El sector determina si la actividad es clasificada como alto riesgo según 
              la normativa peruana, lo cual afecta las obligaciones de SST.
            </p>
          )}
        </div>

        {error && (
          <div className="mb-6 p-4 bg-destructive/10 border border-destructive/30 rounded-xl text-destructive text-sm font-medium">
            {error}
          </div>
        )}

        {/* Legend */}
        <div className="flex items-center gap-8 mb-6 text-sm bg-card rounded-xl border border-border p-4">
          <div className="flex items-center gap-2.5">
            <div className="h-3.5 w-3.5 rounded-full bg-destructive" />
            <span className="text-foreground font-medium">Alto riesgo (SCTR obligatorio)</span>
          </div>
          <div className="flex items-center gap-2.5">
            <div className="h-3.5 w-3.5 rounded-full bg-muted-foreground/40" />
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
                  "relative flex flex-col items-center justify-center gap-3 p-6 rounded-2xl border-2 transition-all text-center",
                  isSelected 
                    ? "border-gold bg-gold/5 shadow-lg ring-2 ring-gold/20" 
                    : "border-border bg-card hover:border-gold/50 hover:shadow-md",
                  sector.altoRiesgo && !isSelected && "border-l-4 border-l-destructive"
                )}
              >
                {isSelected && (
                  <div className="absolute top-3 right-3 flex h-7 w-7 items-center justify-center rounded-full bg-gold text-primary shadow-sm">
                    <Check className="h-4 w-4" />
                  </div>
                )}
                
                {sector.altoRiesgo && (
                  <div className="absolute top-3 left-3">
                    <AlertTriangle className="h-4 w-4 text-destructive" />
                  </div>
                )}

                <div className={cn(
                  "flex h-16 w-16 items-center justify-center rounded-2xl transition-all",
                  isSelected 
                    ? "bg-gold text-primary shadow-md" 
                    : "bg-blue-secondary/10 text-blue-secondary"
                )}>
                  <Icon className="h-8 w-8" />
                </div>
                
                <span className={cn(
                  "text-sm font-semibold transition-colors",
                  isSelected ? "text-primary" : "text-muted-foreground"
                )}>
                  {sector.name}
                </span>
              </button>
            )
          })}
        </div>

        {/* SCTR Warning */}
        {state.sector.esAltoRiesgo && (
          <div className="p-6 bg-destructive/10 border-2 border-destructive/30 rounded-2xl mb-6">
            <div className="flex items-start gap-4">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-destructive/20 shrink-0">
                <AlertTriangle className="h-6 w-6 text-destructive" />
              </div>
              <div>
                <h4 className="font-semibold text-destructive text-lg mb-1.5">
                  SCTR Obligatorio
                </h4>
                <p className="text-sm text-foreground leading-relaxed">
                  El sector seleccionado está clasificado como <strong>actividad de alto riesgo</strong> según 
                  el DS 009-97-SA. La empresa está obligada a contratar el Seguro Complementario de 
                  Trabajo de Riesgo (SCTR) para todos sus trabajadores.
                </p>
                <p className="text-xs font-mono text-muted-foreground mt-3 bg-destructive/10 inline-block px-2 py-1 rounded">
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
