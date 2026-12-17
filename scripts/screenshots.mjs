import { chromium } from 'playwright'
import { mkdirSync } from 'node:fs'
import { projects } from '../src/data/projects.js'
import { slugify } from '../src/data/slugify.js'

mkdirSync('public/projects', { recursive: true })

const browser = await chromium.launch()
const context = await browser.newContext({ viewport: { width: 1280, height: 800 } })

for (const p of projects) {
  if (!p.live) {
    console.log(`skip  ${p.title} (no live link)`)
    continue
  }
  const page = await context.newPage()
  try {
    await page.goto(p.live, { waitUntil: 'load', timeout: 45000 })
    await page.waitForTimeout(3000) // نستنى الأنيميشن والصور
    await page.screenshot({
      path: `public/projects/${slugify(p.title)}.jpg`,
      type: 'jpeg',
      quality: 78,
    })
    console.log(`ok    ${p.title}`)
  } catch (e) {
    console.log(`FAIL  ${p.title}: ${e.message}`)
  } finally {
    await page.close()
  }
}

await browser.close()