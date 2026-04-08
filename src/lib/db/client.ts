import { drizzle } from "drizzle-orm/postgres-js";
import postgres from "postgres";

import * as schema from "@/lib/db/schema";

declare global {
  // eslint-disable-next-line no-var
  var __kbizlink_sql__: ReturnType<typeof postgres> | undefined;
}

export function hasDatabaseUrl() {
  return Boolean(process.env.DATABASE_URL);
}

export function getDb() {
  const databaseUrl = process.env.DATABASE_URL;

  if (!databaseUrl) {
    throw new Error("DATABASE_URL is not configured.");
  }

  const sql =
    global.__kbizlink_sql__ ??
    postgres(databaseUrl, {
      max: 1,
      prepare: false,
    });

  if (!global.__kbizlink_sql__) {
    global.__kbizlink_sql__ = sql;
  }

  return drizzle(sql, { schema });
}
