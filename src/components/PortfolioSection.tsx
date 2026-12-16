import { useMemo, useState } from 'react'
import {
  PROJECT_CATEGORIES,
  PROJECTS,
  type ProjectCategory,
  type ProjectItem,
} from '../data/projects'
import { ProjectLightbox } from './ProjectLightbox'

type FilterCategory = '全部作品' | ProjectCategory

const FILTER_OPTIONS: readonly FilterCategory[] = [
  '全部作品',
  ...PROJECT_CATEGORIES,
]

interface PortfolioSectionProps {
  onInquireSimilar: (project: ProjectItem) => void
}

export function PortfolioSection({ onInquireSimilar }: PortfolioSectionProps) {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>('全部作品')
  const [selectedProjectId, setSelectedProjectId] = useState<string | null>(null)

  const filteredProjects = useMemo(() => {
    if (activeCategory === '全部作品') {
      return PROJECTS
    }
    return PROJECTS.filter((project) => project.category === activeCategory)
  }, [activeCategory])

  const selectedIndex = useMemo(() => {
    if (!selectedProjectId) return -1
    return filteredProjects.findIndex((project) => project.id === selectedProjectId)
  }, [filteredProjects, selectedProjectId])

  const selectedProject =
    selectedIndex >= 0 ? filteredProjects[selectedIndex] : null

  const getCategoryCount = (category: FilterCategory) => {
    if (category === '全部作品') return PROJECTS.length
    return PROJECTS.filter((project) => project.category === category).length
  }

  const handlePrev = () => {
    if (filteredProjects.length <= 1 || selectedIndex < 0) return
    const prevIndex =
      (selectedIndex - 1 + filteredProjects.length) % filteredProjects.length
    setSelectedProjectId(filteredProjects[prevIndex].id)
  }

  const handleNext = () => {
    if (filteredProjects.length <= 1 || selectedIndex < 0) return
    const nextIndex = (selectedIndex + 1) % filteredProjects.length
    setSelectedProjectId(filteredProjects[nextIndex].id)
  }

  const handleInquireFromLightbox = (project: ProjectItem) => {
    setSelectedProjectId(null)
    onInquireSimilar(project)
  }

  return (
    <section
      id="portfolio"
      className="scroll-mt-20 border-b border-[#E5E0D8] bg-[#FAF9F6]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        {/* 區塊標題 */}
        <div className="flex flex-col gap-6 border-b border-[#E5E0D8] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] tracking-[0.22em] text-[#5C5C5C] uppercase">
              Selected Works
            </p>
            <h2 className="mt-2.5 text-2xl font-medium tracking-wide text-[#1C1C1C] sm:text-3xl">
              實績作品展示牆
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#5C5C5C]">
            每一座展示櫃皆依現場牆面比例、藏品承重與燈光顯色獨立設計，點擊照片可檢視完整實拍與詳細客製規格。
          </p>
        </div>

        {/* 分類篩選按鈕 */}
        <div
          className="mt-8 flex flex-wrap items-center gap-2.5"
          role="tablist"
          aria-label="作品分類篩選"
        >
          {FILTER_OPTIONS.map((category) => {
            const isActive = activeCategory === category
            const count = getCategoryCount(category)

            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category)
                  setSelectedProjectId(null)
                }}
                className={`inline-flex items-center border px-4 py-2 text-xs tracking-wider transition-colors sm:px-5 sm:py-2.5 sm:text-sm ${
                  isActive
                    ? 'border-[#1A1A1A] bg-[#1A1A1A] text-[#FAF9F6]'
                    : 'border-[#E5E0D8] bg-[#FAF9F6] text-[#5C5C5C] hover:border-[#3E2C23] hover:text-[#1C1C1C]'
                }`}
              >
                <span>{category}</span>
                <span
                  className={`ml-1.5 text-[11px] ${
                    isActive ? 'text-[#FAF9F6]/70' : 'text-[#5C5C5C]/70'
                  }`}
                >
                  ({count})
                </span>
              </button>
            )
          })}
        </div>

        {/* 作品網格：桌機三欄、平板兩欄、手機單欄 */}
        <div className="mt-10 grid grid-cols-1 gap-7 md:grid-cols-2 lg:grid-cols-3 lg:gap-8">
          {filteredProjects.map((project) => (
            <article
              key={project.id}
              className="group border border-[#E5E0D8] bg-[#FAF9F6] transition-colors hover:border-[#3E2C23]"
            >
              <button
                type="button"
                onClick={() => setSelectedProjectId(project.id)}
                className="flex h-full w-full flex-col text-left focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#3E2C23]"
              >
                {/* 固定 4:3 比例圖片容器 */}
                <div className="aspect-[4/3] w-full overflow-hidden border-b border-[#E5E0D8] bg-[#F2EFE9]">
                  <img
                    src={project.image}
                    alt={project.title}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-105"
                  />
                </div>

                {/* 卡片下方僅顯示：標題、尺寸、材質三個重點 */}
                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <h3 className="text-base leading-snug font-medium tracking-wide text-[#1C1C1C] transition-colors group-hover:text-[#3E2C23]">
                    {project.title}
                  </h3>

                  <div className="mt-4 space-y-2 border-t border-[#E5E0D8] pt-4 text-xs leading-relaxed sm:text-[13px]">
                    <p className="flex items-start gap-2">
                      <span className="shrink-0 text-[#5C5C5C]">尺寸｜</span>
                      <span className="text-[#1C1C1C]">{project.dimensions}</span>
                    </p>
                    <p className="flex items-start gap-2">
                      <span className="shrink-0 text-[#5C5C5C]">材質｜</span>
                      <span className="line-clamp-2 text-[#5C5C5C]">
                        {project.materials}
                      </span>
                    </p>
                  </div>
                </div>
              </button>
            </article>
          ))}
        </div>
      </div>

      {/* 放大檢視彈窗 */}
      <ProjectLightbox
        project={selectedProject}
        currentIndex={selectedIndex}
        totalCount={filteredProjects.length}
        onClose={() => setSelectedProjectId(null)}
        onPrev={handlePrev}
        onNext={handleNext}
        onInquireSimilar={handleInquireFromLightbox}
      />
    </section>
  )
}
