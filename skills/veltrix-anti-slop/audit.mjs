import {extra} from './editorial.mjs'
import {readFileSync} from 'node:fs'
import {extname} from 'node:path'
import {pathToFileURL} from 'node:url'

const rules={
 copy:{
  hype:/\b(unlock|elevate|empower|delve|showcase|testament|game.changer|next.level|seamless|cutting.edge|revolutionary|ai.powered|effortless|powerful|ultimate|robust|intelligent)\b|уникальн\p{L}* решен\p{L}*|инновационн\p{L}*|новый уровень|раскройте потенциал|революционн\p{L}*/iu,
  inflation:/a new era|the future of|fast.paced world|imagine a world|в современном мире|новая эра|будущее уже|представьте мир/i,
  teaser:/plot twist|the result\?|honestly\?|read that again|but that.s not all|результат\?|честно\?|и это ещё не всё|спойлер:/i,
  contrast:/not (just|only) |не просто |это не [^.!?\n]{2,64}(это|а )/i,
  filler:/it is important to note|in order to|at its core|serves as|conduct an analysis|countless|важно отметить|стоит отметить|по своей сути|огромное количество/i,
  cta:/\b(learn more|get started|try now|explore|discover)\b|узнать больше|начать сейчас|попробовать сейчас|подробнее/i,
  decoration:/[🚀🔥✅✨⚡]/u,
  rhythm:/(?:\p{L}{3,18}[.!]\s*){3,}/u,
  dashes:/—| -- /,
  emphasis:/\*\*[^*\n]{1,50}\*\*/
 },
 verify:{
  claim:/trusted by|experts say|industry.leading|\d+(?:[.,]\d+)?(?:x faster|% uptime|k\+ users| раз быстрее)|нам доверяют|эксперты (говорят|считают)|лидер рынка|soc 2|iso 27001|\+\d+% this week/i,
  chat:/great question!|certainly!|i hope this helps|let me know if|knowledge cutoff|отличный вопрос!|как языковая модель|надеюсь,? это поможет|если хотите, я могу/i,
  placeholder:/john doe|johndoe@example\.com|no data available|sarah chen updated|\[real data\]|\[logo\]|нет данных для отображения/i
 },
 design:{
  gradient:/(radial|linear|conic)-gradient\(|bg-gradient-|bg-linear-/i,
  glass:/backdrop-filter\s*:[^;}\n]*blur|backdrop-blur/i,
  pill:/rounded-full|border-radius\s*:\s*(999\d*px|50%)/i,
  glow:/shadow-(xl|2xl)|(?:box|text)-shadow\s*:|drop-shadow\(/i,
  icon:/sparkles?|magic-wand|animate-pulse|ai-orb|dot-grid/i,
  motion:/transition(?:-all|\s*:\s*all)|animate-(bounce|ping)|animation\s*:[^;}\n]*infinite/i,
  template:/bento-grid|grid-cols-3|fake-terminal|stat-card|icon-box/i
 },
 comments:{
  banner:/={5,}|-{6,}|[✅🚀🔒]/u,
  narration:/step \d|шаг \d|initialize |инициализац|main logic|end if|added dark mode/i,
  vague:/todo\s*$|in a real app|в реальном приложении/im
 }
}
for(const [kind,items] of Object.entries(extra))Object.assign(rules[kind],items)
const patterns=Object.fromEntries(Object.entries(rules).map(([kind,group])=>[kind,Object.entries(group).map(([name,re])=>[name,new RegExp(re.source,re.flags+'g')])]))
const advice={
 copy:'Name the actual task, replace hype with proof and use a specific action.',
 verify:'Check the source or demo label. Do not assume falsehood.',
 design:'Inspect this region on screen. Keep only effects with distinct roles.',
 comments:'Remove narration. Preserve intent, risks and workarounds.'
}
const blank=s=>s.replace(/[^\n]/g,' ')
export function audit(input,ext='.txt'){
 const found=[]
 const prose=/^\.(md|mdx|txt|text)$/.test(ext)
 const ui=/^\.(html?|vue|svelte|jsx|tsx|astro|mdx)$/.test(ext)
 let safe=input.replace(/\r\n?/g,'\n').replace(/~~~[\s\S]*?~~~|\x60{3}[\s\S]*?\x60{3}|\x60[^\n\x60]*\x60|^>.*$/gm,blank)
 if(ui||prose)safe=safe.replace(/<(script|pre|code|svg|blockquote|q)\b[^>]*>[\s\S]*?<\/\1>/gi,blank)
 const sheet=/^\.(css|scss)$/.test(ext)
 const blocks=sheet?safe.split(/(?<=\})/):safe.split(/(?=<\/?(?:section|article|header|footer|main|aside|nav|p|li)\b|^#{1,6} |\n[ \t]*\n)/gim)
 const seen=new Map()
 let line=1
 for(const block of blocks){
  function check(kind,body,min){
   if(!body.trim())return
   const signals=[]
   for(const [rule,re] of patterns[kind]){
    const matches=body.matchAll(re)
    let first,count=0
    for(const m of matches){first??=m;count++}
    if(count>=({dashes:3,emphasis:4}[rule]||1)){
     signals.push({rule,count,line:line+body.slice(0,first.index).split('\n').length-1,match:first[0].trim().slice(0,70)})
    }
   }
   if(kind==='copy' && !signals.some(s=>!['dashes','decoration','emphasis','rhythm'].includes(s.rule)))return
   if(signals.length>=min)found.push({id:found.length+1,kind,signals,advice:advice[kind]})
  }
  const clean=block.replace(/<!--[\s\S]*?-->|\/\*[\s\S]*?\*\/|^[ \t]*\/\/.*$/gm,blank)
  const html=clean
  const firstLine=line+(block.match(/^\s*/)[0].match(/\n/g)?.length||0)
  if(ui||prose){
   const text=html.replace(/<style\b[^>]*>[\s\S]*?<\/style>|<[^>\n]+>/gi,blank)
   const normalized=text.replace(/\s+/g,' ').trim().toLowerCase()
   if(normalized.length>=90 && normalized.length<1500 && !/copyright|all rights reserved|все права защищены/i.test(normalized)){
     if(seen.has(normalized))found.push({id:found.length+1,kind:'duplicate',signals:[{line:firstLine,rule:'same-block',match:normalized.slice(0,65),count:1}],firstLine:seen.get(normalized),advice:'Compare the purposes of both blocks.'})
     else seen.set(normalized,firstLine)
   }
   check('copy',text,2)
   check('verify',text,1)
  }
  if(sheet)check('design',html,3)
  if(ui){
    const styles=html.replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi,blank)
    let start=0
    const origin=line
    for(const tag of styles.matchAll(/<[^<>]+>/g)){
      line+=styles.slice(start,tag.index).split('\n').length-1
      start=tag.index
      check('design',tag[0],3)
    }
    line=origin
    for(const match of html.matchAll(/<style\b[^>]*>([\s\S]*?)<\/style>/gi)){
      let offset=line+html.slice(0,match.index).split('\n').length-1
      for(const rule of match[1].split(/(?<=\})/)){
        const prev=line
        line=offset
        check('design',rule,3)
        line=prev
        offset+=rule.split('\n').length-1
      }
    }
  }
  if(!prose&&/\/\/|\/\*|<!--/.test(block))check('comments',block.split('\n').map(s=>s.match(/^\s*(\/\/|\/\*|\*|<!--)/)?s:blank(s)).join('\n'),2)
  line+=block.split('\n').length-1
 }
 return found
}
export function visualProbe(){
 return [...document.querySelectorAll('header,main,section,article,footer')].flatMap((el,index)=>{
  const counts={}
  for(const n of [el,...el.querySelectorAll('*')]){
   if(n.closest('header,main,section,article,footer')!==el||!n.getClientRects().length)continue
   const c=getComputedStyle(n)
   if(c.visibility!=='visible')continue
   const flags={glass:c.backdropFilter?.includes('blur'),shadow:c.boxShadow!=='none',gradient:c.backgroundImage.includes('gradient('),pill:parseFloat(c.borderRadius)>=100,loop:c.animationIterationCount==='infinite'}
   for(const [k,on] of Object.entries(flags))if(on)counts[k]=(counts[k]||0)+1
  }
  return Object.keys(counts).length>=3?[{element:el.localName,index,counts}]:[]
 })
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href){
 const path=process.argv[2]
 if(!path)throw Error('Supply a source file')
 console.log(JSON.stringify(audit(readFileSync(path,'utf8'),extname(path).toLowerCase()),null,2))
}
