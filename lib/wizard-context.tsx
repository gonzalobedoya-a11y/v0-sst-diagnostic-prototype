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

      // ========================================
      // DOCUMENTACION BASE DEL SGSST (TODOS)
      // ========================================
      documentos.push({
        categoria: "Documentacion base del SGSST",
        items: [
          { nombre: "Politica de SST", nivel: "obligatorio" as const, referenciaLegal: "Ley 29783, Art. 22" },
          { nombre: "Objetivos y metas de SST", nivel: "obligatorio" as const, referenciaLegal: "Ley 29783, Art. 22" },
          { nombre: "IPERC Base (matriz de riesgos)", nivel: "critico" as const, referenciaLegal: "Ley 29783, Art. 57" },
          { nombre: "Mapa de riesgos", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 35" },
          { nombre: "Plan anual de SST", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 32" },
          { nombre: "Programa anual de SST", nivel: "obligatorio" as const, referenciaLegal: "Ley 29783, Art. 22" }
        ]
      })

      // ========================================
      // REGLA 1: EXAMENES MEDICOS OCUPACIONALES (TODOS)
      // Art. 2 DS 005-2012-TR - obligatorios para TODOS sin importar numero de trabajadores
      // ========================================
      reglas.push({ 
        nombre: "Examenes medicos ocupacionales obligatorios", 
        razon: "Todos los empleadores deben realizar examenes medicos ocupacionales sin importar el numero de trabajadores", 
        referenciaLegal: "DS 005-2012-TR, Art. 2 y RM 050-2013-TR" 
      })
      documentos.push({
        categoria: "Examenes medicos ocupacionales",
        items: [
          { nombre: "Programa de examenes medicos ocupacionales", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR, Art. 2" },
          { nombre: "Registro de examenes medicos pre-ocupacionales", nivel: "critico" as const, referenciaLegal: "RM 050-2013-TR" },
          { nombre: "Registro de examenes medicos periodicos", nivel: "critico" as const, referenciaLegal: "RM 050-2013-TR" },
          { nombre: "Registro de examenes medicos post-ocupacionales", nivel: "obligatorio" as const, referenciaLegal: "RM 050-2013-TR" }
        ]
      })

      // ========================================
      // REGLA 2: CAPACITACIONES MINIMAS OBLIGATORIAS (4 ANUALES - TODOS)
      // Art. 27 Ley 29783 + Art. 42 DS 005-2012-TR
      // ========================================
      reglas.push({ 
        nombre: "Minimo 4 capacitaciones SST anuales", 
        razon: "Todo empleador debe capacitar a sus trabajadores en SST minimo 4 veces al año", 
        referenciaLegal: "Ley 29783, Art. 27 y DS 005-2012-TR, Art. 42" 
      })
      
      const capacitacionesItems: DiagnosticResult["documentos"][0]["items"] = [
        { nombre: "Capacitacion 1: Induccion SST al puesto de trabajo", nivel: "critico" as const, referenciaLegal: "Ley 29783, Art. 27" },
        { nombre: "Capacitacion 2: Identificacion de peligros y evaluacion de riesgos (IPERC)", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR, Art. 42" },
        { nombre: "Capacitacion 3: Uso correcto de equipos de proteccion personal (EPP)", nivel: "obligatorio" as const, referenciaLegal: "Ley 29783, Art. 27" },
        { nombre: "Capacitacion 4: Respuesta ante emergencias y primeros auxilios", nivel: "obligatorio" as const, referenciaLegal: "Ley 29783, Art. 27" },
        { nombre: "Plan anual de capacitacion SST", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR, Art. 42 inc. f)" },
        { nombre: "Registro de induccion, capacitacion, entrenamiento y simulacros", nivel: "obligatorio" as const, referenciaLegal: "RM 050-2013-TR, Art. 33 inc. g)" }
      ]

      // ========================================
      // REGLA 3: CAPACITACIONES ADICIONALES SEGUN RIESGOS DETECTADOS
      // ========================================
      const activeRisks = riskActivities.filter(a => a.value === "si")

      if (activeRisks.find(a => a.id === "altura")) {
        capacitacionesItems.push({ 
          nombre: "Capacitacion especifica: Trabajo en altura y uso de arnes", 
          nivel: "critico" as const, 
          referenciaLegal: "DS 011-2019-TR" 
        })
      }

      if (activeRisks.find(a => a.id === "caliente")) {
        capacitacionesItems.push({ 
          nombre: "Capacitacion especifica: Prevencion y control de incendios", 
          nivel: "obligatorio" as const, 
          referenciaLegal: "DS 005-2012-TR" 
        })
      }

      if (activeRisks.find(a => a.id === "confinados")) {
        capacitacionesItems.push({ 
          nombre: "Capacitacion especifica: Trabajos en espacios confinados", 
          nivel: "critico" as const, 
          referenciaLegal: "DS 005-2012-TR" 
        })
      }

      if (activeRisks.find(a => a.id === "electrico")) {
        capacitacionesItems.push({ 
          nombre: "Capacitacion especifica: Seguridad electrica y bloqueo/etiquetado (LOTO)", 
          nivel: "critico" as const, 
          referenciaLegal: "DS 005-2012-TR" 
        })
      }

      if (activeRisks.find(a => a.id === "quimicos")) {
        capacitacionesItems.push({ 
          nombre: "Capacitacion especifica: Manejo seguro de sustancias quimicas y lectura de MSDS", 
          nivel: "obligatorio" as const, 
          referenciaLegal: "DS 015-2005-SA" 
        })
      }

      if (activeRisks.find(a => a.id === "ruido")) {
        capacitacionesItems.push({ 
          nombre: "Capacitacion especifica: Conservacion auditiva y uso de proteccion auditiva", 
          nivel: "obligatorio" as const, 
          referenciaLegal: "RM 375-2008-TR" 
        })
      }

      // ========================================
      // REGLA 4: CAPACITACIONES ADICIONALES SEGUN SECTOR
      // ========================================
      if (sector.sector === "construccion") {
        capacitacionesItems.push({ 
          nombre: "Capacitacion: Norma G.050 Seguridad en construccion", 
          nivel: "critico" as const, 
          referenciaLegal: "Norma G.050" 
        })
      }

      if (sector.sector === "salud") {
        capacitacionesItems.push({ 
          nombre: "Capacitacion: Bioseguridad y manejo de residuos biocontaminados", 
          nivel: "critico" as const, 
          referenciaLegal: "RM 448-2020-MINSA" 
        })
      }

      if (sector.sector === "mineria") {
        capacitacionesItems.push({ 
          nombre: "Capacitacion: Reglamento de Seguridad y Salud Ocupacional en Mineria", 
          nivel: "critico" as const, 
          referenciaLegal: "DS 024-2016-EM" 
        })
      }

      documentos.push({
        categoria: "Capacitaciones obligatorias SST (minimo 4 anuales)",
        items: capacitacionesItems
      })

      // ========================================
      // REGLA 5: REGISTROS OBLIGATORIOS (Art. 33 DS 005-2012-TR) - TODOS
      // 8 registros obligatorios para todos sin excepcion
      // ========================================
      reglas.push({ 
        nombre: "8 registros obligatorios SST", 
        razon: "Todo empleador debe mantener los 8 registros obligatorios del SGSST", 
        referenciaLegal: "DS 005-2012-TR, Art. 33" 
      })
      documentos.push({
        categoria: "Registros obligatorios SST (Art. 33 DS 005-2012-TR)",
        items: [
          { nombre: "a) Registro de accidentes de trabajo, enfermedades ocupacionales e incidentes peligrosos", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR, Art. 33 - Conservar 10-20 años" },
          { nombre: "b) Registro de examenes medicos ocupacionales", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
          { nombre: "c) Registro de monitoreo de agentes fisicos, quimicos, biologicos, psicosociales y disergonomicos", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
          { nombre: "d) Registro de inspecciones internas SST", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
          { nombre: "e) Registro de estadisticas de seguridad y salud", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
          { nombre: "f) Registro de equipos de seguridad o emergencia", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
          { nombre: "g) Registro de induccion, capacitacion, entrenamiento y simulacros", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
          { nombre: "h) Registro de auditorias", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 33 - Solo si aplica" }
        ]
      })

      // ========================================
      // REGLA 6: COMITE VS SUPERVISOR (segun numero de trabajadores)
      // ========================================
      if (dimension.umbral === "menos20") {
        // Menos de 20 trabajadores -> Supervisor SST
        reglas.push({ 
          nombre: "Supervisor de SST obligatorio", 
          razon: "Empresas con menos de 20 trabajadores deben designar un Supervisor de SST", 
          referenciaLegal: "Ley 29783, Art. 30" 
        })
        documentos.push({
          categoria: "Supervisor SST",
          items: [
            { nombre: "Acta de designacion del Supervisor SST", nivel: "critico" as const, referenciaLegal: "Ley 29783, Art. 30" },
            { nombre: "Libro de actas del Supervisor", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR" }
          ]
        })
      } else {
        // 20 o mas trabajadores -> Comite SST
        reglas.push({ 
          nombre: "Comite de SST obligatorio", 
          razon: "Empresas con 20 o mas trabajadores deben constituir un Comite de SST", 
          referenciaLegal: "Ley 29783, Art. 29" 
        })
        documentos.push({
          categoria: "Comite SST",
          items: [
            { nombre: "Acta de eleccion de representantes de trabajadores", nivel: "critico" as const, referenciaLegal: "Ley 29783, Art. 29" },
            { nombre: "Acta de instalacion del Comite SST", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR, Art. 49" },
            { nombre: "Reglamento interno del Comite SST", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 43" },
            { nombre: "Libro de actas del Comite SST", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR" }
          ]
        })

        // 20+ trabajadores -> RISST obligatorio
        reglas.push({ 
          nombre: "RISST obligatorio", 
          razon: "Empresas con 20 o mas trabajadores deben contar con Reglamento Interno de SST", 
          referenciaLegal: "Ley 29783, Art. 34" 
        })
        documentos.push({
          categoria: "Reglamento Interno de SST (RISST)",
          items: [
            { nombre: "Reglamento Interno de SST (RISST)", nivel: "critico" as const, referenciaLegal: "Ley 29783, Art. 34" },
            { nombre: "Constancia de entrega del RISST a trabajadores", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR" }
          ]
        })
      }

      // 100+ trabajadores -> Auditoria SST anual obligatoria
      if (dimension.umbral === "100mas") {
        reglas.push({ 
          nombre: "Auditoria SST anual obligatoria", 
          razon: "Empresas con 100 o mas trabajadores deben realizar auditorias periodicas del SGSST", 
          referenciaLegal: "DS 014-2013-TR" 
        })
        documentos.push({
          categoria: "Auditoria SST",
          items: [
            { nombre: "Informe de auditoria SST anual", nivel: "critico" as const, referenciaLegal: "DS 014-2013-TR" },
            { nombre: "Plan de accion para hallazgos de auditoria", nivel: "obligatorio" as const, referenciaLegal: "DS 014-2013-TR" }
          ]
        })
      }

      // ========================================
      // REGLA 7: SCTR (Seguro Complementario de Trabajo de Riesgo)
      // Solo para actividades de alto riesgo segun Anexo 5 Ley 26790
      // ========================================
      const sectoresAltoRiesgo = ["construccion", "mineria", "pesca", "electricidad", "manufactura"]
      if (sector.esAltoRiesgo || sectoresAltoRiesgo.includes(sector.sector)) {
        reglas.push({ 
          nombre: "SCTR Salud y Pension obligatorio", 
          razon: `El sector ${sector.sector} esta clasificado como actividad de alto riesgo segun Anexo 5 de la Ley 26790`, 
          referenciaLegal: "Ley 26790, DS 009-97-SA, Anexo 5" 
        })
        documentos.push({
          categoria: "SCTR - Seguro Complementario de Trabajo de Riesgo",
          items: [
            { nombre: "Poliza SCTR Salud vigente", nivel: "critico" as const, referenciaLegal: "Ley 26790" },
            { nombre: "Poliza SCTR Pension vigente", nivel: "critico" as const, referenciaLegal: "Ley 26790" },
            { nombre: "Constancia de cobertura SCTR por trabajador", nivel: "obligatorio" as const, referenciaLegal: "DS 009-97-SA" }
          ]
        })
        brechasCriticas.push("SCTR obligatorio por actividad de alto riesgo")
      }

      // ========================================
      // REQUISITOS SECTORIALES ADICIONALES
      // ========================================
      if (sector.sector === "construccion") {
        reglas.push({ 
          nombre: "Plan de Seguridad de Obra (Norma G.050)", 
          razon: "Obras de construccion requieren un Plan de Seguridad y Salud especifico segun Norma G.050", 
          referenciaLegal: "Norma G.050" 
        })
        documentos.push({
          categoria: "Requisitos sectoriales - Construccion",
          items: [
            { nombre: "Plan de Seguridad y Salud en la Obra", nivel: "critico" as const, referenciaLegal: "Norma G.050" },
            { nombre: "Analisis de Trabajo Seguro (ATS)", nivel: "obligatorio" as const, referenciaLegal: "Norma G.050" },
            { nombre: "Registro de charlas de 5 minutos", nivel: "obligatorio" as const, referenciaLegal: "Norma G.050" }
          ]
        })
      }

      if (sector.sector === "salud") {
        reglas.push({ 
          nombre: "Protocolo de bioseguridad obligatorio", 
          razon: "Establecimientos de salud requieren protocolos especificos de bioseguridad", 
          referenciaLegal: "RM 448-2020-MINSA" 
        })
        documentos.push({
          categoria: "Requisitos sectoriales - Salud",
          items: [
            { nombre: "Plan de bioseguridad", nivel: "critico" as const, referenciaLegal: "RM 448-2020-MINSA" },
            { nombre: "Protocolo de manejo de residuos biocontaminados", nivel: "critico" as const, referenciaLegal: "NTS 144-MINSA" },
            { nombre: "Registro de vacunacion del personal", nivel: "obligatorio" as const, referenciaLegal: "RM 448-2020-MINSA" }
          ]
        })
      }

      if (sector.sector === "mineria") {
        reglas.push({ 
          nombre: "Reglamento de SSO en Mineria", 
          razon: "Actividades mineras deben cumplir con el Reglamento de Seguridad y Salud Ocupacional en Mineria", 
          referenciaLegal: "DS 024-2016-EM" 
        })
        documentos.push({
          categoria: "Requisitos sectoriales - Mineria",
          items: [
            { nombre: "Programa Anual de Seguridad y Salud Ocupacional (PASSO)", nivel: "critico" as const, referenciaLegal: "DS 024-2016-EM" },
            { nombre: "IPERC Continuo", nivel: "critico" as const, referenciaLegal: "DS 024-2016-EM" },
            { nombre: "PETS - Procedimientos Escritos de Trabajo Seguro", nivel: "obligatorio" as const, referenciaLegal: "DS 024-2016-EM" }
          ]
        })
      }

      // ========================================
      // FORMATOS OPERATIVOS SEGUN RIESGOS DETECTADOS
      // ========================================
      if (activeRisks.find(a => a.id === "altura")) {
        reglas.push({ 
          nombre: "Permiso de trabajo en altura (PETAR)", 
          razon: "La empresa realiza trabajos en altura que requieren control especial", 
          referenciaLegal: "DS 011-2019-TR" 
        })
        documentos.push({
          categoria: "Formatos operativos - Trabajo en altura",
          items: [
            { nombre: "Permiso de trabajo en altura (PETAR)", nivel: "critico" as const, referenciaLegal: "DS 011-2019-TR" },
            { nombre: "Checklist de inspeccion de arnes y linea de vida", nivel: "obligatorio" as const, referenciaLegal: "DS 011-2019-TR" },
            { nombre: "Procedimiento de trabajo seguro en altura", nivel: "obligatorio" as const, referenciaLegal: "DS 011-2019-TR" }
          ]
        })
      }

      if (activeRisks.find(a => a.id === "caliente")) {
        reglas.push({ 
          nombre: "Permiso de trabajo en caliente", 
          razon: "La empresa realiza trabajos en caliente (soldadura, corte, esmerilado) que requieren control especial", 
          referenciaLegal: "DS 005-2012-TR" 
        })
        documentos.push({
          categoria: "Formatos operativos - Trabajo en caliente",
          items: [
            { nombre: "Permiso de trabajo en caliente", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR" },
            { nombre: "Checklist de equipos de soldadura y corte", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR" },
            { nombre: "Procedimiento de prevencion de incendios", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR" }
          ]
        })
      }

      if (activeRisks.find(a => a.id === "confinados")) {
        reglas.push({ 
          nombre: "Permiso de ingreso a espacio confinado", 
          razon: "La empresa realiza trabajos en espacios confinados que requieren control especial", 
          referenciaLegal: "DS 005-2012-TR" 
        })
        documentos.push({
          categoria: "Formatos operativos - Espacios confinados",
          items: [
            { nombre: "Permiso de ingreso a espacio confinado", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR" },
            { nombre: "Procedimiento de rescate en espacio confinado", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR" },
            { nombre: "Registro de monitoreo atmosferico", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR" }
          ]
        })
      }

      if (activeRisks.find(a => a.id === "electrico")) {
        reglas.push({ 
          nombre: "Procedimiento de seguridad electrica (LOTO)", 
          razon: "La empresa tiene exposicion a riesgo electrico que requiere controles especiales", 
          referenciaLegal: "DS 005-2012-TR" 
        })
        documentos.push({
          categoria: "Formatos operativos - Riesgo electrico",
          items: [
            { nombre: "Procedimiento de bloqueo y etiquetado (LOTO)", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR" },
            { nombre: "Permiso de trabajo electrico", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR" },
            { nombre: "Checklist de herramientas electricas", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR" }
          ]
        })
      }

      if (activeRisks.find(a => a.id === "quimicos")) {
        reglas.push({ 
          nombre: "Hojas de seguridad (MSDS/SDS) requeridas", 
          razon: "La empresa manipula sustancias quimicas peligrosas", 
          referenciaLegal: "DS 015-2005-SA" 
        })
        documentos.push({
          categoria: "Formatos operativos - Sustancias quimicas",
          items: [
            { nombre: "Hojas de datos de seguridad (MSDS/SDS) actualizadas", nivel: "critico" as const, referenciaLegal: "DS 015-2005-SA" },
            { nombre: "Inventario de sustancias quimicas peligrosas", nivel: "obligatorio" as const, referenciaLegal: "DS 015-2005-SA" },
            { nombre: "Procedimiento de manejo de derrames", nivel: "obligatorio" as const, referenciaLegal: "DS 015-2005-SA" },
            { nombre: "Matriz de compatibilidad quimica", nivel: "recomendado" as const, referenciaLegal: "DS 015-2005-SA" }
          ]
        })
      }

      if (activeRisks.find(a => a.id === "ruido")) {
        reglas.push({ 
          nombre: "Programa de conservacion auditiva", 
          razon: "La empresa tiene exposicion a ruido ocupacional superior a 85 dB", 
          referenciaLegal: "RM 375-2008-TR" 
        })
        documentos.push({
          categoria: "Formatos operativos - Exposicion a ruido",
          items: [
            { nombre: "Programa de conservacion auditiva", nivel: "obligatorio" as const, referenciaLegal: "RM 375-2008-TR" },
            { nombre: "Informe de monitoreo de ruido ocupacional", nivel: "obligatorio" as const, referenciaLegal: "RM 375-2008-TR" },
            { nombre: "Registro de entrega de proteccion auditiva", nivel: "obligatorio" as const, referenciaLegal: "RM 375-2008-TR" }
          ]
        })
      }

      if (activeRisks.find(a => a.id === "polvo")) {
        reglas.push({ 
          nombre: "Programa de proteccion respiratoria", 
          razon: "La empresa tiene exposicion a polvo o particulas en suspension", 
          referenciaLegal: "RM 375-2008-TR" 
        })
        documentos.push({
          categoria: "Formatos operativos - Exposicion a polvo/particulas",
          items: [
            { nombre: "Programa de proteccion respiratoria", nivel: "obligatorio" as const, referenciaLegal: "RM 375-2008-TR" },
            { nombre: "Informe de monitoreo de particulas respirables", nivel: "obligatorio" as const, referenciaLegal: "RM 375-2008-TR" },
            { nombre: "Registro de entrega de proteccion respiratoria", nivel: "obligatorio" as const, referenciaLegal: "RM 375-2008-TR" }
          ]
        })
      }

      // ========================================
      // IDENTIFICACION DE BRECHAS CRITICAS
      // ========================================
      if (existingImplementation.risst === "no" && dimension.umbral !== "menos20") {
        brechasCriticas.push("No cuenta con RISST (obligatorio por tener 20+ trabajadores)")
      }
      if (existingImplementation.comiteOSupervisor === "no") {
        if (dimension.umbral === "menos20") {
          brechasCriticas.push("No cuenta con Supervisor SST designado")
        } else {
          brechasCriticas.push("No cuenta con Comite de SST constituido")
        }
      }
      if (existingImplementation.iperc === "no") {
        brechasCriticas.push("No cuenta con IPERC (matriz de identificacion de peligros y evaluacion de riesgos)")
      }
      if (existingImplementation.examenesMedicos === "no") {
        brechasCriticas.push("No realiza examenes medicos ocupacionales (obligatorio para TODOS)")
      }

      // ========================================
      // CALCULO DE METRICAS
      // ========================================
      const totalDocs = documentos.reduce((acc, cat) => acc + cat.items.length, 0)

      // Calculo de nivel de cumplimiento basado en brechas
      let cumplimiento = 100
      if (existingImplementation.risst === "no" && dimension.umbral !== "menos20") cumplimiento -= 15
      if (existingImplementation.comiteOSupervisor === "no") cumplimiento -= 20
      if (existingImplementation.iperc === "no") cumplimiento -= 25
      if (existingImplementation.examenesMedicos === "no") cumplimiento -= 20
      if (existingImplementation.risst === "no_sabe") cumplimiento -= 5
      if (existingImplementation.comiteOSupervisor === "no_sabe") cumplimiento -= 5
      if (existingImplementation.iperc === "no_sabe") cumplimiento -= 5
      if (existingImplementation.examenesMedicos === "no_sabe") cumplimiento -= 5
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
