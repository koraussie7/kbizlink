import type { Metadata } from "next";

import "./globals.css";

import { Footer } from "@/components/layout/Footer";
import { GlobalNav } from "@/components/layout/GlobalNav";
import { absoluteUrl, buildOrganizationJsonLd, buildWebsiteJsonLd } from "@/lib/seo";

export const metadata: Metadata = {
  metadataBase: new URL("https://kbizlink.com"),
  title: {
    default: "KBizLink | 베트남 비즈니스 의사결정 플랫폼",
    template: "%s | KBizLink",
  },
  description:
    "법인설립, 부동산, 비자, 은퇴 이주를 데이터 기반으로 비교하는 베트남 비즈니스 인텔리전스 플랫폼",
  keywords: [
    "베트남 법인설립",
    "베트남 부동산",
    "베트남 비자",
    "베트남 은퇴 이주",
    "베트남 한국 업체 디렉토리",
    "KBizLink",
  ],
  alternates: {
    canonical: absoluteUrl("/"),
  },
  openGraph: {
    type: "website",
    locale: "ko_KR",
    url: absoluteUrl("/"),
    siteName: "KBizLink",
    title: "KBizLink | 베트남 비즈니스 의사결정 플랫폼",
    description:
      "법인설립, 부동산, 비자, 은퇴 이주를 데이터 기반으로 비교하는 베트남 비즈니스 인텔리전스 플랫폼",
  },
  twitter: {
    card: "summary_large_image",
    title: "KBizLink | 베트남 비즈니스 의사결정 플랫폼",
    description:
      "법인설립, 부동산, 비자, 은퇴 이주를 데이터 기반으로 비교하는 베트남 비즈니스 인텔리전스 플랫폼",
  },
  category: "business",
};

const websiteJsonLd = buildWebsiteJsonLd();
const organizationJsonLd = buildOrganizationJsonLd();

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap"
        />
        <link
          rel="stylesheet"
          href="https://cdn.jsdelivr.net/gh/orioncactus/pretendard@v1.3.9/dist/web/static/pretendard.min.css"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteJsonLd) }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationJsonLd) }}
        />
      </head>
      <body>
        <div className="min-h-screen bg-[var(--color-bg)] text-[var(--color-ink)]">
          <GlobalNav />
          <main>{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
