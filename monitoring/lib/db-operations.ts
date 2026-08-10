import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";

export interface ChangeLogEntry {
  timestamp: string;
  entity_id: string;
  change_type: string;
  field?: string;
  before?: unknown;
  after?: unknown;
  critical?: boolean;
  applied?: boolean;
}

const LOG_FILE = path.join(import.meta.dirname, "..", "logs", "change-history.json");

export async function appendChangeHistory(entries: ChangeLogEntry[]): Promise<void> {
  await mkdir(path.dirname(LOG_FILE), { recursive: true });
  let history: ChangeLogEntry[] = [];
  try {
    const existing = await readFile(LOG_FILE, "utf-8");
    history = JSON.parse(existing);
    if (!Array.isArray(history)) history = [];
  } catch {
    // first run, start empty
  }
  history.push(...entries);
  await writeFile(LOG_FILE, JSON.stringify(history, null, 2));
}

export async function getChangeHistory(): Promise<ChangeLogEntry[]> {
  try {
    return JSON.parse(await readFile(LOG_FILE, "utf-8"));
  } catch {
    return [];
  }
}
