import { NextRequest } from 'next/server'
import { verifySession } from '@/lib/session'
import { createClient } from '@/services/supabase/server'
import { generateCampaign } from '@/services/openai/campaign'

export async function POST(request: NextRequest) {
  try {
    const session = await verifySession()
    const { clientId } = await request.json()

    if (!clientId) {
      return Response.json({ error: 'clientId es requerido' }, { status: 400 })
    }

    const supabase = await createClient()

    const { data: client, error: clientError } = await supabase
      .from('clients')
      .select('*')
      .eq('id', clientId)
      .eq('user_id', session.userId)
      .single()

    if (clientError || !client) {
      return Response.json({ error: 'Cliente no encontrado' }, { status: 404 })
    }

    const aiData = await generateCampaign(client)

    const { data: campaign, error: campaignError } = await supabase
      .from('campaigns')
      .insert({
        client_id: client.id,
        name: aiData.campaign_name,
        objective: client.campaign_objectives?.[0] ?? 'awareness',
        status: 'draft',
        ai_data: aiData,
      })
      .select()
      .single()

    if (campaignError) {
      return Response.json({ error: 'Error guardando campaña' }, { status: 500 })
    }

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

    await supabase.from('campaign_reviews').insert({
      campaign_id: campaign.id,
      status: 'pending',
    })

    return Response.json({ success: true, campaign })
  } catch (error) {
    console.error('Generate campaign error:', error)
    return Response.json({ error: 'Error generando campaña' }, { status: 500 })
  }
}
