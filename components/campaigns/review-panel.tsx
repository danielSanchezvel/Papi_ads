'use client'

import { useState } from 'react'
import { ArrowLeft, Megaphone, Users, FileText, DollarSign, CheckCircle, Share2, Calendar } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { cn } from '@/lib/utils'
import type { AICampaignData } from '@/types'

interface Campaign {
  id: string
  name: string
  objective: string
  status: string
  meta_campaign_id?: string
  ai_data: AICampaignData
  campaign_copies?: Array<{ format: string; headline: string; primary_text: string; description: string; cta?: string }>
}

interface CampaignReviewPanelProps {
  campaign: Campaign
  metaConnected: boolean
  selectedAdAccount: string | null
}

const TABS = ['Estrategia', 'Audiencias', 'Copies', 'Presupuesto', 'Calendario']

export function CampaignReviewPanel({ campaign, metaConnected, selectedAdAccount }: CampaignReviewPanelProps) {
  const [activeTab, setActiveTab] = useState(0)
  const [publishing, setPublishing] = useState(false)
  const [publishResult, setPublishResult] = useState<{ success?: boolean; error?: string } | null>(null)

  const aiData = campaign.ai_data

  const handlePublishToMeta = async () => {
    if (!metaConnected || !selectedAdAccount) return
    setPublishing(true)
    try {
      const res = await fetch('/api/meta/create-campaign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ campaignId: campaign.id }),
      })
      const data = await res.json()
      setPublishResult(data.success ? { success: true } : { error: data.error })
    } catch {
      setPublishResult({ error: 'Error de conexión' })
    } finally {
      setPublishing(false)
    }
  }

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center gap-4 mb-8">
        <Link href="/campaigns" className="text-zinc-400 hover:text-white transition-colors">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <div className="flex-1">
          <div className="flex items-center gap-3">
            <h1 className="text-2xl font-bold text-white">{campaign.name}</h1>
            <Badge variant={campaign.status === 'draft' ? 'outline' : campaign.status === 'review' ? 'warning' : 'success'}>
              {campaign.status === 'draft' ? 'Borrador' : campaign.status === 'review' ? 'En revisión' : 'Publicada'}
            </Badge>
          </div>
          <p className="text-zinc-400 mt-1">Objetivo: {campaign.objective}</p>
        </div>
        <div className="flex gap-3">
          {!campaign.meta_campaign_id ? (
            <Button
              onClick={handlePublishToMeta}
              variant="gradient"
              loading={publishing}
              disabled={!metaConnected || !selectedAdAccount}
              title={!metaConnected ? 'Conecta Meta Ads primero' : !selectedAdAccount ? 'Selecciona una cuenta de anuncios' : ''}
            >
              <Share2 className="w-4 h-4" />
              Crear en Meta Ads
            </Button>
          ) : (
            <div className="flex items-center gap-2 text-emerald-400 text-sm">
              <CheckCircle className="w-4 h-4" />
              <span>Creado en Meta (PAUSADO)</span>
            </div>
          )}
        </div>
      </div>

      {/* Publish result */}
      {publishResult && (
        <div className={cn(
          'rounded-lg p-4 mb-6 text-sm',
          publishResult.success
            ? 'bg-emerald-500/10 border border-emerald-500/20 text-emerald-400'
            : 'bg-red-500/10 border border-red-500/20 text-red-400'
        )}>
          {publishResult.success
            ? '✅ Campaña creada en Meta Ads como borrador PAUSADO. Ve a tu Business Manager para revisarla.'
            : `❌ ${publishResult.error}`}
        </div>
      )}

      {/* Meta Ads warning if not connected */}
      {!metaConnected && (
        <div className="rounded-lg border border-amber-600/20 bg-amber-600/5 p-4 mb-6">
          <p className="text-amber-400 text-sm">
            Conecta tu cuenta de Meta Ads en{' '}
            <Link href="/settings" className="underline">Configuración</Link>{' '}
            para publicar esta campaña.
          </p>
        </div>
      )}

      {/* Tabs */}
      <div className="flex gap-1 border-b border-zinc-800 mb-6">
        {TABS.map((tab, i) => (
          <button
            key={tab}
            onClick={() => setActiveTab(i)}
            className={cn(
              'px-4 py-2.5 text-sm font-medium transition-colors border-b-2 -mb-px',
              activeTab === i
                ? 'border-orange-500 text-orange-400'
                : 'border-transparent text-zinc-500 hover:text-zinc-300'
            )}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Tab content */}
      <div className="space-y-4">
        {/* Estrategia */}
        {activeTab === 0 && (
          <div className="space-y-4">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
              <h3 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                <Megaphone className="w-5 h-5 text-orange-400" />
                Estrategia general
              </h3>
              <p className="text-zinc-300 leading-relaxed">{aiData?.strategy}</p>
            </div>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-center">
                <div className="text-xs text-zinc-500 mb-1">Objetivo Meta</div>
                <div className="font-semibold text-white text-sm">{aiData?.objective}</div>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-center">
                <div className="text-xs text-zinc-500 mb-1">CTA</div>
                <div className="font-semibold text-orange-400 text-sm">{aiData?.cta}</div>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-center">
                <div className="text-xs text-zinc-500 mb-1">Audiencias</div>
                <div className="font-semibold text-white text-sm">{aiData?.audiences?.length ?? 0}</div>
              </div>
              <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-4 text-center">
                <div className="text-xs text-zinc-500 mb-1">Copies</div>
                <div className="font-semibold text-white text-sm">{aiData?.copies?.length ?? 0}</div>
              </div>
            </div>
            {aiData?.hooks?.length > 0 && (
              <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                <h3 className="font-semibold text-white mb-3">Hooks para captar atención</h3>
                <div className="space-y-2">
                  {aiData.hooks.map((hook, i) => (
                    <div key={i} className="flex items-start gap-2">
                      <span className="text-orange-400 font-bold text-sm mt-0.5">{i + 1}.</span>
                      <p className="text-zinc-300 text-sm">{hook}</p>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Audiencias */}
        {activeTab === 1 && (
          <div className="space-y-4">
            {aiData?.audiences?.map((audience, i) => (
              <div key={i} className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                <div className="flex items-center gap-2 mb-3">
                  <Users className="w-4 h-4 text-blue-400" />
                  <h3 className="font-semibold text-white">{audience.name}</h3>
                  <Badge variant="secondary">{audience.age_range}</Badge>
                </div>
                <p className="text-zinc-400 text-sm mb-4">{audience.description}</p>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <div className="text-xs text-zinc-500 mb-2">Intereses</div>
                    <div className="flex flex-wrap gap-1">
                      {audience.interests?.map((int) => (
                        <span key={int} className="text-xs bg-blue-600/20 text-blue-400 rounded-full px-2 py-0.5">{int}</span>
                      ))}
                    </div>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 mb-2">Comportamientos</div>
                    <div className="flex flex-wrap gap-1">
                      {audience.behaviors?.map((b) => (
                        <span key={b} className="text-xs bg-zinc-800 text-zinc-400 rounded-full px-2 py-0.5">{b}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Copies */}
        {activeTab === 2 && (
          <div className="space-y-4">
            {aiData?.copies?.map((copy, i) => (
              <div key={i} className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                <div className="flex items-center gap-2 mb-4">
                  <FileText className="w-4 h-4 text-emerald-400" />
                  <Badge variant="success">{copy.format === 'primary' ? 'Principal' : copy.format === 'secondary' ? 'Secundario' : 'Stories'}</Badge>
                </div>
                <div className="space-y-3">
                  <div>
                    <div className="text-xs text-zinc-500 mb-1">Titular</div>
                    <p className="text-white font-semibold">{copy.headline}</p>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 mb-1">Texto principal</div>
                    <p className="text-zinc-300 text-sm">{copy.text}</p>
                  </div>
                  <div>
                    <div className="text-xs text-zinc-500 mb-1">Descripción</div>
                    <p className="text-zinc-400 text-sm">{copy.description}</p>
                  </div>
                </div>
              </div>
            ))}
            {aiData?.headlines?.length > 0 && (
              <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
                <h3 className="font-semibold text-white mb-3">Titulares adicionales</h3>
                <div className="space-y-2">
                  {aiData.headlines.map((h, i) => (
                    <div key={i} className="flex items-center gap-2 p-2 rounded-lg bg-zinc-800">
                      <span className="text-zinc-500 text-xs">#{i + 1}</span>
                      <span className="text-zinc-300 text-sm">{h}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Presupuesto */}
        {activeTab === 3 && (
          <div className="space-y-4">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
              <h3 className="font-semibold text-white mb-4 flex items-center gap-2">
                <DollarSign className="w-4 h-4 text-emerald-400" />
                Distribución de presupuesto
              </h3>
              <div className="space-y-3">
                {Object.entries(aiData?.budget_distribution ?? {}).map(([key, val]) => (
                  <div key={key}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="text-zinc-400 capitalize">{key}</span>
                      <span className="text-white font-medium">{val}%</span>
                    </div>
                    <div className="h-2 bg-zinc-800 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-orange-500 to-yellow-400 rounded-full"
                        style={{ width: `${val}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
              <h3 className="font-semibold text-white mb-4">Distribución por formato</h3>
              <div className="grid grid-cols-2 gap-3">
                {Object.entries(aiData?.media_distribution ?? {}).map(([key, val]) => (
                  <div key={key} className="bg-zinc-800 rounded-lg p-4 text-center">
                    <div className="text-2xl font-bold text-orange-400">{val}%</div>
                    <div className="text-xs text-zinc-500 mt-1 capitalize">{key}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* Calendario */}
        {activeTab === 4 && (
          <div className="space-y-4">
            <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
              <h3 className="font-semibold text-white mb-1 flex items-center gap-2">
                <Calendar className="w-4 h-4 text-amber-400" />
                Calendario de campaña
              </h3>
              <p className="text-zinc-400 text-sm mb-6">
                Duración total: {aiData?.campaign_calendar?.duration_days} días
              </p>
              <div className="space-y-4">
                {aiData?.campaign_calendar?.phases?.map((phase, i) => (
                  <div key={i} className="flex items-start gap-4">
                    <div className="w-10 h-10 rounded-xl bg-amber-600/10 border border-amber-600/20 flex items-center justify-center flex-shrink-0 text-amber-400 font-bold text-sm">
                      {i + 1}
                    </div>
                    <div className="flex-1 rounded-xl bg-zinc-800 p-4">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium text-white text-sm">{phase.name}</h4>
                        <span className="text-xs text-zinc-500">{phase.duration_days} días</span>
                      </div>
                      <p className="text-zinc-400 text-xs">{phase.objective}</p>
                      <div className="mt-2 text-xs text-orange-400 font-medium">
                        {phase.budget_percentage}% del presupuesto
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  )
}
