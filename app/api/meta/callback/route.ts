import { NextRequest, NextResponse } from 'next/server'
import { exchangeCodeForToken, getLongLivedToken, getAdAccounts, getPages } from '@/services/meta/api'
import { createClient } from '@/services/supabase/server'
import { verifySession } from '@/lib/session'

export async function GET(request: NextRequest) {
  const { searchParams, origin } = new URL(request.url)
  const code = searchParams.get('code')
  const error = searchParams.get('error')

  if (error || !code) {
    return NextResponse.redirect(`${origin}/settings?error=meta_auth_denied`)
  }

  try {
    const session = await verifySession()
    const redirectUri = `${origin}/api/meta/callback`

    const shortToken = await exchangeCodeForToken(code, redirectUri)
    const longToken = await getLongLivedToken(shortToken.access_token)
    const accessToken = longToken.access_token

    const [adAccounts, pages] = await Promise.all([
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
      return NextResponse.redirect(`${origin}/onboarding`)
    }

    const expiresAt = new Date(Date.now() + (longToken.expires_in ?? 5184000) * 1000)

    await supabase.from('meta_connections').upsert({
      client_id: client.id,
      access_token: accessToken,
      token_expires_at: expiresAt.toISOString(),
      pages,
      connected: true,
    }, { onConflict: 'client_id' })

    if (adAccounts.length) {
      for (const acc of adAccounts) {
        await supabase.from('ad_accounts').upsert({
          client_id: client.id,
          meta_account_id: acc.id,
          name: acc.name,
          currency: acc.currency,
          status: acc.status,
          timezone_name: acc.timezone_name,
        }, { onConflict: 'client_id,meta_account_id' })
      }
    }

    return NextResponse.redirect(`${origin}/settings?connected=true`)
  } catch (err) {
    console.error('Meta callback error:', err)
    return NextResponse.redirect(`${origin}/settings?error=meta_connection_failed`)
  }
}
