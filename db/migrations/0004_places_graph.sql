-- =============================================
-- Place Graph: generic place DB for KBizLink
-- Source-first design: raw OSM / Google / user data
-- stays in source tables; curated view = places.
-- =============================================

CREATE EXTENSION IF NOT EXISTS postgis;

-- ------------------------------------------------------------------
-- 1. places: canonical, AI-normalized place records
-- ------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS places (
  place_id         TEXT PRIMARY KEY,          -- e.g. VN-DNG-00012345
  name             TEXT NOT NULL,
  name_ko          TEXT,
  aliases          JSONB DEFAULT '[]',
  category         TEXT NOT NULL,             -- restaurant / cafe / hotel / hospital ...
  subcategory      TEXT,                      -- korean_bbq / korean_food ...
  country          TEXT DEFAULT 'VN',
  city             TEXT,                      -- Da Nang / Seoul ...
  district         TEXT,
  address          TEXT,
  latitude         DOUBLE PRECISION,
  longitude        DOUBLE PRECISION,
  geom             GEOGRAPHY(POINT, 4326),   -- PostGIS index for nearby queries
  phone            TEXT,
  website          TEXT,
  opening_hours    JSONB,
  price_level      SMALLINT,
  description      TEXT,
  data_status      TEXT NOT NULL DEFAULT 'raw',  -- raw / normalized / ai_enriched / verified / public
  confidence       DECIMAL(3,2) DEFAULT '0.5',  -- 0..1 how much we trust current fields
  -- provenance: what came from where (so AI guesses never mix with facts)
  provenance       JSONB DEFAULT '{}',
  source           TEXT,                      -- primary source: osm / google / user / admin
  source_id        TEXT,                      -- OSM node/way/rel id, Google place_id, ...
  external_ids     JSONB DEFAULT '{}',        -- { osm: ..., google_places: ... }
  first_seen_at    TIMESTAMPTZ DEFAULT now(),
  last_verified_at TIMESTAMPTZ,
  last_checked_at  TIMESTAMPTZ,
  created_at       TIMESTAMPTZ DEFAULT now(),
  updated_at       TIMESTAMPTZ DEFAULT now()
);

CREATE INDEX IF NOT EXISTS idx_places_geom      ON places USING GIST (geom);
CREATE INDEX IF NOT EXISTS idx_places_city_cat  ON places (city, category);
CREATE INDEX IF NOT EXISTS idx_places_source    ON places (source);
CREATE INDEX IF NOT EXISTS idx_places_status    ON places (data_status);

-- ------------------------------------------------------------------
-- 2. place_sources: raw snapshots per source (append-only history)
-- ------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS place_sources (
  id          BIGSERIAL PRIMARY KEY,
  place_id    TEXT REFERENCES places(place_id) ON DELETE CASCADE,
  source      TEXT NOT NULL,                  -- osm / google_places / user / admin
  source_id   TEXT NOT NULL,
  raw_payload JSONB NOT NULL,                 -- the untouched source document
  captured_at TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_place_sources_place ON place_sources (place_id, source, captured_at);

-- ------------------------------------------------------------------
-- 3. place_changes: audit log of what changed and how
-- ------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS place_changes (
  id          BIGSERIAL PRIMARY KEY,
  place_id    TEXT REFERENCES places(place_id) ON DELETE CASCADE,
  change_type TEXT NOT NULL,                  -- created / field_updated / ai_guess / verified / closed
  field       TEXT,
  before      JSONB,
  after       JSONB,
  actor       TEXT,                           -- source that caused the change
  applied_at  TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_place_changes_place ON place_changes (place_id, applied_at);

-- ------------------------------------------------------------------
-- 4. place_reviews: if we ever ingest review counts/ratings
-- ------------------------------------------------------------------
CREATE TABLE IF NOT EXISTS place_reviews (
  id          BIGSERIAL PRIMARY KEY,
  place_id    TEXT REFERENCES places(place_id) ON DELETE CASCADE,
  source      TEXT NOT NULL,
  rating_avg  DECIMAL(2,1),
  count_total INTEGER,
  captured_at TIMESTAMPTZ DEFAULT now()
);
CREATE INDEX IF NOT EXISTS idx_place_reviews_place ON place_reviews (place_id, captured_at);

-- trigger: keep updated_at fresh
CREATE OR REPLACE FUNCTION touch_places_updated_at()
RETURNS TRIGGER AS $$
BEGIN
  NEW.updated_at = now();
  RETURN NEW;
END;
$$ LANGUAGE plpgsql;

DROP TRIGGER IF EXISTS trg_places_updated ON places;
CREATE TRIGGER trg_places_updated
  BEFORE UPDATE ON places
  FOR EACH ROW EXECUTE FUNCTION touch_places_updated_at();
