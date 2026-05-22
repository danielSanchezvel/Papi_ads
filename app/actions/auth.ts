'use server'

import { redirect } from 'next/navigation'
import { createClient } from '@/services/supabase/server'
import { createSession, deleteSession } from '@/lib/session'

export type AuthState = {
  error?: string
  message?: string
} | undefined

export async function login(state: AuthState, formData: FormData): Promise<AuthState> {
  const email = formData.get('email') as string
  const password = formData.get('password') as string

  if (!email || !password) {
    return { error: 'Email y contraseña son requeridos' }
  }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithPassword({ email, password })

  if (error) {
    return { error: 'Credenciales incorrectas. Verifica tu email y contraseña.' }
  }

  if (data.user) {
    await createSession(data.user.id)
  }

  redirect('/dashboard')
}

export async function signup(state: AuthState, formData: FormData): Promise<AuthState> {
  const email = formData.get('email') as string
  const password = formData.get('password') as string
  const fullName = formData.get('fullName') as string

  if (!email || !password || !fullName) {
    return { error: 'Todos los campos son requeridos' }
  }

  if (password.length < 8) {
    return { error: 'La contraseña debe tener al menos 8 caracteres' }
  }

  const supabase = await createClient()
  const { data, error } = await supabase.auth.signUp({
    email,
    password,
    options: {
      data: { full_name: fullName },
    },
  })

  if (error) {
    if (error.message.includes('already registered')) {
      return { error: 'Este email ya está registrado. Intenta iniciar sesión.' }
    }
    return { error: 'Error al crear la cuenta. Inténtalo de nuevo.' }
  }

  if (data.user) {
    await createSession(data.user.id)
    redirect('/onboarding')
  }

  return { message: 'Revisa tu email para confirmar tu cuenta.' }
}

export async function loginWithGoogle(_prevState: AuthState, _formData: FormData): Promise<AuthState> {
  const supabase = await createClient()
  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: 'google',
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_SITE_URL}/api/auth/callback`,
      queryParams: { access_type: 'offline', prompt: 'consent' },
    },
  })

  if (error) {
    return { error: 'No se pudo conectar con Google. Inténtalo de nuevo.' }
  }

  if (!data.url) {
    return { error: 'Error inesperado al iniciar sesión con Google.' }
  }

  redirect(data.url)
}

export async function logout() {
  const supabase = await createClient()
  await supabase.auth.signOut()
  await deleteSession()
  redirect('/login')
}
