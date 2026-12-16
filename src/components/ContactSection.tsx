import {
  ArrowUpRight,
  Check,
  Copy,
  MapPin,
  MessageCircle,
  Navigation,
  Send,
  X,
} from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import type { ProjectItem } from '../data/projects'

export const LINE_OFFICIAL_URL = 'https://line.me/R/ti/p/@014fzieg'
export const FACTORY_NAME = '台茂商品櫥'
export const FACTORY_ADDRESS = '台南市永康區四維街219號'
export const GOOGLE_MAPS_NAV_URL =
  'https://www.google.com/maps/dir/?api=1&destination=%E5%8F%B0%E8%8C%82%E5%95%86%E5%93%81%E6%AB%A5+%E5%8F%B0%E5%8D%97%E5%B8%82%E6%B0%B8%E5%BA%B7%E5%8D%80%E5%9B%9B%E7%B6%AD%E8%A1%97219%E8%99%9F'
const GOOGLE_MAPS_EMBED_URL =
  'https://maps.google.com/maps?q=%E5%8F%B0%E8%8C%82%E5%95%86%E5%93%81%E6%AB%A5+%E5%8F%B0%E5%8D%97%E5%B8%82%E6%B0%B8%E5%BA%B7%E5%8D%80%E5%9B%9B%E7%B6%AD%E8%A1%97219%E8%99%9F&t=&z=16&ie=UTF8&iwloc=&output=embed'

interface ContactSectionProps {
  inquiredProject: ProjectItem | null
  onClearInquiredProject: () => void
}

export function ContactSection({
  inquiredProject,
  onClearInquiredProject,
}: ContactSectionProps) {
  const [name, setName] = useState('')
  const [contactInfo, setContactInfo] = useState('')
  const [details, setDetails] = useState('')
  const [submittedSummary, setSubmittedSummary] = useState<string | null>(null)
  const [copiedSummary, setCopiedSummary] = useState(false)
  const [copiedRef, setCopiedRef] = useState(false)

  useEffect(() => {
    if (!inquiredProject) return
    const pref = `參考作品編號：${inquiredProject.id}（${inquiredProject.title}，參考尺寸：${inquiredProject.dimensions}）\n預計擺放空間尺寸與需求：`
    setDetails((prev) => {
      if (!prev.trim() || prev.startsWith('參考作品編號：')) {
        return pref
      }
      return prev
    })
    setSubmittedSummary(null)
    setCopiedRef(false)
  }, [inquiredProject])

  const handleCopyProjectRef = async () => {
    if (!inquiredProject) return
    const text = `您好，我想詢問類似「${inquiredProject.id}｜${inquiredProject.title}」（參考尺寸：${inquiredProject.dimensions}）的大型客製化玻璃木作展示櫃。`
    try {
      await navigator.clipboard.writeText(text)
      setCopiedRef(true)
      window.setTimeout(() => setCopiedRef(false), 2500)
    } catch {
      setCopiedRef(false)
    }
  }

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault()
    const summaryLines = [
      '【台茂商品櫥｜大型客製化玻璃木作展示櫃・詢價需求】',
      `稱呼：${name.trim()}`,
      `電話 / LINE ID：${contactInfo.trim()}`,
      ...(inquiredProject
        ? [`參考作品編號：${inquiredProject.id}（${inquiredProject.title}）`]
        : []),
      `預計尺寸與需求簡述：\n${details.trim()}`,
    ]
    setSubmittedSummary(summaryLines.join('\n'))
    setCopiedSummary(false)
  }

  const handleCopySummary = async () => {
    if (!submittedSummary) return
    try {
      await navigator.clipboard.writeText(submittedSummary)
      setCopiedSummary(true)
      window.setTimeout(() => setCopiedSummary(false), 2500)
    } catch {
      setCopiedSummary(false)
    }
  }

  const handleResetForm = () => {
    setSubmittedSummary(null)
    setName('')
    setContactInfo('')
    setDetails('')
    setCopiedSummary(false)
  }

  return (
    <section
      id="contact"
      className="scroll-mt-20 border-b border-[#E5E0D8] bg-[#FAF9F6]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        {/* 區塊標題 */}
        <div className="flex flex-col gap-5 border-b border-[#E5E0D8] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] tracking-[0.22em] text-[#5C5C5C] uppercase">
              Contact &amp; Free Estimate
            </p>
            <h2 className="mt-2.5 text-2xl font-medium tracking-wide text-[#1C1C1C] sm:text-3xl">
              免費評估尺寸與線上估價
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#5C5C5C]">
            填寫下方簡易詢價表單，或直接加入 LINE 官方帳號傳送空間照片與大概尺寸，將由專人為您規劃與報價。
          </p>
        </div>

        {/* 雙欄聯絡佈局：左表單、右 LINE 官方帳號引導 */}
        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-12 lg:gap-10">
          {/* 左側簡易詢價表單 */}
          <div className="border border-[#E5E0D8] bg-[#FAF9F6] p-5 sm:p-8 lg:col-span-7">
            <h3 className="text-lg font-medium tracking-wide text-[#1C1C1C]">
              簡易詢價表單
            </h3>
            <p className="mt-1.5 text-xs leading-relaxed text-[#5C5C5C] sm:text-sm">
              留下基本聯絡資訊與概略尺寸，我們將盡快與您聯繫確認細節。
            </p>

            {/* 從 Lightbox 帶入的作品編號提示 */}
            {inquiredProject && (
              <div className="mt-5 border border-[#3E2C23] bg-[#F2EFE9] p-4">
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <p className="text-xs font-medium tracking-[0.14em] text-[#3E2C23]">
                      已帶入參考作品編號：{inquiredProject.id}
                    </p>
                    <p className="mt-1 text-sm font-medium text-[#1C1C1C]">
                      {inquiredProject.title}
                    </p>
                    <p className="mt-0.5 text-xs text-[#5C5C5C]">
                      參考尺寸：{inquiredProject.dimensions}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={onClearInquiredProject}
                    aria-label="清除帶入作品編號"
                    className="inline-flex h-8 w-8 shrink-0 items-center justify-center border border-[#E5E0D8] bg-[#FAF9F6] text-[#5C5C5C] transition-colors hover:border-[#1C1C1C] hover:text-[#1C1C1C]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>

                <button
                  type="button"
                  onClick={handleCopyProjectRef}
                  className="mt-3 inline-flex items-center gap-1.5 border border-[#1A1A1A] bg-[#1A1A1A] px-3 py-1.5 text-xs tracking-wider text-[#FAF9F6] transition-colors hover:bg-[#3E2C23]"
                >
                  {copiedRef ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>已複製作品編號</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>複製編號貼至 LINE</span>
                    </>
                  )}
                </button>
              </div>
            )}

            {submittedSummary ? (
              <div className="mt-6 border border-[#3E2C23] bg-[#F2EFE9] p-5 sm:p-6">
                <div className="flex items-center gap-2 text-sm font-medium tracking-wide text-[#3E2C23]">
                  <Check className="h-4 w-4 shrink-0" />
                  <span>已整理好您的詢價內容</span>
                </div>
                <p className="mt-2 text-xs leading-relaxed text-[#5C5C5C] sm:text-sm">
                  您可一鍵複製以下規格摘要，直接貼至 LINE 官方帳號並附上空間照片，能更快獲得精準報價。
                </p>

                <pre className="mt-4 overflow-x-auto border border-[#E5E0D8] bg-[#FAF9F6] p-4 font-sans text-xs leading-relaxed whitespace-pre-wrap text-[#1C1C1C]">
                  {submittedSummary}
                </pre>

                <div className="mt-5 flex flex-col gap-3 sm:flex-row">
                  <button
                    type="button"
                    onClick={handleCopySummary}
                    className="inline-flex items-center justify-center gap-2 border border-[#3E2C23] bg-[#3E2C23] px-5 py-3 text-xs tracking-wider text-[#FAF9F6] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] sm:text-sm"
                  >
                    {copiedSummary ? (
                      <>
                        <Check className="h-4 w-4" />
                        <span>已複製詢價內容</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-4 w-4" />
                        <span>複製詢價內容</span>
                      </>
                    )}
                  </button>

                  <a
                    href={LINE_OFFICIAL_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 border border-[#1A1A1A] bg-[#FAF9F6] px-5 py-3 text-xs tracking-wider text-[#1C1C1C] transition-colors hover:bg-[#1A1A1A] hover:text-[#FAF9F6] sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>前往 LINE 傳送</span>
                  </a>

                  <button
                    type="button"
                    onClick={handleResetForm}
                    className="inline-flex items-center justify-center border border-[#E5E0D8] bg-transparent px-4 py-3 text-xs tracking-wider text-[#5C5C5C] transition-colors hover:border-[#1C1C1C] hover:text-[#1C1C1C] sm:text-sm"
                  >
                    重新填寫
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="mt-6 space-y-5">
                <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="inquiry-name"
                      className="block text-xs font-medium tracking-wider text-[#1C1C1C]"
                    >
                      稱呼 <span className="text-[#3E2C23]">*</span>
                    </label>
                    <input
                      id="inquiry-name"
                      type="text"
                      required
                      value={name}
                      onChange={(event) => setName(event.target.value)}
                      placeholder="例如：陳先生／林小姐"
                      className="mt-2 w-full border border-[#E5E0D8] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1C1C1C] placeholder:text-[#5C5C5C]/60 focus:border-[#3E2C23] focus:outline-none"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="inquiry-contact"
                      className="block text-xs font-medium tracking-wider text-[#1C1C1C]"
                    >
                      電話或 LINE ID <span className="text-[#3E2C23]">*</span>
                    </label>
                    <input
                      id="inquiry-contact"
                      type="text"
                      required
                      value={contactInfo}
                      onChange={(event) => setContactInfo(event.target.value)}
                      placeholder="例如：0912-345-678 或 LINE ID"
                      className="mt-2 w-full border border-[#E5E0D8] bg-[#FAF9F6] px-4 py-3 text-sm text-[#1C1C1C] placeholder:text-[#5C5C5C]/60 focus:border-[#3E2C23] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="inquiry-details"
                    className="block text-xs font-medium tracking-wider text-[#1C1C1C]"
                  >
                    預計尺寸與需求簡述 <span className="text-[#3E2C23]">*</span>
                  </label>
                  <textarea
                    id="inquiry-details"
                    rows={4}
                    required
                    value={details}
                    onChange={(event) => setDetails(event.target.value)}
                    placeholder="例如：預計放置於客廳牆面，寬約 200 × 深 50 × 高 210 cm，擺放公仔模型，希望深胡桃木或霧面黑外觀，搭配鋁槽 LED 燈條..."
                    className="mt-2 w-full resize-y border border-[#E5E0D8] bg-[#FAF9F6] px-4 py-3 text-sm leading-relaxed text-[#1C1C1C] placeholder:text-[#5C5C5C]/60 focus:border-[#3E2C23] focus:outline-none"
                  />
                </div>

                <button
                  type="submit"
                  className="inline-flex w-full items-center justify-center gap-2 border border-[#3E2C23] bg-[#3E2C23] px-6 py-3.5 text-sm tracking-wider text-[#FAF9F6] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A] sm:w-auto"
                >
                  <Send className="h-4 w-4 shrink-0" />
                  <span>送出詢價需求</span>
                </button>
              </form>
            )}
          </div>

          {/* 右側 LINE 官方帳號引導區塊 */}
          <div className="flex flex-col justify-between border border-[#E5E0D8] bg-[#F2EFE9] p-5 sm:p-8 lg:col-span-5">
            <div>
              <div className="inline-flex items-center gap-2 border border-[#E5E0D8] bg-[#FAF9F6] px-3 py-1.5">
                <span
                  className="h-2 w-2 rounded-full bg-[#06C755]"
                  aria-hidden="true"
                />
                <span className="text-[11px] font-medium tracking-[0.16em] text-[#1C1C1C]">
                  LINE OFFICIAL ACCOUNT
                </span>
              </div>

              <h3 className="mt-5 text-lg font-medium tracking-wide text-[#1C1C1C] sm:text-xl">
                加入 LINE 官方帳號，傳圖更快估價
              </h3>
              <p className="mt-2.5 text-sm leading-relaxed text-[#5C5C5C]">
                展示櫃客製講究現場條件與擺放細節，直接透過 LINE 傳送牆面照片最能加速溝通與報價準確度。
              </p>

              {/* 建議提供的三項資訊 */}
              <div className="mt-6 border-t border-[#E5E0D8] pt-5">
                <p className="text-xs font-medium tracking-wider text-[#3E2C23]">
                  傳送以下 3 項資訊即可免費初估：
                </p>
                <ol className="mt-3.5 space-y-2.5 text-xs leading-relaxed text-[#1C1C1C] sm:text-sm">
                  <li className="flex items-start gap-2.5">
                    <span className="shrink-0 font-medium text-[#3E2C23]">
                      01.
                    </span>
                    <span>預計擺放位置的牆面實拍照片與所在縣市</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="shrink-0 font-medium text-[#3E2C23]">
                      02.
                    </span>
                    <span>概略可用的寬、深、高尺寸（單位：公分）</span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <span className="shrink-0 font-medium text-[#3E2C23]">
                      03.
                    </span>
                    <span>預計擺放藏品類型與喜歡的案例編號</span>
                  </li>
                </ol>
              </div>
            </div>

            <div className="mt-8 border-t border-[#E5E0D8] pt-6">
              <div className="flex items-center justify-between text-xs text-[#5C5C5C]">
                <span>官方 LINE ID</span>
                <span className="font-medium tracking-wider text-[#1C1C1C]">
                  @014fzieg
                </span>
              </div>
              <div className="mt-2 flex items-center justify-between text-xs text-[#5C5C5C]">
                <span>服務範圍</span>
                <span className="text-[#1C1C1C]">全台本島專車配送安裝</span>
              </div>

              <a
                href={LINE_OFFICIAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="mt-5 inline-flex w-full items-center justify-center gap-2 border border-[#1A1A1A] bg-[#1A1A1A] px-6 py-3.5 text-sm tracking-wider text-[#FAF9F6] transition-colors hover:border-[#3E2C23] hover:bg-[#3E2C23]"
              >
                <MessageCircle className="h-4 w-4 shrink-0" />
                <span>立即開啟 LINE 線上估價</span>
                <ArrowUpRight className="h-4 w-4 shrink-0" />
              </a>
            </div>
          </div>
        </div>

        {/* 工廠位置與 Google 地圖一鍵導航（桌機並排、手機上下排列） */}
        <div className="mt-8 grid grid-cols-1 border border-[#E5E0D8] bg-[#FAF9F6] lg:mt-10 lg:grid-cols-12">
          {/* 左側工廠資訊與導航按鈕 */}
          <div className="flex flex-col justify-between border-b border-[#E5E0D8] p-5 sm:p-8 lg:col-span-5 lg:border-r lg:border-b-0">
            <div>
              <p className="text-[11px] tracking-[0.22em] text-[#5C5C5C] uppercase">
                Factory &amp; Location
              </p>
              <h3 className="mt-2.5 text-xl font-medium tracking-wide text-[#1C1C1C]">
                {FACTORY_NAME}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#5C5C5C]">
                直營工廠客製製作，歡迎先透過 LINE 預約溝通尺寸與需求，亦可直接導航前往現場洽詢。
              </p>

              <div className="mt-6 border-t border-[#E5E0D8] pt-5">
                <p className="text-xs tracking-wider text-[#5C5C5C]">工廠地址</p>
                <p className="mt-2 flex items-start gap-2.5 text-sm font-medium tracking-wide text-[#1C1C1C] sm:text-base">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#3E2C23]" />
                  <span>{FACTORY_ADDRESS}</span>
                </p>
              </div>
            </div>

            <div className="mt-7 pt-2">
              <a
                href={GOOGLE_MAPS_NAV_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 border border-[#3E2C23] bg-[#3E2C23] px-6 py-3.5 text-sm tracking-wider text-[#FAF9F6] transition-colors hover:border-[#1A1A1A] hover:bg-[#1A1A1A]"
              >
                <Navigation className="h-4 w-4 shrink-0" />
                <span>Google 地圖一鍵導航</span>
              </a>
            </div>
          </div>

          {/* 右側 1px 細線邊框 Google 地圖預覽 */}
          <div className="bg-[#F2EFE9] p-3 sm:p-4 lg:col-span-7">
            <div className="h-64 w-full overflow-hidden border border-[#E5E0D8] bg-[#FAF9F6] sm:h-72 lg:h-full lg:min-h-[300px]">
              <iframe
                title={`${FACTORY_NAME} ${FACTORY_ADDRESS} Google 地圖`}
                src={GOOGLE_MAPS_EMBED_URL}
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="block h-full w-full border-0"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
