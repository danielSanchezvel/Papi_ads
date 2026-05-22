'use client'

import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { Building2, MapPin, AtSign, Phone, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useOnboardingStore } from '@/store/onboarding'
import { businessInfoSchema } from '@/lib/validations/onboarding'
import type { z } from 'zod'

type BusinessInfoFormData = z.input<typeof businessInfoSchema>

const CATEGORIES = [
  'Restaurante y Alimentación',
  'Moda y Ropa',
  'Salud y Bienestar',
  'Belleza y Cuidado Personal',
  'Tecnología y Electrónica',
  'Hogar y Decoración',
  'Educación y Capacitación',
  'Servicios Profesionales',
  'Turismo y Entretenimiento',
  'Comercio Minorista',
  'Construcción y Remodelación',
  'Otro',
]

export function BusinessInfoStep() {
  const { formData, updateFormData, nextStep } = useOnboardingStore()
  const defaultValues = formData.businessInfo

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<BusinessInfoFormData>({
    resolver: zodResolver(businessInfoSchema),
    defaultValues: defaultValues as BusinessInfoFormData ?? {},
  })

  const onSubmit = (data: BusinessInfoFormData) => {
    updateFormData({ businessInfo: data })
    nextStep()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">
          Información de tu negocio
        </h2>
        <p className="text-zinc-400 text-sm">
          Cuéntanos los datos básicos de tu empresa
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="businessName">Nombre del negocio *</Label>
          <div className="relative">
            <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <Input
              id="businessName"
              {...register('businessName')}
              placeholder="Mi Empresa S.A.S"
              className="pl-10"
            />
          </div>
          {errors.businessName && (
            <p className="text-red-400 text-xs">{errors.businessName.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="category">Categoría *</Label>
          <select
            id="category"
            {...register('category')}
            className="flex h-10 w-full rounded-lg border border-zinc-700 bg-zinc-900 px-3 py-2 text-sm text-zinc-100 focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent"
          >
            <option value="">Selecciona una categoría</option>
            {CATEGORIES.map((cat) => (
              <option key={cat} value={cat}>{cat}</option>
            ))}
          </select>
          {errors.category && (
            <p className="text-red-400 text-xs">{errors.category.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="address">Dirección *</Label>
          <div className="relative">
            <MapPin className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <Input
              id="address"
              {...register('address')}
              placeholder="Calle 123 #45-67"
              className="pl-10"
            />
          </div>
          {errors.address && (
            <p className="text-red-400 text-xs">{errors.address.message}</p>
          )}
        </div>

        <div className="space-y-2">
          <Label htmlFor="city">Ciudad *</Label>
          <Input
            id="city"
            {...register('city')}
            placeholder="Bogotá, Colombia"
          />
          {errors.city && (
            <p className="text-red-400 text-xs">{errors.city.message}</p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="instagram">Instagram</Label>
          <div className="relative">
            <AtSign className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <Input
              id="instagram"
              {...register('instagram')}
              placeholder="@minegocio"
              className="pl-10"
            />
          </div>
        </div>

        <div className="space-y-2">
          <Label htmlFor="whatsapp">WhatsApp</Label>
          <div className="relative">
            <Phone className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
            <Input
              id="whatsapp"
              {...register('whatsapp')}
              placeholder="+57 300 000 0000"
              className="pl-10"
            />
          </div>
        </div>
      </div>

      <div className="space-y-2">
        <Label htmlFor="description">Descripción de tu negocio *</Label>
        <Textarea
          id="description"
          {...register('description')}
          placeholder="Describe qué hace tu negocio, qué lo hace especial y por qué los clientes deberían elegirte..."
          rows={4}
        />
        {errors.description && (
          <p className="text-red-400 text-xs">{errors.description.message}</p>
        )}
      </div>

      <div className="space-y-2">
        <Label htmlFor="usp">Propuesta de valor única (USP) *</Label>
        <Textarea
          id="usp"
          {...register('usp')}
          placeholder="¿Qué te diferencia de la competencia? ¿Por qué eres la mejor opción para tus clientes?"
          rows={3}
        />
        {errors.usp && (
          <p className="text-red-400 text-xs">{errors.usp.message}</p>
        )}
      </div>

      <div className="flex justify-end pt-4">
        <Button type="submit" size="lg" variant="gradient">
          Siguiente
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </form>
  )
}
