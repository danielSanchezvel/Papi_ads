import { FileText, Brain, CheckCircle, Rocket } from 'lucide-react'

const steps = [
  {
    number: '01',
    icon: FileText,
    title: 'Completa el formulario',
    description:
      'Cuéntanos sobre tu negocio, producto, audiencia y objetivos. Nuestro formulario inteligente recopila todo lo necesario en menos de 10 minutos.',
    color: 'text-orange-400',
    borderColor: 'border-orange-500/30',
    bgColor: 'bg-orange-500/10',
  },
  {
    number: '02',
    icon: Brain,
    title: 'La IA crea tu estrategia',
    description:
      'GPT-4o analiza tu información y genera una estrategia completa: copies, audiencias, presupuesto, calendario y estructura de campaña.',
    color: 'text-blue-400',
    borderColor: 'border-blue-600/30',
    bgColor: 'bg-blue-600/10',
  },
  {
    number: '03',
    icon: CheckCircle,
    title: 'Revisa y aprueba',
    description:
      'Revisa cada detalle de tu campaña en nuestro dashboard. Edita el copy, ajusta el presupuesto y da tu aprobación.',
    color: 'text-emerald-400',
    borderColor: 'border-emerald-600/30',
    bgColor: 'bg-emerald-600/10',
  },
  {
    number: '04',
    icon: Rocket,
    title: 'Publica en Meta Ads',
    description:
      'Con un clic, PaPi Ads crea el borrador en tu cuenta de Meta Ads. Tú decides cuándo publicar. Control total en tus manos.',
    color: 'text-amber-400',
    borderColor: 'border-amber-600/30',
    bgColor: 'bg-amber-600/10',
  },
]

export function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 px-4 sm:px-6 lg:px-8 bg-zinc-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-800/50 px-4 py-1.5 text-sm text-zinc-400 mb-6">
            Proceso
          </div>
          <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
            Cómo funciona
            <br />
            <span className="gradient-text">PaPi Ads</span>
          </h2>
          <p className="text-lg text-zinc-400 max-w-2xl mx-auto">
            De cero a campaña lista en Meta Ads en 4 pasos simples.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 relative">
          {/* Connection lines (desktop) */}
          <div className="hidden lg:block absolute top-1/3 left-[12.5%] right-[12.5%] h-px bg-gradient-to-r from-orange-500/20 via-purple-600/20 to-amber-600/20" />

          {steps.map((step, index) => (
            <div key={step.number} className="relative flex flex-col items-center text-center">
              <div className={`relative w-16 h-16 rounded-2xl ${step.bgColor} border ${step.borderColor} flex items-center justify-center mb-4 z-10`}>
                <step.icon className={`w-8 h-8 ${step.color}`} />
                <div className="absolute -top-3 -right-3 w-7 h-7 rounded-full bg-zinc-950 border border-zinc-700 flex items-center justify-center">
                  <span className="text-xs font-bold text-zinc-400">{index + 1}</span>
                </div>
              </div>
              <h3 className="text-lg font-semibold text-white mb-2">{step.title}</h3>
              <p className="text-zinc-400 text-sm leading-relaxed">{step.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
