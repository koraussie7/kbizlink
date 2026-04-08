import type { BusinessCategory } from "@/types/directory";

export interface CategoryItem {
  slug: BusinessCategory;
  label: BusinessCategory;
  description: string;
}

export const businessCategories: CategoryItem[] = [
  { slug: "법무", label: "법무", description: "법인 설립, 계약, 인허가" },
  { slug: "회계", label: "회계", description: "세무, 회계감사, 급여" },
  { slug: "부동산", label: "부동산", description: "매입, 임대, 자산관리" },
  { slug: "물류", label: "물류", description: "통관, 창고, 배송" },
  { slug: "통번역", label: "통번역", description: "계약, 회의, 현장 지원" },
  { slug: "IT", label: "IT", description: "개발, 인프라, SaaS 도입" },
  { slug: "F&B", label: "F&B", description: "외식 운영, 공급망" },
  { slug: "의료", label: "의료", description: "검진, 보험, 장기 체류" },
];
