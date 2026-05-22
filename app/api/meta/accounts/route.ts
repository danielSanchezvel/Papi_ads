import { NextRequest } from 'next/server'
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
      return Response.json({ adAccounts: [] })
    }

    const { data: adAccounts } = await supabase
      .from('ad_accounts')
      .select('*')
      .eq('client_id', client.id)

    return Response.json({ adAccounts: adAccounts ?? [] })
  } catch {
    return Response.json({ error: 'Error obteniendo cuentas' }, { status: 500 })
  }
}

export async function POST(request: NextRequest) {
  try {
    const session = await verifySession()
    const { adAccountId, adAccountName } = await request.json()
    const supabase = await createClient()

    const { data: client } = await supabase
      .from('clients')
      .select('id')
      .eq('user_id', session.userId)
      .single()

    if (!client) {
      return Response.json({ error: 'Cliente no encontrado' }, { status: 404 })
    }

    await supabase
      .from('meta_connections')
      .update({
        selected_ad_account_id: adAccountId,
        selected_ad_account_name: adAccountName,
      })
      .eq('client_id', client.id)

    return Response.json({ success: true })
  } catch {
    return Response.json({ error: 'Error seleccionando cuenta' }, { status: 500 })
  }
}
