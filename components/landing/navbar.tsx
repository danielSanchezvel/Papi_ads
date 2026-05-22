'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'
import { Menu, X, Zap } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { cn } from '@/lib/utils'

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={cn(
        'fixed top-0 left-0 right-0 z-50 transition-all duration-300',
        scrolled
          ? 'bg-zinc-950/90 backdrop-blur-md border-b border-zinc-800/50'
          : 'bg-transparent'
      )}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <Link href="/" className="flex items-center gap-2">
            <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-orange-500 to-yellow-500 flex items-center justify-center">
              <Zap className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-xl text-white">PaPi Ads</span>
          </Link>

          <div className="hidden md:flex items-center gap-8">
            <a href="#features" className="text-zinc-400 hover:text-white text-sm transition-colors">
              Características
            </a>
            <a href="#how-it-works" className="text-zinc-400 hover:text-white text-sm transition-colors">
              Cómo funciona
            </a>
            <a href="#testimonials" className="text-zinc-400 hover:text-white text-sm transition-colors">
              Testimonios
            </a>
            <a href="#pricing" className="text-zinc-400 hover:text-white text-sm transition-colors">
              Precios
            </a>
          </div>

          <div className="hidden md:flex items-center gap-3">
            <Link href="/login">
              <Button variant="ghost" size="sm">
                Iniciar sesión
              </Button>
            </Link>
            <Link href="/signup">
              <Button size="sm" variant="gradient">
                Comenzar gratis
              </Button>
            </Link>
          </div>

          <button
            className="md:hidden text-zinc-400 hover:text-white"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {isOpen && (
          <div className="md:hidden py-4 border-t border-zinc-800/50">
            <div className="flex flex-col gap-4">
              <a href="#features" className="text-zinc-400 hover:text-white text-sm">Características</a>
              <a href="#how-it-works" className="text-zinc-400 hover:text-white text-sm">Cómo funciona</a>
              <a href="#testimonials" className="text-zinc-400 hover:text-white text-sm">Testimonios</a>
              <div className="flex flex-col gap-2 pt-4 border-t border-zinc-800/50">
                <Link href="/login">
                  <Button variant="ghost" size="sm" className="w-full">Iniciar sesión</Button>
                </Link>
                <Link href="/signup">
                  <Button size="sm" variant="gradient" className="w-full">Comenzar gratis</Button>
                </Link>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}
