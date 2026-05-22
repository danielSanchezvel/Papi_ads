import { z } from 'zod'

export const businessInfoSchema = z.object({
  businessName: z.string().min(2, 'El nombre del negocio debe tener al menos 2 caracteres'),
  category: z.string().min(1, 'Selecciona una categoría'),
  address: z.string().min(5, 'Ingresa la dirección completa'),
  city: z.string().min(2, 'Ingresa la ciudad'),
  instagram: z.string().default(''),
  whatsapp: z.string().default(''),
  description: z.string().min(50, 'Describe tu negocio con al menos 50 caracteres'),
  usp: z.string().min(20, 'Describe tu propuesta de valor con al menos 20 caracteres'),
})

export const productInfoSchema = z.object({
  mainProduct: z.string().min(2, 'Ingresa el nombre de tu producto o servicio'),
  productDescription: z.string().min(30, 'Describe tu producto con al menos 30 caracteres'),
  benefits: z.array(z.string()).min(1, 'Agrega al menos un beneficio'),
  pricing: z.string().min(1, 'Ingresa información de precios'),
  promotions: z.string().default(''),
})

export const audienceInfoSchema = z.object({
  targetAgeMin: z.number().min(13).max(65),
  targetAgeMax: z.number().min(13).max(65),
  audienceInterests: z.array(z.string()).min(1, 'Agrega al menos un interés'),
  painPoints: z.array(z.string()).min(1, 'Agrega al menos un pain point'),
  geographicTargeting: z.array(z.string()).min(1, 'Agrega al menos una ubicación'),
})

export const brandStyleSchema = z.object({
  tone: z.string().min(1, 'Selecciona el tono de comunicación'),
  visualStyle: z.string().min(1, 'Selecciona el estilo visual'),
  brandColors: z.array(z.string()).default([]),
  admiredBrands: z.array(z.string()).default([]),
})

export const campaignObjectivesSchema = z.object({
  objectives: z.array(z.enum(['awareness', 'leads', 'whatsapp_messages', 'traffic', 'followers'])).min(1, 'Selecciona al menos un objetivo'),
  preferredCta: z.string().min(1, 'Selecciona el CTA preferido'),
})

export const technicalInfoSchema = z.object({
  hasMetaAccount: z.boolean(),
  hasPixel: z.boolean(),
  hasExistingCampaigns: z.boolean(),
  estimatedBudget: z.number().min(100, 'El presupuesto mínimo es $100'),
})

export type BusinessInfoFormData = z.infer<typeof businessInfoSchema>
export type ProductInfoFormData = z.infer<typeof productInfoSchema>
export type AudienceInfoFormData = z.infer<typeof audienceInfoSchema>
export type BrandStyleFormData = z.infer<typeof brandStyleSchema>
export type CampaignObjectivesFormData = z.infer<typeof campaignObjectivesSchema>
export type TechnicalInfoFormData = z.infer<typeof technicalInfoSchema>
