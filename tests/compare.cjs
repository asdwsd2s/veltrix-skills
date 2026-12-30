const { chromium } = require('playwright')
const {join} = require('node:path')
const {pathToFileURL} = require('node:url')
const assert = require('node:assert/strict')

async function compare(){
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined})
  try {
    const rows=[]
    for (const file of ['store','plain','guided']){
      for(const width of [320,390,520,1280]){
        const page=await browser.newPage({viewport:{width,height:844}})
        await page.goto(pathToFileURL(join(__dirname,'../examples',file+'.html')).href)
        const metrics=await page.evaluate(()=>{
          const nav=document.querySelector('nav')
          const action=document.querySelector('footer button').getBoundingClientRect()
          return {
            overflow:document.documentElement.scrollWidth-innerWidth,
            pickerScroll:nav.scrollWidth-nav.clientWidth,
            actionVisible:action.right<=innerWidth&&action.bottom<=innerHeight
          }
        })
        for(const [i,price] of [32,45,64,92].entries()){
          const b=page.locator('nav button').nth(i)
          await b.focus()
          await page.keyboard.press('Enter')
          assert.equal(await b.getAttribute('aria-pressed'),'true')
          assert.equal(await page.locator('strong').innerText(),'$'+price)
        }
        if(file!=='store'){
          assert.equal(metrics.overflow,0)
          assert.equal(metrics.actionVisible,true)
          assert.equal(await page.evaluate(()=>scrollX),0)
        }
        rows.push({file,width,...metrics})
        await page.close()
      }
    }
    console.log(browser.version())
    console.table(rows)
  } finally {await browser.close()}
}
compare().catch(error=>{console.error(error);process.exitCode=1})
