-- TEXTACK Database Schema
-- Run this in your Supabase SQL editor

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- Users table (extends Supabase auth.users)
create table if not exists public.users (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null,
  full_name text,
  avatar_url text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Clients table (business profiles)
create table if not exists public.clients (
  id uuid default uuid_generate_v4() primary key,
  user_id uuid references public.users(id) on delete cascade not null,
  business_name text not null,
  category text not null,
  address text not null,
  city text not null,
  instagram text,
  whatsapp text,
  description text not null,
  usp text not null,
  main_product text not null,
  product_description text not null,
  benefits text[] default '{}',
  pricing text not null,
  promotions text,
  target_age_min integer default 18,
  target_age_max integer default 55,
  audience_interests text[] default '{}',
  pain_points text[] default '{}',
  geographic_targeting text[] default '{}',
  tone text not null,
  visual_style text not null,
  brand_colors text[] default '{}',
  admired_brands text[] default '{}',
  campaign_objectives text[] default '{}',
  has_meta_account boolean default false,
  has_pixel boolean default false,
  has_existing_campaigns boolean default false,
  estimated_budget numeric default 0,
  preferred_cta text,
  onboarding_completed boolean default false,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Campaigns table
create table if not exists public.campaigns (
  id uuid default uuid_generate_v4() primary key,
  client_id uuid references public.clients(id) on delete cascade not null,
  name text not null,
  objective text not null,
  status text default 'draft' check (status in ('draft', 'review', 'approved', 'published', 'paused')),
  meta_campaign_id text,
  ai_data jsonb,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Campaign copies table
create table if not exists public.campaign_copies (
  id uuid default uuid_generate_v4() primary key,
  campaign_id uuid references public.campaigns(id) on delete cascade not null,
  format text not null check (format in ('primary', 'secondary', 'story')),
  headline text not null,
  primary_text text not null,
  description text,
  cta text,
  created_at timestamptz default now() not null
);

-- Creative assets table
create table if not exists public.creative_assets (
  id uuid default uuid_generate_v4() primary key,
  client_id uuid references public.clients(id) on delete cascade not null,
  campaign_id uuid references public.campaigns(id) on delete set null,
  file_name text not null,
  file_type text not null check (file_type in ('image', 'video', 'pdf')),
  file_url text not null,
  file_size bigint not null,
  storage_path text not null,
  created_at timestamptz default now() not null
);

-- Meta connections table
create table if not exists public.meta_connections (
  id uuid default uuid_generate_v4() primary key,
  client_id uuid references public.clients(id) on delete cascade not null unique,
  access_token text not null,
  token_expires_at timestamptz,
  selected_ad_account_id text,
  selected_ad_account_name text,
  pages jsonb default '[]',
  connected boolean default true,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Ad accounts cache table
create table if not exists public.ad_accounts (
  id uuid default uuid_generate_v4() primary key,
  client_id uuid references public.clients(id) on delete cascade not null,
  meta_account_id text not null,
  name text not null,
  currency text,
  status integer,
  timezone_name text,
  created_at timestamptz default now() not null
);

-- Campaign reviews table
create table if not exists public.campaign_reviews (
  id uuid default uuid_generate_v4() primary key,
  campaign_id uuid references public.campaigns(id) on delete cascade not null,
  reviewer_notes text,
  status text default 'pending' check (status in ('pending', 'approved', 'rejected')),
  reviewed_at timestamptz,
  created_at timestamptz default now() not null
);

-- Row Level Security
alter table public.users enable row level security;
alter table public.clients enable row level security;
alter table public.campaigns enable row level security;
alter table public.campaign_copies enable row level security;
alter table public.creative_assets enable row level security;
alter table public.meta_connections enable row level security;
alter table public.ad_accounts enable row level security;
alter table public.campaign_reviews enable row level security;

-- Users policies
create policy "Users can view own profile" on public.users
  for select using (auth.uid() = id);

create policy "Users can update own profile" on public.users
  for update using (auth.uid() = id);

-- Clients policies
create policy "Users can view own client data" on public.clients
  for select using (auth.uid() = user_id);

create policy "Users can insert own client data" on public.clients
  for insert with check (auth.uid() = user_id);

create policy "Users can update own client data" on public.clients
  for update using (auth.uid() = user_id);

-- Campaigns policies
create policy "Users can view own campaigns" on public.campaigns
  for select using (
    exists (
      select 1 from public.clients
      where clients.id = campaigns.client_id
      and clients.user_id = auth.uid()
    )
  );

create policy "Users can insert own campaigns" on public.campaigns
  for insert with check (
    exists (
      select 1 from public.clients
      where clients.id = client_id
      and clients.user_id = auth.uid()
    )
  );

create policy "Users can update own campaigns" on public.campaigns
  for update using (
    exists (
      select 1 from public.clients
      where clients.id = campaigns.client_id
      and clients.user_id = auth.uid()
    )
  );

-- Creative assets policies
create policy "Users can view own assets" on public.creative_assets
  for select using (
    exists (
      select 1 from public.clients
      where clients.id = creative_assets.client_id
      and clients.user_id = auth.uid()
    )
  );

create policy "Users can insert own assets" on public.creative_assets
  for insert with check (
    exists (
      select 1 from public.clients
      where clients.id = client_id
      and clients.user_id = auth.uid()
    )
  );

-- Meta connections policies
create policy "Users can view own meta connection" on public.meta_connections
  for select using (
    exists (
      select 1 from public.clients
      where clients.id = meta_connections.client_id
      and clients.user_id = auth.uid()
    )
  );

create policy "Users can insert own meta connection" on public.meta_connections
  for insert with check (
    exists (
      select 1 from public.clients
      where clients.id = client_id
      and clients.user_id = auth.uid()
    )
  );

create policy "Users can update own meta connection" on public.meta_connections
  for update using (
    exists (
      select 1 from public.clients
      where clients.id = meta_connections.client_id
      and clients.user_id = auth.uid()
    )
  );

-- Function to handle new user creation
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.users (id, email, full_name, avatar_url)
  values (
    new.id,
    new.email,
    new.raw_user_meta_data->>'full_name',
    new.raw_user_meta_data->>'avatar_url'
  );
  return new;
end;
$$ language plpgsql security definer;

-- Trigger for new user
drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute procedure public.handle_new_user();

-- Updated_at trigger function
create or replace function public.update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger update_clients_updated_at before update on public.clients
  for each row execute procedure public.update_updated_at();

create trigger update_campaigns_updated_at before update on public.campaigns
  for each row execute procedure public.update_updated_at();

create trigger update_meta_connections_updated_at before update on public.meta_connections
  for each row execute procedure public.update_updated_at();
