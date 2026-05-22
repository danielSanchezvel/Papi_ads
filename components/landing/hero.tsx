'use client'

import Link from 'next/link'
import { ArrowRight, Sparkles, TrendingUp, Clock } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function Hero() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16">
      {/* Background effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-orange-500/10 blur-[100px]" />
        <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-yellow-500/[0.08] blur-[80px]" />
        <div
          className="absolute inset-0 opacity-[0.02]"
          style={{
            backgroundImage: `radial-gradient(circle at 1px 1px, rgba(255,255,255,0.5) 1px, transparent 0)`,
            backgroundSize: '40px 40px',
          }}
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        {/* Badge */}
        <div className="inline-flex items-center gap-2 rounded-full border border-orange-500/30 bg-orange-500/10 px-4 py-1.5 text-sm text-orange-300 mb-8">
          <Sparkles className="w-3.5 h-3.5" />
          <span>Impulsado por GPT-4o + Meta Ads API</span>
        </div>

        {/* Headline */}
        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold tracking-tight leading-[1.1] mb-6">
          <span className="text-white">Campañas que</span>
          <br />
          <span className="gradient-text">convierten</span>
          <br />
          <span className="text-white">con IA</span>
        </h1>

        {/* Subheadline */}
        <p className="text-lg sm:text-xl text-zinc-400 max-w-2xl mx-auto mb-10 leading-relaxed">
          PaPi Ads genera estrategias completas de Meta Ads para tu negocio en minutos.
          Sin agencias, sin complejidad, sin presupuestos inflados.
        </p>

        {/* CTA buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-16">
          <Link href="/signup">
            <Button size="xl" variant="gradient" className="group">
              Crear mi primera campaña
              <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
            </Button>
          </Link>
          <Link href="#how-it-works">
            <Button size="xl" variant="outline">
              Ver cómo funciona
            </Button>
          </Link>
        </div>

        {/* Stats */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-8 sm:gap-12">
          {[
            { icon: Clock, label: 'Configuración', value: '< 15 min' },
            { icon: TrendingUp, label: 'Más conversiones', value: '3x más' },
            { icon: Sparkles, label: 'Campañas generadas', value: 'IA + Meta' },
          ].map(({ icon: Icon, label, value }) => (
            <div key={label} className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-orange-500/10 border border-orange-500/20 flex items-center justify-center">
                <Icon className="w-5 h-5 text-orange-400" />
              </div>
              <div className="text-left">
                <div className="font-semibold text-white">{value}</div>
                <div className="text-xs text-zinc-500">{label}</div>
              </div>
            </div>
          ))}
        </div>

        {/* Hero preview card */}
        <div className="mt-20 relative mx-auto max-w-4xl">
          <div className="absolute -inset-1 rounded-2xl bg-gradient-to-r from-orange-500/20 to-yellow-400/20 blur-sm" />
          <div className="relative rounded-2xl border border-zinc-800 bg-zinc-900/80 backdrop-blur-sm p-6 sm:p-8">
            <div className="flex items-center gap-3 mb-6">
              <div className="flex gap-1.5">
                <div className="w-3 h-3 rounded-full bg-red-500" />
                <div className="w-3 h-3 rounded-full bg-yellow-500" />
                <div className="w-3 h-3 rounded-full bg-green-500" />
              </div>
              <div className="flex-1 h-6 rounded bg-zinc-800 flex items-center px-3">
                <span className="text-xs text-zinc-500">PaPi Ads.app/dashboard</span>
              </div>
            </div>
            <div className="grid grid-cols-3 gap-4">
              {[
                { label: 'Campañas activas', value: '3', color: 'text-orange-400' },
                { label: 'Alcance estimado', value: '45K', color: 'text-emerald-400' },
                { label: 'CTR promedio', value: '4.2%', color: 'text-blue-400' },
              ].map(({ label, value, color }) => (
                <div key={label} className="rounded-lg bg-zinc-800 p-4 text-center">
                  <div className={`text-2xl font-bold ${color}`}>{value}</div>
                  <div className="text-xs text-zinc-500 mt-1">{label}</div>
                </div>
              ))}
            </div>
            <div className="mt-4 rounded-lg bg-zinc-800 p-4">
              <div className="flex items-center gap-2 mb-3">
                <Sparkles className="w-4 h-4 text-orange-400" />
                <span className="text-sm font-medium text-zinc-300">Campaña generada por IA</span>
                <span className="ml-auto text-xs bg-emerald-600/20 text-emerald-400 rounded-full px-2 py-0.5 border border-emerald-600/30">
                  Lista para publicar
                </span>
              </div>
              <div className="space-y-2">
                <div className="h-3 rounded bg-zinc-700 w-3/4" />
                <div className="h-3 rounded bg-zinc-700 w-1/2" />
                <div className="h-3 rounded bg-zinc-700 w-5/6" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
