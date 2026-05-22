import { NextRequest } from 'next/server'
import { verifySession } from '@/lib/session'
import { createClient } from '@/services/supabase/server'
import { generateCampaign } from '@/services/openai/campaign'
import type { OnboardingFormData } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const session = await verifySession()
    const formData: OnboardingFormData = await request.json()
    const supabase = await createClient()

    // Upsert client record
    const clientData = {
      user_id: session.userId,
      business_name: formData.businessInfo.businessName,
      category: formData.businessInfo.category,
      address: formData.businessInfo.address,
      city: formData.businessInfo.city,
      instagram: formData.businessInfo.instagram ?? null,
      whatsapp: formData.businessInfo.whatsapp ?? null,
      description: formData.businessInfo.description,
      usp: formData.businessInfo.usp,
      main_product: formData.productInfo.mainProduct,
      product_description: formData.productInfo.productDescription,
      benefits: formData.productInfo.benefits,
      pricing: formData.productInfo.pricing,
      promotions: formData.productInfo.promotions ?? null,
      target_age_min: formData.audienceInfo.targetAgeMin,
      target_age_max: formData.audienceInfo.targetAgeMax,
      audience_interests: formData.audienceInfo.audienceInterests,
      pain_points: formData.audienceInfo.painPoints,
      geographic_targeting: formData.audienceInfo.geographicTargeting,
      tone: formData.brandStyle.tone,
      visual_style: formData.brandStyle.visualStyle,
      brand_colors: formData.brandStyle.brandColors ?? [],
      admired_brands: formData.brandStyle.admiredBrands ?? [],
      campaign_objectives: formData.campaignObjectives.objectives,
      preferred_cta: formData.campaignObjectives.preferredCta,
      has_meta_account: formData.technicalInfo.hasMetaAccount,
      has_pixel: formData.technicalInfo.hasPixel,
      has_existing_campaigns: formData.technicalInfo.hasExistingCampaigns,
      estimated_budget: formData.technicalInfo.estimatedBudget,
      onboarding_completed: true,
    }

    const { data: client, error: clientError } = await supabase
      .from('clients')
      .upsert(clientData, { onConflict: 'user_id' })
      .select()
      .single()

    if (clientError) {
      return Response.json({ error: 'Error guardando datos del negocio' }, { status: 500 })
    }

    // Generate AI campaign
    const aiData = await generateCampaign(client)

    // Save campaign to database
    const { data: campaign, error: campaignError } = await supabase
      .from('campaigns')
      .insert({
        client_id: client.id,
        name: aiData.campaign_name,
        objective: formData.campaignObjectives.objectives[0] ?? 'awareness',
        status: 'draft',
        ai_data: aiData,
      })
      .select()
      .single()

    if (campaignError) {
      return Response.json({ error: 'Error guardando campaña' }, { status: 500 })
    }

    // Save copies
    if (aiData.copies?.length) {
      await supabase.from('campaign_copies').insert(
        aiData.copies.map((copy) => ({
          campaign_id: campaign.id,
          format: copy.format,
          headline: copy.headline,
          primary_text: copy.text,
          description: copy.description,
          cta: aiData.cta,
        }))
      )
    }

    // Create review record
    await supabase.from('campaign_reviews').insert({
      campaign_id: campaign.id,
      status: 'pending',
    })

    return Response.json({ success: true, campaignId: campaign.id })
  } catch (error) {
    console.error('Onboarding error:', error)
    return Response.json({ error: 'Error interno del servidor' }, { status: 500 })
  }
}
