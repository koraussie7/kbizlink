import { createSqlClient, hasFlag } from "../shared/db";

interface FeedSource {
  name: "vnexpress" | "kotra" | "tuoitre";
  url: string;
}

interface ParsedNewsItem {
  titleKo: string;
  summaryKo: string;
  originalUrl: string;
  source: FeedSource["name"];
  cities: string[];
  category: "policy" | "business" | "property" | "labor";
  isBreaking: boolean;
  isBotGenerated: boolean;
  publishedAt: string;
}

const sampleNews: ParsedNewsItem[] = [
  {
    titleKo: "호치민 제조업 투자 인허가 검토 기준이 2분기부터 조정됩니다.",
    summaryKo:
      "한국 제조업 투자자 입장에서는 토지 사용 계획과 환경 심사 일정을 함께 보는 방식이 더 중요해졌습니다.",
    originalUrl: "https://example.com/news-1",
    source: "kotra",
    cities: ["hochiminh"],
    category: "policy",
    isBreaking: true,
    isBotGenerated: true,
    publishedAt: "2026-04-09T07:30:00+09:00",
  },
  {
    titleKo: "다낭 해안권 콘도 임대 수익률이 전년 대비 개선 흐름을 보였습니다.",
    summaryKo:
      "단기 체류 수요 회복이 반영됐지만 관리비와 운영 대행 수수료를 차감한 실질 수익률 기준으로 판단해야 합니다.",
    originalUrl: "https://example.com/news-2",
    source: "vnexpress",
    cities: ["danang"],
    category: "property",
    isBreaking: false,
    isBotGenerated: true,
    publishedAt: "2026-04-08T15:10:00+09:00",
  },
  {
    titleKo: "하노이 북부 산업단지 채용비가 상승하면서 외주 수요가 확대되고 있습니다.",
    summaryKo:
      "제조업 진출 기업은 직접 채용보다 회계·노무와 연결된 아웃소싱 비용을 함께 비교하는 편이 유리합니다.",
    originalUrl: "https://example.com/news-3",
    source: "tuoitre",
    cities: ["hanoi"],
    category: "labor",
    isBreaking: false,
    isBotGenerated: true,
    publishedAt: "2026-04-08T10:00:00+09:00",
  },
];

function stripHtml(input: string) {
  return input
    .replace(/<!\[CDATA\[([\s\S]*?)\]\]>/g, "$1")
    .replace(/<[^>]+>/g, " ")
    .replace(/&amp;/g, "&")
    .replace(/&quot;/g, '"')
    .replace(/&#39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    .replace(/\s+/g, " ")
    .trim();
}

function extractTagValue(block: string, tagName: string) {
  const match = block.match(new RegExp(`<${tagName}>([\\s\\S]*?)<\\/${tagName}>`, "i"));
  return match?.[1]?.trim() ?? "";
}

function classifyCategory(text: string): ParsedNewsItem["category"] {
  const normalized = text.toLowerCase();

  if (
    normalized.includes("policy") ||
    normalized.includes("license") ||
    normalized.includes("permit") ||
    normalized.includes("regulation") ||
    normalized.includes("인허가") ||
    normalized.includes("정책")
  ) {
    return "policy";
  }

  if (
    normalized.includes("property") ||
    normalized.includes("real estate") ||
    normalized.includes("condo") ||
    normalized.includes("rent") ||
    normalized.includes("부동산")
  ) {
    return "property";
  }

  if (
    normalized.includes("labor") ||
    normalized.includes("salary") ||
    normalized.includes("hiring") ||
    normalized.includes("employment") ||
    normalized.includes("채용") ||
    normalized.includes("노동")
  ) {
    return "labor";
  }

  return "business";
}

function inferCities(text: string) {
  const normalized = text.toLowerCase();
  const cities: string[] = [];

  if (normalized.includes("ho chi minh") || normalized.includes("hochiminh") || normalized.includes("호치민")) {
    cities.push("hochiminh");
  }
  if (normalized.includes("hanoi") || normalized.includes("하노이")) {
    cities.push("hanoi");
  }
  if (normalized.includes("danang") || normalized.includes("da nang") || normalized.includes("다낭")) {
    cities.push("danang");
  }
  if (normalized.includes("nha trang") || normalized.includes("nhatrang") || normalized.includes("나트랑")) {
    cities.push("nhatrang");
  }
  if (normalized.includes("phu quoc") || normalized.includes("phuquoc") || normalized.includes("푸꾸옥")) {
    cities.push("phuquoc");
  }

  return cities.length > 0 ? cities : ["hochiminh"];
}

function parseRssItems(xml: string, source: FeedSource["name"]) {
  const itemBlocks = Array.from(xml.matchAll(/<item>([\s\S]*?)<\/item>/gi)).map(
    (match) => match[1],
  );

  return itemBlocks.slice(0, 5).map((block, index) => {
    const rawTitle = stripHtml(extractTagValue(block, "title"));
    const rawLink = stripHtml(extractTagValue(block, "link"));
    const rawDescription = stripHtml(extractTagValue(block, "description"));
    const rawDate = stripHtml(extractTagValue(block, "pubDate"));
    const combinedText = `${rawTitle} ${rawDescription}`;

    return {
      titleKo: rawTitle,
      summaryKo: rawDescription.slice(0, 180),
      originalUrl: rawLink || `https://kbizlink.com/generated/${source}/${index}`,
      source,
      cities: inferCities(combinedText),
      category: classifyCategory(combinedText),
      isBreaking: /urgent|breaking|속보|긴급/i.test(combinedText),
      isBotGenerated: true,
      publishedAt: rawDate ? new Date(rawDate).toISOString() : new Date().toISOString(),
    } satisfies ParsedNewsItem;
  });
}

async function collectFeedItems() {
  const urls = (process.env.NEWS_FEED_URLS ?? "")
    .split(",")
    .map((item) => item.trim())
    .filter(Boolean);

  if (urls.length === 0 || hasFlag("--sample")) {
    return sampleNews;
  }

  const sources: FeedSource[] = urls.map((url, index) => ({
    url,
    name: index === 0 ? "vnexpress" : index === 1 ? "tuoitre" : "kotra",
  }));

  const results = await Promise.allSettled(
    sources.map(async (source) => {
      const response = await fetch(source.url, {
        headers: {
          "user-agent": "KBizLinkBot/1.0",
        },
      });

      if (!response.ok) {
        throw new Error(`Failed to fetch ${source.url}: ${response.status}`);
      }

      const xml = await response.text();
      return parseRssItems(xml, source.name);
    }),
  );

  const items = results.flatMap((result) =>
    result.status === "fulfilled" ? result.value : [],
  );

  return items.length > 0 ? items : sampleNews;
}

async function upsertNewsItems(items: ParsedNewsItem[]) {
  const sql = await createSqlClient();

  try {
    let inserted = 0;

    for (const item of items) {
      const existing =
        await sql<{ id: string }[]>`select id from news where original_url = ${item.originalUrl} limit 1`;

      if (existing.length > 0) {
        continue;
      }

      await sql`
        insert into news (
          title_ko,
          summary_ko,
          original_url,
          source,
          cities,
          category,
          is_breaking,
          is_bot_generated,
          published_at
        ) values (
          ${item.titleKo},
          ${item.summaryKo},
          ${item.originalUrl},
          ${item.source},
          ${item.cities},
          ${item.category},
          ${item.isBreaking},
          ${item.isBotGenerated},
          ${item.publishedAt}
        )
      `;

      inserted += 1;
    }

    return inserted;
  } finally {
    await sql.end();
  }
}

async function main() {
  const items = await collectFeedItems();

  if (hasFlag("--dry-run")) {
    console.log(JSON.stringify(items, null, 2));
    return;
  }

  const inserted = await upsertNewsItems(items);
  console.log(`News crawler processed ${items.length} items, inserted ${inserted}.`);
}

main().catch((error) => {
  console.error("News crawler failed.", error);
  process.exitCode = 1;
});
