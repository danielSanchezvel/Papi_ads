'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, ArrowRight, DollarSign } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { useOnboardingStore } from '@/store/onboarding'
import { technicalInfoSchema, type TechnicalInfoFormData } from '@/lib/validations/onboarding'

const BUDGET_OPTIONS = [
  { value: 300, label: '$300 USD', desc: 'Starter' },
  { value: 500, label: '$500 USD', desc: 'Básico' },
  { value: 1000, label: '$1,000 USD', desc: 'Crecimiento' },
  { value: 2000, label: '$2,000 USD', desc: 'Aceleración' },
]

export function TechnicalInfoStep() {
  const { formData, updateFormData, nextStep, prevStep } = useOnboardingStore()

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<TechnicalInfoFormData>({
    resolver: zodResolver(technicalInfoSchema),
    defaultValues: formData.technicalInfo,
  })

  const budget = watch('estimatedBudget')

  const onSubmit = (data: TechnicalInfoFormData) => {
    updateFormData({ technicalInfo: data })
    nextStep()
  }

  const BooleanToggle = ({
    field,
    label,
    description,
  }: {
    field: keyof Pick<TechnicalInfoFormData, 'hasMetaAccount' | 'hasPixel' | 'hasExistingCampaigns'>
    label: string
    description: string
  }) => {
    const value = watch(field)
    return (
      <div className="flex items-center justify-between p-4 rounded-xl border border-zinc-700 hover:border-zinc-600 transition-colors">
        <div>
          <div className="font-medium text-white text-sm">{label}</div>
          <div className="text-xs text-zinc-500 mt-0.5">{description}</div>
        </div>
        <div className="flex gap-2">
          <button
            type="button"
            onClick={() => setValue(field, true)}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
              value ? 'bg-orange-500 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
            )}
          >
            Sí
          </button>
          <button
            type="button"
            onClick={() => setValue(field, false)}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
              !value ? 'bg-zinc-600 text-white' : 'bg-zinc-800 text-zinc-400 hover:bg-zinc-700'
            )}
          >
            No
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">Información técnica</h2>
        <p className="text-zinc-400 text-sm">Cuéntanos tu situación actual con Meta Ads</p>
      </div>

      <div className="space-y-3">
        <BooleanToggle
          field="hasMetaAccount"
          label="¿Tienes cuenta de Meta Business?"
          description="Cuenta de Facebook Business Manager"
        />
        <BooleanToggle
          field="hasPixel"
          label="¿Tienes el Pixel de Meta instalado?"
          description="Código de seguimiento en tu sitio web"
        />
        <BooleanToggle
          field="hasExistingCampaigns"
          label="¿Tienes campañas previas en Meta?"
          description="Historial de publicidad en Facebook o Instagram"
        />
      </div>

      <div className="space-y-3">
        <Label>Presupuesto mensual estimado (USD) *</Label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {BUDGET_OPTIONS.map((opt) => (
            <button
              key={opt.value}
              type="button"
              onClick={() => setValue('estimatedBudget', opt.value)}
              className={cn(
                'rounded-xl border p-4 text-center transition-all',
                budget === opt.value
                  ? 'border-orange-500 bg-orange-500/10'
                  : 'border-zinc-700 hover:border-zinc-600'
              )}
            >
              <div className={cn('font-bold', budget === opt.value ? 'text-orange-400' : 'text-white')}>
                {opt.label}
              </div>
              <div className="text-xs text-zinc-500 mt-0.5">{opt.desc}</div>
            </button>
          ))}
        </div>
        <div className="relative">
          <DollarSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
          <Input
            type="number"
            {...register('estimatedBudget', { valueAsNumber: true })}
            placeholder="Ingresa otro monto"
            className="pl-10"
            min={100}
          />
        </div>
        {errors.estimatedBudget && <p className="text-red-400 text-xs">{errors.estimatedBudget.message}</p>}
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
