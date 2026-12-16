import { MessageCircle } from 'lucide-react'
import { LINE_OFFICIAL_URL } from './ContactSection'

export function FloatingLineButton() {
  return (
    <a
      href={LINE_OFFICIAL_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="開啟 LINE 線上估價"
      className="fixed right-4 bottom-4 z-40 inline-flex items-center gap-2 border border-[#05A847] bg-[#06C755] px-4 py-3 text-xs font-medium tracking-wider text-white transition-colors hover:border-[#048C3B] hover:bg-[#05B34C] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1C1C1C] sm:right-6 sm:bottom-6 sm:px-5 sm:py-3.5 sm:text-sm"
    >
      <MessageCircle className="h-4 w-4 shrink-0 fill-current sm:h-5 sm:w-5" />
      <span>LINE 線上估價</span>
    </a>
  )
}
