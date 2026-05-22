'use client'

import { create } from 'zustand'
import { persist } from 'zustand/middleware'
import type { OnboardingFormData } from '@/types'

interface OnboardingStore {
  step: number
  totalSteps: number
  formData: Partial<OnboardingFormData>
  setStep: (step: number) => void
  nextStep: () => void
  prevStep: () => void
  updateFormData: (data: Partial<OnboardingFormData>) => void
  reset: () => void
}

const initialFormData: Partial<OnboardingFormData> = {
  businessInfo: {
    businessName: '',
    category: '',
    address: '',
    city: '',
    instagram: '',
    whatsapp: '',
    description: '',
    usp: '',
  },
  productInfo: {
    mainProduct: '',
    productDescription: '',
    benefits: [],
    pricing: '',
    promotions: '',
  },
  audienceInfo: {
    targetAgeMin: 18,
    targetAgeMax: 55,
    audienceInterests: [],
    painPoints: [],
    geographicTargeting: [],
  },
  brandStyle: {
    tone: '',
    visualStyle: '',
    brandColors: [],
    admiredBrands: [],
  },
  campaignObjectives: {
    objectives: [],
    preferredCta: '',
  },
  technicalInfo: {
    hasMetaAccount: false,
    hasPixel: false,
    hasExistingCampaigns: false,
    estimatedBudget: 500,
  },
}

export const useOnboardingStore = create<OnboardingStore>()(
  persist(
    (set) => ({
      step: 1,
      totalSteps: 7,
      formData: initialFormData,
      setStep: (step) => set({ step }),
      nextStep: () => set((s) => ({ step: Math.min(s.step + 1, s.totalSteps) })),
      prevStep: () => set((s) => ({ step: Math.max(s.step - 1, 1) })),
      updateFormData: (data) =>
        set((s) => ({ formData: { ...s.formData, ...data } })),
      reset: () => set({ step: 1, formData: initialFormData }),
    }),
    {
      name: 'PaPi Ads-onboarding',
    }
  )
)
