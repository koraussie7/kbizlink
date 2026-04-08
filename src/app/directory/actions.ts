"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import { createBusinessSubmission } from "@/lib/db/queries/business-submissions";

const submissionSchema = z.object({
  companyName: z.string().trim().min(2, "회사명은 2자 이상이어야 합니다."),
  category: z.string().trim().min(1, "카테고리를 선택해 주세요."),
  cities: z.array(z.string().trim().min(1)).min(1, "최소 1개 도시를 선택해 주세요."),
  contactName: z.string().trim().min(2, "담당자명은 2자 이상이어야 합니다."),
  email: z.email("유효한 이메일 주소를 입력해 주세요."),
  phone: z.string().trim().optional(),
  website: z
    .string()
    .trim()
    .optional()
    .refine((value) => !value || value.startsWith("http://") || value.startsWith("https://"), {
      message: "웹사이트는 http:// 또는 https:// 로 시작해야 합니다.",
    }),
  message: z.string().trim().max(1000, "메시지는 1000자 이하로 입력해 주세요.").optional(),
});

export interface SubmissionFormState {
  success: boolean;
  message: string;
}

export async function submitBusinessRegistration(
  _prevState: SubmissionFormState,
  formData: FormData,
): Promise<SubmissionFormState> {
  const parsed = submissionSchema.safeParse({
    companyName: formData.get("companyName"),
    category: formData.get("category"),
    cities: formData.getAll("cities"),
    contactName: formData.get("contactName"),
    email: formData.get("email"),
    phone: formData.get("phone") || undefined,
    website: formData.get("website") || undefined,
    message: formData.get("message") || undefined,
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "입력값을 다시 확인해 주세요.",
    };
  }

  try {
    await createBusinessSubmission(parsed.data);
  } catch (error) {
    console.error("Failed to create business submission", error);
    return {
      success: false,
      message: "등록 요청 저장에 실패했습니다. 잠시 후 다시 시도해 주세요.",
    };
  }

  redirect("/directory?submitted=1");
}
