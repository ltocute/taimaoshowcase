import { Menu, X } from 'lucide-react'
import { useState } from 'react'

const NAV_LINKS = [
  { label: '實績作品', href: '#portfolio' },
  { label: '工藝材質', href: '#craftsmanship' },
  { label: '訂製流程', href: '#process' },
  { label: '常見問題', href: '#faq' },
] as const

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  const handleLinkClick = () => {
    setMobileMenuOpen(false)
  }

  return (
    <header className="sticky top-0 z-40 w-full border-b border-[#E5E0D8] bg-[#FAF9F6]/95 backdrop-blur-sm">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:h-20 lg:px-8">
        {/* 品牌文字 Logo */}
        <a
          href="#top"
          onClick={handleLinkClick}
          className="flex items-center gap-2 text-[#1C1C1C] transition-opacity hover:opacity-80"
        >
          <span className="text-sm font-medium tracking-[0.14em] sm:text-base">
            台茂商品櫥
          </span>
          <span className="h-3.5 w-px bg-[#E5E0D8]" aria-hidden="true" />
          <span className="text-xs tracking-[0.12em] text-[#5C5C5C] sm:text-sm">
            客製展示櫃
          </span>
        </a>

        {/* 桌面版導覽連結與按鈕 */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="主導覽列">
          <ul className="flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  className="text-sm tracking-wider text-[#5C5C5C] transition-colors hover:text-[#1C1C1C]"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>

          <a
            href="#contact"
            className="inline-flex items-center justify-center border border-[#3E2C23] bg-[#3E2C23] px-5 py-2.5 text-sm tracking-wider text-[#FAF9F6] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A]"
          >
            免費評估尺寸
          </a>
        </nav>

        {/* 手機版漢堡選單按鈕 */}
        <button
          type="button"
          onClick={() => setMobileMenuOpen((prev) => !prev)}
          aria-expanded={mobileMenuOpen}
          aria-label={mobileMenuOpen ? '關閉選單' : '開啟選單'}
          className="inline-flex h-10 w-10 items-center justify-center border border-[#E5E0D8] bg-[#FAF9F6] text-[#1C1C1C] transition-colors hover:bg-[#F2EFE9] md:hidden"
        >
          {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </div>

      {/* 手機版展開選單 */}
      {mobileMenuOpen && (
        <div className="border-t border-[#E5E0D8] bg-[#FAF9F6] md:hidden">
          <nav className="mx-auto flex max-w-7xl flex-col px-4 py-5 sm:px-6" aria-label="手機版導覽列">
            <ul className="divide-y divide-[#E5E0D8]">
              {NAV_LINKS.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    onClick={handleLinkClick}
                    className="block py-3.5 text-sm tracking-wider text-[#1C1C1C] transition-colors hover:text-[#3E2C23]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>

            <a
              href="#contact"
              onClick={handleLinkClick}
              className="mt-5 inline-flex w-full items-center justify-center border border-[#3E2C23] bg-[#3E2C23] px-5 py-3 text-sm tracking-wider text-[#FAF9F6] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A]"
            >
              免費評估尺寸
            </a>
          </nav>
        </div>
      )}
    </header>
  )
}
