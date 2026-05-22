'use client'

import { useActionState } from 'react'
import Link from 'next/link'
import { Mail, Lock, User, Globe } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { signup, loginWithGoogle } from '@/app/actions/auth'

export function SignupForm() {
  const [state, action, pending] = useActionState(signup, undefined)
  const [googleState, googleAction, googlePending] = useActionState(loginWithGoogle, undefined)

  return (
    <div>
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-white mb-2">Crea tu cuenta</h1>
        <p className="text-zinc-400">Empieza a crear campañas con IA hoy</p>
      </div>

      <div className="rounded-2xl border border-zinc-800 bg-zinc-900 p-8">
        {/* Google login */}
        <form action={googleAction}>
          <Button type="submit" variant="outline" className="w-full mb-2" size="lg" loading={googlePending}>
            <Globe className="w-5 h-5" />
            Continuar con Google
          </Button>
          {googleState?.error && (
            <p className="text-red-400 text-xs text-center mb-4">{googleState.error}</p>
          )}
        </form>

        <div className="relative my-6">
          <div className="absolute inset-0 flex items-center">
            <div className="w-full border-t border-zinc-800" />
          </div>
          <div className="relative flex justify-center text-sm">
            <span className="bg-zinc-900 px-4 text-zinc-500">o regístrate con email</span>
          </div>
        </div>

        <form action={action} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="fullName">Nombre completo</Label>
            <div className="relative">
              <User className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <Input
                id="fullName"
                name="fullName"
                type="text"
                placeholder="Tu nombre"
                className="pl-10"
                required
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <div className="relative">
              <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <Input
                id="email"
                name="email"
                type="email"
                placeholder="tu@empresa.com"
                className="pl-10"
                required
                autoComplete="email"
              />
            </div>
          </div>

          <div className="space-y-2">
            <Label htmlFor="password">Contraseña</Label>
            <div className="relative">
              <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-zinc-500" />
              <Input
                id="password"
                name="password"
                type="password"
                placeholder="Mínimo 8 caracteres"
                className="pl-10"
                required
                minLength={8}
                autoComplete="new-password"
              />
            </div>
          </div>

          {state?.error && (
            <div className="rounded-lg bg-red-500/10 border border-red-500/20 p-3 text-sm text-red-400">
              {state.error}
            </div>
          )}

          {state?.message && (
            <div className="rounded-lg bg-emerald-500/10 border border-emerald-500/20 p-3 text-sm text-emerald-400">
              {state.message}
            </div>
          )}

          <Button type="submit" className="w-full" size="lg" variant="gradient" loading={pending}>
            Crear cuenta gratis
          </Button>

          <p className="text-center text-zinc-600 text-xs">
            Al registrarte aceptas nuestros{' '}
            <a href="#" className="text-orange-400 hover:underline">Términos</a>{' '}
            y{' '}
            <a href="#" className="text-orange-400 hover:underline">Política de Privacidad</a>
          </p>
        </form>
      </div>

      <p className="text-center text-zinc-500 text-sm mt-6">
        ¿Ya tienes cuenta?{' '}
        <Link href="/login" className="text-orange-400 hover:text-orange-300 font-medium">
          Inicia sesión
        </Link>
      </p>
    </div>
  )
}
