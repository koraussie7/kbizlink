import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import postgres from "postgres";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const envPath = path.join(rootDir, ".env.local");

const seedBusinesses = [
  {
    name: "Lex Bridge Vietnam",
    name_ko: "렉스브릿지 베트남",
    description: "Cross-border legal advisory for Korean SMEs entering Vietnam.",
    description_ko: "법인설립, 계약, 인허가를 맡는 한국계 법무 파트너입니다.",
    category: "법무",
    cities: ["hochiminh", "hanoi"],
    is_premium: true,
    is_verified: true,
    contact_email: "contact@lexbridge.vn",
    contact_phone: "+84 28 5555 1001",
    website: "https://lexbridge.vn",
    rating: 4.9,
    review_count: 47,
    plan: "premium",
  },
  {
    name: "Han Tax Advisory",
    name_ko: "한택스 어드바이저리",
    description: "Accounting and payroll support for Korean manufacturers.",
    description_ko: "제조업 법인 대상 회계, 세무, 급여 관리를 지원합니다.",
    category: "회계",
    cities: ["hanoi", "danang"],
    is_premium: false,
    is_verified: true,
    contact_email: "hello@hantax.vn",
    contact_phone: "+84 24 5555 2202",
    website: "https://hantax.vn",
    rating: 4.7,
    review_count: 31,
    plan: "free",
  },
  {
    name: "Coastline Property Desk",
    name_ko: "코스트라인 프로퍼티",
    description: "Investment brokerage focused on resort and apartment assets.",
    description_ko: "리조트와 아파트 자산 투자 자문 및 중개를 맡습니다.",
    category: "부동산",
    cities: ["danang", "nhatrang", "phuquoc"],
    is_premium: true,
    is_verified: true,
    contact_email: "team@coastline.vn",
    contact_phone: "+84 236 555 3303",
    website: "https://coastline.vn",
    rating: 4.8,
    review_count: 28,
    plan: "sponsor",
  },
  {
    name: "Saigon Logi Partners",
    name_ko: "사이공 로지 파트너스",
    description: "Customs clearance and warehouse operation setup for importers.",
    description_ko: "통관, 창고 운영, 물류 파트너 매칭을 지원합니다.",
    category: "물류",
    cities: ["hochiminh"],
    is_premium: false,
    is_verified: true,
    contact_email: "ops@saigonlogi.vn",
    contact_phone: "+84 28 5555 4404",
    website: "https://saigonlogi.vn",
    rating: 4.6,
    review_count: 19,
    plan: "free",
  },
  {
    name: "Viva Translate",
    name_ko: "비바 통번역",
    description: "Bilingual contract translation and meeting interpretation.",
    description_ko: "계약 번역, 회의 통역, 현장 지원을 맡는 통번역 팀입니다.",
    category: "통번역",
    cities: ["hochiminh", "danang"],
    is_premium: false,
    is_verified: false,
    contact_email: "desk@vivatranslate.vn",
    rating: 4.4,
    review_count: 12,
    plan: "free",
  },
  {
    name: "River Delta IT Studio",
    name_ko: "리버델타 IT 스튜디오",
    description: "Digital operations, local stack integration, and vendor sourcing.",
    description_ko: "현지 개발 파트너 연결과 SaaS 도입을 지원합니다.",
    category: "IT",
    cities: ["hochiminh", "hanoi"],
    is_premium: true,
    is_verified: true,
    contact_email: "build@riverdelta.vn",
    website: "https://riverdelta.vn",
    rating: 4.8,
    review_count: 22,
    plan: "premium",
  },
  {
    name: "K-Table Operations",
    name_ko: "케이테이블 오퍼레이션즈",
    description: "F&B launch support from site selection to supplier onboarding.",
    description_ko: "입지 분석부터 공급망 연결까지 F&B 오픈을 지원합니다.",
    category: "F&B",
    cities: ["hochiminh", "danang", "phuquoc"],
    is_premium: true,
    is_verified: false,
    contact_email: "hello@ktable.vn",
    rating: 4.5,
    review_count: 15,
    plan: "premium",
  },
  {
    name: "MediSafe Expat Care",
    name_ko: "메디세이프 엑스팻 케어",
    description: "Health check, insurance coordination, and concierge medical care.",
    description_ko: "검진 예약과 보험 연계를 지원하는 의료 파트너입니다.",
    category: "의료",
    cities: ["hochiminh", "hanoi", "nhatrang"],
    is_premium: false,
    is_verified: true,
    contact_email: "care@medisafe.vn",
    rating: 4.7,
    review_count: 18,
    plan: "free",
  },
];

let databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  const envText = await readFile(envPath, "utf8");
  const match = envText.match(/^DATABASE_URL=(.+)$/m);
  databaseUrl = match?.[1];
}

if (!databaseUrl) {
  throw new Error("DATABASE_URL is not configured.");
}

const sql = postgres(databaseUrl, {
  max: 1,
  prepare: false,
});

try {
  for (const business of seedBusinesses) {
    const existing = await sql`
      select id
      from businesses
      where contact_email = ${business.contact_email}
      limit 1
    `;

    if (existing.length > 0) {
      await sql`
        update businesses
        set
          name = ${business.name},
          name_ko = ${business.name_ko},
          description = ${business.description},
          description_ko = ${business.description_ko},
          category = ${business.category},
          cities = ${business.cities},
          is_premium = ${business.is_premium},
          is_verified = ${business.is_verified},
          contact_phone = ${business.contact_phone ?? null},
          website = ${business.website ?? null},
          rating = ${business.rating},
          review_count = ${business.review_count},
          plan = ${business.plan},
          updated_at = now()
        where id = ${existing[0].id}
      `;
      continue;
    }

    await sql`insert into businesses ${sql(business)}`;
  }

  console.log(`Synced ${seedBusinesses.length} businesses.`);
} finally {
  await sql.end();
}
