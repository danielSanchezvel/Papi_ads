'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Sparkles, ArrowLeft, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { Button } from '@/components/ui/button'

interface NewCampaignViewProps {
  clientId: string
  businessName: string
}

export function NewCampaignView({ clientId, businessName }: NewCampaignViewProps) {
  const router = useRouter()
  const [generating, setGenerating] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const handleGenerate = async () => {
    setGenerating(true)
    setError(null)
    try {
      const res = await fetch('/api/generate-campaign', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ clientId }),
      })
      const data = await res.json()
      if (data.success && data.campaign?.id) {
        router.push(`/campaigns/${data.campaign.id}`)
      } else {
        setError(data.error ?? 'Error generando campaña')
        setGenerating(false)
      }
    } catch {
      setError('Error de conexión')
      setGenerating(false)
    }
  }

  return (
    <div className="p-8">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/campaigns" className="text-zinc-400 hover:text-white">
          <ArrowLeft className="w-5 h-5" />
        </Link>
        <h1 className="text-2xl font-bold text-white">Nueva campaña</h1>
      </div>

      <div className="max-w-lg mx-auto text-center">
        <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center mx-auto mb-6">
          <Sparkles className="w-10 h-10 text-white" />
        </div>
        <h2 className="text-2xl font-bold text-white mb-3">
          Generar campaña con IA
        </h2>
        <p className="text-zinc-400 mb-8 leading-relaxed">
          La IA creará una estrategia completa de Meta Ads para{' '}
          <span className="text-white font-medium">{businessName}</span>{' '}
          basada en tu perfil de negocio.
        </p>

        {generating ? (
          <div className="rounded-2xl border border-orange-500/20 bg-orange-500/5 p-10">
            <Loader2 className="w-12 h-12 text-orange-400 animate-spin mx-auto mb-4" />
            <p className="text-orange-300 font-medium mb-2">Generando tu campaña...</p>
            <p className="text-zinc-500 text-sm">GPT-4o está creando tu estrategia personalizada</p>
          </div>
        ) : (
          <div className="space-y-4">
            {error && (
              <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-sm text-red-400">
                {error}
              </div>
            )}
            <Button size="xl" variant="gradient" className="w-full" onClick={handleGenerate}>
              <Sparkles className="w-5 h-5" />
              Generar campaña con IA
            </Button>
            <p className="text-zinc-500 text-xs">
              Proceso de 30-60 segundos. Podrás revisar todo antes de publicar.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
