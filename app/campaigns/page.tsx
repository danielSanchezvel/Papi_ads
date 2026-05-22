import { verifySession } from '@/lib/session'
import { createClient } from '@/services/supabase/server'
import { redirect } from 'next/navigation'
import Link from 'next/link'
import { Megaphone, Plus, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils'
import type { Metadata } from 'next'

export const metadata: Metadata = {
  title: 'Campañas — PaPi Ads',
}

export default async function CampaignsPage() {
  const session = await verifySession()
  const supabase = await createClient()

  const { data: client } = await supabase
    .from('clients')
    .select('id')
    .eq('user_id', session.userId)
    .single()

  if (!client) redirect('/onboarding')

  const { data: campaigns } = await supabase
    .from('campaigns')
    .select('*, campaign_reviews(status)')
    .eq('client_id', client.id)
    .order('created_at', { ascending: false })

  const statusBadge = (status: string) => {
    switch (status) {
      case 'draft': return <Badge variant="outline">Borrador</Badge>
      case 'review': return <Badge variant="warning">En revisión</Badge>
      case 'approved': return <Badge variant="success">Aprobada</Badge>
      case 'published': return <Badge variant="success">Publicada</Badge>
      default: return <Badge variant="secondary">{status}</Badge>
    }
  }

  return (
    <div className="p-8">
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">Campañas</h1>
          <p className="text-zinc-400 mt-1">Gestiona todas tus campañas publicitarias</p>
        </div>
        <Link href="/campaigns/new">
          <Button variant="gradient">
            <Plus className="w-4 h-4" />
            Nueva campaña
          </Button>
        </Link>
      </div>

      {!campaigns?.length ? (
        <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-16 text-center">
          <Megaphone className="w-12 h-12 text-zinc-600 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-white mb-2">No tienes campañas aún</h3>
          <p className="text-zinc-400 mb-6 max-w-sm mx-auto">
            Crea tu primera campaña con IA y llega a tu audiencia ideal en Meta Ads
          </p>
          <Link href="/campaigns/new">
            <Button variant="gradient" size="lg">
              <Plus className="w-4 h-4" />
              Crear primera campaña
            </Button>
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-4">
          {campaigns.map((campaign) => (
            <div
              key={campaign.id}
              className="rounded-xl border border-zinc-800 bg-zinc-900 p-5 hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0">
                  <Megaphone className="w-6 h-6 text-orange-400" />
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-3 mb-1">
                    <h3 className="font-semibold text-white truncate">{campaign.name}</h3>
                    {statusBadge(campaign.status)}
                  </div>
                  <div className="flex items-center gap-4 text-xs text-zinc-500">
                    <span>Objetivo: {campaign.objective}</span>
                    <span>Creada: {formatDate(campaign.created_at)}</span>
                    {campaign.meta_campaign_id && (
                      <span className="text-emerald-400">ID Meta: {campaign.meta_campaign_id}</span>
                    )}
                  </div>
                </div>
                <Link href={`/campaigns/${campaign.id}`}>
                  <Button variant="ghost" size="icon">
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                </Link>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  )
}
