"use client"

import { useWizard } from "@/lib/wizard-context"
import { WizardNavigation } from "../wizard-navigation"
import { 
  FileCheck, 
  AlertTriangle, 
  CheckCircle2, 
  FileText, 
  Scale,
  ChevronDown,
  ChevronUp,
  Building2,
  Users,
  Briefcase,
  TrendingUp
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"

const nivelLabels = {
  critico: { label: "Crítico", class: "bg-destructive text-destructive-foreground" },
  obligatorio: { label: "Obligatorio", class: "bg-accent text-accent-foreground" },
  recomendado: { label: "Recomendado", class: "bg-muted text-muted-foreground" }
}

export function StepDiagnostic() {
  const { state } = useWizard()
  const [expandedCategories, setExpandedCategories] = useState<Set<string>>(new Set(["Documentación base del SGSST"]))
  const [showTraceability, setShowTraceability] = useState(false)

  const result = state.diagnosticResult

  if (!result) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <p className="text-muted-foreground">Generando diagnóstico...</p>
      </div>
    )
  }

  const toggleCategory = (category: string) => {
    setExpandedCategories(prev => {
      const newSet = new Set(prev)
      if (newSet.has(category)) {
        newSet.delete(category)
      } else {
        newSet.add(category)
      }
      return newSet
    })
  }

  const cumplimientoColor = result.nivelCumplimiento >= 70 
    ? "text-success" 
    : result.nivelCumplimiento >= 40 
    ? "text-accent-foreground" 
    : "text-destructive"

  const criticalDocs = result.documentos.reduce(
    (acc, cat) => acc + cat.items.filter(i => i.nivel === "critico").length, 0
  )

  return (
    <div className="pb-24">
      <div className="mx-auto max-w-5xl px-6 py-8">
        {/* Header */}
        <div className="mb-8 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-success/20 text-success text-sm font-medium mb-4">
            <CheckCircle2 className="h-4 w-4" />
            Diagnóstico completado
          </div>
          
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-foreground mb-2">
            Resultado del diagnóstico SST
          </h2>
          <p className="text-muted-foreground">
            {state.company.razonSocial || "Empresa evaluada"}
          </p>
        </div>

        {/* Company summary */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Building2 className="h-4 w-4" />
              <span className="text-xs font-medium uppercase">Empresa</span>
            </div>
            <p className="text-sm font-medium text-foreground truncate">
              {state.company.razonSocial || "No especificada"}
            </p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Users className="h-4 w-4" />
              <span className="text-xs font-medium uppercase">Trabajadores</span>
            </div>
            <p className="text-sm font-medium text-foreground">
              {state.dimension.numeroTrabajadores || "—"}
            </p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <Briefcase className="h-4 w-4" />
              <span className="text-xs font-medium uppercase">Sector</span>
            </div>
            <p className="text-sm font-medium text-foreground capitalize">
              {state.sector.sector || "—"}
              {state.sector.esAltoRiesgo && (
                <span className="ml-1 text-destructive">(Alto riesgo)</span>
              )}
            </p>
          </div>
          <div className="bg-card rounded-xl border border-border p-4">
            <div className="flex items-center gap-2 text-muted-foreground mb-1">
              <TrendingUp className="h-4 w-4" />
              <span className="text-xs font-medium uppercase">Ubicación</span>
            </div>
            <p className="text-sm font-medium text-foreground">
              {state.company.departamento || "—"}
            </p>
          </div>
        </div>

        {/* Key metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-primary text-primary-foreground rounded-xl p-6 text-center">
            <p className="font-mono text-4xl font-bold mb-1">{result.documentosRequeridos}</p>
            <p className="text-sm opacity-80">Documentos requeridos</p>
          </div>
          <div className="bg-destructive text-destructive-foreground rounded-xl p-6 text-center">
            <p className="font-mono text-4xl font-bold mb-1">{criticalDocs}</p>
            <p className="text-sm opacity-80">Documentos críticos</p>
          </div>
          <div className="bg-secondary text-secondary-foreground rounded-xl p-6 text-center">
            <p className="font-mono text-4xl font-bold mb-1">{result.reglasActivadas}</p>
            <p className="text-sm opacity-80">Reglas activadas</p>
          </div>
          <div className="bg-card border-2 border-border rounded-xl p-6 text-center">
            <p className={cn("font-mono text-4xl font-bold mb-1", cumplimientoColor)}>
              {result.nivelCumplimiento}%
            </p>
            <p className="text-sm text-muted-foreground">Nivel de cumplimiento</p>
          </div>
        </div>

        {/* Critical gaps */}
        {result.brechasCriticas.length > 0 && (
          <div className="bg-destructive/10 border border-destructive/30 rounded-xl p-6 mb-8">
            <div className="flex items-center gap-2 mb-4">
              <AlertTriangle className="h-5 w-5 text-destructive" />
              <h3 className="font-semibold text-destructive">
                Brechas críticas detectadas ({result.brechasCriticas.length})
              </h3>
            </div>
            <ul className="space-y-2">
              {result.brechasCriticas.map((brecha, idx) => (
                <li key={idx} className="flex items-start gap-2 text-sm text-muted-foreground">
                  <span className="text-destructive">•</span>
                  {brecha}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Documents by category */}
        <div className="mb-8">
          <h3 className="font-serif text-xl font-semibold text-foreground mb-4 flex items-center gap-2">
            <FileText className="h-5 w-5 text-secondary" />
            Documentos recomendados
          </h3>
          
          <div className="space-y-3">
            {result.documentos.map((categoria) => {
              const isExpanded = expandedCategories.has(categoria.categoria)
              const criticalCount = categoria.items.filter(i => i.nivel === "critico").length
              
              return (
                <div
                  key={categoria.categoria}
                  className="bg-card border border-border rounded-xl overflow-hidden"
                >
                  <button
                    type="button"
                    onClick={() => toggleCategory(categoria.categoria)}
                    className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      <FileCheck className="h-5 w-5 text-secondary" />
                      <span className="font-medium text-foreground">{categoria.categoria}</span>
                      <span className="text-xs text-muted-foreground">
                        ({categoria.items.length} documentos)
                      </span>
                      {criticalCount > 0 && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-destructive text-destructive-foreground">
                          {criticalCount} críticos
                        </span>
                      )}
                    </div>
                    {isExpanded ? (
                      <ChevronUp className="h-5 w-5 text-muted-foreground" />
                    ) : (
                      <ChevronDown className="h-5 w-5 text-muted-foreground" />
                    )}
                  </button>
                  
                  {isExpanded && (
                    <div className="border-t border-border">
                      {categoria.items.map((doc, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between px-4 py-3 border-b border-border last:border-b-0"
                        >
                          <div className="flex items-start gap-3">
                            <div className={cn(
                              "shrink-0 px-2 py-0.5 rounded text-xs font-medium",
                              nivelLabels[doc.nivel].class
                            )}>
                              {nivelLabels[doc.nivel].label}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-foreground">
                                {doc.nombre}
                              </p>
                              {doc.referenciaLegal && (
                                <p className="text-xs font-mono text-muted-foreground mt-0.5">
                                  {doc.referenciaLegal}
                                </p>
                              )}
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              )
            })}
          </div>
        </div>

        {/* Traceability section */}
        <div className="bg-card border border-border rounded-xl overflow-hidden">
          <button
            type="button"
            onClick={() => setShowTraceability(!showTraceability)}
            className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors text-left"
          >
            <div className="flex items-center gap-3">
              <Scale className="h-5 w-5 text-accent-foreground" />
              <span className="font-semibold text-foreground">Trazabilidad Legal</span>
              <span className="text-xs text-muted-foreground">
                ({result.reglas.length} reglas aplicadas)
              </span>
            </div>
            {showTraceability ? (
              <ChevronUp className="h-5 w-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="h-5 w-5 text-muted-foreground" />
            )}
          </button>
          
          {showTraceability && (
            <div className="border-t border-border p-4 space-y-4">
              <p className="text-sm text-muted-foreground mb-4">
                Cada regla muestra por qué aplica a esta empresa según sus características específicas.
              </p>
              {result.reglas.map((regla, idx) => (
                <div
                  key={idx}
                  className="bg-muted/30 rounded-lg p-4"
                >
                  <div className="flex items-start gap-3">
                    <div className="flex h-8 w-8 items-center justify-center rounded-full bg-accent/20 text-accent-foreground text-sm font-mono shrink-0">
                      {idx + 1}
                    </div>
                    <div>
                      <h4 className="font-medium text-foreground mb-1">
                        {regla.nombre}
                      </h4>
                      <p className="text-sm text-muted-foreground mb-2">
                        {regla.razon}
                      </p>
                      <p className="text-xs font-mono text-secondary">
                        Ref: {regla.referenciaLegal}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <WizardNavigation 
        showBack={false}
        showReset={true}
      />
    </div>
  )
}
