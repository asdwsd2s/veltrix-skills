// Optional integration test. Requires a local Playwright installation.
const { chromium } = require('playwright')
const assert = require('node:assert/strict')
const {readFileSync} = require('node:fs')
const {join} = require('node:path')
const {pathToFileURL} = require('node:url')
const probe = readFileSync(join(__dirname,'../skills/veltrix-visual-qa/scripts/layout-probe.js'),'utf8')
async function check() {
  const browser = await chromium.launch({executablePath:process.env.CHROME_PATH || undefined})
  try {
    const page = await browser.newPage()
    await page.goto(pathToFileURL(join(__dirname,'fixture.html')).href)
    for (const width of [320,390,480,768,1280]) {
      await page.setViewportSize({width,height:844})
      for (const fluid of [false,true]) {
        await page.locator('main').evaluate((el,flag)=>el.classList.toggle('fluid',flag),fluid)
        const result = await page.evaluate(probe)
        const expected = fluid ? 0 : Math.max(0,480-width)
        assert.equal(result.overflowPx,expected)
        if (expected) assert.ok(result.candidates.some(c=>c.tag==='main' && !c.boundary))
        if (width < 768) assert.ok(result.candidates.some(c=>c.boundary?.overflow==='auto'))
        console.log(width, fluid ? 'fluid' : 'fixed', result.overflowPx+'px')
      }
    }
  } finally { await browser.close() }
}
check().catch(e=>{console.error(e);process.exitCode=1})
