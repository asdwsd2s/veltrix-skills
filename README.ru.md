![Veltrix Skills — 20 frontend workflows for seven agent targets](docs/cover.svg)

<p align="center"><a href="README.md">English</a> &nbsp; / &nbsp; <a href="README.ru.md">Русский</a> &nbsp; · &nbsp; <a href="examples/portfolio.md">Demo</a> &nbsp; · &nbsp; <a href="LICENSE">MIT</a> &nbsp; · &nbsp; Node.js 20+</p>

[![Checks](https://github.com/asdwsd2s/veltrix-skills/actions/workflows/test.yml/badge.svg)](https://github.com/asdwsd2s/veltrix-skills/actions/workflows/test.yml) [![Release](https://img.shields.io/badge/release-0.6.0-c8ff56?style=flat-square)](CHANGELOG.md) [![Node](https://img.shields.io/badge/node-20%2B-202821?style=flat-square)](package.json) [![License](https://img.shields.io/badge/license-MIT-202821?style=flat-square)](LICENSE)

# VELTRIX Skills 0.6

20 навыков для семи ассистентов. Проверяй тексты и дизайн, находи ошибки вёрстки и открывай результаты в локальном HTML-отчёте. [Сравнение двух решений](examples/benchmark.md) · [История версий](CHANGELOG.md)

## Установка через npm

В папке сайта с Node.js 20+ запусти команду. Она загружает архив версии с GitHub напрямую.

```sh
npx --yes --package=https://github.com/asdwsd2s/veltrix-skills/archive/refs/tags/v0.6.0.tar.gz veltrix-skills install .
```

Для предварительной проверки добавь в конец команды `--dry-run`. Для другого агента укажи, например, `--agent claude`. Проверена раскладка файлов для всех семи вариантов. В Codex и OpenCode дополнительно проверено обнаружение навыков.

| Agent | --agent | Folder |
| --- | --- | --- |
| Codex | codex | .agents/skills |
| OpenCode | opencode | .agents/skills |
| Claude Code | claude | .claude/skills |
| Cursor | cursor | .cursor/skills |
| Gemini CLI | gemini | .gemini/skills |
| Windsurf | windsurf | .windsurf/skills |
| GitHub Copilot | copilot | .github/skills |

## Проверка на нейрослоп

Из папки коллекции создай интерактивный отчёт по [учебной странице](examples/review.html). Открой файл в браузере. Поиск работает по тексту, пути и названию правила. Для сохранения в PDF выбери «Печать».

```sh
node cli.mjs scan examples/review.html --html audit.html
node cli.mjs scan ../my-site --report
node cli.mjs inspect examples/review.html --html browser.html
```

Первая команда покажет шесть замечаний. Например, в заголовке сочетаются вводное клише и обещание «нового уровня». Замени их описанием конкретной услуги. Фразу «Нам доверяют тысячи довольных клиентов» проверь по данным компании. Сканер не устанавливает авторство и не проверяет факты за тебя.

**Форматы.** Без флагов получишь JSON. Флаг `--report` выводит Markdown на русском. Для HTML на английском добавь `--lang en`. Нужен новый файл. Отчёт содержит выдержки из проекта, проверь их перед отправкой.

**Границы проверки.** До 500 файлов, 1 МБ на файл и 20 МБ суммарно. HTML показывает первые 500 замечаний. Для просмотра остальных используй JSON. Браузерная проверка требует Playwright и Chromium, объединяет совпадения по ширинам и отмечает пропуски. Она проверяет начальное состояние страницы. Перепроверь меню, ошибки, клавиатуру и сложные фоны вручную.

[Методика и источники](skills/veltrix-anti-slop/sources.md) · [Как проверять текст](skills/veltrix-anti-slop/copy.md)

![Мобильная витрина до и после исправления](https://raw.githubusercontent.com/asdwsd2s/veltrix-skills/v0.6.0/docs/mobile.gif)

## Команды из папки коллекции

```sh
node cli.mjs check
node cli.mjs design shop
node cli.mjs scan examples/store.html
node cli.mjs inspect examples/guided.html
node cli.mjs route "Improve mobile motion" --project ../my-site
node cli.mjs doctor ../my-site
node cli.mjs update ../my-site --dry-run
node cli.mjs update ../my-site
```

- **design** предлагает восемь отраслевых сценариев. Для списка запусти без аргументов.
- **scan** находит возможные проблемы в исходниках. Каждую подсказку нужно проверить вручную.
- **inspect** запускает Chromium для доверенной локальной страницы на четырёх ширинах. В папке коллекции выполни `npm install -D playwright` и `npx playwright install chromium`. Скрипты страницы выполняются в браузере. Внешние ресурсы могут не загрузиться.
- **route** учитывает ключевые слова и зависимости из package.json.
- **check** сверяет версию с последним релизом GitHub и предлагает команду обновления.
- **doctor** сверяет установленные файлы с текущим пакетом. При частичной установке перечисли имена выбранных навыков.
- **update** обновляет знакомые копии 0.2–0.5 без локальных правок. Резервные копии сохраняются в .veltrix-stage-* в папке проекта. Перенеси их за пределы проекта перед коммитом. Фоновых обновлений нет.

## Как подключить

Открой терминал в папке коллекции. Нужен Node.js 20 или новее. Вместо `../my-site` укажи путь к существующей папке сайта. Кавычки позволяют использовать пути с пробелами.

```powershell
git clone https://github.com/asdwsd2s/veltrix-skills.git
cd veltrix-skills
node cli.mjs list
node cli.mjs install "../my-site" --dry-run
node cli.mjs install "../my-site"
```

Флаг `--dry-run` показывает будущие изменения. Последняя команда устанавливает всю коллекцию. Для выборочной установки замени её следующей командой.

```powershell
node cli.mjs install "../my-site" veltrix-visual-qa veltrix-mobile
```

Открой папку сайта в Codex или OpenCode. Для начала можно дать такую задачу.

> Используй veltrix-visual-qa. Открой портфолио на ширине 390 и 1280 пикселей. Выбери второй проект, открой превью, закрой и проверь, сохранились ли фильтр и позиция прокрутки. Приложи шаги воспроизведения. Не редактируй файлы и не отправляй формы.

## Пример проверки

![При ширине окна 390 пикселей переполнение уменьшается с 90 пикселей до нуля](docs/overflow.svg)

На [тестовой странице](tests/fixture.html) блок шириной 480 пикселей выходит за экран телефона на 90 пикселей. Навык `veltrix-visual-qa` помогает найти причину. С помощью `veltrix-mobile` можно применить к блоку `main` готовый класс `.fluid`. Теперь вбок прокручивается только список категорий.

## Подбор навыков

Из папки коллекции запусти подбор по ключевым словам. Команда покажет порядок работы без изменения сайта. Для перехода с предыдущих версий используй update.

```sh
node cli.mjs route "Исправь мобильное меню и анимацию GSAP"
```

## Какой навык выбрать

| Задача | Навык |
| --- | --- |
| Собери интерактивную 3D-сцену товара. | `veltrix-3d` |
| Переделай первый экран вокруг демо. | `veltrix-hero` |
| Обнови дизайн, сохранив пути пользователей. | `veltrix-redesign` |
| Проверь индексацию и метаданные страниц. | `veltrix-seo` |
| Упрости путь от кнопки до заявки. | `veltrix-conversion` |
| Собери обратимую сцену GSAP со скроллом. | `veltrix-animation` |
| Создай переиспользуемый компонент интерфейса. | `veltrix-components` |
| Предложи три разные концепции сайта. | `veltrix-creative` |
| Проведи комплексный аудит сайта. | `veltrix-full-audit` |
| Подбери навыки для комплексной задачи. | `veltrix-orchestrator` |
| Придумать композицию лендинга на основе реального контента | veltrix-art-direction |
| Найти и переделать шаблонные секции | veltrix-anti-slop |
| Починить меню, жесты и превью на телефоне | veltrix-mobile |
| Проверить сайт и собрать воспроизводимые дефекты | veltrix-visual-qa |
| Настроить анимации и обработку быстрых нажатий | veltrix-motion |
| Исправить шрифты и переносы заголовков | veltrix-type |
| Проверить клавиатуру, фокус и подписи элементов | veltrix-accessibility |
| Найти причину медленной загрузки или задержек | veltrix-performance |
| Проверить смену языка без потери состояния | veltrix-localization |
| Объединить повторяющиеся стили в дизайн-систему | veltrix-design-tokens |

## Если навык не появился

Проверь наличие `.agents/skills/veltrix-mobile/SKILL.md` в нужном проекте, если устанавливал мобильный навык. Дождись загрузки агента и открой новую сессию в этой папке. В Codex можно явно указать `$veltrix-mobile`. В OpenCode напиши полное имя навыка.

При повторной установке одинаковые файлы пропускаются. Если локальная копия отличается, сначала сравни изменения и перенеси свою версию в отдельную папку за пределами `.agents/skills`. Для отключения навыка достаточно перенести его каталог оттуда. Глобальные настройки остаются прежними.

[Практический пример и сценарии проверки](examples/portfolio.md) · [English](README.md)
