import { Minus, Plus } from 'lucide-react'
import { FAQ_ITEMS } from '../data/faq'

export function FaqSection() {
  return (
    <section
      id="faq"
      className="scroll-mt-20 border-b border-[#E5E0D8] bg-[#F2EFE9]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* 左側標題導引 */}
          <div className="lg:col-span-4">
            <p className="text-[11px] tracking-[0.22em] text-[#5C5C5C] uppercase">
              Frequently Asked Questions
            </p>
            <h2 className="mt-2.5 text-2xl font-medium tracking-wide text-[#1C1C1C] sm:text-3xl">
              常見問題
            </h2>
            <p className="mt-4 text-sm leading-relaxed text-[#5C5C5C]">
              整理台灣模型收藏家、居家業主與商業空間在訂製大型玻璃木作展示櫃前最關心的六大實務重點，涵蓋防塵防潮、重型承重、燈光色溫、寵物與抗震安全及配送範圍。
            </p>
          </div>

          {/* 右側 GEO 友善語意化手風琴（原生 details/summary 確保全部答案常駐於初始 DOM） */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#E5E0D8] border border-[#E5E0D8] bg-[#FAF9F6]">
              {FAQ_ITEMS.map((item, index) => (
                <details
                  key={item.id}
                  id={item.id}
                  open={index === 0}
                  className="group"
                >
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#F2EFE9]/60 sm:px-7 sm:py-6 [&::-webkit-details-marker]:hidden">
                    <h3 className="flex items-start gap-3.5 text-sm leading-snug font-medium tracking-wide text-[#1C1C1C] sm:text-base">
                      <span className="mt-0.5 shrink-0 text-xs font-medium tracking-[0.16em] text-[#3E2C23]">
                        Q{String(index + 1).padStart(2, '0')}
                      </span>
                      <span>{item.question}</span>
                    </h3>

                    <span
                      className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#E5E0D8] bg-[#FAF9F6] text-[#1C1C1C] transition-colors group-open:border-[#3E2C23] group-open:bg-[#3E2C23] group-open:text-[#FAF9F6]"
                      aria-hidden="true"
                    >
                      <Plus className="h-4 w-4 group-open:hidden" />
                      <Minus className="hidden h-4 w-4 group-open:block" />
                    </span>
                  </summary>

                  <div className="border-t border-[#E5E0D8] bg-[#FAF9F6] px-5 py-5 sm:px-7 sm:py-6">
                    <p className="pl-0 text-sm leading-relaxed text-[#5C5C5C] sm:pl-9">
                      {item.answer}
                    </p>
                  </div>
                </details>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
