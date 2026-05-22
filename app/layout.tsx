 import type { Metadata } from 'next'
import { Geist, Geist_Mono } from 'next/font/google'
import './globals.css'

const geistSans = Geist({
  variable: '--font-geist-sans',
  subsets: ['latin'],
})

const geistMono = Geist_Mono({
  variable: '--font-geist-mono',
  subsets: ['latin'],
})

export const metadata: Metadata = {
  title: 'PaPi Ads — AI Marketing para tu Negocio',
  description:
    'Crea campañas publicitarias profesionales con inteligencia artificial. PaPi Ads automatiza tu marketing en Meta Ads para pequeñas y medianas empresas en Latinoamérica.',
  keywords: ['marketing digital', 'Meta Ads', 'inteligencia artificial', 'publicidad', 'latinoamérica'],
  openGraph: {
    title: 'PaPi Ads — AI Marketing para tu Negocio',
    description: 'Crea campañas publicitarias con IA en minutos',
    type: 'website',
  },
}

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode
}>) {
  return (
    <html lang="es" className={`${geistSans.variable} ${geistMono.variable}`}>
      <body className="min-h-screen bg-zinc-950 text-zinc-100 antialiased">
        {children}
      </body>
    </html>
  )
}
