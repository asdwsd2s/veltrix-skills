// Editorial heuristics are review aids, never probabilities of AI authorship.
export const extra={
 copy:{
  boilerplate:/индивидуальный подход|широкий спектр|высококвалифицированн\p{L}* специалист\p{L}*|динамично развивающ\p{L}*|команда профессионалов|качество и над[её]жность|customer.centric|world.class|one.stop shop|tailored solutions|best.in.class/iu,
  bureaucracy:/в целях (?:обеспечения|осуществления|повышения)|производить оплату|осуществ(?:ить|лять|ляется) (?:оплат\p{L}*|доставк\p{L}*|проверк\p{L}*|подбор)|оказание услуг по|в рамках реализации|carry out (?:an? )?(?:analysis|assessment)|facilitate the process/iu,
  vague:/бесчисленн\p{L}*|по мнению многих|принято считать|как известно|a myriad of|it is widely believed|many people believe|could potentially|arguably one of/iu,
  reveal:/вы когда-нибудь задумывались|давайте разбер[её]мся|секрет прост|звучит знакомо\?|вот что важно|here.s the thing|the secret\?|we.ve all been there|picture this|let.s dive in/i,
  conclusion:/подводя итоги|в заключение хочется|резюмируя вышесказанное|in conclusion|final thoughts|key takeaways|to sum (?:it )?up/i,
  audience:/будь то [^.!?\n]{1,60} или |независимо от того, (?:кто|являетесь)|whether you(?:'re| are) [^.!?\n]{1,65} or /i,
  intensifier:/абсолютно уникальн\p{L}*|поистине|невероятно (просто|легко)|без преувеличения|truly unique|absolutely essential|unprecedented levels/iu,
  humanized:/платформа (понимает|заботится)|интерфейс (чувствует|понимает)|(?:dashboard|software) (knows|understands|cares)/i
 },
 verify:{
  ranking:/№\s*1\s+(?:на рынке|в стране|в казахстане)|(?:лучший|первый) в (?:мире|казахстане)|market leader|#1 in the industry/i,
  guarantees:/гаранти(?:я|руем) (?:результат|рост)|100\s*%\s*(?:результат|гарантия|безопасность)|guaranteed results|risk.free guarantee/i,
  inventedDetail:/предположительно основан\p{L}*|вероятно,? основан\p{L}*|likely founded|maintains a low profile|(?:тысячи|\d[\d .]*\+?) довольных клиент\p{L}*/iu,
  assistant:/вот (?:готовый|улучшенный) (?:вариант|текст)|могу также предложить|as an ai language model|here.s (?:your|a revised) (?:draft|copy|version)|i can also help/i
 },
 comments:{
  echo:/\/\/\s*(?:return the result|import dependencies|объявляем переменную|возвращаем результат|конец цикла)|\/\/\s*end (?:for|function|class)/i,
  excuse:/in production you would|replace with actual|в реальном проекте|здесь должна быть реальная/i
 }
}
export const actions={
 hype:'Назовите действие пользователя и наблюдаемый результат.',
 boilerplate:'Замените самооценку конкретным условием услуги или примером работы.',
 bureaucracy:'Укажите исполнителя и замените отглагольное существительное глаголом.',
 cta:'Сверьте подпись с назначением кнопки. Например, «Выбрать время», если открывается календарь.',
 teaser:'Покажите ответ сразу, если пауза не помогает рассказу.',
 contrast:'Проверьте, есть ли реальное различие между двумя частями фразы.',
 claim:'Проверьте первоисточник, период и базу сравнения. При наличии ссылки сверьте её с утверждением.',
 chat:'Проверьте, не остался ли ответ ассистента в опубликованном тексте.',
 placeholder:'Проверьте, помечены ли демонстрационные данные и предусмотрено ли полезное пустое состояние.',
 dashes:'Прочитайте абзац вслух. Сохраните прямую речь и авторские паузы.',
 glass:'Проверьте, помогает ли прозрачность различать слои.',
 motion:'Свяжите движение с конкретным действием и проверьте режим уменьшенного движения.',
 gradient:'Проверьте читаемость текста в самой светлой и самой тёмной точках фона.',
 glow:'Оставьте визуальный акцент у приоритетного действия.',
 pill:'Сравните роли меток, кнопок и полей. Различимы ли они без цвета?'
}
const labels={copy:'Текст',verify:'Проверка фактов и контекста',design:'Оформление',comments:'Комментарии',duplicate:'Повтор содержания'}
const fallback={
 copy:'Проверьте, что фраза добавляет к решению читателя. Сохраните живые детали.',
 verify:'Сверьте с источником или уточните контекст. Это не вывод о недостоверности.',
 design:'Сравните с версией без одного эффекта и проверьте иерархию.',
 comments:'Оставьте причины и ограничения, уберите пересказ соседних строк.',
 duplicate:'Проверьте разные задачи этих блоков. Общие условия и юридические уведомления могут повторяться.'
}
export function report(data){
 const out=['# Anti-Slop', '', 'Проверено файлов: '+data.files+'. Пропущено по лимитам: '+data.skipped+'. Кандидатов: '+data.findings.length+'.',
  'Это подсказки для редактора. По ним нельзя установить авторство или достоверность.', '']
 const safe=s=>String(s).replace(/[\r\n\x00-\x1f\x7f]/g,' ').replace(/[\x60<>]/g,'')
 for(const f of data.findings){
  out.push('## '+f.id+'. '+labels[f.kind]+' · '+safe(f.file)+' · '+f.signals[0].line,'')
  for(const s of f.signals)out.push('- Строка '+s.line+' · '+s.rule+' · «'+safe(s.match)+'»'+(s.count>1?' × '+s.count:''))
  if(f.firstLine)out.push('- Первое вхождение · строка '+f.firstLine)
  const fixes=[...new Set(f.signals.map(s=>actions[s.rule]).filter(Boolean))]
  out.push('',fallback[f.kind],...fixes,'')
 }
 if(!data.findings.length)out.push('Сочетаний по текущим правилам нет. Проверьте смысл, факты и поведение вручную.')
 out.push('Отдельных технических подсказок: '+data.issues.length+'. Подробности доступны в JSON.')
 return out.join('\n')
}
