const {chromium}=require('playwright')
const assert=require('node:assert/strict')
async function run(){
 const {render,review}=await import('../report.mjs')
 const {scan,inspect}=await import('../studio.mjs')
 const data=scan('examples/review.html')
 const pages=await inspect('examples/review.html')
 assert.deepEqual(pages.map(p=>p.width),[320,390,768,1440])
 const rows=review(pages,'en')
 assert.deepEqual(rows.find(r=>r.evidence.includes('check-contrast')).widths,[320,390,768,1440])
 assert.equal(rows.filter(r=>r.kind==='layout').length,2)
 data.findings[0].signals[0].match='</pre><img src=x onerror=alert(1)>'
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
 try{
  const page=await browser.newPage()
  const errors=[]
  page.on('pageerror',e=>errors.push(e.message))
  for(const [input,lang] of [[data,'ru'],[pages,'en']]){
   await page.setContent(render(input,lang,'test'))
   assert.equal(await page.locator('img').count(),0)
   for(const width of [320,390,768,1440]){
    await page.setViewportSize({width,height:850})
    assert.ok(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),'overflow '+width)
   }
   await page.locator('nav button').nth(1).click()
   assert.equal(await page.locator('nav [aria-pressed=true]').count(),1)
   const visible=await page.locator('article:visible').count()
   assert.ok(visible>0&&visible<await page.locator('article').count())
   await page.fill('input','no-match-example')
   assert.ok(await page.isVisible('#empty'))
   await page.fill('input','')
   assert.equal(await page.locator('article:visible').count(),visible)
  }
  await page.setContent(render({files:0,skipped:0,issues:[],findings:[]},'en'))
  assert.ok(await page.isVisible('#empty'))
  assert.deepEqual(errors,[])
  console.log('Reports OK: 2 languages, 4 widths, grouping, filters, safe excerpts, empty state')
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
