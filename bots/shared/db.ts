import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import postgres from "postgres";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..", "..");
const envPath = path.join(rootDir, ".env.local");

export async function loadDatabaseUrl() {
  if (process.env.DATABASE_URL) {
    return process.env.DATABASE_URL;
  }

  try {
    const envText = await readFile(envPath, "utf8");
    const match = envText.match(/^DATABASE_URL=(.+)$/m);
    return match?.[1];
  } catch {
    return undefined;
  }
}

export async function createSqlClient() {
  const databaseUrl = await loadDatabaseUrl();

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured.");
  }

  return postgres(databaseUrl, {
    max: 1,
    prepare: false,
  });
}

export function hasFlag(flag: string) {
  return process.argv.includes(flag);
}
