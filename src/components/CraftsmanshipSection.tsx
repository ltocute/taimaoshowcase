import { Layers, Lightbulb, ShieldCheck } from 'lucide-react'

interface CraftsmanshipItem {
  number: string
  title: string
  subtitle: string
  icon: typeof ShieldCheck
  highlights: string[]
  description: string
}

const CRAFTSMANSHIP_ITEMS: CraftsmanshipItem[] = [
  {
    number: '01',
    title: '強化玻璃工藝',
    subtitle: '高透光安全玻璃・細緻磨邊處理',
    icon: ShieldCheck,
    highlights: [
      '選用高透光強化清玻璃，兼顧展示通透度與日常使用安全',
      '全片玻璃邊緣皆經精密磨邊倒角處理，觸感圓潤不刮手',
      '搭配客製鋁軌與滑門密合收邊，有效減少日常落塵堆積',
    ],
    description:
      '依據櫃體跨距與藏品重量評估最適玻璃厚度，從層板到門片皆落實精細磨邊工藝，呈現精品展間般的清澈視野。',
  },
  {
    number: '02',
    title: '高承重木作結構',
    subtitle: '低甲醛木心板・防火美耐板貼皮',
    icon: Layers,
    highlights: [
      '櫃體採用低甲醛木心板為核心骨架，結構紮實且穩定耐用',
      '表面搭配耐磨好清潔的防火美耐板貼皮，色澤質感多元百搭',
      '針對大型模型與重型雕像強化支撐結構，長久擺放依然平直穩固',
    ],
    description:
      '拒絕容易變形的薄板拼裝，堅持以實務木作工法打造穩固承重框體，兼顧居家健康安全與商業空間高強度使用需求。',
  },
  {
    number: '03',
    title: '各式照明配線',
    subtitle: '鋁槽 LED 燈條・無外露電線收整',
    icon: Lightbulb,
    highlights: [
      '可依展品風格客製鋁槽 LED 燈條、頂部崁燈與發光底燈箱',
      '鋁槽搭配霧面柔光罩設計，光線均勻不刺眼且有效幫助散熱',
      '全櫃體採用隱藏式走線與集中開關配置，外觀俐落無外露電線',
    ],
    description:
      '於製作階段即預先規劃燈光色溫與線路路徑，讓柔和均勻的展演光影襯托每件珍藏細節，視覺收邊乾淨純粹。',
  },
]

export function CraftsmanshipSection() {
  return (
    <section
      id="craftsmanship"
      className="scroll-mt-20 border-b border-[#E5E0D8] bg-[#F2EFE9]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        {/* 區塊標題 */}
        <div className="flex flex-col gap-5 border-b border-[#E5E0D8] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] tracking-[0.22em] text-[#5C5C5C] uppercase">
              Materials &amp; Craftsmanship
            </p>
            <h2 className="mt-2.5 text-2xl font-medium tracking-wide text-[#1C1C1C] sm:text-3xl">
              工藝與材質細節
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#5C5C5C]">
            從玻璃磨邊收口、木作骨架承重到隱藏式照明配線，每一個看不見的結構細節，都決定了展示櫃長年的穩定與質感。
          </p>
        </div>

        {/* 三欄卡片 */}
        <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
          {CRAFTSMANSHIP_ITEMS.map((item) => {
            const Icon = item.icon
            return (
              <article
                key={item.number}
                className="flex flex-col border border-[#E5E0D8] bg-[#FAF9F6] p-6 sm:p-8"
              >
                <div className="flex items-center justify-between border-b border-[#E5E0D8] pb-5">
                  <span className="text-xs font-medium tracking-[0.2em] text-[#3E2C23]">
                    SPEC · {item.number}
                  </span>
                  <div className="flex h-10 w-10 items-center justify-center border border-[#E5E0D8] bg-[#F2EFE9] text-[#3E2C23]">
                    <Icon className="h-5 w-5 stroke-[1.5]" />
                  </div>
                </div>

                <h3 className="mt-6 text-lg font-medium tracking-wide text-[#1C1C1C] sm:text-xl">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs tracking-wider text-[#3E2C23]">
                  {item.subtitle}
                </p>

                <p className="mt-4 text-sm leading-relaxed text-[#5C5C5C]">
                  {item.description}
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-[#E5E0D8] pt-5">
                  {item.highlights.map((point) => (
                    <li
                      key={point}
                      className="flex items-start gap-2.5 text-xs leading-relaxed text-[#1C1C1C] sm:text-[13px]"
                    >
                      <span
                        className="mt-1.5 h-1.5 w-1.5 shrink-0 bg-[#3E2C23]"
                        aria-hidden="true"
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </article>
            )
          })}
        </div>
      </div>
    </section>
  )
}
