import { verifySession } from '@/lib/session'
import { createClient } from '@/services/supabase/server'

export async function GET() {
  try {
    const session = await verifySession()
    const supabase = await createClient()

    const { data: client } = await supabase
      .from('clients')
      .select('id')
      .eq('user_id', session.userId)
      .single()

    if (!client) {
      return Response.json({ campaigns: [] })
    }

    const { data: campaigns, error } = await supabase
      .from('campaigns')
      .select('*, campaign_reviews(status, reviewer_notes)')
      .eq('client_id', client.id)
      .order('created_at', { ascending: false })

    if (error) {
      return Response.json({ error: 'Error obteniendo campañas' }, { status: 500 })
    }

    return Response.json({ campaigns })
  } catch {
    return Response.json({ error: 'Error interno' }, { status: 500 })
  }
}
