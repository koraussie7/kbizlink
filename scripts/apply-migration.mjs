import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import postgres from "postgres";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const migrationPath = path.join(rootDir, "db", "migrations", "0001_initial.sql");
const envPath = path.join(rootDir, ".env.local");

let databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  const envText = await readFile(envPath, "utf8");
  const match = envText.match(/^DATABASE_URL=(.+)$/m);
  databaseUrl = match?.[1];
}

if (!databaseUrl) {
  throw new Error("DATABASE_URL is not configured.");
}

const sqlText = await readFile(migrationPath, "utf8");
const sql = postgres(databaseUrl, {
  max: 1,
  prepare: false,
});

try {
  await sql.unsafe(sqlText);
  console.log("Migration applied successfully.");
} finally {
  await sql.end();
}
