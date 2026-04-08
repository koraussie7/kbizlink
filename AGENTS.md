# AGENTS.md — KBizLink

> This file tells Codex how to build and maintain this project.
> Read DESIGN.md first for all visual specifications.

---

## Project Overview

**KBizLink** (kbizlink.com) is a Vietnamese business intelligence platform targeting Korean entrepreneurs, investors, and retirees. It provides structured data, simulators, and a verified business directory — NOT a community forum.

### Core Value Proposition
- Data-driven decision tools (simulators, comparison tables)
- Verified business directory with premium listings
- Automated news aggregation with Korean translations
- AI-powered Q&A with expert verification

---

## Tech Stack

| Layer          | Technology                     | Notes                           |
| -------------- | ------------------------------ | ------------------------------- |
| Framework      | Next.js 14 (App Router)       | TypeScript, React Server Components |
| Styling        | Tailwind CSS                   | Custom config matching DESIGN.md |
| UI Components  | shadcn/ui                      | Customized to match design system |
| Database       | Supabase (PostgreSQL)          | Auth, RLS, Realtime             |
| ORM            | Drizzle ORM                    | Type-safe queries               |
| Deployment     | Vercel                         | Edge functions for API routes   |
| Email          | Resend                         | Newsletter, notifications       |
| AI             | Claude API (Anthropic)         | News summarization, Q&A bot     |
| Crawler        | Playwright                     | News/data collection            |
| Payments       | Stripe                         | Premium listings, reports       |
| Analytics      | Vercel Analytics               | Traffic, conversions            |
| Image Storage  | Supabase Storage or Cloudflare R2 | Company logos, content images |

### Package Manager
- pnpm

### Node Version
- 20.x LTS

---

## Project Structure

```
kbizlink/
├── DESIGN.md                    # Visual design system (read this first)
├── AGENTS.md                    # This file
├── src/
│   ├── app/                     # Next.js App Router
│   │   ├── layout.tsx           # Root layout with nav + footer
│   │   ├── page.tsx             # Home (/)
│   │   ├── visa/page.tsx        # 비자·체류
│   │   ├── property/page.tsx    # 부동산
│   │   ├── business/page.tsx    # 법인설립
│   │   ├── retire/page.tsx      # 은퇴·이주
│   │   ├── directory/page.tsx   # 디렉토리
│   │   ├── insight/page.tsx     # 뉴스·인사이트
│   │   ├── ask/page.tsx         # Q&A
│   │   ├── city/[slug]/page.tsx # 도시별 허브 (dynamic)
│   │   └── api/                 # API routes
│   │       ├── news/route.ts
│   │       ├── directory/route.ts
│   │       ├── simulator/route.ts
│   │       ├── newsletter/route.ts
│   │       └── qa/route.ts
│   ├── components/
│   │   ├── layout/
│   │   │   ├── GlobalNav.tsx
│   │   │   ├── Footer.tsx
│   │   │   ├── CityFilterTabs.tsx
│   │   │   └── SectionHeader.tsx
│   │   ├── home/
│   │   │   ├── Hero.tsx
│   │   │   ├── CityCompareGrid.tsx
│   │   │   ├── SimulatorCards.tsx
│   │   │   ├── LatestNews.tsx
│   │   │   └── NewsletterCTA.tsx
│   │   ├── simulator/
│   │   │   ├── BusinessCostSim.tsx
│   │   │   ├── PropertyROISim.tsx
│   │   │   ├── VisaFinderSim.tsx
│   │   │   └── LivingCostSim.tsx
│   │   ├── directory/
│   │   │   ├── ListingCard.tsx
│   │   │   ├── ListingGrid.tsx
│   │   │   ├── CategoryFilter.tsx
│   │   │   └── RegisterCTA.tsx
│   │   ├── news/
│   │   │   ├── NewsCard.tsx
│   │   │   ├── IndicatorBar.tsx
│   │   │   └── NewsList.tsx
│   │   ├── qa/
│   │   │   ├── QuestionItem.tsx
│   │   │   ├── QuestionList.tsx
│   │   │   └── AskForm.tsx
│   │   └── ui/                  # shadcn/ui components
│   ├── lib/
│   │   ├── supabase/
│   │   │   ├── client.ts
│   │   │   ├── server.ts
│   │   │   └── types.ts
│   │   ├── constants/
│   │   │   ├── cities.ts        # City data, colors, stats
│   │   │   └── categories.ts    # Business categories
│   │   ├── simulators/
│   │   │   ├── business-cost.ts # Cost calculation logic
│   │   │   ├── property-roi.ts  # ROI calculation logic
│   │   │   └── visa-finder.ts   # Visa recommendation logic
│   │   └── utils/
│   │       ├── format.ts        # Currency, number formatting
│   │       └── seo.ts           # Meta tag generators
│   ├── hooks/
│   │   ├── useSimulator.ts
│   │   └── useCityFilter.ts
│   └── types/
│       ├── directory.ts
│       ├── news.ts
│       ├── qa.ts
│       └── simulator.ts
├── bots/                        # Standalone bot scripts
│   ├── crawler/
│   │   ├── news-crawler.ts      # VnExpress, KOTRA crawler
│   │   ├── exchange-rate.ts     # Currency API
│   │   └── property-price.ts    # Real estate data
│   ├── responder/
│   │   └── qa-bot.ts            # AI Q&A responder
│   └── publisher/
│       ├── newsletter.ts        # Weekly briefing generator
│       └── blog-sync.ts         # Naver blog cross-posting
├── supabase/
│   └── migrations/              # Database migrations
├── tailwind.config.ts
├── next.config.ts
└── package.json
```

---

## Routes & Pages

### Page Specifications

| Route               | Page          | Key Components                    | Data Source        |
| -------------------- | ------------- | --------------------------------- | ------------------ |
| `/`                  | Home          | Hero, CityCompare, SimCards, News | Static + Supabase  |
| `/visa`              | 비자·체류     | CompareTable, VisaFinderSim       | Static + Simulator |
| `/property`          | 부동산        | PriceDashboard, PropertyROISim    | Supabase + Sim     |
| `/business`          | 법인설립      | CostCompare, BusinessCostSim     | Static + Simulator |
| `/retire`            | 은퇴·이주     | CostTable, GuideCards, Interviews | Static + Supabase  |
| `/directory`         | 디렉토리      | CategoryFilter, CityFilter, ListingGrid | Supabase    |
| `/insight`           | 뉴스          | IndicatorBar, CityFilter, NewsList | Supabase          |
| `/ask`               | Q&A           | CategoryFilter, QuestionList      | Supabase           |
| `/city/[slug]`       | 도시별 허브   | CityHero, Stats, Guides, Listings | Supabase          |

### City Slugs
- `/city/hochiminh` — 호치민
- `/city/hanoi` — 하노이
- `/city/danang` — 다낭
- `/city/nhatrang` — 나트랑
- `/city/phuquoc` — 푸꾸옥

---

## Database Schema (Supabase)

### Table: `businesses` (디렉토리)

```sql
CREATE TABLE businesses (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL,
  name_ko TEXT NOT NULL,
  description TEXT,
  description_ko TEXT,
  category TEXT NOT NULL,        -- 법무, 회계, 부동산, 물류, 통번역, IT, F&B, 의료
  cities TEXT[] NOT NULL,         -- ['hochiminh', 'danang']
  is_premium BOOLEAN DEFAULT FALSE,
  is_verified BOOLEAN DEFAULT FALSE,
  contact_email TEXT,
  contact_phone TEXT,
  website TEXT,
  logo_url TEXT,
  rating DECIMAL(2,1) DEFAULT 0,
  review_count INTEGER DEFAULT 0,
  plan TEXT DEFAULT 'free',       -- free, premium, sponsor
  plan_expires_at TIMESTAMPTZ,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_businesses_category ON businesses(category);
CREATE INDEX idx_businesses_cities ON businesses USING GIN(cities);
CREATE INDEX idx_businesses_premium ON businesses(is_premium);
```

### Table: `reviews`

```sql
CREATE TABLE reviews (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  business_id UUID REFERENCES businesses(id) ON DELETE CASCADE,
  user_id UUID REFERENCES auth.users(id),
  rating INTEGER NOT NULL CHECK (rating >= 1 AND rating <= 5),
  content TEXT,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Table: `news`

```sql
CREATE TABLE news (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  title_ko TEXT NOT NULL,
  summary_ko TEXT,
  original_url TEXT,
  source TEXT NOT NULL,           -- vnexpress, kotra, tuoitre
  cities TEXT[],                  -- ['hochiminh', 'all']
  category TEXT,                  -- policy, business, property, labor
  is_breaking BOOLEAN DEFAULT FALSE,
  is_bot_generated BOOLEAN DEFAULT TRUE,
  published_at TIMESTAMPTZ DEFAULT NOW(),
  created_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX idx_news_cities ON news USING GIN(cities);
CREATE INDEX idx_news_published ON news(published_at DESC);
```

### Table: `questions`

```sql
CREATE TABLE questions (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  user_id UUID REFERENCES auth.users(id),
  title TEXT NOT NULL,
  content TEXT,
  category TEXT NOT NULL,         -- 법인설립, 부동산, 비자, 세무, 생활
  cities TEXT[],
  status TEXT DEFAULT 'open',     -- open, ai_answered, expert_verified
  view_count INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Table: `answers`

```sql
CREATE TABLE answers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  question_id UUID REFERENCES questions(id) ON DELETE CASCADE,
  content TEXT NOT NULL,
  is_ai BOOLEAN DEFAULT FALSE,
  is_expert BOOLEAN DEFAULT FALSE,
  user_id UUID REFERENCES auth.users(id),
  upvotes INTEGER DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Table: `newsletter_subscribers`

```sql
CREATE TABLE newsletter_subscribers (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  email TEXT UNIQUE NOT NULL,
  is_active BOOLEAN DEFAULT TRUE,
  subscribed_at TIMESTAMPTZ DEFAULT NOW()
);
```

### Table: `indicators` (실시간 지표)

```sql
CREATE TABLE indicators (
  id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  name TEXT NOT NULL UNIQUE,      -- usd_vnd, krw_vnd, vn_index, gdp_growth
  value DECIMAL(12,2),
  change_pct DECIMAL(5,2),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);
```

---

## Simulator Logic

### Business Cost Simulator

```typescript
// lib/simulators/business-cost.ts

interface BusinessCostInput {
  industry: 'trade' | 'manufacturing' | 'fnb' | 'it';
  city: 'hochiminh' | 'hanoi' | 'danang';
  capital: number;      // USD
  employees: number;
}

interface BusinessCostResult {
  registration: { min: number; max: number };
  officeRent: { min: number; max: number };    // monthly
  staffCost: { min: number; max: number };      // monthly total
  accounting: { min: number; max: number };     // monthly
  totalInitial: { min: number; max: number };
}

// Base data
const REGISTRATION_COST = {
  hochiminh: { min: 3000, max: 4500 },
  hanoi: { min: 2800, max: 4000 },
  danang: { min: 2000, max: 3500 },
};

const OFFICE_RENT = {
  hochiminh: { min: 1000, max: 2000 },
  hanoi: { min: 800, max: 1500 },
  danang: { min: 500, max: 1000 },
};

const SALARY_PER_PERSON = {
  trade: { min: 400, max: 600 },
  manufacturing: { min: 300, max: 500 },
  fnb: { min: 250, max: 400 },
  it: { min: 500, max: 800 },
};

const ACCOUNTING = { min: 200, max: 400 };
```

### Property ROI Simulator

```typescript
interface PropertyROIInput {
  city: string;
  type: 'apartment' | 'villa' | 'townhouse';
  purchasePrice: number;   // USD
  monthlyRent: number;     // USD
}

interface PropertyROIResult {
  annualYield: number;           // percentage
  fiveYearAppreciation: number;  // USD
  totalROI: number;              // percentage over 5 years
  foreignOwnership: boolean;
}

const CITY_GROWTH_RATE = {
  hochiminh: 0.071,
  hanoi: 0.038,
  danang: 0.042,
  nhatrang: 0.025,
  phuquoc: 0.051,
};
```

---

## Bot Specifications

### Bot 1: News Crawler (bots/crawler/news-crawler.ts)

```
Schedule: Cron 07:00, 19:00 KST daily
Sources:
  - VnExpress International (English)
  - KOTRA Vietnam reports
  - Tuoi Tre News
Flow:
  1. Playwright crawls each source
  2. Extract article title, URL, date, summary
  3. Claude API: translate + summarize in Korean (max 200 chars)
  4. Claude API: assign category (policy/business/property/labor)
  5. Claude API: assign city tags
  6. Insert into Supabase `news` table
  7. If is_breaking: send push to newsletter subscribers
```

### Bot 2: Exchange Rate Updater (bots/crawler/exchange-rate.ts)

```
Schedule: Every 1 hour
Source: ExchangeRate-API or Open Exchange Rates
Flow:
  1. Fetch USD/VND, KRW/VND rates
  2. Calculate change percentage
  3. Upsert into Supabase `indicators` table
```

### Bot 3: Q&A Responder (bots/responder/qa-bot.ts)

```
Trigger: Supabase Realtime subscription on `questions` insert
Flow:
  1. New question detected
  2. Search existing answers + guides (vector similarity if available)
  3. Claude API: generate answer using retrieved context (RAG)
  4. Auto-recommend matching businesses from directory
  5. Insert into `answers` table (is_ai = true)
  6. Update question status to 'ai_answered'
  7. Notify relevant premium businesses via email
```

### Bot 4: Newsletter Generator (bots/publisher/newsletter.ts)

```
Schedule: Every Monday 08:00 KST
Flow:
  1. Query top 5 news from past week
  2. Query indicator changes
  3. Claude API: generate weekly briefing in Korean
  4. Send via Resend to all active subscribers
  5. Include sponsor block if available
```

---

## SEO Requirements

### Per-page Meta

| Page       | Title                                    | Description                          |
| ---------- | ---------------------------------------- | ------------------------------------ |
| Home       | KBizLink - 베트남 비즈니스 의사결정 플랫폼 | 법인설립, 부동산, 비자, 은퇴 — 데이터 기반 |
| Business   | 베트남 법인설립 비용 계산기 - KBizLink    | 도시별 법인설립 비용 비교 시뮬레이터     |
| Property   | 베트남 부동산 투자 수익률 - KBizLink      | 도시별 시세, ROI 시뮬레이터             |
| Visa       | 베트남 비자 종류 비교 - KBizLink          | 비자 적합도 테스트, 종류별 비교          |
| Retire     | 베트남 은퇴 생활비 비교 - KBizLink        | 도시별 월 생활비 시뮬레이터             |
| Directory  | 베트남 한국 업체 디렉토리 - KBizLink      | 검증된 법무, 회계, 부동산 파트너         |
| City/*     | {도시명} 비즈니스 가이드 - KBizLink       | {도시명} 법인설립, 부동산, 생활 정보     |

### Technical SEO
- Generate sitemap.xml dynamically
- Structured data (JSON-LD) for directory listings (LocalBusiness schema)
- Open Graph + Twitter cards for all pages
- Canonical URLs
- Korean lang attribute: `<html lang="ko">`
- robots.txt allowing all crawlers

---

## Development Priorities

### Phase 1: Foundation (Week 1-2)
1. Project setup (Next.js + Tailwind + Supabase)
2. DESIGN.md → Tailwind config (colors, fonts, spacing)
3. Global layout (nav, footer, city filter tabs)
4. Home page (hero, city compare, simulator cards, news preview, newsletter)

### Phase 2: Core Pages (Week 2-3)
5. Business cost simulator (fully interactive)
6. Property ROI simulator
7. Visa finder simulator
8. Retire page (cost comparison table)

### Phase 3: Directory (Week 3-4)
9. Supabase DB setup + migrations
10. Directory page (listing cards, dual filter)
11. Business registration flow
12. City hub dynamic pages

### Phase 4: Automation (Week 4-6)
13. News crawler bot
14. Exchange rate updater bot
15. News/Insight page with real data
16. Newsletter signup + weekly briefing bot

### Phase 5: AI & Growth (Week 6-8)
17. Q&A page + AI responder bot
18. SEO optimization (meta, sitemap, structured data)
19. Premium listing payment (Stripe)
20. Analytics dashboard

---

## Coding Conventions

- All UI text in Korean
- Use `'use client'` only when necessary (prefer Server Components)
- Format currency: `$1,234` (USD) or `₩1,234,000` (KRW)
- Format Vietnamese dong: `25,420,000₫` or `25,420 VND`
- Date format: `2024.12.15`
- Use `Intl.NumberFormat('ko-KR')` for number formatting
- All component props typed with TypeScript interfaces
- Use Zod for form validation
- Prefer `fetch` + Server Actions over client-side API calls
- Error boundaries on simulator components

## Testing

- Playwright for E2E (verify simulator calculations, form submissions)
- Screenshot tests for visual regression on key pages
- Test all 5 city hub pages render correctly
- Verify mobile responsiveness at 375px, 768px, 1024px, 1440px
