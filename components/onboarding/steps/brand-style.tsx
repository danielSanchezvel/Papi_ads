'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, ArrowRight, Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { useOnboardingStore } from '@/store/onboarding'
import { brandStyleSchema } from '@/lib/validations/onboarding'
import type { z } from 'zod'

type BrandStyleFormData = z.input<typeof brandStyleSchema>

const TONES = [
  { value: 'profesional', label: 'Profesional', desc: 'Serio y confiable' },
  { value: 'amigable', label: 'Amigable', desc: 'Cercano y cálido' },
  { value: 'moderno', label: 'Moderno', desc: 'Fresco e innovador' },
  { value: 'juvenil', label: 'Juvenil', desc: 'Energético y dinámico' },
  { value: 'lujo', label: 'Lujo', desc: 'Exclusivo y premium' },
  { value: 'divertido', label: 'Divertido', desc: 'Humor y entretenimiento' },
]

const VISUAL_STYLES = [
  { value: 'minimalista', label: 'Minimalista', desc: 'Limpio y simple' },
  { value: 'colorido', label: 'Colorido', desc: 'Vibrante y llamativo' },
  { value: 'elegante', label: 'Elegante', desc: 'Sofisticado y refinado' },
  { value: 'rustico', label: 'Rústico', desc: 'Natural y auténtico' },
  { value: 'tecnologico', label: 'Tecnológico', desc: 'Digital y futurista' },
]

export function BrandStyleStep() {
  const { formData, updateFormData, nextStep, prevStep } = useOnboardingStore()
  const [brandInput, setBrandInput] = useState('')

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<BrandStyleFormData>({
    resolver: zodResolver(brandStyleSchema),
    defaultValues: (formData.brandStyle ?? {}) as BrandStyleFormData,
  })

  const tone = watch('tone')
  const visualStyle = watch('visualStyle')
  const admiredBrands = watch('admiredBrands') ?? []

  const onSubmit = (data: BrandStyleFormData) => {
    updateFormData({ brandStyle: data })
    nextStep()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">Estilo de tu marca</h2>
        <p className="text-zinc-400 text-sm">Define la personalidad de tu comunicación</p>
      </div>

      <div className="space-y-3">
        <Label>Tono de comunicación *</Label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {TONES.map((t) => (
            <button
              key={t.value}
              type="button"
              onClick={() => setValue('tone', t.value)}
              className={cn(
                'rounded-xl border p-4 text-left transition-all',
                tone === t.value
                  ? 'border-orange-500 bg-orange-500/10'
                  : 'border-zinc-700 hover:border-zinc-600'
              )}
            >
              <div className="font-medium text-white text-sm">{t.label}</div>
              <div className="text-xs text-zinc-500 mt-0.5">{t.desc}</div>
            </button>
          ))}
        </div>
        {errors.tone && <p className="text-red-400 text-xs">{errors.tone.message}</p>}
        <input type="hidden" {...register('tone')} />
      </div>

      <div className="space-y-3">
        <Label>Estilo visual *</Label>
        <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
          {VISUAL_STYLES.map((s) => (
            <button
              key={s.value}
              type="button"
              onClick={() => setValue('visualStyle', s.value)}
              className={cn(
                'rounded-xl border p-4 text-left transition-all',
                visualStyle === s.value
                  ? 'border-orange-500 bg-orange-500/10'
                  : 'border-zinc-700 hover:border-zinc-600'
              )}
            >
              <div className="font-medium text-white text-sm">{s.label}</div>
              <div className="text-xs text-zinc-500 mt-0.5">{s.desc}</div>
            </button>
          ))}
        </div>
        {errors.visualStyle && <p className="text-red-400 text-xs">{errors.visualStyle.message}</p>}
        <input type="hidden" {...register('visualStyle')} />
      </div>

      <div className="space-y-2">
        <Label>Marcas que admiras (opcional)</Label>
        <div className="flex gap-2">
          <Input
            value={brandInput}
            onChange={(e) => setBrandInput(e.target.value)}
            placeholder="ej. Apple, Nike, Rappi"
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault()
                if (brandInput.trim()) {
                  setValue('admiredBrands', [...admiredBrands, brandInput.trim()])
                  setBrandInput('')
                }
              }
            }}
          />
          <Button
            type="button"
            variant="secondary"
            size="icon"
            onClick={() => {
              if (brandInput.trim()) {
                setValue('admiredBrands', [...admiredBrands, brandInput.trim()])
                setBrandInput('')
              }
            }}
          >
            <Plus className="w-4 h-4" />
          </Button>
        </div>
        <div className="flex flex-wrap gap-2">
          {admiredBrands.map((b, i) => (
            <span key={i} className="inline-flex items-center gap-1.5 rounded-full bg-zinc-800 border border-zinc-700 text-zinc-300 px-3 py-1 text-sm">
              {b}
              <button type="button" onClick={() => setValue('admiredBrands', admiredBrands.filter((_, j) => j !== i))}>
                <X className="w-3 h-3" />
              </button>
            </span>
          ))}
        </div>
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
