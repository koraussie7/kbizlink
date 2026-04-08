create extension if not exists pgcrypto;

create table if not exists businesses (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  name_ko text not null,
  description text,
  description_ko text,
  category text not null,
  cities text[] not null,
  is_premium boolean default false,
  is_verified boolean default false,
  contact_email text,
  contact_phone text,
  website text,
  logo_url text,
  rating decimal(2,1) default 0,
  review_count integer default 0,
  plan text default 'free',
  plan_expires_at timestamptz,
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);

create index if not exists idx_businesses_category on businesses(category);
create index if not exists idx_businesses_cities on businesses using gin(cities);
create index if not exists idx_businesses_premium on businesses(is_premium);

create table if not exists reviews (
  id uuid primary key default gen_random_uuid(),
  business_id uuid references businesses(id) on delete cascade,
  user_id uuid,
  rating integer not null check (rating >= 1 and rating <= 5),
  content text,
  created_at timestamptz default now()
);

create table if not exists news (
  id uuid primary key default gen_random_uuid(),
  title_ko text not null,
  summary_ko text,
  original_url text,
  source text not null,
  cities text[],
  category text,
  is_breaking boolean default false,
  is_bot_generated boolean default true,
  published_at timestamptz default now(),
  created_at timestamptz default now()
);

create index if not exists idx_news_cities on news using gin(cities);
create index if not exists idx_news_published on news(published_at desc);

create table if not exists questions (
  id uuid primary key default gen_random_uuid(),
  user_id uuid,
  title text not null,
  content text,
  category text not null,
  cities text[],
  status text default 'open',
  view_count integer default 0,
  created_at timestamptz default now()
);

create table if not exists answers (
  id uuid primary key default gen_random_uuid(),
  question_id uuid references questions(id) on delete cascade,
  content text not null,
  is_ai boolean default false,
  is_expert boolean default false,
  user_id uuid,
  upvotes integer default 0,
  created_at timestamptz default now()
);

create table if not exists newsletter_subscribers (
  id uuid primary key default gen_random_uuid(),
  email text unique not null,
  is_active boolean default true,
  subscribed_at timestamptz default now()
);

create table if not exists indicators (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  value decimal(12,2),
  change_pct decimal(5,2),
  updated_at timestamptz default now()
);
