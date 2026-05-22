'use client'

import { Brain, Target, Zap, BarChart3, Shield, Globe } from 'lucide-react'

const features = [
  {
    icon: Brain,
    title: 'IA que entiende tu negocio',
    description:
      'GPT-4o analiza tu empresa, producto, audiencia y objetivos para crear estrategias publicitarias únicas y personalizadas.',
    gradient: 'from-orange-500/20 to-yellow-400/20',
    iconColor: 'text-orange-400',
  },
  {
    icon: Target,
    title: 'Segmentación inteligente',
    description:
      'Audiencias precisas basadas en intereses, comportamientos y datos demográficos específicos para Latinoamérica.',
    gradient: 'from-blue-600/20 to-cyan-600/20',
    iconColor: 'text-blue-400',
  },
  {
    icon: Zap,
    title: 'Campañas en minutos',
    description:
      'Del formulario a la campaña lista en Meta Ads en menos de 15 minutos. Sin conocimiento técnico requerido.',
    gradient: 'from-amber-600/20 to-orange-600/20',
    iconColor: 'text-amber-400',
  },
  {
    icon: BarChart3,
    title: 'Copy que convierte',
    description:
      'Textos publicitarios persuasivos, titulares atractivos y CTAs optimizados generados automáticamente para tu mercado.',
    gradient: 'from-emerald-600/20 to-green-600/20',
    iconColor: 'text-emerald-400',
  },
  {
    icon: Shield,
    title: 'Revisión antes de publicar',
    description:
      'Revisa y aprueba cada campaña antes de publicarla. Tú tienes el control total. Nunca publicación automática.',
    gradient: 'from-red-600/20 to-pink-600/20',
    iconColor: 'text-red-400',
  },
  {
    icon: Globe,
    title: 'Optimizado para LATAM',
    description:
      'Campañas culturalmente relevantes para Colombia, México, Argentina, Chile y toda Latinoamérica.',
    gradient: 'from-teal-600/20 to-cyan-600/20',
    iconColor: 'text-teal-400',
  },
]

export function Features() {
  return (
    <section id="features" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-800/50 px-4 py-1.5 text-sm text-zinc-400 mb-6">
            Características
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Todo lo que necesitas para
            <br />
            <span className="gradient-text">crecer con publicidad</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            Una plataforma completa que combina inteligencia artificial con la potencia de Meta Ads.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="group relative rounded-2xl border border-zinc-800 bg-zinc-900 p-6 hover:border-zinc-700 transition-all duration-300"
            >
              <div className={`absolute inset-0 rounded-2xl bg-gradient-to-br ${feature.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-300`} />
              <div className="relative">
                <div className="w-12 h-12 rounded-xl bg-zinc-800 border border-zinc-700 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300">
                  <feature.icon className={`w-6 h-6 ${feature.iconColor}`} />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2">{feature.title}</h3>
                <p className="text-zinc-400 text-sm leading-relaxed">{feature.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
