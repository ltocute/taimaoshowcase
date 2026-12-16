import fs from 'node:fs/promises'
import path from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const ROOT_DIR = path.resolve(__dirname, '..')

const DIST_DIR = path.join(ROOT_DIR, 'dist')
const SSR_DIR = path.join(ROOT_DIR, 'dist-ssr')
const INDEX_HTML_PATH = path.join(DIST_DIR, 'index.html')
const SSR_ENTRY_PATH = path.join(SSR_DIR, 'entry-server.js')

const ROOT_PLACEHOLDER = '<div id="root"></div>'

async function prerender() {
  const ssrModuleUrl = pathToFileURL(SSR_ENTRY_PATH).href
  const { render } = await import(ssrModuleUrl)

  if (typeof render !== 'function') {
    throw new Error('SSR entry does not export a render() function.')
  }

  const template = await fs.readFile(INDEX_HTML_PATH, 'utf8')
  if (!template.includes(ROOT_PLACEHOLDER)) {
    throw new Error(`找不到預渲染掛載點：${ROOT_PLACEHOLDER}`)
  }

  const appHtml = render()
  const finalHtml = template.replace(
    ROOT_PLACEHOLDER,
    `<div id="root">${appHtml}</div>`,
  )

  await fs.writeFile(INDEX_HTML_PATH, finalHtml, 'utf8')
  await fs.rm(SSR_DIR, { recursive: true, force: true })

  console.log(
    `✓ 靜態預渲染完成：dist/index.html 已寫入 ${(appHtml.length / 1024).toFixed(1)} KB 首屏與全站語意化 HTML（總計 ${(finalHtml.length / 1024).toFixed(1)} KB）`,
  )
}

prerender().catch((error) => {
  console.error('靜態預渲染失敗：', error)
  process.exit(1)
})
