import { createSqlClient, hasFlag } from "../shared/db";

interface IndicatorUpdate {
  name: "usd_vnd" | "krw_vnd";
  value: number;
}

const fallbackRates: IndicatorUpdate[] = [
  { name: "usd_vnd", value: 25420 },
  { name: "krw_vnd", value: 18.2 },
];

async function fetchRate(url: string, targetCode: string) {
  const response = await fetch(url, {
    headers: {
      "user-agent": "KBizLinkBot/1.0",
    },
  });

  if (!response.ok) {
    throw new Error(`Failed to fetch ${url}: ${response.status}`);
  }

  const payload = (await response.json()) as {
    rates?: Record<string, number>;
  };

  const value = payload.rates?.[targetCode];

  if (typeof value !== "number") {
    throw new Error(`Rate for ${targetCode} was not found in ${url}.`);
  }

  return value;
}

async function collectRates() {
  const usdUrl =
    process.env.EXCHANGE_RATE_USD_URL ??
    "https://api.frankfurter.app/latest?from=USD&to=VND";
  const krwUrl =
    process.env.EXCHANGE_RATE_KRW_URL ??
    "https://api.frankfurter.app/latest?from=KRW&to=VND";

  if (hasFlag("--sample") || hasFlag("--dry-run")) {
    return fallbackRates;
  }

  try {
    const [usdVnd, krwVnd] = await Promise.all([
      fetchRate(usdUrl, "VND"),
      fetchRate(krwUrl, "VND"),
    ]);

    return [
      { name: "usd_vnd", value: usdVnd },
      { name: "krw_vnd", value: krwVnd },
    ] satisfies IndicatorUpdate[];
  } catch (error) {
    console.error("Falling back to sample exchange rates.", error);
    return fallbackRates;
  }
}

async function upsertRates(items: IndicatorUpdate[]) {
  const sql = await createSqlClient();

  try {
    for (const item of items) {
      const previous =
        await sql<{ value: string | null }[]>`select value from indicators where name = ${item.name} limit 1`;
      const previousValue = previous[0]?.value ? Number(previous[0].value) : null;
      const changePct =
        previousValue && previousValue !== 0
          ? ((item.value - previousValue) / previousValue) * 100
          : 0;

      await sql`
        insert into indicators (name, value, change_pct, updated_at)
        values (${item.name}, ${item.value}, ${changePct}, now())
        on conflict (name)
        do update set
          value = excluded.value,
          change_pct = excluded.change_pct,
          updated_at = excluded.updated_at
      `;
    }
  } finally {
    await sql.end();
  }
}

async function main() {
  const items = await collectRates();

  if (hasFlag("--dry-run")) {
    console.log(JSON.stringify(items, null, 2));
    return;
  }

  await upsertRates(items);
  console.log(`Exchange updater processed ${items.length} indicators.`);
}

main().catch((error) => {
  console.error("Exchange updater failed.", error);
  process.exitCode = 1;
});
