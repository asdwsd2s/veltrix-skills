const assert=require('node:assert/strict')
const {chromium}=require('playwright')
async function run(){
 const {inspectInterface}=await import('../skills/veltrix-anti-slop/interface.mjs')
 const browser=await chromium.launch({executablePath:process.env.CHROME_PATH})
 try{
  const page=await browser.newPage()
  await page.setContent(`<body style="background:white">
   <p id="small" style="color:#777">Small</p>
   <p style="color:#777;font-size:24px">Large</p>
   <p style="background:linear-gradient(white,grey);color:#aaa">Complex</p>
   <input placeholder="Name"><label>Email<input placeholder="Email"></label>
   <a href="/">Подробнее</a><p>Доставка <a href="/">Подробнее</a></p>
   ${'<section><h2>Plan</h2><p>Details</p><button>Buy</button></section>'.repeat(3)}`)
  const {findings,skipped}=await page.evaluate(inspectInterface)
  assert.deepEqual(findings.map(x=>x.rule),['check-contrast','placeholder-only','check-link-context','repeated-layout'])
  assert.equal(findings[0].selector,'#small')
  assert.equal(skipped.complexPaint,1)
  console.log('Chrome checks passed',findings[0].ratio)
 }finally{await browser.close()}
}
run().catch(e=>{console.error(e);process.exitCode=1})
