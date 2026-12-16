export type ProjectCategory = '公仔模型' | '商業空間' | '精品酒櫃' | '居家展示'

export interface ProjectItem {
  id: string
  title: string
  category: ProjectCategory
  dimensions: string
  materials: string
  location: string
  image: string
  description: string
}

export const PROJECT_CATEGORIES: readonly ProjectCategory[] = [
  '公仔模型',
  '商業空間',
  '精品酒櫃',
  '居家展示',
] as const

export const PROJECTS: ProjectItem[] = [
  {
    id: 'CASE-01',
    title: '雙聯式純白鏡背公仔展示櫃',
    category: '公仔模型',
    dimensions: '寬 240 × 深 45 × 高 200 cm',
    materials: '霧面純白木作貼皮 ＋ 8mm 強化清玻璃 ＋ 明鏡背板 ＋ 嵌入式 LED 崁燈與底燈箱',
    location: '台北大安區・私人收藏室',
    image: '/images/case-01.webp',
    description:
      '採用左右雙座並聯規劃，搭配高反射明鏡背板與上下雙向光源，大幅提升高密度收藏的視覺通透度，並以鋁框滑門兼顧防塵與拿取便利性。',
  },
  {
    id: 'CASE-02',
    title: '純白五層高密度手辦收藏櫃',
    category: '公仔模型',
    dimensions: '寬 120 × 深 45 × 高 200 cm',
    materials: '純白耐磨木作板材 ＋ 8mm 強化玻璃層板 ＋ 全明鏡背板 ＋ 頂部 LED 崁燈與底燈',
    location: '新北板橋區・個人書房',
    image: '/images/case-02.webp',
    description:
      '針對中小型角色公仔比例客製五層等距空間，底層配置柔光燈板消除陰影死角，細緻收邊框體讓櫃體自然融入居家牆面。',
  },
  {
    id: 'CASE-03',
    title: '簡約純白鋼彈模型玻璃展示櫃',
    category: '公仔模型',
    dimensions: '寬 130 × 深 50 × 高 200 cm',
    materials: '霧白木作框體 ＋ 8mm 強化玻璃 ＋ 雙條式底部燈箱 ＋ 防塵無框推拉玻璃門',
    location: '桃園中壢區・住宅臥室',
    image: '/images/case-03.webp',
    description:
      '專為展開翼幅較寬的機體模型加寬跨距與層高，上下雙層補光凸顯塗裝金屬光澤，推拉門軌道順滑靜音且密合防塵。',
  },
  {
    id: 'CASE-04',
    title: '深胡桃紅木大型雕像展示櫃',
    category: '居家展示',
    dimensions: '寬 135 × 深 65 × 高 195 cm',
    materials: '深胡桃紅木皮 ＋ 10mm 高承重強化玻璃 ＋ 鋁合金可調立柱 ＋ 雙側直立 LED 燈條',
    location: '台北信義區・私人收藏室',
    image: '/images/case-04.webp',
    description:
      '以沉穩深胡桃木作收邊搭配加厚承重層板，專為高單價大型雕像打造穩固結構；側邊直立燈條結合頂部聚光與安全玻璃鎖，展現藝廊級陳列氣度。',
  },
  {
    id: 'CASE-05',
    title: '霧面黑三連座商業空間展示櫃',
    category: '商業空間',
    dimensions: '寬 300 × 深 55 × 高 210 cm',
    materials: '霧面黑木作烤漆 ＋ 8mm 強化清玻璃 ＋ 三區獨立側邊燈條 ＋ 嵌入式頂部 LED',
    location: '台中西區・特色主題餐廳',
    image: '/images/case-05.webp',
    description:
      '為商業營業空間量身訂製三連座落地展示牆，沉穩霧面黑框體自然區隔用餐動線，全視角高亮補光成為店內最具記憶點的視覺焦點。',
  },
  {
    id: 'CASE-06',
    title: '霧面黑加寬加深怪獸雕像展示櫃',
    category: '公仔模型',
    dimensions: '寬 200 × 深 70 × 高 185 cm',
    materials: '霧面黑木作收邊 ＋ 10mm 強化玻璃層板 ＋ 鏡面背板 ＋ 雙排 LED 崁燈與大面積底燈',
    location: '新竹竹北市・住宅起居室',
    image: '/images/case-06.webp',
    description:
      '針對長尾與寬座大型怪獸雕像特製 70cm 深度結構，強化跨距支撐不變形，附鎖式無框玻璃滑門讓藏品兼具安全與無遮蔽賞玩體驗。',
  },
  {
    id: 'CASE-07',
    title: '霧面黑整牆式燈箱與雕像展演櫃',
    category: '商業空間',
    dimensions: '寬 320 × 深 60 × 高 215 cm',
    materials: '霧面黑木作櫃體 ＋ 10mm 強化玻璃 ＋ 客製分格電源隱藏走線 ＋ 頂底雙向暖白 LED',
    location: '台北松山區・私人接待會所',
    image: '/images/case-07.webp',
    description:
      '整合左側獨立場景燈箱與右側大型雕像展示區，全櫃體預埋獨立電源與隱藏走線槽，俐落黑框線條營造精品展間般的沉浸氛圍。',
  },
  {
    id: 'CASE-08',
    title: '霧面黑三層獨立鎖橫式 GK 重載櫃',
    category: '公仔模型',
    dimensions: '寬 210 × 深 65 × 高 225 cm',
    materials: '霧面黑重載木作結構 ＋ 8mm 強化玻璃滑門 ＋ 每層獨立崁燈與專屬防塵鎖',
    location: '高雄鼓山區・私人收藏展間',
    image: '/images/case-08.webp',
    description:
      '採用實心木作層板橫向承重設計，徹底消除大型樹脂雕像長期擺放的下陷疑慮；三層獨立開關與玻璃門鎖，兼顧展示美學與日常維護。',
  },
  {
    id: 'CASE-09',
    title: '純白嵌入式雙座居家展示櫃',
    category: '居家展示',
    dimensions: '寬 220 × 深 50 × 高 205 cm',
    materials: '霧白木作板材 ＋ 8mm 強化清玻璃 ＋ 明鏡背板 ＋ 嵌入式暖白 LED 崁燈與底燈箱',
    location: '新北林口區・住宅客廳',
    image: '/images/case-09.webp',
    description:
      '依現場牆面寬度精準丈量施作，左右雙區可分別陳列盒裝精品與大型藏品，柔和白色木作框體與居家室內裝潢無縫銜接。',
  },
  {
    id: 'CASE-10',
    title: '霧面黑三層加長型大型雕像壁櫃',
    category: '公仔模型',
    dimensions: '寬 260 × 深 65 × 高 215 cm',
    materials: '霧面黑高剛性木作板材 ＋ 8mm 強化玻璃推拉門 ＋ 明鏡背板 ＋ 嵌入式獨立燈控開關',
    location: '台南安平區・透天收藏室',
    image: '/images/case-10.webp',
    description:
      '大跨距三層橫式格局提供充裕的群像陳列空間，底座整合牆面級獨立照明開關，搭配多點式暖白 LED 投射，完整呈現每件作品的立體層次。',
  },
  {
    id: 'CASE-11',
    title: '霧灰白五層可調式側燈展示櫃',
    category: '居家展示',
    dimensions: '寬 150 × 深 50 × 高 200 cm',
    materials: '霧灰白木作貼皮 ＋ 8mm 強化玻璃 ＋ 雙排金屬可調式層板柱 ＋ 四側直立 LED 燈條',
    location: '台北內湖區・現代公寓書房',
    image: '/images/case-11.webp',
    description:
      '配置高彈性金屬孔柱系統，可隨不同時期的收藏高度自由調整層距；搭配四向直立柔光燈條與底燈，使每層細節均勻清晰。',
  },
  {
    id: 'CASE-12',
    title: '極簡純白附下櫃收納玻璃精品櫃',
    category: '精品酒櫃',
    dimensions: '寬 125 × 深 55 × 高 210 cm',
    materials: '霧面純白木作 ＋ 8mm 強化玻璃層板 ＋ 全高明鏡背板 ＋ 下層滑門收納櫃 ＋ 側邊 LED 燈條',
    location: '台北中山區・住宅餐酒區',
    image: '/images/case-12.webp',
    description:
      '上層以四向通透強化玻璃搭配高顯色直立燈條展示珍藏名酒與器皿，下層結合木作推拉收納櫃藏納備品與酒盒，並附玻璃門鎖提升安全性。',
  },
  {
    id: 'CASE-13',
    title: '淺橡木雙層加高布袋戲偶典藏櫃',
    category: '居家展示',
    dimensions: '寬 160 × 深 50 × 高 205 cm',
    materials: '天然淺橡木紋木作 ＋ 8mm 強化清玻璃 ＋ 明鏡背板 ＋ 無框附鎖推拉玻璃門',
    location: '彰化員林市・透天玄關梯廳',
    image: '/images/case-13.webp',
    description:
      '專為台灣傳統工藝布袋戲偶訂製的雙層加高淨空設計，溫潤淺橡木收邊與高透玻璃相互襯托，有效隔絕濕氣灰塵並完整呈現華麗戲服細節。',
  },
]
