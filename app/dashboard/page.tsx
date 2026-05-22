import { verifySession } from '@/lib/session'
import { createClient } from '@/services/supabase/server'
import { redirect } from 'next/navigation'
import { Megaphone, Sparkles, Share2, ArrowRight, Plus } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { formatDate } from '@/lib/utils'

export default async function DashboardPage() {
  const session = await verifySession()
  const supabase = await createClient()

  const { data: client } = await supabase
    .from('clients')
    .select('*')
    .eq('user_id', session.userId)
    .single()

  if (!client?.onboarding_completed) {
    redirect('/onboarding')
  }

  const { data: campaigns } = await supabase
    .from('campaigns')
    .select('*')
    .eq('client_id', client.id)
    .order('created_at', { ascending: false })
    .limit(5)

  const { data: metaConn } = await supabase
    .from('meta_connections')
    .select('connected, selected_ad_account_name')
    .eq('client_id', client.id)
    .single()

  const stats = {
    total: campaigns?.length ?? 0,
    drafts: campaigns?.filter((c) => c.status === 'draft').length ?? 0,
    inReview: campaigns?.filter((c) => c.status === 'review').length ?? 0,
    published: campaigns?.filter((c) => c.status === 'published').length ?? 0,
  }

  const statusBadge = (status: string) => {
    switch (status) {
      case 'draft': return <Badge variant="outline">Borrador</Badge>
      case 'review': return <Badge variant="warning">En revisión</Badge>
      case 'approved': return <Badge variant="success">Aprobada</Badge>
      case 'published': return <Badge variant="success">Publicada</Badge>
      case 'paused': return <Badge variant="secondary">Pausada</Badge>
      default: return <Badge variant="outline">{status}</Badge>
    }
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="text-2xl font-bold text-white">
            Hola, {client.business_name} 👋
          </h1>
          <p className="text-zinc-400 mt-1">Aquí está el resumen de tus campañas</p>
        </div>
        <Link href="/campaigns/new">
          <Button variant="gradient">
            <Plus className="w-4 h-4" />
            Nueva campaña
          </Button>
        </Link>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total campañas', value: stats.total, color: 'text-white' },
          { label: 'Borradores', value: stats.drafts, color: 'text-zinc-400' },
          { label: 'En revisión', value: stats.inReview, color: 'text-amber-400' },
          { label: 'Publicadas', value: stats.published, color: 'text-emerald-400' },
        ].map(({ label, value, color }) => (
          <div key={label} className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
            <div className="text-zinc-400 text-sm mb-1">{label}</div>
            <div className={`text-3xl font-bold ${color}`}>{value}</div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Recent campaigns */}
        <div className="lg:col-span-2">
          <div className="rounded-xl border border-zinc-800 bg-zinc-900">
            <div className="flex items-center justify-between p-5 border-b border-zinc-800">
              <div className="flex items-center gap-2">
                <Megaphone className="w-4 h-4 text-orange-400" />
                <h2 className="font-semibold text-white">Campañas recientes</h2>
              </div>
              <Link href="/campaigns" className="text-orange-400 text-sm hover:text-orange-300 flex items-center gap-1">
                Ver todas <ArrowRight className="w-3 h-3" />
              </Link>
            </div>
            <div className="divide-y divide-zinc-800">
              {!campaigns?.length ? (
                <div className="p-8 text-center">
                  <Sparkles className="w-10 h-10 text-zinc-600 mx-auto mb-3" />
                  <p className="text-zinc-400 mb-4">No tienes campañas aún</p>
                  <Link href="/campaigns/new">
                    <Button variant="gradient" size="sm">Crear primera campaña</Button>
                  </Link>
                </div>
              ) : (
                campaigns.map((campaign) => (
                  <div key={campaign.id} className="flex items-center gap-4 p-4 hover:bg-zinc-800/30 transition-colors">
                    <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0">
                      <Megaphone className="w-5 h-5 text-orange-400" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-medium text-white text-sm truncate">{campaign.name}</div>
                      <div className="text-xs text-zinc-500 mt-0.5">{formatDate(campaign.created_at)}</div>
                    </div>
                    {statusBadge(campaign.status)}
                    <Link href={`/campaigns/${campaign.id}`}>
                      <ArrowRight className="w-4 h-4 text-zinc-600 hover:text-zinc-300" />
                    </Link>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Sidebar */}
        <div className="space-y-4">
          {/* Meta connection status */}
          <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-5">
            <div className="flex items-center gap-2 mb-4">
              <Share2 className="w-4 h-4 text-blue-400" />
              <h2 className="font-semibold text-white">Meta Ads</h2>
            </div>
            {metaConn?.connected ? (
              <div>
                <div className="flex items-center gap-2 mb-2">
                  <div className="w-2 h-2 rounded-full bg-emerald-400" />
                  <span className="text-emerald-400 text-sm font-medium">Conectado</span>
                </div>
                {metaConn.selected_ad_account_name && (
                  <p className="text-zinc-400 text-xs">{metaConn.selected_ad_account_name}</p>
                )}
              </div>
            ) : (
              <div>
                <p className="text-zinc-400 text-sm mb-3">
                  Conecta tu cuenta para crear campañas
                </p>
                <Link href="/settings">
                  <Button variant="outline" size="sm" className="w-full">
                    Conectar Meta Ads
                  </Button>
                </Link>
              </div>
            )}
          </div>

          {/* Quick action */}
          <div className="rounded-xl border border-orange-500/20 bg-orange-500/5 p-5">
            <div className="flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4 text-orange-400" />
              <h3 className="font-semibold text-white text-sm">IA Lista</h3>
            </div>
            <p className="text-zinc-400 text-xs mb-4">
              Genera una nueva campaña optimizada para {client.city}
            </p>
            <Link href="/campaigns/new">
              <Button variant="gradient" size="sm" className="w-full">
                Generar campaña
              </Button>
            </Link>
          </div>
        </div>
      </div>
    </div>
  )
}
