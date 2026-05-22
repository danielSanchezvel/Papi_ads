import { verifySession } from '@/lib/session'
import { createClient } from '@/services/supabase/server'
import { MetaConnectionPanel } from '@/components/settings/meta-connection'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Configuración — PaPi Ads',
}

export default async function SettingsPage() {
  const session = await verifySession()
  const supabase = await createClient()

  const { data: client } = await supabase
    .from('clients')
    .select('id, business_name')
    .eq('user_id', session.userId)
    .single()

  const { data: metaConn } = await supabase
    .from('meta_connections')
    .select('connected, selected_ad_account_id, selected_ad_account_name, token_expires_at')
    .eq('client_id', client?.id ?? '')
    .single()

  const { data: adAccounts } = await supabase
    .from('ad_accounts')
    .select('*')
    .eq('client_id', client?.id ?? '')

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-2xl font-bold text-white">Configuración</h1>
        <p className="text-zinc-400 mt-1">Gestiona tu cuenta y conexiones</p>
      </div>

      <div className="max-w-2xl space-y-6">
        <MetaConnectionPanel
          clientId={client?.id ?? ''}
          metaConnection={metaConn}
          adAccounts={adAccounts ?? []}
        />
      </div>
    </div>
  )
}
