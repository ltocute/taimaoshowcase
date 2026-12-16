import { ClipboardList, Hammer, MessageSquare, Truck } from 'lucide-react'

interface ProcessStep {
  step: string
  title: string
  summary: string
  detail: string
  icon: typeof MessageSquare
}

const PROCESS_STEPS: ProcessStep[] = [
  {
    step: 'STEP 01',
    title: '初步溝通',
    summary: '提供空間照與大概尺寸',
    detail:
      '透過 LINE 或詢價表單傳送預計擺放位置的牆面照片、概略寬深高尺寸與預計擺放的藏品類型，即可先獲得方向建議。',
    icon: MessageSquare,
  },
  {
    step: 'STEP 02',
    title: '報價與製圖',
    summary: '確認材質結構與配置圖',
    detail:
      '依您的預算與空間動線規劃木作貼皮色號、玻璃分層高度、燈光配置與開門方式，提供明確報價單與配置圖面確認。',
    icon: ClipboardList,
  },
  {
    step: 'STEP 03',
    title: '確認購買預付訂金後進廠製作',
    summary: '專業木作與玻璃精工組裝',
    detail:
      '確認圖面規格並完成預付訂金後立即排程進廠，由經驗木作師傅與玻璃技師進行精準裁切、貼皮、磨邊與配線組裝。',
    icon: Hammer,
  },
  {
    step: 'STEP 04',
    title: '專車配送安裝',
    summary: '師傅到府定位與水平校正',
    detail:
      '完工檢驗後安排專車防護配送，由專業師傅現場搬運定位、門片微調、水平校正並測試全組燈光，驗收無誤後交付使用。',
    icon: Truck,
  },
]

export function ProcessSection() {
  return (
    <section
      id="process"
      className="scroll-mt-20 border-b border-[#E5E0D8] bg-[#FAF9F6]"
    >
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6 md:py-24 lg:px-8">
        {/* 區塊標題 */}
        <div className="flex flex-col gap-5 border-b border-[#E5E0D8] pb-8 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="text-[11px] tracking-[0.22em] text-[#5C5C5C] uppercase">
              Custom Order Process
            </p>
            <h2 className="mt-2.5 text-2xl font-medium tracking-wide text-[#1C1C1C] sm:text-3xl">
              客製化訂製流程
            </h2>
          </div>

          <p className="max-w-md text-sm leading-relaxed text-[#5C5C5C]">
            透明清楚的四階段作業流程，從初次評估到專車到府定位安裝，每個環節皆由專人對接把關。
          </p>
        </div>

        {/* 桌機版 4 步驟橫向時間軸 / 手機版自動轉為垂直時間軸 */}
        <div className="relative mt-12">
          {/* 桌機版水平連接細線 */}
          <div
            className="pointer-events-none absolute top-6 right-0 left-0 hidden h-px bg-[#E5E0D8] lg:block"
            aria-hidden="true"
          />

          {/* 手機／平板版左側垂直連接細線 */}
          <div
            className="pointer-events-none absolute top-6 bottom-6 left-6 w-px bg-[#E5E0D8] lg:hidden"
            aria-hidden="true"
          />

          <ol className="grid grid-cols-1 gap-8 lg:grid-cols-4 lg:gap-7">
            {PROCESS_STEPS.map((item) => {
              const Icon = item.icon
              return (
                <li
                  key={item.step}
                  className="relative flex gap-5 lg:flex-col lg:gap-6"
                >
                  {/* 步驟節點圖示 */}
                  <div className="relative z-10 flex h-12 w-12 shrink-0 items-center justify-center border border-[#3E2C23] bg-[#FAF9F6] text-[#3E2C23]">
                    <Icon className="h-5 w-5 stroke-[1.5]" />
                  </div>

                  {/* 步驟內容卡片 */}
                  <div className="flex-1 border border-[#E5E0D8] bg-[#FAF9F6] p-5 sm:p-6">
                    <p className="text-[11px] font-medium tracking-[0.2em] text-[#3E2C23]">
                      {item.step}
                    </p>
                    <h3 className="mt-2 text-base leading-snug font-medium tracking-wide text-[#1C1C1C]">
                      {item.title}
                    </h3>
                    <p className="mt-1.5 text-xs font-medium tracking-wide text-[#3E2C23]">
                      {item.summary}
                    </p>
                    <div className="my-3.5 h-px w-full bg-[#E5E0D8]" />
                    <p className="text-xs leading-relaxed text-[#5C5C5C] sm:text-[13px]">
                      {item.detail}
                    </p>
                  </div>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
    </section>
  )
}
