import { ArrowDownRight, MessageCircle } from 'lucide-react'

export function HeroSection() {
  return (
    <section
      id="top"
      className="border-b border-[#E5E0D8] bg-[#FAF9F6]"
    >
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 md:py-16 lg:px-8 lg:py-24">
        <div className="grid grid-cols-1 items-center gap-9 lg:grid-cols-12 lg:gap-14">
          {/* 左側文案與行動呼籲 */}
          <div className="lg:col-span-7">
            <div className="inline-flex max-w-full items-center gap-2.5 border border-[#E5E0D8] bg-[#F2EFE9] px-3 py-1.5 sm:gap-3 sm:px-3.5">
              <span className="h-1.5 w-1.5 shrink-0 bg-[#3E2C23]" aria-hidden="true" />
              <span className="whitespace-nowrap text-[10px] tracking-[0.12em] text-[#5C5C5C] uppercase sm:text-[11px] sm:tracking-[0.2em]">
                Bespoke Glass &amp; Woodwork Showcase
              </span>
            </div>

            <h1 className="mt-5 text-2xl leading-[1.38] font-medium tracking-wide text-[#1C1C1C] sm:mt-6 sm:text-4xl sm:leading-[1.35] lg:text-[2.65rem] lg:leading-[1.32]">
              為您的珍藏與空間，
              <br className="hidden sm:inline" />
              量身打造大型玻璃木作展示櫃
            </h1>

            <p className="mt-4 text-[13px] leading-relaxed tracking-wide text-[#5C5C5C] sm:mt-5 sm:text-base">
              <span className="whitespace-nowrap">全尺寸客製</span>
              <span className="mx-1 text-[#5C5C5C]/45 sm:mx-1.5" aria-hidden="true">｜</span>
              <span className="whitespace-nowrap">強化玻璃與精選木料</span>
              <span className="hidden text-[#5C5C5C]/45 sm:mx-1.5 sm:inline" aria-hidden="true">｜</span>
              <br className="sm:hidden" />
              <span className="whitespace-nowrap">專人丈量到府安裝</span>
            </p>

            {/* 主要與次要按鈕 */}
            <div className="mt-8 flex flex-col gap-3 sm:mt-9 sm:flex-row sm:items-center sm:gap-3.5">
              <a
                href="#contact"
                className="inline-flex items-center justify-center gap-2.5 border border-[#3E2C23] bg-[#3E2C23] px-7 py-3.5 text-sm tracking-wider text-[#FAF9F6] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>LINE 傳圖免費估價</span>
              </a>

              <a
                href="#portfolio"
                className="inline-flex items-center justify-center gap-2 border border-[#1A1A1A] bg-transparent px-7 py-3.5 text-sm tracking-wider text-[#1C1C1C] transition-colors hover:bg-[#F2EFE9]"
              >
                <span>瀏覽實績作品</span>
                <ArrowDownRight className="h-4 w-4 shrink-0" />
              </a>
            </div>

            {/* 底部細線規格摘要 */}
            <div className="mt-10 grid grid-cols-3 border-t border-[#E5E0D8] pt-5 sm:mt-14 sm:pt-8">
              <div className="pr-2.5 sm:pr-4">
                <p className="text-sm font-medium tracking-wider text-[#1C1C1C] sm:text-lg">
                  100%
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#5C5C5C] sm:text-xs">
                  依現場尺寸客製
                </p>
              </div>

              <div className="border-l border-[#E5E0D8] px-2.5 sm:px-5">
                <p className="text-sm font-medium tracking-wider text-[#1C1C1C] sm:text-lg">
                  8–10mm
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#5C5C5C] sm:text-xs">
                  高承重強化玻璃
                </p>
              </div>

              <div className="border-l border-[#E5E0D8] pl-2.5 sm:pl-5">
                <p className="text-sm font-medium tracking-wider text-[#1C1C1C] sm:text-lg">
                  一條龍
                </p>
                <p className="mt-1 text-[11px] leading-relaxed text-[#5C5C5C] sm:text-xs">
                  丈量製作到府安裝
                </p>
              </div>
            </div>
          </div>

          {/* 右側主視覺大圖（細線展框 ＋ 微暗遮罩） */}
          <div className="lg:col-span-5">
            <div className="border border-[#E5E0D8] bg-[#F2EFE9] p-2.5 sm:p-3.5">
              <div className="relative aspect-[4/5] w-full overflow-hidden border border-[#E5E0D8] bg-[#1A1A1A]">
                <img
                  src="/images/hero.webp"
                  alt="胡桃木紋大型客製化玻璃展示櫃實景成品"
                  className="h-full w-full object-cover"
                />
                {/* 純粹微暗霧面遮罩，確保文字清晰且不使用花俏漸層 */}
                <div
                  className="pointer-events-none absolute inset-0 bg-[#1C1C1C]/20"
                  aria-hidden="true"
                />

                {/* 左上角展間編號標記 */}
                <div className="absolute top-4 left-4 border border-[#FAF9F6]/30 bg-[#1A1A1A]/75 px-3 py-1.5 backdrop-blur-[2px]">
                  <p className="text-[11px] tracking-[0.18em] text-[#FAF9F6]">
                    EXHIBITION PIECE · 01
                  </p>
                </div>

                {/* 底部工藝註解條 */}
                <div className="absolute inset-x-0 bottom-0 border-t border-[#FAF9F6]/20 bg-[#1A1A1A]/75 px-4 py-3.5 backdrop-blur-[2px] sm:px-5">
                  <p className="text-xs tracking-wider text-[#FAF9F6]">
                    實景客製案例｜溫潤胡桃木框 × 強化清玻璃 × 嵌入式暖白燈光
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
