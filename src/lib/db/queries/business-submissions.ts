import { getDb } from "@/lib/db/client";
import { businessSubmissionsTable } from "@/lib/db/schema";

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
