import { OnboardingWizard } from '@/components/onboarding/wizard'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Configurar negocio — PaPi Ads',
}

export default function OnboardingPage() {
  return <OnboardingWizard />
}
