import { NextRequest } from 'next/server'
import { verifySession } from '@/lib/session'
import { createClient } from '@/services/supabase/server'
import { createCampaign, createAdSet, createAdCreative, createAd } from '@/services/meta/api'
import type { AICampaignData } from '@/types'

export async function POST(request: NextRequest) {
  try {
    const session = await verifySession()
    const { campaignId } = await request.json()

    const supabase = await createClient()

    const { data: campaign } = await supabase
      .from('campaigns')
      .select('*, clients!inner(id, user_id, estimated_budget)')
      .eq('id', campaignId)
      .eq('clients.user_id', session.userId)
      .single()

    if (!campaign) {
      return Response.json({ error: 'Campaña no encontrada' }, { status: 404 })
    }

    const { data: metaConn } = await supabase
      .from('meta_connections')
      .select('access_token, selected_ad_account_id, pages')
      .eq('client_id', campaign.client_id)
      .single()

    if (!metaConn?.selected_ad_account_id) {
      return Response.json({
        error: 'Debes seleccionar una cuenta de anuncios de Meta primero',
      }, { status: 400 })
    }

    const { access_token, selected_ad_account_id, pages } = metaConn
    const aiData = campaign.ai_data as AICampaignData
    const monthlyBudget = campaign.clients?.estimated_budget ?? 500
    const dailyBudget = Math.round((monthlyBudget / 30) * 100) / 100

    const pageId = Array.isArray(pages) && pages.length > 0
      ? (pages[0] as { id: string }).id
      : null

    if (!pageId) {
      return Response.json({ error: 'Necesitas una página de Facebook conectada' }, { status: 400 })
    }

    // Create campaign in Meta (PAUSED)
    const metaCampaign = await createCampaign(selected_ad_account_id, access_token, aiData)

    // Create ad set
    const metaAdSet = await createAdSet(
      selected_ad_account_id,
      metaCampaign.id,
      access_token,
      aiData,
      dailyBudget
    )

    // Create ad creative
    const metaCreative = await createAdCreative(
      selected_ad_account_id,
      access_token,
      aiData,
      pageId
    )

    // Create ad
    await createAd(
      selected_ad_account_id,
      metaAdSet.id,
      metaCreative.id,
      access_token,
      aiData.campaign_name
    )

    // Update campaign with Meta ID
    await supabase
      .from('campaigns')
      .update({
        meta_campaign_id: metaCampaign.id,
        status: 'review',
      })
      .eq('id', campaignId)

    await supabase
      .from('campaign_reviews')
      .update({ status: 'approved' })
      .eq('campaign_id', campaignId)

    return Response.json({
      success: true,
      metaCampaignId: metaCampaign.id,
      message: 'Campaña creada en Meta Ads como borrador PAUSADO',
    })
  } catch (error) {
    console.error('Meta create campaign error:', error)
    return Response.json({ error: 'Error creando campaña en Meta Ads' }, { status: 500 })
  }
}
