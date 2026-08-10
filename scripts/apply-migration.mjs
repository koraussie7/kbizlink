import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

import postgres from "postgres";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const rootDir = path.resolve(__dirname, "..");
const migrationsDir = path.join(rootDir, "db", "migrations");
const envPath = path.join(rootDir, ".env.local");

let databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  for (const envFile of [".env.local", ".env"]) {
    try {
      const envText = await readFile(path.join(rootDir, envFile), "utf8");
      const match = envText.match(/^DATABASE_URL=(.+)$/m);
      if (match?.[1]) {
        databaseUrl = match[1];
        break;
      }
    } catch {
      // ignore missing file
    }
  }
}

if (!databaseUrl) {
  throw new Error("DATABASE_URL is not configured.");
}

const sql = postgres(databaseUrl, {
  max: 1,
  prepare: false,
});

try {
  const migrationFiles = (await readdir(migrationsDir))
    .filter((file) => file.endsWith(".sql"))
    .sort();

  for (const file of migrationFiles) {
    const sqlText = await readFile(path.join(migrationsDir, file), "utf8");
    await sql.unsafe(sqlText);
    console.log(`Applied ${file}`);
  }

  console.log("All migrations applied successfully.");
} finally {
  await sql.end();
}
