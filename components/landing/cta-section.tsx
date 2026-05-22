import Link from 'next/link'
import { ArrowRight, Sparkles } from 'lucide-react'
import { Button } from '@/components/ui/button'

export function CTASection() {
  return (
    <section className="py-24 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto text-center">
        <div className="relative rounded-3xl border border-orange-500/20 bg-gradient-to-br from-orange-500/10 to-yellow-400/10 p-12 sm:p-16 overflow-hidden">
          <div className="absolute inset-0 pointer-events-none">
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-orange-500/10 blur-[80px]" />
          </div>
          <div className="relative">
            <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center mx-auto mb-6">
              <Sparkles className="w-8 h-8 text-white" />
            </div>
            <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4">
              Empieza hoy mismo
            </h2>
            <p className="text-lg text-zinc-400 max-w-xl mx-auto mb-8">
              Únete a cientos de negocios en Latinoamérica que ya están creciendo con campañas inteligentes.
            </p>
            <Link href="/signup">
              <Button size="xl" variant="gradient" className="group">
                Crear mi cuenta gratis
                <ArrowRight className="w-5 h-5 transition-transform group-hover:translate-x-1" />
              </Button>
            </Link>
            <p className="text-zinc-500 text-sm mt-4">
              Sin tarjeta de crédito • Setup en 15 minutos
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
