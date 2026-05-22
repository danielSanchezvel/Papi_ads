'use client'

import { useOnboardingStore } from '@/store/onboarding'
import { ProgressBar } from './progress-bar'
import { BusinessInfoStep } from './steps/business-info'
import { ProductInfoStep } from './steps/product-info'
import { AudienceInfoStep } from './steps/audience-info'
import { BrandStyleStep } from './steps/brand-style'
import { CampaignObjectivesStep } from './steps/campaign-objectives'
import { TechnicalInfoStep } from './steps/technical-info'
import { AssetsUploadStep } from './steps/assets-upload'

const STEP_LABELS = [
  'Tu negocio',
  'Producto',
  'Audiencia',
  'Marca',
  'Objetivos',
  'Técnico',
  'Creativos',
]

const STEPS = [
  BusinessInfoStep,
  ProductInfoStep,
  AudienceInfoStep,
  BrandStyleStep,
  CampaignObjectivesStep,
  TechnicalInfoStep,
  AssetsUploadStep,
]

export function OnboardingWizard() {
  const { step, totalSteps } = useOnboardingStore()
  const StepComponent = STEPS[step - 1]

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">
          Configura tu negocio
        </h1>
        <p className="text-zinc-400">
          Cuéntanos sobre tu empresa para crear campañas personalizadas
        </p>
      </div>

      <ProgressBar
        currentStep={step}
        totalSteps={totalSteps}
        labels={STEP_LABELS}
      />

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
        {StepComponent && <StepComponent />}
      </div>
    </div>
  )
}
