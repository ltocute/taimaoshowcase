import {
  ChevronLeft,
  ChevronRight,
  Layers,
  MapPin,
  MessageCircle,
  Ruler,
  X,
} from 'lucide-react'
import { useEffect } from 'react'
import type { ProjectItem } from '../data/projects'

interface ProjectLightboxProps {
  project: ProjectItem | null
  currentIndex: number
  totalCount: number
  onClose: () => void
  onPrev: () => void
  onNext: () => void
  onInquireSimilar: (project: ProjectItem) => void
}

export function ProjectLightbox({
  project,
  currentIndex,
  totalCount,
  onClose,
  onPrev,
  onNext,
  onInquireSimilar,
}: ProjectLightboxProps) {
  useEffect(() => {
    if (!project) return

    const previousOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose()
      } else if (event.key === 'ArrowLeft' && totalCount > 1) {
        onPrev()
      } else if (event.key === 'ArrowRight' && totalCount > 1) {
        onNext()
      }
    }

    window.addEventListener('keydown', handleKeyDown)
    return () => {
      document.body.style.overflow = previousOverflow
      window.removeEventListener('keydown', handleKeyDown)
    }
  }, [project, totalCount, onClose, onPrev, onNext])

  if (!project) return null

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="lightbox-project-title"
      className="fixed inset-0 z-[60] flex items-center justify-center bg-[#1C1C1C]/75 p-3 sm:p-6 lg:p-8"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[92vh] w-full max-w-5xl flex-col overflow-hidden border border-[#E5E0D8] bg-[#FAF9F6] lg:grid lg:grid-cols-12"
        onClick={(event) => event.stopPropagation()}
      >
        {/* 右上角關閉按鈕 */}
        <button
          type="button"
          onClick={onClose}
          aria-label="關閉檢視視窗"
          className="absolute top-3 right-3 z-20 inline-flex h-10 w-10 items-center justify-center border border-[#E5E0D8] bg-[#FAF9F6] text-[#1C1C1C] transition-colors hover:border-[#1A1A1A] hover:bg-[#F2EFE9]"
        >
          <X className="h-5 w-5" />
        </button>

        {/* 左側完整大圖區 */}
        <div className="relative flex items-center justify-center border-b border-[#E5E0D8] bg-[#F2EFE9] p-3.5 sm:p-6 lg:col-span-7 lg:border-r lg:border-b-0">
          <div className="flex h-[34vh] w-full items-center justify-center sm:h-[46vh] lg:h-[74vh]">
            <img
              src={project.image}
              alt={project.title}
              className="max-h-full max-w-full object-contain"
            />
          </div>

          {/* 上一張／下一張切換控制 */}
          {totalCount > 1 && (
            <div className="absolute inset-x-4 bottom-3 flex items-center justify-between sm:inset-x-6 sm:bottom-4">
              <button
                type="button"
                onClick={onPrev}
                aria-label="檢視上一件作品"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#E5E0D8] bg-[#FAF9F6]/95 text-[#1C1C1C] transition-colors hover:border-[#1A1A1A] hover:bg-[#FAF9F6]"
              >
                <ChevronLeft className="h-4 w-4" />
              </button>
              <span className="border border-[#E5E0D8] bg-[#FAF9F6]/95 px-3 py-1 text-xs tracking-[0.16em] text-[#5C5C5C]">
                {String(currentIndex + 1).padStart(2, '0')} / {String(totalCount).padStart(2, '0')}
              </span>
              <button
                type="button"
                onClick={onNext}
                aria-label="檢視下一件作品"
                className="inline-flex h-9 w-9 items-center justify-center border border-[#E5E0D8] bg-[#FAF9F6]/95 text-[#1C1C1C] transition-colors hover:border-[#1A1A1A] hover:bg-[#FAF9F6]"
              >
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          )}
        </div>

        {/* 右側詳細規格與底部詢問按鈕 */}
        <div className="flex min-h-0 flex-1 flex-col lg:col-span-5">
          <div className="flex-1 overflow-y-auto px-5 py-5 sm:px-7 sm:py-8">
            <div className="flex flex-wrap items-center gap-2 pr-10">
              <span className="border border-[#E5E0D8] bg-[#F2EFE9] px-2.5 py-1 text-[11px] font-medium tracking-[0.16em] text-[#3E2C23]">
                {project.id}
              </span>
              <span className="border border-[#E5E0D8] bg-[#FAF9F6] px-2.5 py-1 text-[11px] tracking-wider text-[#5C5C5C]">
                {project.category}
              </span>
            </div>

            <h3
              id="lightbox-project-title"
              className="mt-4 text-xl leading-snug font-medium tracking-wide text-[#1C1C1C] sm:text-2xl"
            >
              {project.title}
            </h3>

            {/* 詳細規格清單 */}
            <dl className="mt-6 divide-y divide-[#E5E0D8] border-y border-[#E5E0D8]">
              <div className="py-3.5">
                <dt className="flex items-center gap-2 text-xs tracking-wider text-[#5C5C5C]">
                  <Ruler className="h-3.5 w-3.5 shrink-0 text-[#3E2C23]" />
                  <span>客製尺寸</span>
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#1C1C1C]">
                  {project.dimensions}
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="flex items-center gap-2 text-xs tracking-wider text-[#5C5C5C]">
                  <Layers className="h-3.5 w-3.5 shrink-0 text-[#3E2C23]" />
                  <span>主要材質與燈光</span>
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#1C1C1C]">
                  {project.materials}
                </dd>
              </div>

              <div className="py-3.5">
                <dt className="flex items-center gap-2 text-xs tracking-wider text-[#5C5C5C]">
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-[#3E2C23]" />
                  <span>安裝空間</span>
                </dt>
                <dd className="mt-1.5 text-sm leading-relaxed text-[#1C1C1C]">
                  {project.location}
                </dd>
              </div>
            </dl>

            {/* 工藝說明 */}
            <div className="mt-5">
              <p className="text-xs tracking-wider text-[#5C5C5C]">工藝說明</p>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5C5C]">
                {project.description}
              </p>
            </div>
          </div>

          {/* 彈窗底部詢問 CTA */}
          <div className="border-t border-[#E5E0D8] bg-[#F2EFE9] px-4 py-3.5 sm:px-7 sm:py-5">
            <button
              type="button"
              onClick={() => onInquireSimilar(project)}
              className="inline-flex w-full items-center justify-center gap-2 border border-[#3E2C23] bg-[#3E2C23] px-4 py-3 text-xs tracking-wider whitespace-nowrap text-[#FAF9F6] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] sm:px-5 sm:py-3.5 sm:text-sm"
            >
              <MessageCircle className="h-4 w-4 shrink-0" />
              <span>我想做類似這款（帶入 {project.id} 詢問）</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
