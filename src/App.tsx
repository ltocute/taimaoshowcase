import { useState } from 'react'
import {
  ContactSection,
  FACTORY_ADDRESS,
  FACTORY_NAME,
  GOOGLE_MAPS_NAV_URL,
} from './components/ContactSection'
import { CraftsmanshipSection } from './components/CraftsmanshipSection'
import { FaqSection } from './components/FaqSection'
import { FloatingLineButton } from './components/FloatingLineButton'
import { Header } from './components/Header'
import { HeroSection } from './components/HeroSection'
import { PortfolioSection } from './components/PortfolioSection'
import { ProcessSection } from './components/ProcessSection'
import type { ProjectItem } from './data/projects'

export function App() {
  const [inquiredProject, setInquiredProject] = useState<ProjectItem | null>(null)

  const handleInquireSimilar = (project: ProjectItem) => {
    setInquiredProject(project)

    requestAnimationFrame(() => {
      const contactEl = document.getElementById('contact')
      contactEl?.scrollIntoView({ behavior: 'smooth', block: 'start' })
    })
  }

  return (
    <div className="min-h-screen w-full bg-[#FAF9F6] text-[#1C1C1C]">
      <Header />

      <main>
        <HeroSection />
        <PortfolioSection onInquireSimilar={handleInquireSimilar} />
        <CraftsmanshipSection />
        <ProcessSection />
        <FaqSection />
        <ContactSection
          inquiredProject={inquiredProject}
          onClearInquiredProject={() => setInquiredProject(null)}
        />
      </main>

      <footer className="bg-[#F2EFE9] pt-8 pb-24">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-2 px-4 text-center text-xs tracking-wider text-[#5C5C5C] sm:flex-row sm:px-6 sm:text-left lg:px-8">
          <p className="leading-relaxed">
            <span>{FACTORY_NAME}｜</span>
            <a
              href={GOOGLE_MAPS_NAV_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="underline decoration-[#E5E0D8] underline-offset-4 transition-colors hover:text-[#1C1C1C] hover:decoration-[#3E2C23]"
            >
              {FACTORY_ADDRESS}
            </a>
          </p>
          <p>© {new Date().getFullYear()} {FACTORY_NAME}. All Rights Reserved.</p>
        </div>
      </footer>

      <FloatingLineButton />
    </div>
  )
}

export default App
