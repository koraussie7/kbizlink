import type { CitySlug } from "@/lib/constants/cities";

export type QuestionCategory =
  | "법인설립"
  | "부동산"
  | "비자"
  | "세무"
  | "생활";

export type QuestionStatus = "open" | "ai_answered" | "expert_verified";

export interface AnswerSummary {
  id: string;
  content: string;
  isAi: boolean;
  isExpert: boolean;
  upvotes: number;
  createdAt: Date | null;
}

export interface QuestionSummary {
  id: string;
  title: string;
  content: string;
  category: QuestionCategory;
  cities: CitySlug[];
  status: QuestionStatus;
  viewCount: number;
  answerCount: number;
  latestAnswer?: string;
  createdAt: Date | null;
  answers: AnswerSummary[];
}
