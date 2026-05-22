import Link from 'next/link'
import { Zap } from 'lucide-react'

export function Footer() {
  return (
    <footer className="border-t border-zinc-800 py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-8">
          <div className="md:col-span-2">
            <Link href="/" className="flex items-center gap-2 mb-4">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center">
                <Zap className="w-4 h-4 text-white" />
              </div>
              <span className="font-bold text-xl text-white">PaPi Ads</span>
            </Link>
            <p className="text-zinc-400 text-sm max-w-xs leading-relaxed">
              Plataforma de marketing automatizado con IA para pequeñas y medianas empresas en Latinoamérica.
            </p>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Producto</h4>
            <ul className="space-y-2">
              {['Características', 'Cómo funciona', 'Precios', 'Blog'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-zinc-400 hover:text-white text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h4 className="font-semibold text-white mb-4 text-sm">Empresa</h4>
            <ul className="space-y-2">
              {['Acerca de', 'Contacto', 'Privacidad', 'Términos'].map((item) => (
                <li key={item}>
                  <a href="#" className="text-zinc-400 hover:text-white text-sm transition-colors">
                    {item}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="border-t border-zinc-800 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-zinc-500 text-sm">© 2025 PaPi Ads. Todos los derechos reservados.</p>
          <p className="text-zinc-500 text-sm">Hecho con ❤️ para negocios de Latinoamérica</p>
        </div>
      </div>
    </footer>
  )
}
