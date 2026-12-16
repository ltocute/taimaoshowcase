import { MessageCircle } from 'lucide-react'
import { LINE_OFFICIAL_URL } from './ContactSection'

export function FloatingLineButton() {
  return (
    <a
      href={LINE_OFFICIAL_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="LINE 傳圖免費估價，傳空間照即可快速報價"
      className="btn-line-cta fixed right-4 bottom-4 z-50 inline-flex max-w-[calc(100vw-2rem)] items-center gap-3 rounded-full px-5 py-3 text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1C1C] md:right-6 md:bottom-6 md:gap-3.5 md:px-7 md:py-4"
    >
      {/* 左上角微閃爍「線上回覆中」小亮點 */}
      <span className="pointer-events-none absolute -top-2.5 left-5 inline-flex items-center gap-1.5 rounded-full border border-[#E5E0D8] bg-[#1C1C1C] px-2.5 py-0.5 text-[10px] leading-none font-medium tracking-wider text-white">
        <span className="relative flex h-2 w-2" aria-hidden="true">
          <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-[#4ADE80] opacity-85" />
          <span className="relative inline-flex h-2 w-2 rounded-full bg-[#22C55E]" />
        </span>
        <span>線上回覆中</span>
      </span>

      <MessageCircle className="h-6 w-6 shrink-0 fill-current md:h-7 md:w-7" />

      <span className="flex flex-col text-left leading-tight">
        <span className="text-base font-bold tracking-wider whitespace-nowrap md:text-lg">
          LINE 傳圖免費估價
        </span>
        <span className="mt-0.5 text-[11px] font-medium tracking-wide whitespace-nowrap text-white/95 md:text-xs">
          傳空間照即可快速報價
        </span>
      </span>
    </a>
  )
}
