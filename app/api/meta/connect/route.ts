import { NextRequest } from 'next/server'
import { verifySession } from '@/lib/session'
import { getMetaOAuthUrl, exchangeCodeForToken, getLongLivedToken, getUserInfo, getAdAccounts, getPages } from '@/services/meta/api'
import { createClient } from '@/services/supabase/server'

export async function GET() {
  await verifySession()
  const redirectUri = `${process.env.NEXT_PUBLIC_SITE_URL}/api/meta/callback`
  const url = getMetaOAuthUrl(redirectUri)
  return Response.redirect(url)
}

export async function POST(request: NextRequest) {
  try {
    const session = await verifySession()
    const { code } = await request.json()

    if (!code) {
      return Response.json({ error: 'Código de autorización requerido' }, { status: 400 })
    }

    const redirectUri = `${process.env.NEXT_PUBLIC_SITE_URL}/api/meta/callback`

    const shortToken = await exchangeCodeForToken(code, redirectUri)
    const longToken = await getLongLivedToken(shortToken.access_token)
    const accessToken = longToken.access_token

    const [userInfo, adAccounts, pages] = await Promise.all([
      getUserInfo(accessToken),
      getAdAccounts(accessToken),
      getPages(accessToken),
    ])

    const supabase = await createClient()
    const { data: client } = await supabase
      .from('clients')
      .select('id')
      .eq('user_id', session.userId)
      .single()

    if (!client) {
      return Response.json({ error: 'Perfil de negocio no encontrado' }, { status: 404 })
    }

    const expiresAt = new Date(Date.now() + (longToken.expires_in ?? 5184000) * 1000)

    await supabase.from('meta_connections').upsert({
      client_id: client.id,
      access_token: accessToken,
      token_expires_at: expiresAt.toISOString(),
      pages: pages,
      connected: true,
    }, { onConflict: 'client_id' })

    if (adAccounts.length) {
      await supabase.from('ad_accounts').upsert(
        adAccounts.map((acc) => ({
          client_id: client.id,
          meta_account_id: acc.id,
          name: acc.name,
          currency: acc.currency,
          status: acc.status,
          timezone_name: acc.timezone_name,
        })),
        { onConflict: 'client_id,meta_account_id' }
      )
    }

    return Response.json({
      success: true,
      user: userInfo,
      adAccounts,
      pages,
    })
  } catch (error) {
    console.error('Meta connect error:', error)
    return Response.json({ error: 'Error conectando con Meta' }, { status: 500 })
  }
}
