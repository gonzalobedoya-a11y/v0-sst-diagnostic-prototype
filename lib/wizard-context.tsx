"use client"

import { createContext, useContext, useState, ReactNode } from "react"

export interface CompanyData {
  razonSocial: string
  ruc: string
  departamento: string
  actividadPrincipal: string
  nombreComercial?: string
}

export interface DimensionData {
  numeroTrabajadores: number | null
  umbral: "menos20" | "20mas" | "50mas" | "100mas" | null
}

export interface SectorData {
  sector: string | null
  esAltoRiesgo: boolean
}

export interface RiskActivity {
  id: string
  name: string
  description: string
  example: string
  commonError: string
  value: "si" | "no" | null
}

export interface ExistingImplementation {
  risst: "si" | "no" | null
  comiteOSupervisor: "si" | "no" | null
  iperc: "si" | "no" | null
  examenesMedicos: "si" | "no" | null
}

export interface DiagnosticResult {
  documentosRequeridos: number
  reglasActivadas: number
  nivelCumplimiento: number
  brechasCriticas: string[]
  documentos: {
    categoria: string
    items: {
      nombre: string
      nivel: "critico" | "obligatorio" | "recomendado"
      referenciaLegal?: string
    }[]
  }[]
  reglas: {
    nombre: string
    razon: string
    referenciaLegal: string
  }[]
}

export interface WizardState {
  currentStep: number
  guidedMode: boolean
  company: CompanyData
  dimension: DimensionData
  sector: SectorData
  riskActivities: RiskActivity[]
  existingImplementation: ExistingImplementation
  diagnosticResult: DiagnosticResult | null
}

const defaultRiskActivities: RiskActivity[] = [
  {
    id: "altura",
    name: "Trabajo en altura",
    description: "Actividades realizadas a más de 1.80 metros del piso o en superficies elevadas sin protección.",
    example: "Limpieza de vidrios en fachadas, mantenimiento de techos, instalación de letreros.",
    commonError: "Olvidar incluir el uso de escaleras portátiles de más de 1.80m como trabajo en altura.",
    value: null
  },
  {
    id: "caliente",
    name: "Trabajo en caliente",
    description: "Operaciones que generan llamas abiertas, chispas o calor suficiente para iniciar un incendio.",
    example: "Soldadura, corte con oxicorte, esmerilado, trabajos cerca de materiales inflamables.",
    commonError: "No considerar el esmerilado como trabajo en caliente.",
    value: null
  },
  {
    id: "confinados",
    name: "Espacios confinados",
    description: "Lugares cerrados con acceso limitado, ventilación restringida y posible atmósfera peligrosa.",
    example: "Tanques de almacenamiento, pozos, silos, cisternas, buzones de desagüe.",
    commonError: "Confundir espacios pequeños con espacios confinados. El criterio es la ventilación, no el tamaño.",
    value: null
  },
  {
    id: "electrico",
    name: "Trabajo eléctrico",
    description: "Manipulación, instalación o mantenimiento de sistemas eléctricos energizados o potencialmente energizados.",
    example: "Instalación de tableros, cambio de interruptores, mantenimiento de subestaciones.",
    commonError: "Asumir que solo aplica a electricistas. También incluye personal de mantenimiento general.",
    value: null
  },
  {
    id: "quimicos",
    name: "Manejo de químicos",
    description: "Uso, almacenamiento o manipulación de sustancias químicas peligrosas.",
    example: "Productos de limpieza industrial, solventes, ácidos, pinturas, combustibles.",
    commonError: "No incluir productos de limpieza comunes que pueden ser corrosivos o irritantes.",
    value: null
  },
  {
    id: "ruido",
    name: "Ruido ocupacional",
    description: "Exposición a niveles de ruido superiores a 85 decibeles durante la jornada laboral.",
    example: "Operación de maquinaria industrial, compresores, generadores, áreas de producción.",
    commonError: "Subestimar el ruido. Si hay que alzar la voz para comunicarse, probablemente supera los 85 dB.",
    value: null
  },
  {
    id: "polvo",
    name: "Polvo o partículas",
    description: "Exposición a material particulado respirable que puede afectar las vías respiratorias.",
    example: "Carpintería, construcción, minería, procesos de lijado, manejo de cemento.",
    commonError: "Ignorar el polvo en oficinas con impresoras de alto volumen o áreas de archivo.",
    value: null
  }
]

const initialState: WizardState = {
  currentStep: 0,
  guidedMode: true,
  company: {
    razonSocial: "",
    ruc: "",
    departamento: "",
    actividadPrincipal: "",
    nombreComercial: ""
  },
  dimension: {
    numeroTrabajadores: null,
    umbral: null
  },
  sector: {
    sector: null,
    esAltoRiesgo: false
  },
  riskActivities: defaultRiskActivities,
  existingImplementation: {
    risst: null,
    comiteOSupervisor: null,
    iperc: null,
    examenesMedicos: null
  },
  diagnosticResult: null
}

interface WizardContextType {
  state: WizardState
  setStep: (step: number) => void
  nextStep: () => void
  prevStep: () => void
  setGuidedMode: (mode: boolean) => void
  updateCompany: (data: Partial<CompanyData>) => void
  updateDimension: (data: Partial<DimensionData>) => void
  updateSector: (data: Partial<SectorData>) => void
  updateRiskActivity: (id: string, value: "si" | "no") => void
  setAllRiskActivitiesNo: () => void
  updateExistingImplementation: (data: Partial<ExistingImplementation>) => void
  generateDiagnostic: () => void
  resetWizard: () => void
}

const WizardContext = createContext<WizardContextType | undefined>(undefined)

export function WizardProvider({ children }: { children: ReactNode }) {
  const [state, setState] = useState<WizardState>(initialState)

  const setStep = (step: number) => {
    setState(prev => ({ ...prev, currentStep: step }))
  }

  const nextStep = () => {
    setState(prev => ({ ...prev, currentStep: Math.min(prev.currentStep + 1, 6) }))
  }

  const prevStep = () => {
    setState(prev => ({ ...prev, currentStep: Math.max(prev.currentStep - 1, 0) }))
  }

  const setGuidedMode = (mode: boolean) => {
    setState(prev => ({ ...prev, guidedMode: mode }))
  }

  const updateCompany = (data: Partial<CompanyData>) => {
    setState(prev => ({ ...prev, company: { ...prev.company, ...data } }))
  }

  const updateDimension = (data: Partial<DimensionData>) => {
    setState(prev => ({ ...prev, dimension: { ...prev.dimension, ...data } }))
  }

  const updateSector = (data: Partial<SectorData>) => {
    setState(prev => ({ ...prev, sector: { ...prev.sector, ...data } }))
  }

  const updateRiskActivity = (id: string, value: "si" | "no") => {
    setState(prev => ({
      ...prev,
      riskActivities: prev.riskActivities.map(activity =>
        activity.id === id ? { ...activity, value } : activity
      )
    }))
  }

  const setAllRiskActivitiesNo = () => {
    setState(prev => ({
      ...prev,
      riskActivities: prev.riskActivities.map(activity => ({ ...activity, value: "no" as const }))
    }))
  }

  const updateExistingImplementation = (data: Partial<ExistingImplementation>) => {
    setState(prev => ({ ...prev, existingImplementation: { ...prev.existingImplementation, ...data } }))
  }

  const generateDiagnostic = () => {
    const { dimension, sector, riskActivities, existingImplementation } = state
    
    const reglas: DiagnosticResult["reglas"] = []
    const documentos: DiagnosticResult["documentos"] = []
    const brechasCriticas: string[] = []

    // Base documents
    const docBase = {
      categoria: "Documentación base del SGSST",
      items: [
        { nombre: "Política de SST", nivel: "obligatorio" as const, referenciaLegal: "Ley 29783, Art. 22" },
        { nombre: "Objetivos y metas de SST", nivel: "obligatorio" as const, referenciaLegal: "Ley 29783, Art. 22" },
        { nombre: "IPERC Base (matriz de riesgos)", nivel: "critico" as const, referenciaLegal: "Ley 29783, Art. 57" },
        { nombre: "Mapa de riesgos", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 35" },
        { nombre: "Plan anual de SST", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 32" },
        { nombre: "Programa anual de SST", nivel: "obligatorio" as const, referenciaLegal: "Ley 29783, Art. 22" }
      ]
    }
    documentos.push(docBase)

    // Dimension rules
    if (dimension.umbral === "menos20") {
      reglas.push({
        nombre: "Supervisor de SST requerido",
        razon: "Empresas con menos de 20 trabajadores deben designar un Supervisor de SST",
        referenciaLegal: "Ley 29783, Art. 30"
      })
      documentos.push({
        categoria: "Supervisor SST",
        items: [
          { nombre: "Acta de designación del Supervisor SST", nivel: "critico" as const, referenciaLegal: "Ley 29783, Art. 30" },
          { nombre: "Libro de actas del Supervisor", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR" }
        ]
      })
    } else {
      reglas.push({
        nombre: "Comité de SST requerido",
        razon: "Empresas con 20 o más trabajadores deben constituir un Comité de SST",
        referenciaLegal: "Ley 29783, Art. 29"
      })
      documentos.push({
        categoria: "Comité SST",
        items: [
          { nombre: "Acta de elección de representantes", nivel: "critico" as const, referenciaLegal: "Ley 29783, Art. 29" },
          { nombre: "Acta de instalación del Comité SST", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR, Art. 49" },
          { nombre: "Reglamento interno del Comité", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 43" },
          { nombre: "Libro de actas del Comité", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR" }
        ]
      })
      
      if (dimension.umbral === "20mas" || dimension.umbral === "50mas" || dimension.umbral === "100mas") {
        reglas.push({
          nombre: "RISST obligatorio",
          razon: "Empresas con 20 o más trabajadores deben contar con RISST",
          referenciaLegal: "Ley 29783, Art. 34"
        })
        documentos.push({
          categoria: "RISST",
          items: [
            { nombre: "Reglamento Interno de SST (RISST)", nivel: "critico" as const, referenciaLegal: "Ley 29783, Art. 34" },
            { nombre: "Constancia de entrega del RISST", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR" }
          ]
        })
      }
    }

    if (dimension.umbral === "100mas") {
      reglas.push({
        nombre: "Auditoría SST obligatoria",
        razon: "Empresas con 100 o más trabajadores deben realizar auditorías periódicas del SGSST",
        referenciaLegal: "DS 014-2013-TR"
      })
    }

    // Sector rules
    if (sector.esAltoRiesgo) {
      reglas.push({
        nombre: "SCTR obligatorio",
        razon: `El sector ${sector.sector} está clasificado como actividad de alto riesgo`,
        referenciaLegal: "Ley 26790, DS 009-97-SA"
      })
      documentos.push({
        categoria: "SCTR y Notificaciones",
        items: [
          { nombre: "Póliza SCTR Salud", nivel: "critico" as const, referenciaLegal: "Ley 26790" },
          { nombre: "Póliza SCTR Pensión", nivel: "critico" as const, referenciaLegal: "Ley 26790" },
          { nombre: "Registro de entrega de SCTR", nivel: "obligatorio" as const, referenciaLegal: "DS 009-97-SA" }
        ]
      })
      brechasCriticas.push("SCTR obligatorio por actividad de alto riesgo")
    }

    if (sector.sector === "construccion") {
      reglas.push({
        nombre: "Plan de Seguridad de Obra requerido",
        razon: "Obras de construcción requieren un Plan de Seguridad y Salud específico",
        referenciaLegal: "Norma G.050"
      })
      documentos.push({
        categoria: "Requisitos sectoriales - Construcción",
        items: [
          { nombre: "Plan de Seguridad y Salud en la Obra", nivel: "critico" as const, referenciaLegal: "Norma G.050" },
          { nombre: "Análisis de Trabajo Seguro (ATS)", nivel: "obligatorio" as const, referenciaLegal: "Norma G.050" },
          { nombre: "Charlas de 5 minutos", nivel: "obligatorio" as const, referenciaLegal: "Norma G.050" }
        ]
      })
    }

    if (sector.sector === "salud") {
      reglas.push({
        nombre: "Protocolo de bioseguridad requerido",
        razon: "Establecimientos de salud requieren protocolos específicos de bioseguridad",
        referenciaLegal: "RM 448-2020-MINSA"
      })
      documentos.push({
        categoria: "Requisitos sectoriales - Salud",
        items: [
          { nombre: "Plan de bioseguridad", nivel: "critico" as const, referenciaLegal: "RM 448-2020-MINSA" },
          { nombre: "Protocolo de manejo de residuos biocontaminados", nivel: "obligatorio" as const, referenciaLegal: "NTS 144-MINSA" }
        ]
      })
    }

    // Risk activities rules
    const activeRisks = riskActivities.filter(a => a.value === "si")
    
    if (activeRisks.find(a => a.id === "altura")) {
      reglas.push({
        nombre: "Permiso de trabajo en altura",
        razon: "La empresa realiza trabajos en altura que requieren control especial",
        referenciaLegal: "DS 011-2019-TR"
      })
      documentos.push({
        categoria: "Formatos operativos - Trabajo en altura",
        items: [
          { nombre: "Permiso de trabajo en altura (PETAR)", nivel: "critico" as const, referenciaLegal: "DS 011-2019-TR" },
          { nombre: "Checklist de arnés y línea de vida", nivel: "obligatorio" as const },
          { nombre: "Registro de capacitación en altura", nivel: "obligatorio" as const }
        ]
      })
    }

    if (activeRisks.find(a => a.id === "caliente")) {
      reglas.push({
        nombre: "Permiso de trabajo en caliente",
        razon: "La empresa realiza trabajos en caliente que requieren control especial",
        referenciaLegal: "DS 005-2012-TR"
      })
      documentos.push({
        categoria: "Formatos operativos - Trabajo en caliente",
        items: [
          { nombre: "Permiso de trabajo en caliente", nivel: "critico" as const },
          { nombre: "Checklist de equipos de soldadura", nivel: "obligatorio" as const }
        ]
      })
    }

    if (activeRisks.find(a => a.id === "confinados")) {
      reglas.push({
        nombre: "Permiso de espacios confinados",
        razon: "La empresa realiza trabajos en espacios confinados que requieren control especial",
        referenciaLegal: "DS 005-2012-TR"
      })
      documentos.push({
        categoria: "Formatos operativos - Espacios confinados",
        items: [
          { nombre: "Permiso de ingreso a espacio confinado", nivel: "critico" as const },
          { nombre: "Procedimiento de rescate", nivel: "obligatorio" as const },
          { nombre: "Registro de monitoreo atmosférico", nivel: "obligatorio" as const }
        ]
      })
    }

    if (activeRisks.find(a => a.id === "quimicos")) {
      reglas.push({
        nombre: "Hojas de seguridad (MSDS) requeridas",
        razon: "La empresa manipula sustancias químicas peligrosas",
        referenciaLegal: "DS 015-2005-SA"
      })
      documentos.push({
        categoria: "Formatos operativos - Químicos",
        items: [
          { nombre: "Hojas de datos de seguridad (MSDS/SDS)", nivel: "critico" as const, referenciaLegal: "DS 015-2005-SA" },
          { nombre: "Inventario de sustancias químicas", nivel: "obligatorio" as const },
          { nombre: "Procedimiento de manejo de derrames", nivel: "obligatorio" as const }
        ]
      })
    }

    if (activeRisks.find(a => a.id === "ruido")) {
      reglas.push({
        nombre: "Programa de conservación auditiva",
        razon: "La empresa tiene exposición a ruido ocupacional superior a 85 dB",
        referenciaLegal: "RM 375-2008-TR"
      })
      documentos.push({
        categoria: "Formatos operativos - Ruido",
        items: [
          { nombre: "Programa de conservación auditiva", nivel: "obligatorio" as const, referenciaLegal: "RM 375-2008-TR" },
          { nombre: "Registro de monitoreo de ruido", nivel: "obligatorio" as const }
        ]
      })
    }

    // Registros obligatorios
    documentos.push({
      categoria: "Registros obligatorios",
      items: [
        { nombre: "Registro de accidentes de trabajo", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
        { nombre: "Registro de enfermedades ocupacionales", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
        { nombre: "Registro de incidentes peligrosos", nivel: "critico" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
        { nombre: "Registro de capacitaciones SST", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
        { nombre: "Registro de exámenes médicos", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
        { nombre: "Registro de entrega de EPP", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
        { nombre: "Registro de inspecciones internas", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" },
        { nombre: "Registro de simulacros de emergencia", nivel: "obligatorio" as const, referenciaLegal: "DS 005-2012-TR, Art. 33" }
      ]
    })

    // Check existing implementation gaps
    if (existingImplementation.risst === "no" && (dimension.umbral === "20mas" || dimension.umbral === "50mas" || dimension.umbral === "100mas")) {
      brechasCriticas.push("No cuenta con RISST (obligatorio por tener 20+ trabajadores)")
    }
    if (existingImplementation.comiteOSupervisor === "no") {
      brechasCriticas.push("No cuenta con Comité o Supervisor SST")
    }
    if (existingImplementation.iperc === "no") {
      brechasCriticas.push("No cuenta con IPERC (matriz de riesgos)")
    }
    if (existingImplementation.examenesMedicos === "no") {
      brechasCriticas.push("No realiza exámenes médicos ocupacionales")
    }

    // Calculate totals
    const totalDocs = documentos.reduce((acc, cat) => acc + cat.items.length, 0)
    const criticalDocs = documentos.reduce((acc, cat) => acc + cat.items.filter(i => i.nivel === "critico").length, 0)
    
    let cumplimiento = 100
    if (existingImplementation.risst === "no") cumplimiento -= 15
    if (existingImplementation.comiteOSupervisor === "no") cumplimiento -= 20
    if (existingImplementation.iperc === "no") cumplimiento -= 25
    if (existingImplementation.examenesMedicos === "no") cumplimiento -= 15
    cumplimiento = Math.max(0, cumplimiento)

    const result: DiagnosticResult = {
      documentosRequeridos: totalDocs,
      reglasActivadas: reglas.length,
      nivelCumplimiento: cumplimiento,
      brechasCriticas,
      documentos,
      reglas
    }

    setState(prev => ({ ...prev, diagnosticResult: result }))
  }

  const resetWizard = () => {
    setState(initialState)
  }

  return (
    <WizardContext.Provider value={{
      state,
      setStep,
      nextStep,
      prevStep,
      setGuidedMode,
      updateCompany,
      updateDimension,
      updateSector,
      updateRiskActivity,
      setAllRiskActivitiesNo,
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
