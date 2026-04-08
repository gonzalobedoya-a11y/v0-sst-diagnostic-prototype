"use client"

import { useWizard } from "@/lib/wizard-context"
import { WizardNavigation } from "../wizard-navigation"
import { ContextualHelp } from "../contextual-help"
import { HelpTooltip } from "../help-tooltip"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import { Building2 } from "lucide-react"
import { useState } from "react"

const departamentos = [
  "Amazonas", "Áncash", "Apurímac", "Arequipa", "Ayacucho", "Cajamarca",
  "Callao", "Cusco", "Huancavelica", "Huánuco", "Ica", "Junín", "La Libertad",
  "Lambayeque", "Lima", "Loreto", "Madre de Dios", "Moquegua", "Pasco",
  "Piura", "Puno", "San Martín", "Tacna", "Tumbes", "Ucayali"
]

export function StepCompany() {
  const { state, updateCompany } = useWizard()

  const [form, setForm] = useState({
    razonSocial: state.company.razonSocial,
    ruc: state.company.ruc,
    departamento: state.company.departamento,
    actividadPrincipal: state.company.actividadPrincipal,
    nombreComercial: state.company.nombreComercial ?? "",
  })

  const [errors, setErrors] = useState<Record<string, string>>({})

  const handleChange = (field: string, value: string) => {
    setForm(prev => ({ ...prev, [field]: value }))
    if (errors[field]) {
      setErrors(prev => ({ ...prev, [field]: "" }))
    }
  }

  const validate = () => {
    const newErrors: Record<string, string> = {}

    if (!form.razonSocial.trim()) {
      newErrors.razonSocial = "La razón social es obligatoria"
    }
    if (!form.ruc.trim()) {
      newErrors.ruc = "El RUC es obligatorio"
    } else if (!/^\d{11}$/.test(form.ruc)) {
      newErrors.ruc = "El RUC debe tener 11 dígitos"
    }
    if (!form.departamento) {
      newErrors.departamento = "Selecciona un departamento"
    }
    if (!form.actividadPrincipal.trim()) {
      newErrors.actividadPrincipal = "La actividad principal es obligatoria"
    }

    setErrors(newErrors)

    if (Object.keys(newErrors).length === 0) {
      updateCompany(form)
      return true
    }

    return false
  }

  return (
    <div className="pb-24">
      <div className="mx-auto max-w-2xl px-6 py-8">
        <div className="mb-10">
          <div className="flex items-center gap-4 mb-5">
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-blue-secondary/10 text-blue-secondary shadow-sm">
              <Building2 className="h-6 w-6" />
            </div>
            <div>
              <p className="text-sm font-semibold text-gold-dark uppercase tracking-widest mb-0.5">
                Paso 1 de 6
              </p>
              <h2 className="font-serif text-2xl md:text-3xl font-bold text-primary">
                Identificación de la empresa
              </h2>
            </div>
          </div>

          {state.guidedMode && (
            <p className="text-muted-foreground leading-relaxed text-base pl-16">
              Ingresa los datos básicos de la empresa que será evaluada. Esta información
              nos ayudará a personalizar el diagnóstico según su ubicación y actividad.
            </p>
          )}
        </div>

        <div className="space-y-7 bg-card rounded-2xl border border-border p-8 shadow-sm">
          {/* Razón Social */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <Label htmlFor="razonSocial" className="text-sm font-semibold text-foreground">
                Razón social <span className="text-destructive">*</span>
              </Label>
              <HelpTooltip content="Nombre legal completo de la empresa según SUNAT" />
            </div>
            <Input
              id="razonSocial"
              value={form.razonSocial}
              onChange={(e) => handleChange("razonSocial", e.target.value)}
              placeholder="Ej: CONSTRUCTORA LOS ANDES S.A.C."
              className={`h-12 text-base ${errors.razonSocial ? "border-destructive focus-visible:ring-destructive" : "focus-visible:ring-gold"}`}
            />
            {errors.razonSocial && (
              <p className="text-sm text-destructive font-medium">{errors.razonSocial}</p>
            )}
          </div>

          {/* RUC */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <Label htmlFor="ruc" className="text-sm font-semibold text-foreground">
                RUC <span className="text-destructive">*</span>
              </Label>
              <HelpTooltip content="Registro Único de Contribuyente de 11 dígitos" />
            </div>
            <Input
              id="ruc"
              value={form.ruc}
              onChange={(e) => handleChange("ruc", e.target.value.replace(/\D/g, "").slice(0, 11))}
              placeholder="20123456789"
              maxLength={11}
              className={`h-12 text-base font-mono tracking-wider ${errors.ruc ? "border-destructive focus-visible:ring-destructive" : "focus-visible:ring-gold"}`}
            />
            {errors.ruc && (
              <p className="text-sm text-destructive font-medium">{errors.ruc}</p>
            )}
          </div>

          {/* Departamento */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <Label htmlFor="departamento" className="text-sm font-semibold text-foreground">
                Departamento <span className="text-destructive">*</span>
              </Label>
              <HelpTooltip content="Ubicación principal del centro de trabajo" />
            </div>
            <Select
              value={form.departamento}
              onValueChange={(value) => handleChange("departamento", value)}
            >
              <SelectTrigger className={`h-12 text-base ${errors.departamento ? "border-destructive" : ""}`}>
                <SelectValue placeholder="Selecciona un departamento" />
              </SelectTrigger>
              <SelectContent>
                {departamentos.map((dep) => (
                  <SelectItem key={dep} value={dep}>
                    {dep}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
            {errors.departamento && (
              <p className="text-sm text-destructive font-medium">{errors.departamento}</p>
            )}
          </div>

          {/* Actividad Principal */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <Label htmlFor="actividadPrincipal" className="text-sm font-semibold text-foreground">
                Actividad principal <span className="text-destructive">*</span>
              </Label>
              <HelpTooltip content="Describe brevemente a qué se dedica la empresa" />
            </div>
            <Input
              id="actividadPrincipal"
              value={form.actividadPrincipal}
              onChange={(e) => handleChange("actividadPrincipal", e.target.value)}
              placeholder="Ej: Construcción de edificaciones residenciales"
              className={`h-12 text-base ${errors.actividadPrincipal ? "border-destructive focus-visible:ring-destructive" : "focus-visible:ring-gold"}`}
            />
            {errors.actividadPrincipal && (
              <p className="text-sm text-destructive font-medium">{errors.actividadPrincipal}</p>
            )}
          </div>

          {/* Nombre Comercial (opcional) */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2">
              <Label htmlFor="nombreComercial" className="text-sm font-medium text-muted-foreground">
                Nombre comercial <span className="text-xs">(opcional)</span>
              </Label>
            </div>
            <Input
              id="nombreComercial"
              value={form.nombreComercial}
              onChange={(e) => handleChange("nombreComercial", e.target.value)}
              placeholder="Ej: Grupo Andes"
              className="h-12 text-base focus-visible:ring-gold"
            />
          </div>
        </div>

        <ContextualHelp type="tip" className="mt-8">
          <p>
            Puedes encontrar la razón social y el RUC exactos en la ficha RUC de SUNAT
            o en cualquier comprobante de pago de la empresa.
          </p>
        </ContextualHelp>
      </div>

      <WizardNavigation onNext={validate} />
    </div>
  )
}