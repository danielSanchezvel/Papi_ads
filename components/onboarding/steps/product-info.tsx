'use client'

import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { ArrowLeft, ArrowRight, Plus, X } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { useOnboardingStore } from '@/store/onboarding'
import { productInfoSchema } from '@/lib/validations/onboarding'
import type { z } from 'zod'

type ProductInfoFormData = z.input<typeof productInfoSchema>

export function ProductInfoStep() {
  const { formData, updateFormData, nextStep, prevStep } = useOnboardingStore()
  const [benefitInput, setBenefitInput] = useState('')

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm<ProductInfoFormData>({
    resolver: zodResolver(productInfoSchema),
    defaultValues: (formData.productInfo ?? {}) as ProductInfoFormData,
  })

  const benefits = watch('benefits') ?? []

  const addBenefit = () => {
    if (benefitInput.trim() && benefits.length < 8) {
      setValue('benefits', [...benefits, benefitInput.trim()])
      setBenefitInput('')
    }
  }

  const removeBenefit = (index: number) => {
    setValue('benefits', benefits.filter((_, i) => i !== index))
  }

  const onSubmit = (data: ProductInfoFormData) => {
    updateFormData({ productInfo: data })
    nextStep()
  }

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <div>
        <h2 className="text-xl font-semibold text-white mb-1">Tu producto o servicio</h2>
        <p className="text-zinc-400 text-sm">Describe lo que vendes y por qué es valioso</p>
      </div>

      <div className="space-y-2">
        <Label htmlFor="mainProduct">Producto o servicio principal *</Label>
        <Input
          id="mainProduct"
          {...register('mainProduct')}
          placeholder="ej. Ropa deportiva premium para mujeres"
        />
        {errors.mainProduct && <p className="text-red-400 text-xs">{errors.mainProduct.message}</p>}
      </div>

      <div className="space-y-2">
        <Label htmlFor="productDescription">Descripción detallada *</Label>
        <Textarea
          id="productDescription"
          {...register('productDescription')}
          placeholder="Describe tu producto o servicio en detalle: características, calidad, proceso, etc."
          rows={4}
        />
        {errors.productDescription && <p className="text-red-400 text-xs">{errors.productDescription.message}</p>}
      </div>

      <div className="space-y-2">
        <Label>Beneficios para el cliente *</Label>
        <div className="flex gap-2">
          <Input
            value={benefitInput}
            onChange={(e) => setBenefitInput(e.target.value)}
            placeholder="ej. Entrega en 24 horas"
            onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); addBenefit() } }}
          />
          <Button type="button" onClick={addBenefit} variant="secondary" size="icon">
            <Plus className="w-4 h-4" />
          </Button>
        </div>
        {benefits.length > 0 && (
          <div className="flex flex-wrap gap-2 mt-2">
            {benefits.map((b, i) => (
              <span
                key={i}
                className="inline-flex items-center gap-1.5 rounded-full bg-orange-500/20 border border-orange-500/30 text-orange-300 px-3 py-1 text-sm"
              >
                {b}
                <button type="button" onClick={() => removeBenefit(i)}>
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))}
          </div>
        )}
        {errors.benefits && <p className="text-red-400 text-xs">{errors.benefits.message}</p>}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        <div className="space-y-2">
          <Label htmlFor="pricing">Precios *</Label>
          <Input
            id="pricing"
            {...register('pricing')}
            placeholder="ej. Desde $50.000 COP"
          />
          {errors.pricing && <p className="text-red-400 text-xs">{errors.pricing.message}</p>}
        </div>

        <div className="space-y-2">
          <Label htmlFor="promotions">Promociones actuales</Label>
          <Input
            id="promotions"
            {...register('promotions')}
            placeholder="ej. 20% de descuento en primera compra"
          />
        </div>
      </div>

      <div className="flex justify-between pt-4">
        <Button type="button" variant="ghost" onClick={prevStep}>
          <ArrowLeft className="w-4 h-4" />
          Anterior
        </Button>
        <Button type="submit" size="lg" variant="gradient">
          Siguiente
          <ArrowRight className="w-4 h-4" />
        </Button>
      </div>
    </form>
  )
}
