import {inspectInterface} from './skills/veltrix-anti-slop/interface.mjs'
import {audit,visualProbe} from './skills/veltrix-anti-slop/audit.mjs'
import {readFileSync, readdirSync, lstatSync, realpathSync} from 'node:fs'
import {join,relative,extname} from 'node:path'
import {createRequire} from 'node:module'
import {pathToFileURL} from 'node:url'
import {route} from './skills/veltrix-orchestrator/route.mjs'

const briefs = {
  portfolio: ['Which project shows the skill I need?', 'Lead with one real case, an annotated decision and a direct demo. Keep filters on return.', 'Open the second preview, rotate, close and verify the list position.'],
  beauty: ['Who provides this treatment and what does it cost?', 'Pair approved work samples with service duration, transparent prices and specialist availability.', 'Change the service and verify the booking summary before submission.'],
  shop: ['Will this variant fit and when can it arrive?', 'Keep scale, variant, price and delivery together. Reserve image space and announce stock changes.', 'Select the last variant with the keyboard and check the price after Back.'],
  saas: ['Can this solve my task?', 'Show one input and its real output in the first screen. Disclose plan limits near the action.', 'Complete the sample without an account or clearly label the sign-in step.'],
  clinic: ['Can I find the right service and contact the clinic?', 'Use verified credentials, clear location and readable appointment details. Avoid collecting clinical details in generic forms.', 'Check keyboard navigation and error recovery using synthetic data only.'],
  local: ['Do you serve this area?', 'Show verified coverage, price basis and hours before the contact action. Include a text alternative to the map.', 'Test an unsupported postcode and ensure there is a clear next step.'],
  education: ['Is this course at my level?', 'Put a sample lesson beside prerequisites and the time commitment.', 'Verify keyboard playback, captions and the next lesson on a small screen.'],
  events: ['Where and when is it?', 'Give dates, time zone, venue and access details before registration.', 'Try a sold-out event and inspect the calendar entry across time zones.']
}
export function design(key) {
  if (!key) return Object.keys(briefs)
  if (!Object.hasOwn(briefs,key)) throw Error('Unknown brief. Run design for available names.')
  const [question,layout,verify] = briefs[key]
  return {question,layout,verify}
}

function readManifest(dir) {
  const file=join(dir,'package.json')
  const info=lstatSync(file,{throwIfNoEntry:false})
  if (!info?.isFile()) return {}
  if (info.size>1024*1024) throw Error('Project manifest too large')
  return JSON.parse(readFileSync(file,'utf8').replace(/^\uFEFF/,''))
}

export function suggest(text,dir) {
  const excludeGsap=/(?:without|no|без)\s+gsap\b/i.test(text)
  text=text.replace(/(?:without|no|без)\s+gsap\b/gi,'')
  if (!dir) return route(text)
  const pkg=readManifest(realpathSync(dir))
  const dependencies={...pkg.dependencies,...pkg.devDependencies}
  const stack=['next','react','vue','svelte','astro','gsap','three','tailwindcss','playwright'].filter(x=>Object.hasOwn(dependencies,x))
  const base=route(text)
  const extra=[]
  if (base.steps.includes('veltrix-motion') && stack.includes('gsap') && !excludeGsap) extra.push('GSAP')
  if (stack.includes('three') && /viewer|модел|сцен[ау]/i.test(text)) extra.push('Three.js')
  if (stack.includes('next') && /metadata|метаданн/i.test(text)) extra.push('SEO')
  return {...route([text,...extra].join(' ')),stack,contextHints:extra}
}

const checks=[
  ['empty-link',/href\s*=\s*["']#["']/gi,'Verify the action or use a button.'],
  ['generic-copy',/lorem ipsum|unlock your potential|elevate your experience|решения для вашего успеха/giu,'Replace filler with specific proof.'],
  ['fixed-width',/(?:^|[;{\s])width\s*:\s*(?:[4-9]\d{2}|\d{4,})px/gi,'Check phone overflow and responsive overrides.'],
  ['gradients',/(?:radial|linear)-gradient\(/gi,'Check whether repeated treatments obscure hierarchy.',5],
  ['repeated-cards',/class(?:Name)?\s*=\s*["'][^"']*\bcard\b/gi,'Keep comparable choices together. Review unrelated sections.',6]
]

export function scan(target) {
  const root=realpathSync(target)
  const issues=[], findings=[]
  let files=0, skipped=0, bytes=0
  function visit(path) {
    const info=lstatSync(path)
    if(info.isDirectory()) {
      for(const name of readdirSync(path).sort()) {
        if(name.startsWith('.')||['node_modules','dist','build','coverage','vendor','out'].includes(name))continue
        visit(join(path,name))
      }
      return
    }
    if(!info.isFile()||!['.html','.css','.scss','.jsx','.tsx','.vue','.svelte','.astro','.md','.mdx','.txt','.text','.js','.ts','.cjs','.mjs'].includes(extname(path).toLowerCase()))return
    if(info.size>1_000_000||files>=500||bytes+info.size>20_000_000){skipped++;return}
    files++
    bytes+=info.size
    const input=readFileSync(path,'utf8')
    if(input.startsWith('<!doctype html><!-- veltrix:review -->')){files--;bytes-=info.size;return}
    const ext=extname(path).toLowerCase()
    for(const item of audit(input,ext)){
      findings.push({...item,file:relative(root,path)||path.split(/[\\/]/).pop(),id:findings.length+1})
    }
    if(['.md','.txt','.text','.js','.ts','.cjs','.mjs'].includes(ext))return
    for(const [rule,re,advice,min=1] of checks) {
      let count=0,first
      for(const m of input.matchAll(re)){count++;first??=m.index}
      if(count>=min) issues.push({file:relative(root,path)||path.split(/[\\/]/).pop(),line:input.slice(0,first).split('\n').length,rule,count,advice})
    }
  }
  visit(root)
  return {files,skipped,issues,findings}
}

export async function inspect(target) {
  if(!target) throw Error('Supply a trusted local HTML file or a loopback URL')
  const remote=/^https?:\/\//i.test(target)
  const url=remote?new URL(target):pathToFileURL(realpathSync(target))
  if(remote ? !['127.0.0.1','localhost','[::1]'].includes(url.hostname) : !/\.html?$/i.test(url.pathname))throw Error('Expected local HTML or loopback')
  const require=createRequire(join(process.cwd(),'package.json'))
  let chromium
  try { ({chromium}=require('playwright')) } catch {throw Error('Install Playwright in the current project and its Chromium browser.')}
  const probe=readFileSync(new URL('./skills/veltrix-visual-qa/scripts/layout-probe.js',import.meta.url),'utf8')
  const browser=await chromium.launch({executablePath:process.env.CHROME_PATH||undefined})
  const results=[]
  const analyzed=new Map()
  try {
    for(const width of [320,390,768,1440]) {
      const page=await browser.newPage({viewport:{width,height:844},serviceWorkers:'block',reducedMotion:'reduce'})
      let blocked=0, errors=0
      page.on('pageerror',()=>errors++)
      await page.route('**/*',r=>{
        const req=r.request(), u=new URL(req.url())
        if((remote?u.origin===url.origin:u.protocol==='file:')&&['GET','HEAD'].includes(req.method()))return r.continue()
        blocked++
        return r.abort()
      })
      const res=await page.goto(url.href,{waitUntil:'load',timeout:15000})
      if(res && !res.ok()) throw Error('Page returned '+res.status())
      await page.evaluate(()=>document.fonts.ready.then(()=>true))
      const layout=await page.evaluate(probe)
      const semantics=await page.evaluate(()=>({
        h1:document.querySelectorAll('h1').length,
        missingAlt:document.querySelectorAll('img:not([alt])').length,
        emptyButtons:[...document.querySelectorAll('button')].filter(b=>!b.innerText.trim()&&!b.hasAttribute('aria-label')&&!b.hasAttribute('aria-labelledby')&&!b.querySelector('img[alt]')).length
      }))
      const visual=await page.evaluate(visualProbe)
      const regions=await page.evaluate(()=>{
        const selector='header,main,section,article,footer'
        const groups=new Map()
        const walker=document.createTreeWalker(document.body,NodeFilter.SHOW_TEXT)
        for(let n=walker.nextNode();n;n=walker.nextNode()){
          const el=n.parentElement
          if(!n.data.trim()||el.closest('pre,code,blockquote,script,style')||!el.getClientRects().length||getComputedStyle(el).visibility!=='visible'||el.checkVisibility?.({opacityProperty:true})===false)continue
          const key=el.closest('p,li,'+selector)||document.body
          if(!groups.has(key))groups.set(key,[])
          groups.get(key).push(n.data.trim())
        }
        const nodes=new Map([...document.querySelectorAll("p,li,"+selector)].map((el,i)=>[el,i]))
        return [...groups].map(([el,parts])=>({element:el.localName,index:nodes.get(el)??-1,text:parts.join('\n')}))
      })
      const copy=regions.flatMap(({element,index,text})=>{
        if(!analyzed.has(text))analyzed.set(text,audit(text))
        return analyzed.get(text).map(f=>({...f,element,index}))
      })
        .map((f,i)=>({...f,id:i+1}))
      const checks=await page.evaluate(inspectInterface)
      results.push({checks,visual,copy,...layout,...semantics,blocked,errors})
      await page.close()
    }
  } finally {await browser.close()}
  return results
}
