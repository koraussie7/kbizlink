"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";

import { updateQuestionStatus } from "@/lib/db/queries/questions";
import type { QuestionStatus } from "@/types/qa";

const statusSchema = z.object({
  id: z.string().uuid(),
  status: z.enum(["open", "ai_answered", "expert_verified"]),
});

export async function changeQuestionStatus(formData: FormData) {
  const parsed = statusSchema.safeParse({
    id: formData.get("id"),
    status: formData.get("status"),
  });

  if (!parsed.success) {
    throw new Error("Invalid question status payload.");
  }

  const { id, status } = parsed.data as {
    id: string;
    status: QuestionStatus;
  };

  await updateQuestionStatus(id, status);
  revalidatePath("/admin/questions");
  revalidatePath("/ask");
}
