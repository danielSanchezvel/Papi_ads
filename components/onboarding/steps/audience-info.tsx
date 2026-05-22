'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, ArrowRight, Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { useOnboardingStore } from '@/store/onboarding'
import { audienceInfoSchema, type AudienceInfoFormData } from '@/lib/validations/onboarding'

export function AudienceInfoStep() {
  const { formData, updateFormData, nextStep, prevStep } = useOnboardingStore()
  const [interestInput, setInterestInput] = useState('')
  const [painInput, setPainInput] = useState('')
  const [locationInput, setLocationInput] = useState('')

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<AudienceInfoFormData>({
    resolver: zodResolver(audienceInfoSchema),
    defaultValues: formData.audienceInfo,
  })

  const interests = watch('audienceInterests') ?? []
  const painPoints = watch('painPoints') ?? []
  const locations = watch('geographicTargeting') ?? []

  const addToArray = (
    field: keyof AudienceInfoFormData,
    value: string,
    current: string[]
  ) => {
    if (value.trim()) {
      setValue(field as 'audienceInterests' | 'painPoints' | 'geographicTargeting', [...current, value.trim()])
    }
  }

  const removeFromArray = (
    field: keyof AudienceInfoFormData,
    current: string[],
    index: number
  ) => {
    setValue(field as 'audienceInterests' | 'painPoints' | 'geographicTargeting', current.filter((_, i) => i !== index))
  }

  const onSubmit = (data: AudienceInfoFormData) => {
    updateFormData({ audienceInfo: data })
    nextStep()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">Tu audiencia objetivo</h2>
        <p className="text-zinc-400 text-sm">¿A quién le vendes? Mientras más específico, mejor</p>
      </div>

      <div className="space-y-2">
        <Label>Rango de edad</Label>
        <div className="flex items-center gap-4">
          <div className="flex-1">
            <Input
              type="number"
              {...register('targetAgeMin', { valueAsNumber: true })}
              min={13}
              max={65}
              placeholder="18"
            />
            <span className="text-xs text-zinc-500 mt-1 block">Mínimo</span>
          </div>
          <span className="text-zinc-500">—</span>
          <div className="flex-1">
            <Input
              type="number"
              {...register('targetAgeMax', { valueAsNumber: true })}
              min={13}
              max={65}
              placeholder="55"
            />
            <span className="text-xs text-zinc-500 mt-1 block">Máximo</span>
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label>Intereses de la audiencia *</Label>
        <div className="flex gap-2">
          <Input
            value={interestInput}
            onChange={(e) => setInterestInput(e.target.value)}
            placeholder="ej. Moda, fitness, viajes"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addToArray('audienceInterests', interestInput, interests)
                setInterestInput('')
              }
            }}
          />
          <Button type="button" variant="secondary" size="icon"
            onClick={() => { addToArray('audienceInterests', interestInput, interests); setInterestInput('') }}>
            <Plus className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {interests.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-1.5 rounded-full bg-blue-600/20 border border-blue-600/30 text-blue-300 px-3 py-1 text-sm">
              {item}
              <button type="button" onClick={() => removeFromArray('audienceInterests', interests, i)}>
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        {errors.audienceInterests && <p className="text-red-400 text-xs">{errors.audienceInterests.message}</p>}
      </div>

      <div className="space-y-2">
        <Label>Pain points (problemas que resuelves) *</Label>
        <div className="flex gap-2">
          <Input
            value={painInput}
            onChange={(e) => setPainInput(e.target.value)}
            placeholder="ej. Falta de tiempo, precios altos"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addToArray('painPoints', painInput, painPoints)
                setPainInput('')
              }
            }}
          />
          <Button type="button" variant="secondary" size="icon"
            onClick={() => { addToArray('painPoints', painInput, painPoints); setPainInput('') }}>
            <Plus className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {painPoints.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-1.5 rounded-full bg-red-600/20 border border-red-600/30 text-red-300 px-3 py-1 text-sm">
              {item}
              <button type="button" onClick={() => removeFromArray('painPoints', painPoints, i)}>
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        {errors.painPoints && <p className="text-red-400 text-xs">{errors.painPoints.message}</p>}
      </div>

      <div className="space-y-2">
        <Label>Ubicaciones objetivo *</Label>
        <div className="flex gap-2">
          <Input
            value={locationInput}
            onChange={(e) => setLocationInput(e.target.value)}
            placeholder="ej. Bogotá, Medellín, Colombia"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                addToArray('geographicTargeting', locationInput, locations)
                setLocationInput('')
              }
            }}
          />
          <Button type="button" variant="secondary" size="icon"
            onClick={() => { addToArray('geographicTargeting', locationInput, locations); setLocationInput('') }}>
            <Plus className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {locations.map((item, i) => (
            <span key={i} className="inline-flex items-center gap-1.5 rounded-full bg-emerald-600/20 border border-emerald-600/30 text-emerald-300 px-3 py-1 text-sm">
              {item}
              <button type="button" onClick={() => removeFromArray('geographicTargeting', locations, i)}>
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
        {errors.geographicTargeting && <p className="text-red-400 text-xs">{errors.geographicTargeting.message}</p>}
      </div>

      <div className="flex justify-between pt-4">
        <Button type="button" variant="ghost" onClick={prevStep}>
          <ArrowLeft className="w-4 h-4" /> Anterior
        </Button>
        <Button type="submit" size="lg" variant="gradient">
          Siguiente <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </form>
  )
}
