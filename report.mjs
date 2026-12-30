// Produce a portable report. No project markup is inserted into the document.
import {actions} from './skills/veltrix-anti-slop/editorial.mjs'
const labels={
 copy:['Текст','Copy'],verify:['Факты','Claims'],duplicate:['Повтор','Repeat'],
 design:['Дизайн','Design'],comments:['Комментарии','Comments'],source:['Код','Source'],
 access:['Интерфейс','Interface'],layout:['Вёрстка','Layout'],runtime:['Загрузка','Loading']
}
const help={
 copy:['Какое решение читатель сможет принять после этой фразы? Замените общую оценку примером.','Replace a generic promise with a concrete task or example.'],
 verify:['Сверьте формулировку с источником, периодом и условиями. Уточните, где используются демоданные.','Check the wording, date and source. Label mock data explicitly.'],
 duplicate:['Сравните оба фрагмента. Если второй ничего не добавляет, объедините их.','Compare both passages. Merge them if the second adds nothing.'],
 comments:['Сохраните причины и ограничения. Сократите пересказ кода.','Keep intent and constraints. Remove narration.'],
 design:['Отключите эффекты по очереди и проверьте, легко ли найти главное действие.','Disable one treatment at a time and check the primary action.'],
 source:['Проверьте элемент в браузере и сверьте его с задачей страницы.','Check this element in the rendered page.'],
 'empty-link':['Проверьте адрес. Для действия на месте используйте кнопку.','Check the destination. Use a button for an in-page action.'],
 'fixed-width':['Проверьте ширину на телефоне и локальную прокрутку.','Check phone widths and local scrolling.'],
 'check-contrast':['Проверьте реальный фон под текстом и подберите более контрастный цвет.','Verify the painted background and adjust the text color.'],
 'check-link-context':['Уточните, куда ведёт ссылка, в тексте или связанном описании.','Identify the destination in the link or its associated context.'],
 'check-control-name':['Проверьте доступное имя в дереве доступности.','Check the computed name in the accessibility tree.'],
 'placeholder-only':['Добавьте видимую подпись, которая остаётся после ввода.','Provide a label that remains visible during input.'],
 'missing-alt':['Опишите информативные изображения. У декоративных укажите пустой alt.','Describe informative images. Use empty alt for decorative ones.'],
 'repeated-layout':['Сравните задачи секций. Сохраните одинаковую структуру для сравнимых вариантов.','Keep parallel layouts for comparable items. Check what each section adds.'],
 layout:['Найдите выступающий элемент. Сохраните локальную прокрутку таблиц.','Find the overflowing element. Preserve intentional scroll regions.'],
 runtime:['Проверьте консоль и ресурсы. Внешние запросы могут блокироваться при проверке.','Check the console and resources. Inspection can block external requests.']
}
export function review(data,lang){
 const idx=Number(lang==='en'), t=(ru,en)=>idx?en:ru
 const rows=new Map()
 function add(kind,location,evidence,rule,width,custom){
  const key=JSON.stringify([kind,location,evidence,rule])
  if(!rows.has(key))rows.set(key,{kind,location,evidence,advice:custom||(help[rule]||help[kind]||help.source)[idx],widths:[]})
  if(width)rows.get(key).widths.push(width)
 }
 function group(f,at,width){
  const evidence=f.signals.map(s=>s.rule+'  ·  '+s.match+(s.count>1?' × '+s.count:'')).join('\n')
  const advice=idx?f.advice:f.signals.map(s=>actions[s.rule]).find(Boolean)
  add(f.kind,at,evidence,f.kind,width,advice)
 }
 if(!Array.isArray(data)){
  for(const f of data.findings)group(f,f.file+':'+f.signals[0].line+(f.firstLine?' ↔ '+f.firstLine:''))
  for(const i of data.issues)add('source',i.file+':'+i.line,i.rule+' × '+i.count,i.rule,null,idx?i.advice:null)
 }else for(const page of data){
  const {width}=page
  if(page.overflowPx)add('layout','html','overflow +'+page.overflowPx+' px','layout',width)
  for(const {selector,rule,ratio,minimum,count,name} of page.checks.findings){
   const value=ratio!=null?' · '+ratio+'∶1 < '+minimum+'∶1':count?' × '+count:name?' · '+name:''
   add(rule==='repeated-layout'?'design':'access',selector,rule+value,rule,width)
  }
  for(const v of page.visual)add('design',v.element+' #'+v.index,Object.entries(v.counts).map(([k,n])=>k+' × '+n).join('  ·  '),'design',width)
  for(const f of page.copy)group(f,f.element+' #'+f.index,width)
  if(page.missingAlt)add('access','img','missing-alt × '+page.missingAlt,'missing-alt',width)
  if(page.blocked||page.errors)add('runtime','page',t('Ошибки','Errors')+' × '+page.errors+'  ·  '+t('Заблокировано','Blocked')+' × '+page.blocked,'runtime',width)
 }
 return [...rows.values()]
}

function interact(){
 const q=document.querySelector('input')
 const tabs=[...document.querySelectorAll('nav button')]
 const rows=[...document.querySelectorAll('article')]
 const texts=rows.map(r=>r.textContent.toLowerCase())
 let kind=''
 function update(){
  let visible=0
  const term=q.value.trim().toLowerCase()
  rows.forEach((r,i)=>{
   r.hidden=!!(kind&&kind!==r.dataset.kind)||!texts[i].includes(term)
   if(!r.hidden)visible++
  })
  document.querySelector('output').textContent=visible+' / '+rows.length
  document.querySelector('#empty').hidden=visible>0
 }
 for(const tab of tabs)tab.onclick=()=>{
  kind=tab.dataset.kind
  for(const btn of tabs)btn.setAttribute('aria-pressed',String(btn===tab))
  update()
 }
 q.oninput=update
 document.querySelector('#print').onclick=()=>window.print()
 update()
}

const css=`
*{box-sizing:border-box}
body{margin:0;background:#f6f6f1;color:#191e1b;font:16px/1.5 Arial,sans-serif}
header{background:#141916;color:#fafbf4}
main,.wrap{width:min(1120px,90%);margin:auto}
.bar,.meta,.tools,nav,.mark{display:flex;align-items:center;gap:12px;flex-wrap:wrap}
.bar,.meta,.tools{justify-content:space-between}
.bar{padding:23px 0;border-bottom:1px solid #404640}
.mark{font:bold 18px Arial;letter-spacing:-.6px}
.mark svg{width:33px}
.meta{padding:32px 0}
h1{font-size:clamp(44px,7vw,90px);line-height:1;letter-spacing:-.065em;margin:0 0 15px}
h1 i{font-family:Georgia,serif;font-weight:normal;color:#c8ff56}
strong{color:#c8ff56;font:clamp(48px,9vw,120px)/1 Georgia}
small,code,output,.no,button{font:13px/1.45 Consolas,monospace}
small{color:#c5cdc2}
button,input{border:1px solid #b6bdb5;border-radius:5px;background:transparent;color:inherit;min-height:42px;padding:8px 13px}
button{cursor:pointer}
button:hover,button[aria-pressed=true]{background:#1b241e;color:#d2ff70}
button:focus-visible,input:focus-visible{outline:3px solid #4681ff;outline-offset:3px}
input{width:min(100%,345px);font-size:16px;background:white}
.tools{margin:28px 0 16px}
nav{gap:7px;padding-bottom:20px}
nav button{border-radius:22px}
article{display:grid;grid-template-columns:40px minmax(0,1fr) minmax(0,1.6fr) minmax(0,1.35fr);gap:20px;padding:24px 0;border-top:1px solid #c6ccc3;overflow-wrap:anywhere;break-inside:avoid}
article:first-of-type{border-top:2px solid}
article:hover{background:#eef1e7}
[hidden]{display:none!important}
.no,code{color:#515d56}
code{display:block;margin-top:6px}
b{font-size:14px}
pre{margin:0;white-space:pre-wrap;font:14px/1.65 Consolas,monospace}
p{margin:0;font-size:15px}
footer{border-top:1px solid;padding:20px 0 36px;color:#47504a;font-size:14px}
#empty{padding:30px 0}
@media(max-width:760px){article{grid-template-columns:28px minmax(0,1fr);gap:12px}pre,article p{grid-column:2}.meta{gap:4px}strong{font-size:45px}nav{gap:5px}nav button{padding:6px 10px}.bar{padding:16px 0}input{flex:1;min-width:0}.mark{gap:7px}}
@media print{.bar button,nav,.tools{display:none}header,strong,small,h1 i{color:#111;background:white}.meta{padding:12px 0}article{padding:12px 0}}
`
export function render(data,lang='ru',version=''){
 const t=(ru,en)=>lang==='en'?en:ru
 const esc=x=>String(x).replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;')
 const all=review(data,lang), rows=all.slice(0,500)
 const browser=Array.isArray(data)
 const meta=browser?data.map(d=>d.width).join(' / ')+' px':t('Файлов','Files')+' '+data.files+'  ·  '+t('Пропущено','Skipped')+' '+data.skipped
 const details=browser?data.map(d=>d.width+' px · '+t('сложный фон или цвет','complex paint')+' '+d.checks.skipped.complexPaint+(d.checks.skipped.capped?t(' (лимит)',' (limit)'):'')).join(' / '):''
 const label=k=>labels[k][Number(lang==='en')]
 const groups=[...new Set(rows.map(r=>r.kind))]
 return `<!doctype html><!-- veltrix:review --><html lang="${lang}"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; style-src 'unsafe-inline'; script-src 'unsafe-inline'; base-uri 'none'; form-action 'none'">
<title>VELTRIX · Anti-Slop</title><style>${css}</style>
<header><div class="wrap"><div class="bar"><div class="mark"><svg viewBox="0 0 32 24" aria-hidden="true"><path fill="#c8ff56" d="M0 0H10L16 13L22 0H32L20 24H12Z"/></svg>VELTRIX <small>/ ${esc(version)}</small></div><button id="print">${t('Печать','Print')} ↗</button></div>
<div class="meta"><div><h1>Anti-<i>Slop</i></h1><small>${esc(meta)}</small></div><strong>${String(all.length).padStart(2,'0')}</strong></div></div></header>
<main><div class="tools"><input type="search" aria-label="${t('Поиск','Search')}" placeholder="${t('Найти в отчёте','Search this report')}"><output aria-live="polite"></output></div>
${all.length>500?t('Показаны первые 500. Полный список доступен в JSON.','First 500 shown. See JSON for the full list.'):''}
<nav>${['',...groups].map(k=>`<button data-kind="${k}" aria-pressed="${!k}">${k?label(k):t('Все','All')} ${rows.filter(r=>!k||r.kind===k).length}</button>`).join('')}</nav>
${rows.map((r,i)=>`<article data-kind="${r.kind}"><span class="no">${String(i+1).padStart(2,'0')}</span><div><b>${label(r.kind)}</b><code>${esc(r.location)}</code>${r.widths.length?'<code>'+r.widths.join(' / ')+' px</code>':''}</div><pre>${esc(r.evidence)}</pre><p>${esc(r.advice)}</p></article>`).join('')}
<p id="empty" hidden>${rows.length?t('Совпадений нет. Измените фильтр или запрос.','No matches. Change the filter or search.'):t('Правила не нашли замечаний.','No candidates found.')}</p>
<footer>${t('Каждое замечание требует проверки. По стилю нельзя установить авторство.','Review each suggestion in context. Style does not establish authorship.')}<br>${esc(details)}</footer></main>
<script>(${interact.toString()})()</script></html>`
}
