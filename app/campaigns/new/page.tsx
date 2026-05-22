import { verifySession } from '@/lib/session'
import { createClient } from '@/services/supabase/server'
import { redirect } from 'next/navigation'
import { NewCampaignView } from '@/components/campaigns/new-campaign'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Nueva campaña — PaPi Ads',
}

export default async function NewCampaignPage() {
  const session = await verifySession()
  const supabase = await createClient()

  const { data: client } = await supabase
    .from('clients')
    .select('*')
    .eq('user_id', session.userId)
    .single()

  if (!client?.onboarding_completed) redirect('/onboarding')

  return <NewCampaignView clientId={client.id} businessName={client.business_name} />
}
