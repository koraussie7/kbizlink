create table if not exists business_submissions (
  id uuid primary key default gen_random_uuid(),
  company_name text not null,
  category text not null,
  cities text[] not null,
  contact_name text not null,
  email text not null,
  phone text,
  website text,
  message text,
  status text default 'new',
  created_at timestamptz default now()
);

create index if not exists idx_business_submissions_category
  on business_submissions(category);

create index if not exists idx_business_submissions_status
  on business_submissions(status);
