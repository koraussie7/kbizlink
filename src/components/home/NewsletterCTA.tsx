import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

export function NewsletterCTA() {
  return (
    <section className="bg-[linear-gradient(135deg,#0052CC_0%,#0F4FA8_100%)]">
      <div className="section-shell py-9">
        <div className="grid gap-6 rounded-[8px] border border-white/12 bg-white/[0.06] p-6 lg:grid-cols-[minmax(0,1fr)_420px] lg:items-center">
          <div className="text-white">
            <p className="font-data text-[11px] font-bold tracking-[0.2px] text-white/72">
              주간 브리핑
            </p>
            <h2 className="mt-3 max-w-[620px] text-white">
              매주 월요일 08:00 KST 기준 핵심 지표만 보내드립니다.
            </h2>
            <div className="mt-4 grid gap-5 xl:grid-cols-[1fr_auto] xl:items-end">
              <p className="max-w-[520px] text-[13px] leading-6 text-white/80">
                환율, 정책, 도시별 투자 흐름만 압축해서 정리합니다. 광고성 문구 없이 주요
                변화만 요약합니다.
              </p>
              <div className="grid grid-cols-3 gap-4 border-t border-white/14 pt-4 text-left xl:min-w-[300px] xl:border-t-0 xl:pt-0">
                <div>
                  <p className="text-[10px] text-white/56">발송 주기</p>
                  <p className="font-data mt-1 text-[16px] font-extrabold text-white">
                    Weekly
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-white/56">도시 범위</p>
                  <p className="font-data mt-1 text-[16px] font-extrabold text-white">
                    5 Cities
                  </p>
                </div>
                <div>
                  <p className="text-[10px] text-white/56">구성 항목</p>
                  <p className="font-data mt-1 text-[16px] font-extrabold text-white">
                    3 Blocks
                  </p>
                </div>
              </div>
            </div>
          </div>

          <form className="grid gap-3 rounded-[8px] border border-white/12 bg-white/[0.08] p-4 sm:grid-cols-[1fr_auto]">
            <Input
              type="email"
              placeholder="이메일 주소"
              aria-label="이메일 주소"
              className="h-11 border-white/10 bg-white text-[var(--color-ink)]"
            />
            <Button type="submit" variant="cta" className="h-11 px-5">
              구독하기
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}
