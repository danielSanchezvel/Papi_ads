import type { Client } from '@/types'

export function buildCampaignPrompt(client: Client): string {
  return `Eres un experto en marketing digital para pequeñas y medianas empresas en Latinoamérica.

Genera una estrategia completa de campaña publicitaria en Meta Ads para el siguiente negocio:

## INFORMACIÓN DEL NEGOCIO
- Nombre: ${client.business_name}
- Categoría: ${client.category}
- Ciudad: ${client.city}
- Descripción: ${client.description}
- Propuesta de valor única: ${client.usp}

## PRODUCTO/SERVICIO PRINCIPAL
- Producto: ${client.main_product}
- Descripción: ${client.product_description}
- Beneficios: ${client.benefits.join(', ')}
- Precios: ${client.pricing}
${client.promotions ? `- Promociones: ${client.promotions}` : ''}

## AUDIENCIA OBJETIVO
- Rango de edad: ${client.target_age_min} - ${client.target_age_max} años
- Intereses: ${client.audience_interests.join(', ')}
- Pain points: ${client.pain_points.join(', ')}
- Ubicaciones: ${client.geographic_targeting.join(', ')}

## ESTILO DE MARCA
- Tono de comunicación: ${client.tone}
- Estilo visual: ${client.visual_style}
- Marcas que admiran: ${client.admired_brands.join(', ')}

## OBJETIVOS DE CAMPAÑA
- Objetivos: ${client.campaign_objectives.join(', ')}
- CTA preferido: ${client.preferred_cta}
- Presupuesto estimado: $${client.estimated_budget} USD/mes

## CONTEXTO TÉCNICO
- Tiene cuenta Meta: ${client.has_meta_account ? 'Sí' : 'No'}
- Tiene Pixel instalado: ${client.has_pixel ? 'Sí' : 'No'}
- Tiene campañas previas: ${client.has_existing_campaigns ? 'Sí' : 'No'}

Responde ÚNICAMENTE con un JSON válido con esta estructura exacta:

{
  "campaign_name": "nombre de la campaña",
  "objective": "objetivo principal de Meta Ads (AWARENESS, TRAFFIC, ENGAGEMENT, LEADS, APP_PROMOTION, SALES)",
  "strategy": "descripción de la estrategia general en 2-3 párrafos",
  "audiences": [
    {
      "name": "nombre del segmento",
      "description": "descripción del segmento",
      "age_range": "rango de edad",
      "interests": ["interés 1", "interés 2"],
      "behaviors": ["comportamiento 1"]
    }
  ],
  "copies": [
    {
      "format": "primary",
      "text": "texto principal del anuncio (max 125 caracteres)",
      "headline": "titular del anuncio (max 40 caracteres)",
      "description": "descripción del anuncio (max 30 caracteres)"
    },
    {
      "format": "secondary",
      "text": "texto alternativo del anuncio",
      "headline": "titular alternativo",
      "description": "descripción alternativa"
    },
    {
      "format": "story",
      "text": "texto para stories (corto y directo)",
      "headline": "titular para stories",
      "description": "descripción para stories"
    }
  ],
  "headlines": ["titular 1", "titular 2", "titular 3", "titular 4", "titular 5"],
  "cta": "LEARN_MORE | SHOP_NOW | SIGN_UP | CONTACT_US | GET_QUOTE | SEND_MESSAGE | SUBSCRIBE",
  "hooks": ["hook 1 para captar atención", "hook 2", "hook 3"],
  "budget_distribution": {
    "awareness": 30,
    "conversion": 50,
    "retargeting": 20
  },
  "targeting_recommendations": {
    "locations": ["ciudad o país específico"],
    "interests": ["interés de Meta Ads"],
    "behaviors": ["comportamiento de Meta Ads"],
    "lookalike_sources": ["fuente para lookalike audiences"]
  },
  "campaign_calendar": {
    "duration_days": 30,
    "phases": [
      {
        "name": "Fase de calentamiento",
        "duration_days": 7,
        "objective": "descripción del objetivo de la fase",
        "budget_percentage": 20
      },
      {
        "name": "Fase de conversión",
        "duration_days": 16,
        "objective": "descripción del objetivo",
        "budget_percentage": 60
      },
      {
        "name": "Fase de retargeting",
        "duration_days": 7,
        "objective": "descripción del objetivo",
        "budget_percentage": 20
      }
    ]
  },
  "media_distribution": {
    "feed": 40,
    "stories": 30,
    "reels": 20,
    "audience_network": 10
  }
}

Asegúrate que el copy esté en español latinoamericano, sea culturalmente relevante para ${client.city}, y esté optimizado para conversión. Los textos deben ser persuasivos, directos y orientados al beneficio del cliente.`
}
