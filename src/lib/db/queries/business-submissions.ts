import { desc, eq } from "drizzle-orm";

import { getDb, hasDatabaseUrl } from "@/lib/db/client";
import { businessSubmissionsTable } from "@/lib/db/schema";

export type BusinessSubmissionStatus =
  | "new"
  | "reviewing"
  | "approved"
  | "rejected";

export interface CreateBusinessSubmissionInput {
  companyName: string;
  category: string;
  cities: string[];
  contactName: string;
  email: string;
  phone?: string;
  website?: string;
  message?: string;
}

export interface BusinessSubmissionItem {
  id: string;
  companyName: string;
  category: string;
  cities: string[];
  contactName: string;
  email: string;
  phone?: string;
  website?: string;
  message?: string;
  status: BusinessSubmissionStatus;
  createdAt: Date | null;
}

function mapSubmissionRow(
  row: typeof businessSubmissionsTable.$inferSelect,
): BusinessSubmissionItem {
  return {
    id: row.id,
    companyName: row.companyName,
    category: row.category,
    cities: row.cities,
    contactName: row.contactName,
    email: row.email,
    phone: row.phone ?? undefined,
    website: row.website ?? undefined,
    message: row.message ?? undefined,
    status: (row.status as BusinessSubmissionStatus) ?? "new",
    createdAt: row.createdAt ?? null,
  };
}

export async function createBusinessSubmission(
  input: CreateBusinessSubmissionInput,
) {
  const db = getDb();

  await db.insert(businessSubmissionsTable).values({
    companyName: input.companyName,
    category: input.category,
    cities: input.cities,
    contactName: input.contactName,
    email: input.email,
    phone: input.phone,
    website: input.website,
    message: input.message,
  });
}

export async function getBusinessSubmissions(): Promise<BusinessSubmissionItem[]> {
  if (!hasDatabaseUrl()) {
    return [];
  }

  try {
    const db = getDb();
    const rows = await db
      .select()
      .from(businessSubmissionsTable)
      .orderBy(desc(businessSubmissionsTable.createdAt));

    return rows.map(mapSubmissionRow);
  } catch (error) {
    console.error("Failed to load business submissions.", error);
    return [];
  }
}

export async function updateBusinessSubmissionStatus(
  id: string,
  status: BusinessSubmissionStatus,
) {
  const db = getDb();

  await db
    .update(businessSubmissionsTable)
    .set({ status })
    .where(eq(businessSubmissionsTable.id, id));
}
