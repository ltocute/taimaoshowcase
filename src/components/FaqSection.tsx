import { Minus, Plus } from 'lucide-react'
import { useState } from 'react'

interface FaqItem {
  id: string
  question: string
  answer: string
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-pricing',
    question: '大型客製化玻璃木作展示櫃的計價方式怎麼算？',
    answer:
      '計價會依據展示櫃的總尺寸（寬、深、高）、分層數量、強化玻璃厚度、木作貼皮色號（低甲醛木心板搭配防火美耐板）以及燈光配置（鋁槽 LED 燈條、頂部崁燈或發光底燈箱）綜合評估。確認配置圖面後我們會提供透明分項報價單，不另收隱藏費用。',
  },
  {
    id: 'faq-no-drawing',
    question: '沒有室內設計圖，只有手機拍的牆面照片也能先估價嗎？',
    answer:
      '完全可以！您只需要用手機拍攝預計擺放展示櫃的牆面與周圍環境，並用捲尺大致量出可用的「寬度、深度、高度」，再告知主要擺放的藏品類型（如 GK 雕像、公仔、精品酒類或商業展品），我們就能先為您規劃合適格局並提供初步預算估價。',
  },
  {
    id: 'faq-delivery',
    question: '外縣市有提供專車運送與到府安裝服務嗎？',
    answer:
      '台灣本島各縣市皆可安排專車防護配送與師傅到府定位安裝（含樓梯搬運評估與現場水平校正）。偏遠山區、無電梯高樓層或特殊進場動線，會於初步溝通與報價階段先為您確認運費與搬運細節。',
  },
  {
    id: 'faq-load-capacity',
    question: '強化玻璃層板的承重能力夠放大型重型雕像嗎？',
    answer:
      '我們會依照每一格的跨距寬度與您預計擺放的藏品重量，配置合適厚度的強化玻璃與高強度五金支撐；若收藏的是單尊重量較高的大型 GK 樹脂雕像，也會建議搭配加強橫向承重木作層板或分段跨距設計，確保長期擺放依然穩固安心。',
  },
  {
    id: 'faq-lead-time',
    question: '從確認下訂到完工送達，大約需要多久的製作工期？',
    answer:
      '一般客製化展示櫃於圖面確認並完成預付訂金後，進廠製作工期約為 14 至 25 個工作天（視尺寸規模、特殊貼皮叫料與燈光配線複雜度而定）。完工前我們會主動與您聯繫，預約最方便的專車配送與到府安裝時段。',
  },
]

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id)

  const handleToggle = (id: string) => {
    setOpenId((prev) => (prev === id ? null : id))
  }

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
              整理訂製大型玻璃木作展示櫃前最常詢問的五大重點。若您有特殊空間條件、轉角畸零牆面或商空展櫃需求，歡迎直接透過 LINE 傳圖討論。
            </p>
          </div>

          {/* 右側手風琴列表 */}
          <div className="lg:col-span-8">
            <div className="divide-y divide-[#E5E0D8] border border-[#E5E0D8] bg-[#FAF9F6]">
              {FAQ_ITEMS.map((item, index) => {
                const isOpen = openId === item.id
                const panelId = `${item.id}-panel`
                const buttonId = `${item.id}-button`

                return (
                  <div key={item.id}>
                    <h3>
                      <button
                        id={buttonId}
                        type="button"
                        aria-expanded={isOpen}
                        aria-controls={panelId}
                        onClick={() => handleToggle(item.id)}
                        className="flex w-full items-center justify-between gap-4 px-5 py-5 text-left transition-colors hover:bg-[#F2EFE9]/60 sm:px-7 sm:py-6"
                      >
                        <span className="flex items-start gap-3.5">
                          <span className="mt-0.5 shrink-0 text-xs font-medium tracking-[0.16em] text-[#3E2C23]">
                            Q{String(index + 1).padStart(2, '0')}
                          </span>
                          <span className="text-sm leading-snug font-medium tracking-wide text-[#1C1C1C] sm:text-base">
                            {item.question}
                          </span>
                        </span>

                        <span
                          className={`inline-flex h-8 w-8 shrink-0 items-center justify-center border transition-colors ${
                            isOpen
                              ? 'border-[#3E2C23] bg-[#3E2C23] text-[#FAF9F6]'
                              : 'border-[#E5E0D8] bg-[#FAF9F6] text-[#1C1C1C]'
                          }`}
                          aria-hidden="true"
                        >
                          {isOpen ? (
                            <Minus className="h-4 w-4" />
                          ) : (
                            <Plus className="h-4 w-4" />
                          )}
                        </span>
                      </button>
                    </h3>

                    {isOpen && (
                      <div
                        id={panelId}
                        role="region"
                        aria-labelledby={buttonId}
                        className="border-t border-[#E5E0D8] bg-[#FAF9F6] px-5 py-5 sm:px-7 sm:py-6"
                      >
                        <p className="pl-0 text-sm leading-relaxed text-[#5C5C5C] sm:pl-9">
                          {item.answer}
                        </p>
                      </div>
                    )}
                  </div>
                )
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
