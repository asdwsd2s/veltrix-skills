import {existsSync} from 'node:fs'
import {pathToFileURL} from 'node:url'

// Order follows discovery, design, implementation and verification.
const rules = [
  ['full-audit', /full audit|site audit|website audit|audit the site|аудит сайта|комплексн.{0,12}аудит/],
  ['creative', /concept|ideat|концепц|идеи для сайта/],
  ['anti-slop', /generic design|template feel|ai.?slop|anti.?slop|нейрослоп|ии.?слоп|слоп|robotic (copy|writing)|канцелярит|шаблонный текст|шаблонн/],
  ['art-direction', /art direction|landing page|лендинг|арт.дирек/],
  ['redesign', /redesign|редизайн|обнови дизайн/],
  ['design-tokens', /design tokens?|дизайн.систем|токены дизайна/],
  ['hero', /\bhero\b|перв.{1,4} экран/],
  ['components', /component|компонент/],
  ['3d', /\b3d\b|three\.?js|webgl|тр[её]хмер/],
  ['type', /typograph|font|шрифт|типограф/],
  ['localization', /locali[sz]|multilingual|locale|перевод сайта|локализац|смен.{1,3} язык/],
  ['mobile', /mobile|iphone|touch screen|responsive|мобильн|телефон|адаптив/],
  ['animation', /gsap|scrolltrigger/],
  ['motion', /motion|animat|transition|анимац|переходы/],
  ['conversion', /conversion|booking form|contact form|конверси|форм.{1,3} заяв/],
  ['accessibility', /accessib|keyboard|screen reader|доступност|клавиатур/],
  ['seo', /\bseo\b|canonical|sitemap|индексаци/],
  ['performance', /performance|slow load|lcp|производительност|медленн.{0,8}загруз/],
  ['visual-qa', /visual qa|layout bug|визуальн.{1,4} провер|проверь в[её]рстку/]
]

export function route(task) {
  const text = task.toLowerCase()
  const review = /audit|review|check only|no edits|read.only|аудит|проверь|без правок|не меняй|не редактируй/.test(text)
  let ids = rules.filter(([,pattern])=>pattern.test(text)).map(([id])=>id)
  if (ids.includes('animation')) ids = ids.filter(id=>id!=='motion')
  if (!ids.length && /website|portfolio site|сайт|веб.страниц/.test(text)) ids.push('full-audit')
  if (review && ids.length && !ids.includes('full-audit') && !ids.includes('visual-qa')) ids.unshift('visual-qa')
  if (!review && ids.length && !ids.includes('visual-qa')) ids.push('visual-qa')
  const steps = ids.map(id=>'veltrix-'+id)
  const missing = steps.filter(id=>!existsSync(new URL('../'+id+'/SKILL.md',import.meta.url)))
  return {mode:review?'review-only':'suggestions-only', steps, missing}
}

if (process.argv[1] && import.meta.url===pathToFileURL(process.argv[1]).href) {
  console.log(JSON.stringify(route(process.argv.slice(2).join(' ')),null,2))
}
