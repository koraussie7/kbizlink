"use server";

import { redirect } from "next/navigation";
import { z } from "zod";

import type { CitySlug } from "@/lib/constants/cities";
import { createAnswer, createQuestion } from "@/lib/db/queries/questions";

const questionSchema = z.object({
  title: z.string().trim().min(8, "질문 제목은 8자 이상 입력해 주세요."),
  content: z.string().trim().min(20, "질문 내용은 20자 이상 입력해 주세요."),
  category: z.enum(["법인설립", "부동산", "비자", "세무", "생활"]),
  cities: z
    .array(z.enum(["hochiminh", "hanoi", "danang", "nhatrang", "phuquoc"]))
    .min(1, "최소 1개 도시를 선택해 주세요."),
});

const answerSchema = z.object({
  questionId: z.string().trim().min(1, "질문 ID가 필요합니다."),
  content: z.string().trim().min(12, "답변 내용은 12자 이상 입력해 주세요."),
  authorType: z.enum(["ai", "expert"]),
});

export interface AskFormState {
  success: boolean;
  message: string;
}

export async function submitQuestion(
  _prevState: AskFormState,
  formData: FormData,
): Promise<AskFormState> {
  const parsed = questionSchema.safeParse({
    title: formData.get("title"),
    content: formData.get("content"),
    category: formData.get("category"),
    cities: formData.getAll("cities"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "입력값을 다시 확인해 주세요.",
    };
  }

  try {
    await createQuestion({
      ...parsed.data,
      cities: parsed.data.cities as CitySlug[],
    });
  } catch (error) {
    console.error("Failed to create question", error);
    return {
      success: false,
      message: "질문 등록에 실패했습니다. 잠시 후 다시 시도해 주세요.",
    };
  }

  redirect("/ask?submitted=1");
}

export async function submitAnswer(
  _prevState: AskFormState,
  formData: FormData,
): Promise<AskFormState> {
  const parsed = answerSchema.safeParse({
    questionId: formData.get("questionId"),
    content: formData.get("content"),
    authorType: formData.get("authorType"),
  });

  if (!parsed.success) {
    return {
      success: false,
      message: parsed.error.issues[0]?.message ?? "답변 입력값을 다시 확인해 주세요.",
    };
  }

  try {
    await createAnswer(parsed.data);
  } catch (error) {
    console.error("Failed to create answer", error);
    return {
      success: false,
      message: "답변 저장에 실패했습니다. 잠시 후 다시 시도해 주세요.",
    };
  }

  redirect(`/ask?answered=1#question-${parsed.data.questionId}`);
}
