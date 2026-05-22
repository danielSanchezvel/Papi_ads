export type Json = string | number | boolean | null | { [key: string]: Json } | Json[]

export interface User {
  id: string
  email: string
  created_at: string
}

export interface Client {
  id: string
  user_id: string
  business_name: string
  category: string
  address: string
  city: string
  instagram?: string
  whatsapp?: string
  description: string
  usp: string
  main_product: string
  product_description: string
  benefits: string[]
  pricing: string
  promotions?: string
  target_age_min: number
  target_age_max: number
  audience_interests: string[]
  pain_points: string[]
  geographic_targeting: string[]
  tone: string
  visual_style: string
  brand_colors: string[]
  admired_brands: string[]
  campaign_objectives: CampaignObjective[]
  has_meta_account: boolean
  has_pixel: boolean
  has_existing_campaigns: boolean
  estimated_budget: number
  preferred_cta: string
  onboarding_completed: boolean
  created_at: string
  updated_at: string
}

export type CampaignObjective =
  | 'awareness'
  | 'leads'
  | 'whatsapp_messages'
  | 'traffic'
  | 'followers'

export type CampaignStatus = 'draft' | 'review' | 'approved' | 'published' | 'paused'

export interface Campaign {
  id: string
  client_id: string
  name: string
  objective: CampaignObjective
  status: CampaignStatus
  meta_campaign_id?: string
  ai_data: AICampaignData
  created_at: string
  updated_at: string
}

export interface AICampaignData {
  campaign_name: string
  objective: string
  strategy: string
  audiences: AudienceSegment[]
  copies: AdCopy[]
  headlines: string[]
  cta: string
  hooks: string[]
  budget_distribution: BudgetDistribution
  targeting_recommendations: TargetingRecommendations
  campaign_calendar: CampaignCalendar
  media_distribution: MediaDistribution
}

export interface AudienceSegment {
  name: string
  description: string
  age_range: string
  interests: string[]
  behaviors: string[]
}

export interface AdCopy {
  format: 'primary' | 'secondary' | 'story'
  text: string
  headline: string
  description: string
}

export interface BudgetDistribution {
  awareness: number
  conversion: number
  retargeting: number
}

export interface TargetingRecommendations {
  locations: string[]
  interests: string[]
  behaviors: string[]
  lookalike_sources: string[]
}

export interface CampaignCalendar {
  duration_days: number
  phases: CalendarPhase[]
}

export interface CalendarPhase {
  name: string
  duration_days: number
  objective: string
  budget_percentage: number
}

export interface MediaDistribution {
  feed: number
  stories: number
  reels: number
  audience_network: number
}

export interface CreativeAsset {
  id: string
  client_id: string
  campaign_id?: string
  file_name: string
  file_type: 'image' | 'video' | 'pdf'
  file_url: string
  file_size: number
  storage_path: string
  created_at: string
}

export interface MetaConnection {
  id: string
  client_id: string
  access_token: string
  token_expires_at?: string
  selected_ad_account_id?: string
  selected_ad_account_name?: string
  pages: MetaPage[]
  connected: boolean
  created_at: string
  updated_at: string
}

export interface MetaPage {
  id: string
  name: string
  access_token: string
}

export interface AdAccount {
  id: string
  name: string
  currency: string
  status: number
  timezone_name: string
}

export interface CampaignReview {
  id: string
  campaign_id: string
  reviewer_notes?: string
  status: 'pending' | 'approved' | 'rejected'
  reviewed_at?: string
  created_at: string
}

export interface OnboardingFormData {
  businessInfo: {
    businessName: string
    category: string
    address: string
    city: string
    instagram?: string
    whatsapp?: string
    description: string
    usp: string
  }
  productInfo: {
    mainProduct: string
    productDescription: string
    benefits: string[]
    pricing: string
    promotions?: string
  }
  audienceInfo: {
    targetAgeMin: number
    targetAgeMax: number
    audienceInterests: string[]
    painPoints: string[]
    geographicTargeting: string[]
  }
  brandStyle: {
    tone: string
    visualStyle: string
    brandColors?: string[]
    admiredBrands?: string[]
  }
  campaignObjectives: {
    objectives: CampaignObjective[]
    preferredCta: string
  }
  technicalInfo: {
    hasMetaAccount: boolean
    hasPixel: boolean
    hasExistingCampaigns: boolean
    estimatedBudget: number
  }
}

export interface SessionPayload {
  userId: string
  expiresAt: Date
}

export interface ApiResponse<T = unknown> {
  data?: T
  error?: string
  message?: string
}
