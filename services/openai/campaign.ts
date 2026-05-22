import 'server-only'
import OpenAI from 'openai'
import { buildCampaignPrompt } from '@/lib/prompts/campaign'
import type { Client, AICampaignData } from '@/types'

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export async function generateCampaign(client: Client): Promise<AICampaignData> {
  const prompt = buildCampaignPrompt(client)

  const response = await openai.chat.completions.create({
    model: 'gpt-4o',
    messages: [
      {
        role: 'system',
        content: 'Eres un experto en marketing digital y publicidad en Meta Ads para Latinoamérica. Siempre respondes con JSON válido y bien estructurado.',
      },
      {
        role: 'user',
        content: prompt,
      },
    ],
    response_format: { type: 'json_object' },
    temperature: 0.7,
    max_tokens: 4000,
  })

  const content = response.choices[0]?.message?.content
  if (!content) {
    throw new Error('No response from OpenAI')
  }

  return JSON.parse(content) as AICampaignData
}
