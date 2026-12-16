import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath } from 'node:url'
import sharp from 'sharp'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT_DIR = path.resolve(__dirname, '..')

const INPUT_DIR = path.join(ROOT_DIR, 'raw-photos')
const OUTPUT_DIR = path.join(ROOT_DIR, 'public', 'images')

const MAX_WIDTH = 1600
const WEBP_QUALITY = 82
const SUPPORTED_EXTENSIONS = new Set(['.jpg', '.jpeg', '.png', '.webp', '.avif', '.tiff'])

function formatKB(bytes) {
  return `${(bytes / 1024).toFixed(1)} KB`
}

async function optimizeImages() {
  try {
    await fs.access(INPUT_DIR)
  } catch {
    console.error(`找不到來源資料夾：${INPUT_DIR}`)
    process.exit(1)
  }

  await fs.mkdir(OUTPUT_DIR, { recursive: true })

  const entries = await fs.readdir(INPUT_DIR, { withFileTypes: true })
  const imageFiles = entries
    .filter((entry) => entry.isFile())
    .map((entry) => entry.name)
    .filter((name) => SUPPORTED_EXTENSIONS.has(path.extname(name).toLowerCase()))
    .sort((a, b) => a.localeCompare(b, 'en', { numeric: true }))

  if (imageFiles.length === 0) {
    console.log('raw-photos/ 資料夾內沒有可轉換的圖片檔案。')
    return
  }

  console.log(`開始轉換 ${imageFiles.length} 張圖片（最大寬度 ${MAX_WIDTH}px、WebP 品質 ${WEBP_QUALITY}%）...\n`)

  let totalInputBytes = 0
  let totalOutputBytes = 0

  for (const fileName of imageFiles) {
    const inputPath = path.join(INPUT_DIR, fileName)
    const baseName = path.basename(fileName, path.extname(fileName)).toLowerCase()
    const outputFileName = `${baseName}.webp`
    const outputPath = path.join(OUTPUT_DIR, outputFileName)

    const inputStat = await fs.stat(inputPath)
    totalInputBytes += inputStat.size

    const info = await sharp(inputPath)
      .rotate()
      .resize({
        width: MAX_WIDTH,
        withoutEnlargement: true,
      })
      .webp({ quality: WEBP_QUALITY })
      .toFile(outputPath)

    totalOutputBytes += info.size

    const savedPercent = ((1 - info.size / inputStat.size) * 100).toFixed(1)
    console.log(
      `✓ ${fileName.padEnd(14)} -> ${outputFileName.padEnd(14)} | ${String(info.width).padStart(4)}×${String(info.height).padEnd(4)} | ${formatKB(inputStat.size).padStart(9)} -> ${formatKB(info.size).padStart(8)} (-${savedPercent}%)`
    )
  }

  const totalSaved = ((1 - totalOutputBytes / totalInputBytes) * 100).toFixed(1)
  console.log('\n轉換完成！')
  console.log(`輸出目錄：${OUTPUT_DIR}`)
  console.log(`總大小：${formatKB(totalInputBytes)} -> ${formatKB(totalOutputBytes)}（節省 ${totalSaved}%）`)
}

optimizeImages().catch((error) => {
  console.error('圖片轉檔發生錯誤：', error)
  process.exit(1)
})
