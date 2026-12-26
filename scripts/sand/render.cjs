// Draws the raked sand on the massage page and saves it as pictures in public/media/sand.
// The site only shows the finished pictures: nothing here runs in the visitor's browser.
// Run it again only when the sand itself should change:
//   node scripts/sand/render.cjs
const path = require('node:path')
const fs = require('node:fs')
const { chromium } = require('playwright')

const OUT = path.join(__dirname, '../../public/media/sand')
const TINT = [0.825, 0.785, 0.715]

// name: [width, height, pixels per CSS pixel, webp quality, how the sand is raked]
const PICTURES = {
  // First screen of the massage page. The paw is held at the right edge, and the sand is
  // smooth under the words on the left and under the menu at the top.
  'tass-bred': [2160, 900, 1, 0.4, { paw: [1798, 512, 350, 0.26], spacing: 28, depth: [5, 5], rings: 5, calm: [1260, 1580, 84, 150] }],
  // The same on a tablet and a phone: smooth above, the paw below.
  'tass-hog': [1100, 1300, 1, 0.4, { paw: [550, 1016, 300, 0.24], spacing: 24, depth: [4.6, 4.6], rings: 5, pawDepth: 15, calm: [0, 0, 630, 740] }],
  'tass-telefon': [480, 1000, 1.6, 0.4, { paw: [240, 818, 182, 0.24], spacing: 18, depth: [3.6, 3.6], rings: 4, pawDepth: 14, calm: [0, 0, 580, 670] }],
  // The small picture beside Body.
  'tass-liten': [560, 300, 1.5, 0.5, { paw: [280, 155, 168, 0.26], spacing: 17, depth: [3.4, 3.4], rings: 6, pawDepth: 10 }],
  // From the lightest massage on the left to the deepest on the right.
  'djup': [1920, 440, 1, 0.5, { spacing: 28, depth: [0.45, 9.5] }],
  'djup-telefon': [430, 230, 1.8, 0.45, { spacing: 18, depth: [0.4, 8] }],
  // One strip for each kind of massage, for a phone.
  'djup-1': [640, 150, 1.5, 0.45, { spacing: 18, depth: [0.65, 0.65], seed: 2 }],
  'djup-2': [640, 150, 1.5, 0.45, { spacing: 18, depth: [1.9, 1.9], seed: 3 }],
  'djup-3': [640, 150, 1.5, 0.45, { spacing: 18, depth: [3.6, 3.6], seed: 4 }],
  'djup-4': [640, 150, 1.5, 0.45, { spacing: 18, depth: [6.5, 6.5], seed: 5 }],
}

;(async () => {
  const only = process.argv.slice(2)
  const names = Object.keys(PICTURES).filter((name) => only.length === 0 || only.includes(name))
  fs.mkdirSync(OUT, { recursive: true })
  const browser = await chromium.launch({
    args: ['--use-gl=angle', '--use-angle=swiftshader', '--enable-unsafe-swiftshader'],
  })
  const page = await browser.newPage()
  await page.addScriptTag({ path: path.join(__dirname, 'sand.js') })
  for (const name of names) {
    const [width, height, dpr, quality, sand] = PICTURES[name]
    const data = await page.evaluate(
      ({ width, height, dpr, quality, sand }) => {
        const canvas = document.createElement('canvas')
        canvas.style.cssText = `position:absolute;left:0;top:0;width:${width}px;height:${height}px`
        document.body.append(canvas)
        window.drawSand(canvas, { ...sand, dpr })
        const url = canvas.toDataURL('image/webp', quality)
        canvas.remove()
        return url
      },
      { width, height, dpr, quality, sand: { tint: TINT, ...sand } },
    )
    const file = path.join(OUT, `${name}.webp`)
    fs.writeFileSync(file, Buffer.from(data.split(',')[1], 'base64'))
    console.log(name, Math.round(width * dpr), 'x', Math.round(height * dpr), Math.round(fs.statSync(file).size / 1024), 'kB')
  }
  await browser.close()
})()
