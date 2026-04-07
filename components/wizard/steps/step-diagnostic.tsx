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
  MapPin,
  Shield
} from "lucide-react"
import { cn } from "@/lib/utils"
import { useState } from "react"
import Image from "next/image"

const nivelLabels = {
  critico: { label: "Crítico", class: "bg-destructive text-destructive-foreground" },
  obligatorio: { label: "Obligatorio", class: "bg-gold text-primary font-semibold" },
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
        <div className="text-center">
          <div className="animate-spin h-8 w-8 border-4 border-gold border-t-transparent rounded-full mx-auto mb-4" />
          <p className="text-muted-foreground">Generando diagnóstico...</p>
        </div>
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
    ? "text-gold-dark" 
    : "text-destructive"

  const criticalDocs = result.documentos.reduce(
    (acc, cat) => acc + cat.items.filter(i => i.nivel === "critico").length, 0
  )

  return (
    <div className="pb-24">
      <div className="mx-auto max-w-5xl px-6 py-8">
        {/* Header with branding */}
        <div className="mb-10 text-center">
          <div className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-success/15 text-success text-sm font-semibold mb-6 border border-success/30">
            <CheckCircle2 className="h-4 w-4" />
            Diagnóstico completado
          </div>
          
          <h2 className="font-serif text-3xl md:text-4xl font-bold text-primary mb-3">
            Resultado del diagnóstico SST
          </h2>
          <p className="text-muted-foreground text-lg">
            {state.company.razonSocial || "Empresa evaluada"}
          </p>
        </div>

        {/* Company summary card */}
        <div className="bg-card rounded-2xl border border-border p-6 mb-8 shadow-sm">
          <div className="flex items-center gap-3 mb-5 pb-5 border-b border-border">
            <Image
              src="/logo-safety-horizontal.jpeg"
              alt="Safety Support"
              width={140}
              height={38}
              className="h-9 w-auto object-contain"
            />
            <div className="ml-auto flex items-center gap-2 text-xs text-muted-foreground">
              <Shield className="h-3.5 w-3.5 text-gold" />
              <span className="font-mono">REF: SST-2024-{String(Date.now()).slice(-6)}</span>
            </div>
          </div>
          
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Building2 className="h-3.5 w-3.5" />
                <span className="text-xs font-medium uppercase tracking-wide">Empresa</span>
              </div>
              <p className="text-sm font-semibold text-foreground truncate">
                {state.company.razonSocial || "No especificada"}
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Users className="h-3.5 w-3.5" />
                <span className="text-xs font-medium uppercase tracking-wide">Trabajadores</span>
              </div>
              <p className="text-sm font-semibold text-foreground">
                {state.dimension.numeroTrabajadores || "—"}
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <Briefcase className="h-3.5 w-3.5" />
                <span className="text-xs font-medium uppercase tracking-wide">Sector</span>
              </div>
              <p className="text-sm font-semibold text-foreground capitalize">
                {state.sector.sector || "—"}
                {state.sector.esAltoRiesgo && (
                  <span className="ml-1.5 text-xs px-1.5 py-0.5 rounded bg-destructive/15 text-destructive">Alto riesgo</span>
                )}
              </p>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-1.5 text-muted-foreground">
                <MapPin className="h-3.5 w-3.5" />
                <span className="text-xs font-medium uppercase tracking-wide">Ubicación</span>
              </div>
              <p className="text-sm font-semibold text-foreground">
                {state.company.departamento || "—"}
              </p>
            </div>
          </div>
        </div>

        {/* Key metrics */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
          <div className="bg-primary text-primary-foreground rounded-2xl p-6 text-center shadow-md">
            <p className="font-mono text-4xl font-bold mb-1">{result.documentosRequeridos}</p>
            <p className="text-sm opacity-80">Documentos requeridos</p>
          </div>
          <div className="bg-destructive text-destructive-foreground rounded-2xl p-6 text-center shadow-md">
            <p className="font-mono text-4xl font-bold mb-1">{criticalDocs}</p>
            <p className="text-sm opacity-80">Documentos críticos</p>
          </div>
          <div className="bg-blue-secondary text-secondary-foreground rounded-2xl p-6 text-center shadow-md">
            <p className="font-mono text-4xl font-bold mb-1">{result.reglasActivadas}</p>
            <p className="text-sm opacity-80">Reglas activadas</p>
          </div>
          <div className="bg-card border-2 border-gold rounded-2xl p-6 text-center">
            <p className={cn("font-mono text-4xl font-bold mb-1", cumplimientoColor)}>
              {result.nivelCumplimiento}%
            </p>
            <p className="text-sm text-muted-foreground">Nivel de cumplimiento</p>
          </div>
        </div>

        {/* Critical gaps */}
        {result.brechasCriticas.length > 0 && (
          <div className="bg-destructive/10 border border-destructive/30 rounded-2xl p-6 mb-8">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-destructive/20">
                <AlertTriangle className="h-5 w-5 text-destructive" />
              </div>
              <h3 className="font-semibold text-destructive text-lg">
                Brechas críticas detectadas ({result.brechasCriticas.length})
              </h3>
            </div>
            <ul className="space-y-2.5">
              {result.brechasCriticas.map((brecha, idx) => (
                <li key={idx} className="flex items-start gap-2.5 text-sm text-foreground">
                  <span className="text-destructive mt-0.5">•</span>
                  {brecha}
                </li>
              ))}
            </ul>
          </div>
        )}

        {/* Documents by category */}
        <div className="mb-8">
          <h3 className="font-serif text-xl font-semibold text-foreground mb-5 flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-blue-secondary/10">
              <FileText className="h-5 w-5 text-blue-secondary" />
            </div>
            Documentos requeridos
          </h3>
          
          <div className="space-y-3">
            {result.documentos.map((categoria) => {
              const isExpanded = expandedCategories.has(categoria.categoria)
              const criticalCount = categoria.items.filter(i => i.nivel === "critico").length
              
              return (
                <div
                  key={categoria.categoria}
                  className="bg-card border border-border rounded-xl overflow-hidden shadow-sm"
                >
                  <button
                    type="button"
                    onClick={() => toggleCategory(categoria.categoria)}
                    className="w-full flex items-center justify-between p-5 hover:bg-muted/50 transition-colors text-left"
                  >
                    <div className="flex items-center gap-3">
                      <FileCheck className="h-5 w-5 text-blue-secondary" />
                      <span className="font-semibold text-foreground">{categoria.categoria}</span>
                      <span className="text-xs text-muted-foreground bg-muted px-2 py-0.5 rounded-full">
                        {categoria.items.length} docs
                      </span>
                      {criticalCount > 0 && (
                        <span className="text-xs px-2 py-0.5 rounded-full bg-destructive text-destructive-foreground font-semibold">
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
                    <div className="border-t border-border bg-muted/20">
                      {categoria.items.map((doc, idx) => (
                        <div
                          key={idx}
                          className="flex items-center justify-between px-5 py-4 border-b border-border/50 last:border-b-0"
                        >
                          <div className="flex items-start gap-3">
                            <div className={cn(
                              "shrink-0 px-2.5 py-1 rounded text-xs font-semibold",
                              nivelLabels[doc.nivel].class
                            )}>
                              {nivelLabels[doc.nivel].label}
                            </div>
                            <div>
                              <p className="text-sm font-medium text-foreground">
                                {doc.nombre}
                              </p>
                              {doc.referenciaLegal && (
                                <p className="text-xs font-mono text-muted-foreground mt-1">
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
        <div className="bg-card border border-border rounded-xl overflow-hidden shadow-sm">
          <button
            type="button"
            onClick={() => setShowTraceability(!showTraceability)}
            className="w-full flex items-center justify-between p-5 hover:bg-muted/50 transition-colors text-left"
          >
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-gold/20">
                <Scale className="h-5 w-5 text-gold-dark" />
              </div>
              <div>
                <span className="font-semibold text-foreground block">Trazabilidad Legal</span>
                <span className="text-xs text-muted-foreground">
                  {result.reglas.length} reglas aplicadas
                </span>
              </div>
            </div>
            {showTraceability ? (
              <ChevronUp className="h-5 w-5 text-muted-foreground" />
            ) : (
              <ChevronDown className="h-5 w-5 text-muted-foreground" />
            )}
          </button>
          
          {showTraceability && (
            <div className="border-t border-border p-5 bg-muted/20">
              <p className="text-sm text-muted-foreground mb-5">
                Cada regla muestra por qué aplica a esta empresa según sus características específicas.
              </p>
              <div className="space-y-4">
                {result.reglas.map((regla, idx) => (
                  <div
                    key={idx}
                    className="bg-card rounded-xl p-5 border border-border"
                  >
                    <div className="flex items-start gap-4">
                      <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gold/20 text-gold-dark text-sm font-mono font-bold shrink-0">
                        {idx + 1}
                      </div>
                      <div>
                        <h4 className="font-semibold text-foreground mb-1.5">
                          {regla.nombre}
                        </h4>
                        <p className="text-sm text-muted-foreground mb-2">
                          {regla.razon}
                        </p>
                        <p className="text-xs font-mono text-blue-secondary bg-blue-secondary/10 inline-block px-2 py-1 rounded">
                          {regla.referenciaLegal}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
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
