import { desc, eq } from "drizzle-orm";

import { fallbackQuestions } from "@/lib/data/questions";
import { getDb, hasDatabaseUrl } from "@/lib/db/client";
import { answersTable, questionsTable } from "@/lib/db/schema";
import type { CitySlug } from "@/lib/constants/cities";
import type { QuestionStatus, QuestionSummary } from "@/types/qa";

export interface CreateQuestionInput {
  title: string;
  content: string;
  category: QuestionSummary["category"];
  cities: CitySlug[];
}

function mapQuestionRow(
  row: typeof questionsTable.$inferSelect,
  answerCount: number,
  latestAnswer?: string,
): QuestionSummary {
  return {
    id: row.id,
    title: row.title,
    content: row.content ?? "",
    category: row.category as QuestionSummary["category"],
    cities: (row.cities as CitySlug[] | null) ?? [],
    status: (row.status as QuestionStatus) ?? "open",
    viewCount: row.viewCount ?? 0,
    answerCount,
    latestAnswer,
    createdAt: row.createdAt ?? null,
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

    const answerCountMap = new Map<string, number>();
    const latestAnswerMap = new Map<string, string>();

    for (const answer of answerRows) {
      if (!answer.questionId) {
        continue;
      }

      answerCountMap.set(
        answer.questionId,
        (answerCountMap.get(answer.questionId) ?? 0) + 1,
      );

      if (!latestAnswerMap.has(answer.questionId)) {
        latestAnswerMap.set(answer.questionId, answer.content);
      }
    }

    return questionRows.map((row) =>
      mapQuestionRow(
        row,
        answerCountMap.get(row.id) ?? 0,
        latestAnswerMap.get(row.id),
      ),
    );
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
