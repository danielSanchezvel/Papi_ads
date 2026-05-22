'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, ArrowRight, Target, Users, MessageCircle, Globe, Heart } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Label } from '@/components/ui/label'
import { cn } from '@/lib/utils'
import { useOnboardingStore } from '@/store/onboarding'
import { campaignObjectivesSchema, type CampaignObjectivesFormData } from '@/lib/validations/onboarding'
import type { CampaignObjective } from '@/types'

const OBJECTIVES: { value: CampaignObjective; label: string; desc: string; icon: React.ElementType }[] = [
  { value: 'awareness', label: 'Reconocimiento', desc: 'Que más personas conozcan tu marca', icon: Globe },
  { value: 'leads', label: 'Clientes potenciales', desc: 'Capturar datos de personas interesadas', icon: Users },
  { value: 'whatsapp_messages', label: 'Mensajes WhatsApp', desc: 'Recibir mensajes directos de clientes', icon: MessageCircle },
  { value: 'traffic', label: 'Tráfico web', desc: 'Llevar visitas a tu sitio web', icon: Globe },
  { value: 'followers', label: 'Seguidores', desc: 'Aumentar tu comunidad en redes sociales', icon: Heart },
]

const CTAS = [
  'Comprar ahora', 'Contactar', 'Más información', 'Enviar mensaje',
  'Solicitar cotización', 'Registrarse', 'Ver más', 'Llamar',
]

export function CampaignObjectivesStep() {
  const { formData, updateFormData, nextStep, prevStep } = useOnboardingStore()

  const {
    handleSubmit,
    watch,
    setValue,
    register,
    formState: { errors },
  } = useForm<CampaignObjectivesFormData>({
    resolver: zodResolver(campaignObjectivesSchema),
    defaultValues: formData.campaignObjectives,
  })

  const objectives = watch('objectives') ?? []
  const preferredCta = watch('preferredCta')

  const toggleObjective = (obj: CampaignObjective) => {
    if (objectives.includes(obj)) {
      setValue('objectives', objectives.filter((o) => o !== obj))
    } else {
      setValue('objectives', [...objectives, obj])
    }
  }

  const onSubmit = (data: CampaignObjectivesFormData) => {
    updateFormData({ campaignObjectives: data })
    nextStep()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">Objetivos de campaña</h2>
        <p className="text-zinc-400 text-sm">¿Qué quieres lograr con tu publicidad?</p>
      </div>

      <div className="space-y-3">
        <Label>Selecciona tus objetivos *</Label>
        <div className="space-y-2">
          {OBJECTIVES.map((obj) => {
            const isSelected = objectives.includes(obj.value)
            return (
              <button
                key={obj.value}
                type="button"
                onClick={() => toggleObjective(obj.value)}
                className={cn(
                  'w-full rounded-xl border p-4 text-left flex items-center gap-4 transition-all',
                  isSelected
                    ? 'border-orange-500 bg-orange-500/10'
                    : 'border-zinc-700 hover:border-zinc-600'
                )}
              >
                <div className={cn(
                  'w-10 h-10 rounded-lg flex items-center justify-center flex-shrink-0',
                  isSelected ? 'bg-orange-500/20' : 'bg-zinc-800'
                )}>
                  <obj.icon className={cn('w-5 h-5', isSelected ? 'text-orange-400' : 'text-zinc-400')} />
                </div>
                <div>
                  <div className={cn('font-medium text-sm', isSelected ? 'text-white' : 'text-zinc-300')}>
                    {obj.label}
                  </div>
                  <div className="text-xs text-zinc-500">{obj.desc}</div>
                </div>
                <div className={cn(
                  'ml-auto w-5 h-5 rounded-full border-2 flex items-center justify-center flex-shrink-0',
                  isSelected ? 'border-orange-500 bg-orange-500' : 'border-zinc-600'
                )}>
                  {isSelected && <div className="w-2 h-2 rounded-full bg-white" />}
                </div>
              </button>
            )
          })}
        </div>
        {errors.objectives && <p className="text-red-400 text-xs">{errors.objectives.message}</p>}
        <input type="hidden" {...register('objectives')} />
      </div>

      <div className="space-y-3">
        <Label>CTA preferido *</Label>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
          {CTAS.map((cta) => (
            <button
              key={cta}
              type="button"
              onClick={() => setValue('preferredCta', cta)}
              className={cn(
                'rounded-lg border px-3 py-2 text-sm transition-all',
                preferredCta === cta
                  ? 'border-orange-500 bg-orange-500/10 text-orange-300'
                  : 'border-zinc-700 text-zinc-400 hover:border-zinc-600 hover:text-zinc-300'
              )}
            >
              {cta}
            </button>
          ))}
        </div>
        {errors.preferredCta && <p className="text-red-400 text-xs">{errors.preferredCta.message}</p>}
        <input type="hidden" {...register('preferredCta')} />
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
