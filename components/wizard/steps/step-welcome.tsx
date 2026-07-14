"use client"

import { useWizard } from "@/lib/wizard-context"
import { Button } from "@/components/ui/button"
import { FileCheck, Scale, ClipboardCheck, ArrowRight, Shield, CheckCircle } from "lucide-react"
import Image from "next/image"

export function StepWelcome() {
  const { nextStep } = useWizard()

  return (
    <div className="min-h-screen flex flex-col bg-background">
      {/* Header */}
      <header className="border-b border-border bg-card shadow-sm">
        <div className="mx-auto max-w-6xl px-6 py-5">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Image
                src="/logo-safety-horizontal.jpeg"
                alt="Safety Support"
                width={200}
                height={54}
                className="h-12 w-auto object-contain"
                priority
              />
            </div>
            <div className="hidden md:flex items-center gap-2 text-sm text-muted-foreground">
              <Shield className="h-4 w-4 text-gold" />
              <span>Diagnóstico SST</span>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <main className="flex-1 flex items-center justify-center px-6 py-16">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="mb-10">
            <span className="inline-flex items-center gap-2.5 px-5 py-2.5 rounded-full bg-gold/15 text-sm font-semibold text-primary border border-gold/30">
              <FileCheck className="h-4 w-4 text-gold-dark" />
              Sistema de Diagnóstico SST
            </span>
          </div>

          {/* Main Title */}
          <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-primary mb-8 text-balance leading-[1.15]">
            Diagnóstico guiado para{" "}
            <span className="relative inline-block">
              cumplimiento SST
              <span className="absolute -bottom-1 left-0 right-0 h-3 bg-gold/25 -z-10" />
            </span>
          </h1>

          {/* Description */}
          <p className="text-lg md:text-xl text-muted-foreground mb-12 max-w-2xl mx-auto text-pretty leading-relaxed">
            Evalúa las características de tu empresa, identifica obligaciones legales según la{" "}
            <span className="font-medium text-foreground">normativa peruana</span> y genera un 
            paquete documental personalizado.
          </p>

          {/* CTA Button */}
          <Button
            onClick={nextStep}
            size="lg"
            className="gap-3 h-14 px-10 text-base font-semibold bg-primary hover:bg-blue-secondary text-primary-foreground shadow-lg hover:shadow-xl transition-all"
          >
            Iniciar diagnóstico
            <ArrowRight className="h-5 w-5" />
          </Button>

          {/* Trust indicators */}
          <div className="mt-8 flex items-center justify-center gap-6 text-sm text-muted-foreground">
            <div className="flex items-center gap-1.5">
              <CheckCircle className="h-4 w-4 text-success" />
              <span>Gratuito</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-1.5">
              <CheckCircle className="h-4 w-4 text-success" />
              <span>5 minutos</span>
            </div>
            <div className="h-4 w-px bg-border" />
            <div className="flex items-center gap-1.5">
              <CheckCircle className="h-4 w-4 text-success" />
              <span>Sin registro</span>
            </div>
          </div>

          {/* Features Grid */}
          <div className="mt-20 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="group bg-card rounded-xl border border-border p-7 text-left hover:border-gold/50 hover:shadow-md transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-secondary/10 text-blue-secondary mb-5 group-hover:bg-blue-secondary group-hover:text-white transition-all">
                <ClipboardCheck className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-3">
                Evaluación integral
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Analiza el tamaño, sector y actividades de riesgo de la empresa para un diagnóstico preciso y personalizado.
              </p>
            </div>

            <div className="group bg-card rounded-xl border border-border p-7 text-left hover:border-gold/50 hover:shadow-md transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-gold/15 text-gold-dark mb-5 group-hover:bg-gold group-hover:text-primary transition-all">
                <Scale className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-3">
                Base legal peruana
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Cada recomendación está respaldada por la Ley 29783, DS 005-2012-TR y normativa sectorial vigente.
              </p>
            </div>

            <div className="group bg-card rounded-xl border border-border p-7 text-left hover:border-gold/50 hover:shadow-md transition-all">
              <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-success/10 text-success mb-5 group-hover:bg-success group-hover:text-white transition-all">
                <FileCheck className="h-6 w-6" />
              </div>
              <h3 className="font-serif text-lg font-semibold text-foreground mb-3">
                Paquete documental
              </h3>
              <p className="text-sm text-muted-foreground leading-relaxed">
                Genera automáticamente la lista de documentos requeridos según las características específicas de tu empresa.
              </p>
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="border-t border-border bg-card">
        <div className="mx-auto max-w-6xl px-6 py-5">
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 relative">
            <p className="text-sm text-muted-foreground">
              Preparado para <span className="font-semibold text-primary">SUNAFIL</span> y auditorías de cumplimiento legal
            </p>
            <div className="flex items-center gap-2 text-xs text-muted-foreground">
              <span className="font-mono">Ley 29783</span>
              <span>•</span>
              <span className="font-mono">DS 005-2012-TR</span>
            </div>
            <span className="text-xs text-muted-foreground/60 absolute bottom-1 right-6">v1.0</span>
          </div>
        </div>
      </footer>
    </div>
  )
}
