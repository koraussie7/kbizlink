import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterCTA() {
  return (
    <section className="bg-[linear-gradient(135deg,#0052CC_0%,#004999_100%)]">
      <div className="section-shell py-16">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
          <div className="text-white">
            <h2 className="text-[28px] font-bold text-white">
              매주 필요한 뉴스만 보내드립니다.
            </h2>
            <p className="mt-3 text-[16px] text-white/80">
              도시별 핵심 뉴스와 지표를 주간 브리핑으로 정리합니다.
            </p>
          </div>

          <form className="flex flex-col gap-3 sm:flex-row">
            <Input
              type="email"
              placeholder="이메일 주소"
              aria-label="이메일 주소"
              className="h-12 w-full border-white/10 bg-white text-[var(--color-ink)] sm:w-[320px]"
            />
            <Button type="submit" variant="cta" className="h-12 px-6">
              구독하기
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
