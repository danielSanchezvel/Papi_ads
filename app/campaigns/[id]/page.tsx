import { verifySession } from '@/lib/session'
import { createClient } from '@/services/supabase/server'
import { notFound, redirect } from 'next/navigation'
import { CampaignReviewPanel } from '@/components/campaigns/review-panel'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ id: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { id } = await params
  return { title: `Campaña ${id} — PaPi Ads` }
}

export default async function CampaignDetailPage({ params }: Props) {
  const { id } = await params
  const session = await verifySession()
  const supabase = await createClient()

  const { data: client } = await supabase
    .from('clients')
    .select('id')
    .eq('user_id', session.userId)
    .single()

  if (!client) redirect('/onboarding')

  const { data: campaign } = await supabase
    .from('campaigns')
    .select('*, campaign_reviews(*), campaign_copies(*)')
    .eq('id', id)
    .eq('client_id', client.id)
    .single()

  if (!campaign) notFound()

  const { data: metaConn } = await supabase
    .from('meta_connections')
    .select('connected, selected_ad_account_id, selected_ad_account_name')
    .eq('client_id', client.id)
    .single()

  return (
    <CampaignReviewPanel
      campaign={campaign}
      metaConnected={metaConn?.connected ?? false}
      selectedAdAccount={metaConn?.selected_ad_account_id ?? null}
    />
  )
}
