import type { Metadata } from "next";

import "./globals.css";

import { Footer } from "@/components/layout/Footer";
import { GlobalNav } from "@/components/layout/GlobalNav";

export const metadata: Metadata = {
  metadataBase: new URL("https://kbizlink.com"),
  title: {
    default: "KBizLink - 베트남 비즈니스 의사결정 플랫폼",
    template: "%s - KBizLink",
  },
  description:
    "법인설립, 부동산, 비자, 은퇴 준비를 데이터 기준으로 비교하는 베트남 비즈니스 인텔리전스 플랫폼",
};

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
