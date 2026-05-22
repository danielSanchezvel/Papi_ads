import { Star } from 'lucide-react'

const testimonials = [
  {
    name: 'Valentina García',
    role: 'Dueña de Boutique Valeria',
    location: 'Medellín, Colombia',
    avatar: 'VG',
    rating: 5,
    text: 'PaPi Ads transformó completamente mi forma de hacer publicidad. Antes gastaba millones en agencias sin ver resultados. Ahora genero campañas que funcionan de verdad en minutos.',
  },
  {
    name: 'Carlos Mendoza',
    role: 'Restaurante El Patio',
    location: 'Bogotá, Colombia',
    avatar: 'CM',
    rating: 5,
    text: 'Nunca pensé que podría manejar mis propias campañas de Facebook. PaPi Ads lo hizo tan fácil que ahora lo hago yo mismo. Las ventas aumentaron un 40% el primer mes.',
  },
  {
    name: 'Andrea Restrepo',
    role: 'Clínica Estética Bella',
    location: 'Cali, Colombia',
    avatar: 'AR',
    rating: 5,
    text: 'La IA entiende perfectamente mi negocio y mi audiencia. El copy que genera es mucho mejor que el que yo escribía. Súper recomendada para cualquier PYME.',
  },
]

export function Testimonials() {
  return (
    <section id="testimonials" className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-800/50 px-4 py-1.5 text-sm text-zinc-400 mb-6">
            Testimonios
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Lo que dicen
            <br />
            <span className="gradient-text">nuestros clientes</span>
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="rounded-2xl border border-zinc-800 bg-zinc-900 p-6 hover:border-zinc-700 transition-colors"
            >
              <div className="flex items-center gap-1 mb-4">
                {Array.from({ length: t.rating }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-amber-400 text-amber-400" />
                ))}
              </div>
              <p className="text-zinc-300 text-sm leading-relaxed mb-6">{`"${t.text}"`}</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center text-white text-sm font-bold">
                  {t.avatar}
                </div>
                <div>
                  <div className="font-medium text-white text-sm">{t.name}</div>
                  <div className="text-xs text-zinc-500">{t.role} · {t.location}</div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
