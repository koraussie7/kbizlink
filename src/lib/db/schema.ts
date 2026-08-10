import {
  boolean,
  decimal,
  doublePrecision,
  index,
  integer,
  jsonb,
  pgTable,
  text,
  timestamp,
  uuid,
} from "drizzle-orm/pg-core";

export const businessesTable = pgTable(
  "businesses",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    name: text("name").notNull(),
    nameKo: text("name_ko").notNull(),
    description: text("description"),
    descriptionKo: text("description_ko"),
    category: text("category").notNull(),
    cities: text("cities").array().notNull(),
    isPremium: boolean("is_premium").default(false),
    isVerified: boolean("is_verified").default(false),
    contactEmail: text("contact_email"),
    contactPhone: text("contact_phone"),
    website: text("website"),
    logoUrl: text("logo_url"),
    rating: decimal("rating", { precision: 2, scale: 1 }).default("0"),
    reviewCount: integer("review_count").default(0),
    plan: text("plan").default("free"),
    planExpiresAt: timestamp("plan_expires_at", { withTimezone: true }),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    categoryIdx: index("idx_businesses_category").on(table.category),
    citiesIdx: index("idx_businesses_cities").on(table.cities),
    premiumIdx: index("idx_businesses_premium").on(table.isPremium),
  }),
);

export const reviewsTable = pgTable("reviews", {
  id: uuid("id").defaultRandom().primaryKey(),
  businessId: uuid("business_id").references(() => businessesTable.id, {
    onDelete: "cascade",
  }),
  userId: uuid("user_id"),
  rating: integer("rating").notNull(),
  content: text("content"),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const newsTable = pgTable(
  "news",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    titleKo: text("title_ko").notNull(),
    summaryKo: text("summary_ko"),
    originalUrl: text("original_url"),
    source: text("source").notNull(),
    cities: text("cities").array(),
    category: text("category"),
    isBreaking: boolean("is_breaking").default(false),
    isBotGenerated: boolean("is_bot_generated").default(true),
    publishedAt: timestamp("published_at", { withTimezone: true }).defaultNow(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    citiesIdx: index("idx_news_cities").on(table.cities),
    publishedIdx: index("idx_news_published").on(table.publishedAt),
  }),
);

export const questionsTable = pgTable("questions", {
  id: uuid("id").defaultRandom().primaryKey(),
  userId: uuid("user_id"),
  title: text("title").notNull(),
  content: text("content"),
  category: text("category").notNull(),
  cities: text("cities").array(),
  status: text("status").default("open"),
  viewCount: integer("view_count").default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const answersTable = pgTable("answers", {
  id: uuid("id").defaultRandom().primaryKey(),
  questionId: uuid("question_id").references(() => questionsTable.id, {
    onDelete: "cascade",
  }),
  content: text("content").notNull(),
  isAi: boolean("is_ai").default(false),
  isExpert: boolean("is_expert").default(false),
  userId: uuid("user_id"),
  upvotes: integer("upvotes").default(0),
  createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
});

export const newsletterSubscribersTable = pgTable("newsletter_subscribers", {
  id: uuid("id").defaultRandom().primaryKey(),
  email: text("email").notNull().unique(),
  isActive: boolean("is_active").default(true),
  subscribedAt: timestamp("subscribed_at", { withTimezone: true }).defaultNow(),
});

export const indicatorsTable = pgTable("indicators", {
  id: uuid("id").defaultRandom().primaryKey(),
  name: text("name").notNull().unique(),
  value: decimal("value", { precision: 12, scale: 2 }),
  changePct: decimal("change_pct", { precision: 5, scale: 2 }),
  updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
});

export const businessSubmissionsTable = pgTable(
  "business_submissions",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    companyName: text("company_name").notNull(),
    category: text("category").notNull(),
    cities: text("cities").array().notNull(),
    contactName: text("contact_name").notNull(),
    email: text("email").notNull(),
    phone: text("phone"),
    website: text("website"),
    message: text("message"),
    status: text("status").default("new"),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    categoryIdx: index("idx_business_submissions_category").on(table.category),
    statusIdx: index("idx_business_submissions_status").on(table.status),
  }),
);

export const restaurantsTable = pgTable(
  "restaurants",
  {
    id: uuid("id").defaultRandom().primaryKey(),
    slug: text("slug").notNull().unique(),
    googlePlaceId: text("google_place_id"),
    nameKo: text("name_ko").notNull(),
    nameEn: text("name_en").notNull(),
    categoryPrimary: text("category_primary").notNull(),
    categorySub: text("category_sub").notNull(),
    categoryTags: text("category_tags").array(),
    addressFull: text("address_full"),
    addressShort: text("address_short"),
    landmarks: text("landmarks").array(),
    distanceFromMyKhe: text("distance_from_my_khe"),
    lat: doublePrecision("lat"),
    lng: doublePrecision("lng"),
    phone: text("phone"),
    instagram: text("instagram"),
    kakao: text("kakao"),
    website: text("website"),
    operatingHours: jsonb("operating_hours"),
    pricing: jsonb("pricing"),
    menu: jsonb("menu"),
    koreanFriendly: jsonb("korean_friendly"),
    ambiance: jsonb("ambiance"),
    reviewsSummary: jsonb("reviews_summary"),
    nearbyAttractions: jsonb("nearby_attractions"),
    confidenceScore: decimal("confidence_score", { precision: 3, scale: 2 }).default("0"),
    aiCitationReady: boolean("ai_citation_ready").default(true),
    lastUpdated: timestamp("last_updated", { withTimezone: true }).defaultNow(),
    createdAt: timestamp("created_at", { withTimezone: true }).defaultNow(),
    updatedAt: timestamp("updated_at", { withTimezone: true }).defaultNow(),
  },
  (table) => ({
    slugIdx: index("idx_restaurants_slug").on(table.slug),
    categoryIdx: index("idx_restaurants_category").on(table.categoryPrimary),
    subCategoryIdx: index("idx_restaurants_sub_category").on(table.categorySub),
  }),
);
