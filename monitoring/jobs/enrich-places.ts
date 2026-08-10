import postgres from "postgres";

// =============================================
// AI enrichment: turn raw OSM places into AEO-ready structured records.
// Principle: AI guesses are stored in `provenance.ai_guess` and logged in
// place_changes (change_type='ai_guess'); `data_status` only advances to
// 'ai_enriched' after a guess, never to 'verified' (that's human/Google).
// Requires LLM_API_KEY. Without it, runs a deterministic rule-based pass.
// =============================================

const DATABASE_URL = process.env.DATABASE_URL ?? "postgresql://codex:CodexPg2026Safe!@127.0.0.1:5433/codexdb";
const sql = postgres(DATABASE_URL);
const LLM_API_KEY = process.env.LLM_API_KEY?.trim();

const CATEGORY_KO: Record<string, string> = {
  restaurant: "식당",
  cafe: "카페",
  hotel: "호텔",
  bar: "바/주점",
  hospital: "병원",
  pharmacy: "약국",
  bank: "은행",
  shop: "상점",
  craft: "공방",
  other: "기타",
};

// Korean-friendly alias extraction from OSM name tags
function extractAliases(tags: Record<string, unknown>): string[] {
  const aliases: string[] = [];
  for (const k of ["name:en", "name:vi", "name:ko", "name:ja", "alt_name", "brand:ko"]) {
    const v = tags[k];
    if (typeof v === "string" && v.trim() && !aliases.includes(v)) aliases.push(v);
  }
  return aliases;
}

// Rule-based price hint from OSM tags (diet:true / cuisine etc. — best effort)
function guessPriceLevel(tags: Record<string, unknown>): number | null {
  return null; // OSM rarely has reliable price data; leave to Google/LLM
}

export async function enrichRawPlaces(batchSize = 200): Promise<{ enriched: number; rule_only: number; ai_used: boolean }> {
  const rows = await sql`
    SELECT place_id, name, name_ko, category, subcategory, country, city, address,
           latitude, longitude, phone, website, opening_hours, provenance, external_ids
    FROM places
    WHERE data_status = 'raw'
    ORDER BY updated_at DESC
    LIMIT ${batchSize}
  `;

  let enriched = 0;
  let ruleOnly = 0;

  for (const row of rows) {
    const prov = row.provenance ?? {};
    const osmTags = prov.osm?.tags ?? {};
    const aliases = extractAliases(osmTags);
    const priceLevel = guessPriceLevel(osmTags);

    // LLM path (optional)
    let aiGuess: unknown = null;
    let aiUsed = false;
    if (LLM_API_KEY) {
      try {
        aiGuess = await callLLM({
          name: row.name,
          aliases,
          category: row.category,
          subcategory: row.subcategory,
          address: row.address,
        });
        aiUsed = true;
      } catch (e) {
        console.warn(`LLM enrichment failed for ${row.place_id}: ${e}`);
      }
    }

    // merge: aliases from OSM + optional LLM aliases
    const mergedAliases = aliases;
    if (aiGuess && Array.isArray(aiGuess.aliases)) {
      for (const a of aiGuess.aliases) {
        if (typeof a === "string" && !mergedAliases.includes(a)) mergedAliases.push(a);
      }
    }

    const newProvenance = {
      ...prov,
      ai_guess: aiGuess ?? undefined,
      aliases: mergedAliases,
    };

    const changes: Array<{ field: string; before: unknown; after: unknown }> = [];
    if (mergedAliases.length > 0) {
      const before = row.external_ids ?? {};
      changes.push({
        field: "aliases",
        before: (row.name_ko ? [row.name_ko] : []).length ? undefined : undefined,
        after: mergedAliases,
      });
      void before;
    }

    await sql`
      UPDATE places SET
        aliases = ${JSON.stringify(mergedAliases)},
        provenance = ${JSON.stringify(newProvenance)},
        data_status = ${aiUsed ? "ai_enriched" : "normalized"},
        updated_at = now()
      WHERE place_id = ${row.place_id}
    `;

    if (changes.length > 0) {
      await sql`
        INSERT INTO place_changes (place_id, change_type, field, after, actor)
        VALUES (${row.place_id}, ${aiUsed ? "ai_guess" : "rule_normalize"}, ${changes[0].field}, ${JSON.stringify(changes[0].after)}, ${aiUsed ? "llm" : "rule"})
      `;
    }

    if (aiUsed) enriched++;
    else ruleOnly++;
  }

  return { enriched, rule_only: ruleOnly, ai_used: !!LLM_API_KEY };
}

async function callLLM(input: {
  name: string;
  aliases: string[];
  category: string;
  subcategory: string | null;
  address: string | null;
}): Promise<{ aliases?: string[]; description?: string } | null> {
  // Generic OpenAI-compatible chat endpoint (override via LLM_BASE_URL)
  const base = process.env.LLM_BASE_URL ?? "https://api.openai.com/v1";
  const model = process.env.LLM_MODEL ?? "gpt-4o-mini";
  const resp = await fetch(`${base}/chat/completions`, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${LLM_API_KEY}`,
    },
    body: JSON.stringify({
      model,
      temperature: 0.2,
      response_format: { type: "json_object" },
      messages: [
        {
          role: "system",
          content:
            "You are a place-data normalizer. Given a place record, return JSON with " +
            "aliases (string[], alternate names incl. Korean), description (string, 1-2 sentences). " +
            "Only return information you are confident about; never invent phone/address/hours.",
        },
        { role: "user", content: JSON.stringify(input) },
      ],
    }),
  });
  if (!resp.ok) throw new Error(`LLM HTTP ${resp.status}`);
  const data = await resp.json();
  const content = data?.choices?.[0]?.message?.content;
  return content ? JSON.parse(content) : null;
}

export async function close(): Promise<void> {
  await sql.end();
}

if (import.meta.url === `file://${process.argv[1]}`) {
  enrichRawPlaces()
    .then(async (r) => {
      console.log(`enriched=${r.enriched} rule_only=${r.rule_only} ai_used=${r.ai_used}`);
      await close();
    })
    .catch(async (e) => {
      console.error("Failed:", e);
      await close();
      process.exit(1);
    });
}
