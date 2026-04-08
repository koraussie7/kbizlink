"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import {
  updateBusinessSubmissionStatus,
  type BusinessSubmissionStatus,
} from "@/lib/db/queries/business-submissions";

const statusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["new", "reviewing", "approved", "rejected"]),
});

export async function changeSubmissionStatus(formData: FormData) {
  const parsed = statusSchema.safeParse({
    id: formData.get("id"),
    status: formData.get("status"),
  });

  if (!parsed.success) {
    throw new Error("Invalid submission status payload.");
  }

  const { id, status } = parsed.data as {
    id: string;
    status: BusinessSubmissionStatus;
  };

  await updateBusinessSubmissionStatus(id, status);
  revalidatePath("/admin/submissions");
}
