import { desc, eq } from "drizzle-orm";

import { fallbackQuestions } from "@/lib/data/questions";
import type { CitySlug } from "@/lib/constants/cities";
import { getDb, hasDatabaseUrl } from "@/lib/db/client";
import { answersTable, questionsTable } from "@/lib/db/schema";
import type { AnswerSummary, QuestionStatus, QuestionSummary } from "@/types/qa";

export interface CreateQuestionInput {
  title: string;
  content: string;
  category: QuestionSummary["category"];
  cities: CitySlug[];
}

export interface CreateAnswerInput {
  questionId: string;
  content: string;
  authorType: "ai" | "expert";
}

function mapAnswerRow(row: typeof answersTable.$inferSelect): AnswerSummary {
  return {
    id: row.id,
    content: row.content,
    isAi: Boolean(row.isAi),
    isExpert: Boolean(row.isExpert),
    upvotes: row.upvotes ?? 0,
    createdAt: row.createdAt ?? null,
  };
}

function mapQuestionRow(
  row: typeof questionsTable.$inferSelect,
  answers: AnswerSummary[],
): QuestionSummary {
  return {
    id: row.id,
    title: row.title,
    content: row.content ?? "",
    category: row.category as QuestionSummary["category"],
    cities: (row.cities as CitySlug[] | null) ?? [],
    status: (row.status as QuestionStatus) ?? "open",
    viewCount: row.viewCount ?? 0,
    answerCount: answers.length,
    latestAnswer: answers[0]?.content,
    createdAt: row.createdAt ?? null,
    answers,
  };
}

export async function getQuestions(): Promise<QuestionSummary[]> {
  if (!hasDatabaseUrl()) {
    return fallbackQuestions;
  }

  try {
    const db = getDb();
    const [questionRows, answerRows] = await Promise.all([
      db.select().from(questionsTable).orderBy(desc(questionsTable.createdAt)),
      db.select().from(answersTable).orderBy(desc(answersTable.createdAt)),
    ]);

    if (questionRows.length === 0) {
      return fallbackQuestions;
    }

    const answerMap = new Map<string, AnswerSummary[]>();

    for (const answer of answerRows) {
      if (!answer.questionId) {
        continue;
      }

      const existing = answerMap.get(answer.questionId) ?? [];
      existing.push(mapAnswerRow(answer));
      answerMap.set(answer.questionId, existing);
    }

    return questionRows.map((row) => mapQuestionRow(row, answerMap.get(row.id) ?? []));
  } catch (error) {
    console.error("Failed to load questions.", error);
    return fallbackQuestions;
  }
}

export async function createQuestion(input: CreateQuestionInput) {
  const db = getDb();

  await db.insert(questionsTable).values({
    title: input.title,
    content: input.content,
    category: input.category,
    cities: input.cities,
  });
}

export async function createAnswer(input: CreateAnswerInput) {
  const db = getDb();
  const nextStatus: QuestionStatus =
    input.authorType === "expert" ? "expert_verified" : "ai_answered";

  await db.insert(answersTable).values({
    questionId: input.questionId,
    content: input.content,
    isAi: input.authorType === "ai",
    isExpert: input.authorType === "expert",
  });

  await db
    .update(questionsTable)
    .set({ status: nextStatus })
    .where(eq(questionsTable.id, input.questionId));
}

export async function updateQuestionStatus(
  questionId: string,
  status: QuestionStatus,
) {
  const db = getDb();

  await db
    .update(questionsTable)
    .set({ status })
    .where(eq(questionsTable.id, questionId));
}
