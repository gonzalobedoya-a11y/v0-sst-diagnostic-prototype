"use client"

import { useWizard } from "@/lib/wizard-context"
import { Button } from "@/components/ui/button"
import { Shield, FileCheck, Scale, ClipboardCheck, ArrowRight } from "lucide-react"

export function StepWelcome() {
  const { nextStep } = useWizard()

  return (
    <div className="min-h-screen flex flex-col">
      {/* Header */}
      <header className="border-b border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-6">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary">
              <Shield className="h-7 w-7 text-primary-foreground" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-xl font-semibold text-primary">
                Safety Support
              </span>
              <span className="text-xs text-muted-foreground tracking-widest uppercase">
                Implementación SST
              </span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center px-6 py-12">
        <div className="max-w-3xl mx-auto text-center">
          <div className="mb-8">
            <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-accent/20 text-sm font-medium text-accent-foreground border border-accent/30">
              <FileCheck className="h-4 w-4" />
              Sistema de Diagnóstico SST
            </span>
          </div>

          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-6 text-balance leading-tight">
            Diagnóstico guiado para cumplimiento SST
          </h1>

          <p className="text-lg md:text-xl text-muted-foreground mb-10 max-w-2xl mx-auto text-pretty leading-relaxed">
            Evalúa las características de la empresa, identifica obligaciones legales aplicables 
            según la normativa peruana y genera un paquete documental personalizado.
          </p>

          <Button
            onClick={nextStep}
            size="lg"
            className="gap-3 h-14 px-8 text-lg bg-primary hover:bg-primary/90 text-primary-foreground shadow-lg"
          >
            Iniciar diagnóstico
            <ArrowRight className="h-5 w-5" />
          </Button>

          {/* Features */}
          <div className="mt-16 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="bg-card rounded-xl border border-border p-6 text-left">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-secondary/10 text-secondary mb-4">
                <ClipboardCheck className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                Evaluación integral
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Analiza el tamaño, sector y actividades de riesgo de la empresa para un diagnóstico preciso.
              </p>
            </div>

            <div className="bg-card rounded-xl border border-border p-6 text-left">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-accent/20 text-accent-foreground mb-4">
                <Scale className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                Base legal peruana
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Cada recomendación está respaldada por la Ley 29783, DS 005-2012-TR y normativa sectorial.
              </p>
            </div>

            <div className="bg-card rounded-xl border border-border p-6 text-left">
              <div className="flex h-12 w-12 items-center justify-center rounded-lg bg-success/10 text-success mb-4">
                <FileCheck className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-2">
                Paquete documental
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Genera automáticamente la lista de documentos requeridos según las características específicas.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-4">
          <p className="text-center text-sm text-muted-foreground">
            Preparado para SUNAFIL y auditorías de cumplimiento legal
          </p>
        </div>
      </footer>
    </div>
  )
}
