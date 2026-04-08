"use client"

import { createContext, useContext, useState, ReactNode } from "react"

// Types
export interface CompanyInfo {
  razonSocial: string
  ruc: string
  departamento: string
  actividadPrincipal: string
}

export interface DimensionInfo {
  trabajadores: number
  umbral: "menos20" | "20mas" | "50mas" | "100mas" | "" | null
}

export interface SectorInfo {
  sector: string
  esAltoRiesgo: boolean
  requiereSCTR: boolean
}

export interface RiskActivity {
  id: string
  name: string
  value: "si" | "no" | "no_sabe"
}

export interface ExistingImplementation {
  risst: "si" | "no" | "no_sabe"
  comiteOSupervisor: "si" | "no" | "no_sabe"
  iperc: "si" | "no" | "no_sabe"
  examenesMedicos: "si" | "no" | "no_sabe"
}

export interface DiagnosticResult {
  documentosRequeridos: number
  reglasActivadas: number
  nivelCumplimiento: number
  brechasCriticas: string[]
  documentos: {
    categoria: string
    items: { nombre: string; nivel: "critico" | "obligatorio" | "recomendado"; referenciaLegal?: string }[]
  }[]
  reglas: { nombre: string; razon: string; referenciaLegal: string }[]
}

export interface WizardState {
  currentStep: number
  guidedMode: boolean
  company: CompanyInfo
  dimension: DimensionInfo
  sector: SectorInfo
  riskActivities: RiskActivity[]
  existingImplementation: ExistingImplementation
  diagnosticResult: DiagnosticResult | null
}

const defaultRiskActivities: RiskActivity[] = [
  { id: "altura", name: "Trabajo en altura (>1.80m)", value: "no_sabe" },
  { id: "caliente", name: "Trabajo en caliente (soldadura, corte)", value: "no_sabe" },
  { id: "confinados", name: "Espacios confinados", value: "no_sabe" },
  { id: "electrico", name: "Riesgo eléctrico", value: "no_sabe" },
  { id: "quimicos", name: "Manipulación de químicos peligrosos", value: "no_sabe" },
  { id: "ruido", name: "Exposición a ruido (>85 dB)", value: "no_sabe" },
  { id: "polvo", name: "Exposición a polvo/partículas", value: "no_sabe" }
]

const initialState: WizardState = {
  currentStep: 0,
  guidedMode: true,
  company: { razonSocial: "", ruc: "", departamento: "", actividadPrincipal: "" },
  dimension: { trabajadores: 0, umbral: "" },
  sector: { sector: "", esAltoRiesgo: false, requiereSCTR: false },
  riskActivities: defaultRiskActivities,
  existingImplementation: { risst: "no_sabe", comiteOSupervisor: "no_sabe", iperc: "no_sabe", examenesMedicos: "no_sabe" },
  diagnosticResult: null
}

interface WizardContextType {
  state: WizardState
  setState: React.Dispatch<React.SetStateAction<WizardState>>
  nextStep: () => void
  prevStep: () => void
  goToStep: (step: number) => void
  toggleGuidedMode: () => void
  updateCompany: (data: Partial<CompanyInfo>) => void
  updateDimension: (data: Partial<DimensionInfo>) => void
  updateSector: (data: Partial<SectorInfo>) => void
  updateRiskActivity: (id: string, value: "si" | "no" | "no_sabe") => void
  updateExistingImplementation: (data: Partial<ExistingImplementation>) => void
  generateDiagnostic: () => void
  resetWizard: () => void
}

const WizardContext = createContext<WizardContextType | undefined>(undefined)

export function WizardProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WizardState>(initialState)

  const nextStep = () => {
    setState(prev => ({ ...prev, currentStep: prev.currentStep + 1 }))
  }

  const prevStep = () => {
    setState(prev => ({ ...prev, currentStep: Math.max(0, prev.currentStep - 1) }))
  }

  const goToStep = (step: number) => {
    setState(prev => ({ ...prev, currentStep: step }))
  }

  const toggleGuidedMode = () => {
    setState(prev => ({ ...prev, guidedMode: !prev.guidedMode }))
  }

  const updateCompany = (data: Partial<CompanyInfo>) => {
    setState(prev => ({ ...prev, company: { ...prev.company, ...data } }))
  }

  const updateDimension = (data: Partial<DimensionInfo>) => {
    setState(prev => {
      const newDimension = { ...prev.dimension, ...data }
      if (data.trabajadores !== undefined) {
        const t = data.trabajadores
        if (t < 20) newDimension.umbral = "menos20"
        else if (t < 50) newDimension.umbral = "20mas"
        else if (t < 100) newDimension.umbral = "50mas"
        else newDimension.umbral = "100mas"
      }
      return { ...prev, dimension: newDimension }
    })
  }

  const updateSector = (data: Partial<SectorInfo>) => {
    setState(prev => ({ ...prev, sector: { ...prev.sector, ...data } }))
  }

  const updateRiskActivity = (id: string, value: "si" | "no" | "no_sabe") => {
    setState(prev => ({
      ...prev,
      riskActivities: prev.riskActivities.map(a => a.id === id ? { ...a, value } : a)
    }))
  }

  const updateExistingImplementation = (data: Partial<ExistingImplementation>) => {
    setState(prev => ({ ...prev, existingImplementation: { ...prev.existingImplementation, ...data } }))
  }

  const generateDiagnostic = () => {
    setState(prev => {
      const { dimension, sector, riskActivities, existingImplementation } = prev

      const reglas: DiagnosticResult["reglas"] = []
      const documentos: DiagnosticResult["documentos"] = []
      const brechasCriticas: string[] = []

      const docBase = {
        categoria: "Documentacion base del SGSST",
        items: [
          { nombre: "Politica de SST", nivel: "obligatorio" as const, referenciaLegal: "Ley 29783, Art. 22" },
          { nombre: "Objetivos y metas de SST", nivel: "obligatorio" as const, referenciaLegal: "Ley 29783, Art. 22" },
          { nombre: "IPERC Base (matriz de riesgos)", nivel: "critico" as const, referenciaLegal: "Ley 29783, Art. 57" },
          { nombre: "Mapa de riesgos", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 35" },
          { nombre: "Plan anual de SST", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 32" },
          { nombre: "Programa anual de SST", nivel: "obligatorio" as const, referenciaLegal: "Ley 29783, Art. 22" }
        ]
      }
      documentos.push(docBase)

      if (dimension.umbral === "menos20") {
        reglas.push({ nombre: "Supervisor de SST requerido", razon: "Empresas con menos de 20 trabajadores deben designar un Supervisor de SST", referenciaLegal: "Ley 29783, Art. 30" })
        documentos.push({ categoria: "Supervisor SST", items: [
          { nombre: "Acta de designacion del Supervisor SST", nivel: "critico" as const, referenciaLegal: "Ley 29783, Art. 30" },
          { nombre: "Libro de actas del Supervisor", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR" }
        ]})
      } else {
        reglas.push({ nombre: "Comite de SST requerido", razon: "Empresas con 20 o mas trabajadores deben constituir un Comite de SST", referenciaLegal: "Ley 29783, Art. 29" })
        documentos.push({ categoria: "Comite SST", items: [
          { nombre: "Acta de eleccion de representantes", nivel: "critico" as const, referenciaLegal: "Ley 29783, Art. 29" },
          { nombre: "Acta de instalacion del Comite SST", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR, Art. 49" },
          { nombre: "Reglamento interno del Comite", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 43" },
          { nombre: "Libro de actas del Comite", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR" }
        ]})
        if (dimension.umbral === "20mas" || dimension.umbral === "50mas" || dimension.umbral === "100mas") {
          reglas.push({ nombre: "RISST obligatorio", razon: "Empresas con 20 o mas trabajadores deben contar con RISST", referenciaLegal: "Ley 29783, Art. 34" })
          documentos.push({ categoria: "RISST", items: [
            { nombre: "Reglamento Interno de SST (RISST)", nivel: "critico" as const, referenciaLegal: "Ley 29783, Art. 34" },
            { nombre: "Constancia de entrega del RISST", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR" }
          ]})
        }
      }

      if (dimension.umbral === "100mas") {
        reglas.push({ nombre: "Auditoria SST obligatoria", razon: "Empresas con 100 o mas trabajadores deben realizar auditorias periodicas del SGSST", referenciaLegal: "DS 014-2013-TR" })
      }

      if (sector.esAltoRiesgo) {
        reglas.push({ nombre: "SCTR obligatorio", razon: `El sector ${sector.sector} esta clasificado como actividad de alto riesgo`, referenciaLegal: "Ley 26790, DS 009-97-SA" })
        documentos.push({ categoria: "SCTR y Notificaciones", items: [
          { nombre: "Poliza SCTR Salud", nivel: "critico" as const, referenciaLegal: "Ley 26790" },
          { nombre: "Poliza SCTR Pension", nivel: "critico" as const, referenciaLegal: "Ley 26790" },
          { nombre: "Registro de entrega de SCTR", nivel: "obligatorio" as const, referenciaLegal: "DS 009-97-SA" }
        ]})
        brechasCriticas.push("SCTR obligatorio por actividad de alto riesgo")
      }

      if (sector.sector === "construccion") {
        reglas.push({ nombre: "Plan de Seguridad de Obra requerido", razon: "Obras de construccion requieren un Plan de Seguridad y Salud especifico", referenciaLegal: "Norma G.050" })
        documentos.push({ categoria: "Requisitos sectoriales - Construccion", items: [
          { nombre: "Plan de Seguridad y Salud en la Obra", nivel: "critico" as const, referenciaLegal: "Norma G.050" },
          { nombre: "Analisis de Trabajo Seguro (ATS)", nivel: "obligatorio" as const, referenciaLegal: "Norma G.050" },
          { nombre: "Charlas de 5 minutos", nivel: "obligatorio" as const, referenciaLegal: "Norma G.050" }
        ]})
      }

      if (sector.sector === "salud") {
        reglas.push({ nombre: "Protocolo de bioseguridad requerido", razon: "Establecimientos de salud requieren protocolos especificos de bioseguridad", referenciaLegal: "RM 448-2020-MINSA" })
        documentos.push({ categoria: "Requisitos sectoriales - Salud", items: [
          { nombre: "Plan de bioseguridad", nivel: "critico" as const, referenciaLegal: "RM 448-2020-MINSA" },
          { nombre: "Protocolo de manejo de residuos biocontaminados", nivel: "obligatorio" as const, referenciaLegal: "NTS 144-MINSA" }
        ]})
      }

      const activeRisks = riskActivities.filter(a => a.value === "si")

      if (activeRisks.find(a => a.id === "altura")) {
        reglas.push({ nombre: "Permiso de trabajo en altura", razon: "La empresa realiza trabajos en altura que requieren control especial", referenciaLegal: "DS 011-2019-TR" })
        documentos.push({ categoria: "Formatos operativos - Trabajo en altura", items: [
          { nombre: "Permiso de trabajo en altura (PETAR)", nivel: "critico" as const, referenciaLegal: "DS 011-2019-TR" },
          { nombre: "Checklist de arnes y linea de vida", nivel: "obligatorio" as const },
          { nombre: "Registro de capacitacion en altura", nivel: "obligatorio" as const }
        ]})
      }

      if (activeRisks.find(a => a.id === "caliente")) {
        reglas.push({ nombre: "Permiso de trabajo en caliente", razon: "La empresa realiza trabajos en caliente que requieren control especial", referenciaLegal: "DS 005-2012-TR" })
        documentos.push({ categoria: "Formatos operativos - Trabajo en caliente", items: [
          { nombre: "Permiso de trabajo en caliente", nivel: "critico" as const },
          { nombre: "Checklist de equipos de soldadura", nivel: "obligatorio" as const }
        ]})
      }

      if (activeRisks.find(a => a.id === "confinados")) {
        reglas.push({ nombre: "Permiso de espacios confinados", razon: "La empresa realiza trabajos en espacios confinados que requieren control especial", referenciaLegal: "DS 005-2012-TR" })
        documentos.push({ categoria: "Formatos operativos - Espacios confinados", items: [
          { nombre: "Permiso de ingreso a espacio confinado", nivel: "critico" as const },
          { nombre: "Procedimiento de rescate", nivel: "obligatorio" as const },
          { nombre: "Registro de monitoreo atmosferico", nivel: "obligatorio" as const }
        ]})
      }

      if (activeRisks.find(a => a.id === "quimicos")) {
        reglas.push({ nombre: "Hojas de seguridad (MSDS) requeridas", razon: "La empresa manipula sustancias quimicas peligrosas", referenciaLegal: "DS 015-2005-SA" })
        documentos.push({ categoria: "Formatos operativos - Quimicos", items: [
          { nombre: "Hojas de datos de seguridad (MSDS/SDS)", nivel: "critico" as const, referenciaLegal: "DS 015-2005-SA" },
          { nombre: "Inventario de sustancias quimicas", nivel: "obligatorio" as const },
          { nombre: "Procedimiento de manejo de derrames", nivel: "obligatorio" as const }
        ]})
      }

      if (activeRisks.find(a => a.id === "ruido")) {
        reglas.push({ nombre: "Programa de conservacion auditiva", razon: "La empresa tiene exposicion a ruido ocupacional superior a 85 dB", referenciaLegal: "RM 375-2008-TR" })
        documentos.push({ categoria: "Formatos operativos - Ruido", items: [
          { nombre: "Programa de conservacion auditiva", nivel: "obligatorio" as const, referenciaLegal: "RM 375-2008-TR" },
          { nombre: "Registro de monitoreo de ruido", nivel: "obligatorio" as const }
        ]})
      }

      documentos.push({ categoria: "Registros obligatorios", items: [
        { nombre: "Registro de accidentes de trabajo", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
        { nombre: "Registro de enfermedades ocupacionales", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
        { nombre: "Registro de incidentes peligrosos", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
        { nombre: "Registro de capacitaciones SST", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
        { nombre: "Registro de examenes medicos", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
        { nombre: "Registro de entrega de EPP", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
        { nombre: "Registro de inspecciones internas", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
        { nombre: "Registro de simulacros de emergencia", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" }
      ]})

      if (existingImplementation.risst === "no" && (dimension.umbral === "20mas" || dimension.umbral === "50mas" || dimension.umbral === "100mas")) {
        brechasCriticas.push("No cuenta con RISST (obligatorio por tener 20+ trabajadores)")
      }
      if (existingImplementation.comiteOSupervisor === "no") {
        brechasCriticas.push("No cuenta con Comite o Supervisor SST")
      }
      if (existingImplementation.iperc === "no") {
        brechasCriticas.push("No cuenta con IPERC (matriz de riesgos)")
      }
      if (existingImplementation.examenesMedicos === "no") {
        brechasCriticas.push("No realiza examenes medicos ocupacionales")
      }

      const totalDocs = documentos.reduce((acc, cat) => acc + cat.items.length, 0)

      let cumplimiento = 100
      if (existingImplementation.risst === "no") cumplimiento -= 15
      if (existingImplementation.comiteOSupervisor === "no") cumplimiento -= 20
      if (existingImplementation.iperc === "no") cumplimiento -= 25
      if (existingImplementation.examenesMedicos === "no") cumplimiento -= 15
      cumplimiento = Math.max(0, cumplimiento)

      return {
        ...prev,
        diagnosticResult: {
          documentosRequeridos: totalDocs,
          reglasActivadas: reglas.length,
          nivelCumplimiento: cumplimiento,
          brechasCriticas,
          documentos,
          reglas
        }
      }
    })
  }

  const resetWizard = () => {
    setState(initialState)
  }

  return (
    <WizardContext.Provider value={{
      state,
      setState,
      nextStep,
      prevStep,
      goToStep,
      toggleGuidedMode,
      updateCompany,
      updateDimension,
      updateSector,
      updateRiskActivity,
      updateExistingImplementation,
      generateDiagnostic,
      resetWizard
    }}>
      {children}
    </WizardContext.Provider>
  )
}

export function useWizard() {
  const context = useContext(WizardContext)
  if (context === undefined) {
    throw new Error("useWizard must be used within a WizardProvider")
  }
  return context
}
