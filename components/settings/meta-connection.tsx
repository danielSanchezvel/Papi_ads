'use client'

import { useState } from 'react'
import { Share2, CheckCircle, AlertCircle, ChevronDown } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

interface AdAccount {
  id: string
  meta_account_id: string
  name: string
  currency: string
  status: number
  timezone_name: string
}

interface MetaConnectionPanelProps {
  clientId: string
  metaConnection?: {
    connected: boolean
    selected_ad_account_id?: string
    selected_ad_account_name?: string
    token_expires_at?: string
  } | null
  adAccounts: AdAccount[]
}

export function MetaConnectionPanel({
  clientId,
  metaConnection,
  adAccounts,
}: MetaConnectionPanelProps) {
  const [loading, setLoading] = useState(false)
  const [selecting, setSelecting] = useState<string | null>(null)
  const [selectedAccount, setSelectedAccount] = useState(
    metaConnection?.selected_ad_account_id ?? null
  )
  const [showAccounts, setShowAccounts] = useState(false)

  const handleConnect = () => {
    window.location.href = '/api/meta/connect'
  }

  const handleSelectAccount = async (metaAccountId: string, name: string) => {
    setSelecting(metaAccountId)
    try {
      const res = await fetch('/api/meta/accounts', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ adAccountId: metaAccountId, adAccountName: name }),
      })
      if (res.ok) {
        setSelectedAccount(metaAccountId)
        setShowAccounts(false)
      }
    } finally {
      setSelecting(null)
    }
  }

  const isConnected = metaConnection?.connected

  return (
    <div className="rounded-xl border border-zinc-800 bg-zinc-900 p-6">
      <div className="flex items-center gap-3 mb-6">
        <div className="w-10 h-10 rounded-xl bg-blue-600/10 border border-blue-600/20 flex items-center justify-center">
          <Share2 className="w-5 h-5 text-blue-400" />
        </div>
        <div>
          <h2 className="font-semibold text-white">Conexión Meta Ads</h2>
          <p className="text-zinc-400 text-sm">Conecta tu cuenta para crear campañas</p>
        </div>
        <div className="ml-auto">
          {isConnected ? (
            <div className="flex items-center gap-2 text-emerald-400 text-sm">
              <CheckCircle className="w-4 h-4" />
              Conectado
            </div>
          ) : (
            <div className="flex items-center gap-2 text-zinc-500 text-sm">
              <AlertCircle className="w-4 h-4" />
              No conectado
            </div>
          )}
        </div>
      </div>

      {!isConnected ? (
        <div>
          <p className="text-zinc-400 text-sm mb-4">
            Conecta tu cuenta de Meta Business para:
          </p>
          <ul className="space-y-2 mb-6">
            {[
              'Ver tus cuentas publicitarias',
              'Crear campañas directamente',
              'Gestionar tus anuncios',
            ].map((item) => (
              <li key={item} className="flex items-center gap-2 text-sm text-zinc-300">
                <CheckCircle className="w-4 h-4 text-emerald-400 flex-shrink-0" />
                {item}
              </li>
            ))}
          </ul>
          <Button onClick={handleConnect} loading={loading} size="lg" className="w-full" variant="outline">
            <Share2 className="w-5 h-5 text-blue-400" />
            Conectar con Meta Business
          </Button>
        </div>
      ) : (
        <div>
          <div className="mb-4">
            <div className="text-sm text-zinc-400 mb-2">Cuenta de anuncios seleccionada</div>
            <button
              onClick={() => setShowAccounts(!showAccounts)}
              className="w-full flex items-center justify-between rounded-lg border border-zinc-700 bg-zinc-800 px-4 py-3 text-left hover:border-zinc-600 transition-colors"
            >
              <span className="text-sm text-white">
                {metaConnection.selected_ad_account_name ?? 'Seleccionar cuenta'}
              </span>
              <ChevronDown className={cn('w-4 h-4 text-zinc-400 transition-transform', showAccounts && 'rotate-180')} />
            </button>
          </div>

          {showAccounts && (
            <div className="rounded-lg border border-zinc-700 bg-zinc-800 overflow-hidden mb-4">
              {adAccounts.length === 0 ? (
                <div className="p-4 text-center text-zinc-500 text-sm">
                  No se encontraron cuentas de anuncios
                </div>
              ) : (
                adAccounts.map((account) => (
                  <button
                    key={account.id}
                    onClick={() => handleSelectAccount(account.meta_account_id, account.name)}
                    disabled={selecting === account.meta_account_id}
                    className={cn(
                      'w-full flex items-center justify-between px-4 py-3 text-left hover:bg-zinc-700 transition-colors border-b border-zinc-700 last:border-0',
                      selectedAccount === account.meta_account_id && 'bg-orange-500/10'
                    )}
                  >
                    <div>
                      <div className="text-sm font-medium text-white">{account.name}</div>
                      <div className="text-xs text-zinc-500">
                        {account.currency} · {account.timezone_name}
                      </div>
                    </div>
                    {selectedAccount === account.meta_account_id && (
                      <CheckCircle className="w-4 h-4 text-orange-400" />
                    )}
                  </button>
                ))
              )}
            </div>
          )}

          <Button
            onClick={handleConnect}
            variant="outline"
            size="sm"
            className="w-full"
          >
            Reconectar con Meta
          </Button>
        </div>
      )}
    </div>
  )
}
