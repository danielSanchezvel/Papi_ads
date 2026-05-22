import 'server-only'
import type { AdAccount, AICampaignData } from '@/types'

const META_API_VERSION = 'v21.0'
const META_API_BASE = `https://graph.facebook.com/${META_API_VERSION}`

async function metaFetch<T>(
  endpoint: string,
  accessToken: string,
  options?: RequestInit
): Promise<T> {
  const url = endpoint.startsWith('https://')
    ? endpoint
    : `${META_API_BASE}${endpoint}`

  const separator = url.includes('?') ? '&' : '?'
  const response = await fetch(`${url}${separator}access_token=${accessToken}`, {
    ...options,
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
  })

  if (!response.ok) {
    const error = await response.json()
    throw new Error(error?.error?.message ?? 'Meta API error')
  }

  return response.json()
}

export async function getAdAccounts(accessToken: string): Promise<AdAccount[]> {
  const data = await metaFetch<{ data: AdAccount[] }>(
    '/me/adaccounts?fields=id,name,currency,account_status,timezone_name',
    accessToken
  )
  return data.data
}

export async function getUserInfo(accessToken: string) {
  return metaFetch<{ id: string; name: string; email: string }>(
    '/me?fields=id,name,email',
    accessToken
  )
}

export async function getPages(accessToken: string) {
  const data = await metaFetch<{ data: Array<{ id: string; name: string; access_token: string }> }>(
    '/me/accounts?fields=id,name,access_token',
    accessToken
  )
  return data.data
}

export async function createCampaign(
  adAccountId: string,
  accessToken: string,
  aiData: AICampaignData
) {
  const objectiveMap: Record<string, string> = {
    AWARENESS: 'OUTCOME_AWARENESS',
    TRAFFIC: 'OUTCOME_TRAFFIC',
    ENGAGEMENT: 'OUTCOME_ENGAGEMENT',
    LEADS: 'OUTCOME_LEADS',
    APP_PROMOTION: 'OUTCOME_APP_PROMOTION',
    SALES: 'OUTCOME_SALES',
  }

  const objective = objectiveMap[aiData.objective] ?? 'OUTCOME_AWARENESS'

  return metaFetch<{ id: string }>(
    `/act_${adAccountId}/campaigns`,
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({
        name: aiData.campaign_name,
        objective,
        status: 'PAUSED',
        special_ad_categories: [],
      }),
    }
  )
}

export async function createAdSet(
  adAccountId: string,
  campaignId: string,
  accessToken: string,
  aiData: AICampaignData,
  dailyBudget: number
) {
  const audience = aiData.audiences[0]

  return metaFetch<{ id: string }>(
    `/act_${adAccountId}/adsets`,
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({
        name: `${aiData.campaign_name} - ${audience?.name ?? 'Audiencia Principal'}`,
        campaign_id: campaignId,
        daily_budget: Math.round(dailyBudget * 100),
        bid_strategy: 'LOWEST_COST_WITHOUT_CAP',
        billing_event: 'IMPRESSIONS',
        optimization_goal: 'REACH',
        targeting: {
          geo_locations: {
            countries: ['CO'],
          },
          age_min: 18,
          age_max: 65,
        },
        status: 'PAUSED',
      }),
    }
  )
}

export async function createAdCreative(
  adAccountId: string,
  accessToken: string,
  aiData: AICampaignData,
  pageId: string
) {
  const copy = aiData.copies[0]

  return metaFetch<{ id: string }>(
    `/act_${adAccountId}/adcreatives`,
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({
        name: `Creative - ${aiData.campaign_name}`,
        object_story_spec: {
          page_id: pageId,
          link_data: {
            message: copy?.text ?? aiData.campaign_name,
            name: copy?.headline ?? aiData.campaign_name,
            description: copy?.description ?? '',
            call_to_action: {
              type: aiData.cta,
            },
          },
        },
      }),
    }
  )
}

export async function createAd(
  adAccountId: string,
  adSetId: string,
  creativeId: string,
  accessToken: string,
  campaignName: string
) {
  return metaFetch<{ id: string }>(
    `/act_${adAccountId}/ads`,
    accessToken,
    {
      method: 'POST',
      body: JSON.stringify({
        name: `Ad - ${campaignName}`,
        adset_id: adSetId,
        creative: { creative_id: creativeId },
        status: 'PAUSED',
      }),
    }
  )
}

export function getMetaOAuthUrl(redirectUri: string): string {
  const params = new URLSearchParams({
    client_id: process.env.META_APP_ID!,
    redirect_uri: redirectUri,
    scope: [
      'ads_management',
      'ads_read',
      'business_management',
      'pages_read_engagement',
    ].join(','),
    response_type: 'code',
  })

  return `https://www.facebook.com/dialog/oauth?${params.toString()}`
}

export async function exchangeCodeForToken(
  code: string,
  redirectUri: string
): Promise<{ access_token: string; token_type: string; expires_in?: number }> {
  return metaFetch(
    `https://graph.facebook.com/oauth/access_token?client_id=${process.env.META_APP_ID}&client_secret=${process.env.META_APP_SECRET}&redirect_uri=${encodeURIComponent(redirectUri)}&code=${code}`,
    ''
  )
}

export async function getLongLivedToken(shortLivedToken: string) {
  return metaFetch<{ access_token: string; token_type: string; expires_in: number }>(
    `https://graph.facebook.com/oauth/access_token?grant_type=fb_exchange_token&client_id=${process.env.META_APP_ID}&client_secret=${process.env.META_APP_SECRET}&fb_exchange_token=${shortLivedToken}`,
    ''
  )
}
