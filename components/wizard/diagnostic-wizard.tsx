"use client"

import { WizardProvider, useWizard } from "@/lib/wizard-context"
import { WizardHeader } from "./wizard-header"
import { WizardStepper } from "./wizard-stepper"
import { WizardNavigation } from "./wizard-navigation"
import { StepWelcome } from "./steps/step-welcome"
import { StepCompany } from "./steps/step-company"
import { StepDimension } from "./steps/step-dimension"
import { StepSector } from "./steps/step-sector"
import { StepRisks } from "./steps/step-risks"
import { StepStatus } from "./steps/step-status"
import { StepDiagnostic } from "./steps/step-diagnostic"

function WizardContent() {
  const { state } = useWizard()

  const renderStep = () => {
    switch (state.currentStep) {
      case 0:
        return <StepWelcome />
      case 1:
        return <StepCompany />
      case 2:
        return <StepDimension />
      case 3:
        return <StepSector />
      case 4:
        return <StepRisks />
      case 5:
        return <StepStatus />
      case 6:
        return <StepDiagnostic />
      default:
        return <StepWelcome />
    }
  }

  // Welcome screen has its own layout
  if (state.currentStep === 0) {
    return renderStep()
  }

  // Diagnostic results has its own layout
  if (state.currentStep === 6) {
    return renderStep()
  }

  return (
    <div className="min-h-screen flex flex-col bg-background">
      <WizardHeader />
      <WizardStepper />
      <main className="flex-1 pb-24">
        {renderStep()}
      </main>
      <WizardNavigation />
    </div>
  )
}

export function DiagnosticWizard() {
  return (
    <WizardProvider>
      <WizardContent />
    </WizardProvider>
  )
}
