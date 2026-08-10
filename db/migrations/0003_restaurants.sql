CREATE TABLE IF NOT EXISTS restaurants (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  slug text NOT NULL UNIQUE,
  google_place_id text,
  name_ko text NOT NULL,
  name_en text NOT NULL,
  category_primary text NOT NULL,
  category_sub text NOT NULL,
  category_tags text[],
  address_full text,
  address_short text,
  landmarks text[],
  distance_from_my_khe text,
  lat double precision,
  lng double precision,
  phone text,
  instagram text,
  kakao text,
  website text,
  operating_hours jsonb,
  pricing jsonb,
  menu jsonb,
  korean_friendly jsonb,
  ambiance jsonb,
  reviews_summary jsonb,
  nearby_attractions jsonb,
  confidence_score decimal(3, 2) DEFAULT '0',
  ai_citation_ready boolean DEFAULT true,
  last_updated timestamp with time zone DEFAULT now(),
  created_at timestamp with time zone DEFAULT now(),
  updated_at timestamp with time zone DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_restaurants_slug ON restaurants (slug);
CREATE INDEX IF NOT EXISTS idx_restaurants_category ON restaurants (category_primary);
CREATE INDEX IF NOT EXISTS idx_restaurants_sub_category ON restaurants (category_sub);
