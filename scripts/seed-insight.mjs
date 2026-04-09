import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import postgres from "postgres";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const envPath = path.join(rootDir, ".env.local");

const indicatorSeeds = [
  {
    name: "usd_vnd",
    value: 25420,
    change_pct: 0.6,
  },
  {
    name: "krw_vnd",
    value: 18.2,
    change_pct: -0.4,
  },
  {
    name: "vn_index",
    value: 1284.5,
    change_pct: 1.2,
  },
  {
    name: "gdp_growth",
    value: 6.8,
    change_pct: 0.3,
  },
];

const newsSeeds = [
  {
    title_ko: "호치민 제조업 투자 인허가 검토 기준이 2분기부터 조정됩니다.",
    summary_ko: "신규 제조업 투자자는 고용 계획과 환경 심사 일정을 같이 봐야 합니다.",
    original_url: "https://example.com/news-1",
    source: "kotra",
    cities: ["hochiminh"],
    category: "policy",
    is_breaking: true,
    is_bot_generated: true,
    published_at: "2026-04-09T07:30:00+09:00",
  },
  {
    title_ko: "다낭 해안권 콘도 수익률이 관리비 반영 뒤 다시 조정되고 있습니다.",
    summary_ko: "단기 체류 수요는 늘지만 순수 수익률 기준으로 다시 계산해야 합니다.",
    original_url: "https://example.com/news-2",
    source: "vnexpress",
    cities: ["danang"],
    category: "property",
    is_breaking: false,
    is_bot_generated: true,
    published_at: "2026-04-08T15:10:00+09:00",
  },
  {
    title_ko: "하노이 북부 제조단지 채용비 상승으로 외주 수요가 늘고 있습니다.",
    summary_ko: "직접 채용보다 회계와 급여 아웃소싱 비교가 더 중요해졌습니다.",
    original_url: "https://example.com/news-3",
    source: "tuoitre",
    cities: ["hanoi"],
    category: "labor",
    is_breaking: false,
    is_bot_generated: true,
    published_at: "2026-04-08T10:00:00+09:00",
  },
  {
    title_ko: "푸꾸옥 리조트 자산 거래는 개발 일정 확인이 먼저입니다.",
    summary_ko: "분양 홍보보다 인허가와 공급 시점을 먼저 확인해야 합니다.",
    original_url: "https://example.com/news-4",
    source: "vnexpress",
    cities: ["phuquoc"],
    category: "business",
    is_breaking: false,
    is_bot_generated: true,
    published_at: "2026-04-07T18:20:00+09:00",
  },
  {
    title_ko: "나트랑 장기 체류 수요 증가로 의료·생활 문의가 늘었습니다.",
    summary_ko: "은퇴 체류자는 의료 접근성과 주거비를 같이 비교하는 흐름이 많습니다.",
    original_url: "https://example.com/news-5",
    source: "kotra",
    cities: ["nhatrang"],
    category: "business",
    is_breaking: false,
    is_bot_generated: true,
    published_at: "2026-04-06T09:40:00+09:00",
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
  for (const indicator of indicatorSeeds) {
    await sql`
      insert into indicators ${sql(indicator)}
      on conflict (name) do update set
        value = excluded.value,
        change_pct = excluded.change_pct,
        updated_at = now()
    `;
  }

  for (const article of newsSeeds) {
    const existing = await sql`
      select id
      from news
      where original_url = ${article.original_url}
      limit 1
    `;

    if (existing.length > 0) {
      await sql`
        update news
        set
          title_ko = ${article.title_ko},
          summary_ko = ${article.summary_ko},
          source = ${article.source},
          cities = ${article.cities},
          category = ${article.category},
          is_breaking = ${article.is_breaking},
          is_bot_generated = ${article.is_bot_generated},
          published_at = ${article.published_at}
        where id = ${existing[0].id}
      `;
      continue;
    }

    await sql`insert into news ${sql(article)}`;
  }

  console.log(`Synced ${indicatorSeeds.length} indicators.`);
  console.log(`Synced ${newsSeeds.length} news rows.`);
} finally {
  await sql.end();
}
