// Serialized by Playwright. Keep this function self-contained.
export function inspectInterface(){
 const findings=[], seen=new Map(), skipped={complexPaint:0,capped:false}
 const rgb=s=>s.match(/^rgb\((\d+), (\d+), (\d+)\)$/)?.slice(1).map(Number)
 const lum=arr=>arr.reduce((sum,n,i)=>{
   const x=n/255
   return sum+[.2126,.7152,.0722][i]*(x<=.04045?x/12.92:((x+.055)/1.055)**2.4)
 },0)
 const selector=el=>{
   const parts=[]
   for(let n=el;n&&n!==document.body;n=n.parentElement){
     if(n.id){parts.unshift('#'+CSS.escape(n.id));break}
     parts.unshift(n.localName+':nth-child('+([...n.parentElement.children].indexOf(n)+1)+')')
   }
   return parts.join(' > ')||'body'
 }
 const add=(el,rule,details={})=>findings.push({rule,selector:selector(el),...details})
 const text=el=>el?.innerText?.replace(/\s+/g,' ').trim()||''
 const labels=el=>el.getAttribute('aria-label')?.trim()||el.getAttribute('aria-labelledby')?.split(/\s+/).map(id=>document.getElementById(id)?.textContent).join(' ').trim()
 const active=el=>el.getClientRects().length&&el.checkVisibility?.({opacityProperty:true,visibilityProperty:true})!==false
 let examined=0
 for(const el of document.querySelectorAll('body *')){
   if(++examined>5000||findings.length>=150){skipped.capped=true;break}
   if(!active(el)||el.closest('template,script,style,pre,code,blockquote,svg'))continue
   if(el.matches('input[placeholder],textarea[placeholder]')&&!el.labels?.length&&!labels(el)&&!el.title)add(el,'placeholder-only')
   if(el.matches('button,a[href],[role=button]')){
     const name=labels(el)||text(el)||el.title||el.querySelector('img[alt]')?.alt
     if(!name)add(el,'check-control-name')
     if(el.matches('a[href]')&&/^(learn more|read more|подробнее|узнать больше|далее)$/i.test(name)){
       const surrounding=text(el.closest('p,li,td,dd'))
       if(!surrounding||surrounding===name)add(el,'check-link-context',{name})
     }
   }
   if(el.matches('section,article')){
     const children=[...el.children].filter(active)
     const heading=el.querySelector('h1,h2,h3')
     if(heading&&children.length>=3){
       const key=children.map(c=>c.localName).join('/')
       if(!seen.has(key))seen.set(key,[])
       seen.get(key).push(el)
     }
   }
   if(![...el.childNodes].some(n=>n.nodeType===3&&n.data.trim())||el.closest(':disabled,[aria-disabled=true]'))continue
   const style=getComputedStyle(el),fg=rgb(style.color)
   let bg,complex=!fg||style.textShadow!=='none'
   for(let p=el;p;p=p.parentElement){
     const c=getComputedStyle(p)
     if(Number(c.opacity)!==1||c.filter!=='none'||c.mixBlendMode!=='normal'||c.backdropFilter!=='none'){complex=true;break}
     if(bg)continue
     if(c.backgroundImage!=='none'){complex=true;break}
     if(c.backgroundColor==='rgba(0, 0, 0, 0)')continue
     bg=rgb(c.backgroundColor)
     if(!bg){complex=true;break}
   }
   if(complex||!bg){skipped.complexPaint++;continue}
   const a=lum(fg),b=lum(bg),ratio=(Math.max(a,b)+.05)/(Math.min(a,b)+.05)
   const px=parseFloat(style.fontSize)
   const minimum=px>=24||(px>=56/3&&Number(style.fontWeight)>=700)?3:4.5
   if(ratio<minimum)add(el,'check-contrast',{ratio:Number(ratio.toFixed(4)),minimum,fg,bg})
 }
 for(const [structure,group] of seen)if(group.length>=3)add(group[0],'repeated-layout',{structure,count:group.length,review:'Check whether these sections answer distinct questions. Comparable items are intentional.'})
 return {findings,skipped}
}
