import type { Metadata } from "next";

import { CityCompareGrid } from "@/components/home/CityCompareGrid";
import { Hero } from "@/components/home/Hero";
import { LatestNews } from "@/components/home/LatestNews";
import { NewsletterCTA } from "@/components/home/NewsletterCTA";
import { SimulatorCards } from "@/components/home/SimulatorCards";
import { CityFilterTabs } from "@/components/layout/CityFilterTabs";
import { absoluteUrl } from "@/lib/seo";

export const metadata: Metadata = {
  title: "베트남 비즈니스 의사결정 플랫폼",
  description:
    "법인설립, 부동산, 비자, 은퇴 이주를 도시별 데이터와 시뮬레이터로 비교하는 KBizLink 홈",
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    title: "KBizLink | 베트남 비즈니스 의사결정 플랫폼",
    description:
      "법인설립, 부동산, 비자, 은퇴 이주를 도시별 데이터와 시뮬레이터로 비교하는 KBizLink 홈",
    url: absoluteUrl("/"),
  },
};

export default function HomePage() {
  return (
    <>
      <Hero />
      <CityFilterTabs />
      <CityCompareGrid />
      <SimulatorCards />
      <LatestNews />
      <NewsletterCTA />
    </>
  );
}
