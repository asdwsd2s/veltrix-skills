![Veltrix Skills — 20 frontend workflows for seven agent targets](docs/cover.svg)

<p align="center"><a href="README.md">English</a> &nbsp; / &nbsp; <a href="README.ru.md">Русский</a> &nbsp; · &nbsp; <a href="examples/portfolio.md">Demo</a> &nbsp; · &nbsp; <a href="LICENSE">MIT</a> &nbsp; · &nbsp; Node.js 20+</p>

[![Checks](https://github.com/asdwsd2s/veltrix-skills/actions/workflows/test.yml/badge.svg)](https://github.com/asdwsd2s/veltrix-skills/actions/workflows/test.yml) [![Release](https://img.shields.io/badge/release-0.6.0-c8ff56?style=flat-square)](CHANGELOG.md) [![Node](https://img.shields.io/badge/node-20%2B-202821?style=flat-square)](package.json) [![License](https://img.shields.io/badge/license-MIT-202821?style=flat-square)](LICENSE)

# VELTRIX Skills 0.6

Twenty frontend skills for seven agent targets. Review generic copy, check layouts and see the evidence in a local HTML report. Veltrix includes installable instructions, an offline workflow planner, a source scanner and an optional browser inspector.

**[Skill catalog](#pick-a-workflow) · [Reproduce the comparison](examples/benchmark.md) · [Release notes](CHANGELOG.md) · [Contribute](CONTRIBUTING.md)**

## Install with npm

Run in your website project with Node.js 20+ and npm. The command downloads the tagged GitHub archive directly. It does not depend on a registry listing.

```sh
npx --yes --package=https://github.com/asdwsd2s/veltrix-skills/archive/refs/tags/v0.6.0.tar.gz veltrix-skills install .
```

Append `--dry-run` to preview or `--agent claude` to target Claude Code. For ongoing commands, use the same prefix and replace `install .` with `doctor .` or `update .`. To check a newer release, change the tag to the desired version.

| Agent | --agent | Folder |
| --- | --- | --- |
| Codex | codex | .agents/skills |
| OpenCode | opencode | .agents/skills |
| Claude Code | claude | .claude/skills |
| Cursor | cursor | .cursor/skills |
| Gemini CLI | gemini | .gemini/skills |
| Windsurf | windsurf | .windsurf/skills |
| GitHub Copilot | copilot | .github/skills |

All seven directory layouts have installer tests. We also checked discovery in Codex and OpenCode. The other five targets still need live agent trials. Use one target per project where possible to avoid duplicate discovery.

## Try Anti-Slop

From a checkout, generate a searchable, printable review of the [sample page](examples/review.html). Open the resulting HTML directly in your browser. Search by file, selector or phrase and filter by category.

```sh
node cli.mjs scan examples/review.html --html audit.html --lang en
node cli.mjs scan ../my-site --report
node cli.mjs inspect examples/review.html --html browser.html --lang en
```

The first command returns six candidates. The sample headline combines a generic introduction with a promise to take a business to the next level. Name the service instead. Check the customer count against company records. No rule determines authorship or verifies a factual claim.

**Formats.** JSON by default, Russian Markdown with `--report`, standalone HTML in Russian or English with `--html`. Choose a new filename. Reports include project excerpts. Review them before sharing.

**Coverage.** The scanner reads up to 500 files, 1 MB each and 20 MB total. HTML shows the first 500 candidates. Use JSON for the full list. Browser inspection requires Playwright and Chromium. Matching findings share a row across widths. Check skipped paint, keyboard paths, menus and error states separately.

[Method and references](skills/veltrix-anti-slop/sources.md) · [Copy review](skills/veltrix-anti-slop/copy.md)

![At 390px the page overflows by 130px before repair and fits afterwards](https://raw.githubusercontent.com/asdwsd2s/veltrix-skills/v0.6.0/docs/mobile.gif)

In our [storefront experiment](examples/benchmark.md), both agents fixed the overflow. The default agent chose two rows. The agent using the mobile skill kept a single scrollable picker. Open both versions to compare the tradeoff.

## Developer commands

From a checkout of this repository, try these commands.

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

| Tool | Behavior |
| --- | --- |
| Design briefs | Run design without arguments to list eight industries. Each brief gives a user question, layout choice and test. |
| Source scanner | Flags placeholder links and copy, fixed widths, repeated gradients and cards. Includes file and line hints. Review candidates manually. It cannot tell who wrote a page. |
| Visual inspector | Use trusted local HTML or loopback pages only. Launches Chromium at 320, 390, 768 and 1440px. Reports geometry, button and image hints, blocked requests and script errors. External resources may be absent. |
| Planner | Uses English and Russian keywords plus dependency hints from the selected package.json. Does not execute project code or apply edits. |
| Check | Contacts GitHub for the latest stable release and prints an update preview command when available. |
| Doctor | Compares selected skills with this package. Missing, modified or outdated copies return exit code 1. Pass the skill names for partial installations. |
| Update | Upgrades installed, recognized copies from 0.2–0.5. Keeps previous copies in project-local .veltrix-stage-* folders. Move backups outside the repository before committing. No background downloads or scheduled changes. |

Install Playwright locally for browser commands with `npm install -D playwright` and `npx playwright install chromium`. Use a trusted test project. The inspector loads scripts on the selected page. Its request filters are not a sandbox.

## Install from source

Use Node.js 20+ in the root of this collection. Replace `../my-site` with an **existing** project directory. The installer runs offline and needs no package installation.

```sh
git clone https://github.com/asdwsd2s/veltrix-skills.git
cd veltrix-skills
node cli.mjs list
node cli.mjs install "../my-site" --dry-run
node cli.mjs install "../my-site"
```

To install only two skills, run this instead of the last command.

```sh
node cli.mjs install "../my-site" veltrix-mobile veltrix-visual-qa
```

Open the target project in your agent. In Codex, try the prompt below. In OpenCode, ask for the skill by its full name.

> Use $veltrix-visual-qa to check the portfolio at 390px and 1280px. Open the second preview, close it and check the scroll position. Report evidence without changing files or submitting forms.

## One bug, two skills

![Fixed and fluid layout measurements at a 390px viewport](docs/overflow.svg)

In the [sample portfolio](tests/fixture.html), a 480px container pushes the entire page sideways on a 390px phone. Only the category strip should scroll.

1. **Diagnose** with `veltrix-visual-qa`. The [layout probe](skills/veltrix-visual-qa/scripts/layout-probe.js) measures 90px of page overflow.
2. **Repair** with `veltrix-mobile`. Apply the fixture’s existing `.fluid` class to `main`. Page overflow drops to zero and the category strip stays scrollable.

[Reproduce the measurements at five widths →](examples/portfolio.md)

## Offline routing

The offline helper suggests steps from keywords. It never edits your site. Run it from the collection folder. Use update for existing skills.

```sh
node cli.mjs route "Fix mobile navigation and GSAP transitions"
```

## Pick a workflow

| Skill | Example request |
| --- | --- |
| [veltrix-3d](skills/veltrix-3d/SKILL.md) | Build an interactive Three.js product view. |
| [veltrix-hero](skills/veltrix-hero/SKILL.md) | Rebuild the first screen around a live demo. |
| [veltrix-redesign](skills/veltrix-redesign/SKILL.md) | Modernize a site while preserving user journeys. |
| [veltrix-seo](skills/veltrix-seo/SKILL.md) | Audit a website for indexing and metadata issues. |
| [veltrix-conversion](skills/veltrix-conversion/SKILL.md) | Reduce friction in a contact or booking form. |
| [veltrix-animation](skills/veltrix-animation/SKILL.md) | Build a reversible GSAP scroll sequence. |
| [veltrix-components](skills/veltrix-components/SKILL.md) | Build a reusable, keyboard-friendly component. |
| [veltrix-creative](skills/veltrix-creative/SKILL.md) | Explore three distinct website concepts. |
| [veltrix-full-audit](skills/veltrix-full-audit/SKILL.md) | Audit a website across routes and devices. |
| [veltrix-orchestrator](skills/veltrix-orchestrator/SKILL.md) | Plan a multi-step frontend improvement. |
| [veltrix-art-direction](skills/veltrix-art-direction/SKILL.md) | Design the homepage around our strongest work sample. |
| [veltrix-anti-slop](skills/veltrix-anti-slop/SKILL.md) | Find three interchangeable sections and redesign the weakest. |
| [veltrix-mobile](skills/veltrix-mobile/SKILL.md) | Make the portfolio preview usable with one hand. |
| [veltrix-visual-qa](skills/veltrix-visual-qa/SKILL.md) | Audit the homepage without editing it. |
| [veltrix-motion](skills/veltrix-motion/SKILL.md) | Improve how the gallery opens and closes. |
| [veltrix-type](skills/veltrix-type/SKILL.md) | Fix heading wraps in both languages. |
| [veltrix-accessibility](skills/veltrix-accessibility/SKILL.md) | Audit keyboard access to the mobile menu. |
| [veltrix-performance](skills/veltrix-performance/SKILL.md) | Find what delays the first visible project. |
| [veltrix-localization](skills/veltrix-localization/SKILL.md) | Keep the selected project open when switching languages. |
| [veltrix-design-tokens](skills/veltrix-design-tokens/SKILL.md) | Unify button styles while preserving existing states. |

## Installation behavior

- Both agents can discover project skills in `.agents/skills/<name>/SKILL.md`. See the [Codex guide](https://developers.openai.com/codex/skills/) and [OpenCode guide](https://opencode.ai/docs/skills/).
- Each skill is standalone. The installer copies the selected directories into the target project. It leaves global settings and package manifests alone. Review the target project's Git status before committing those files.
- Reinstalling identical files is a no-op. A changed or incomplete destination stops the entire selection during preflight. For updates, compare versions and move your customized directory outside the discovery path first. To uninstall, move the copied directory out of that path.
- A browser is needed for rendered checks. The agent must have access to the site and appropriate tools. Treat source-only findings as hypotheses.

## Tests

Run `npm test` for the offline catalog and installer checks. The optional `npm run test:browser` requires Playwright and a Chromium browser in the development environment. Set `CHROME_PATH` to use a local Chrome executable. The test opens only [a local fixture](tests/fixture.html).

In the v0.1 Windows smoke test, Codex CLI 0.170.0 and OpenCode 1.19.6 and 2.3.2 listed all ten project skills. On a cold OpenCode 2.3.2 server, the initial list was empty until initialization finished. Discovery does not guarantee that a model will select the right workflow. Check that separately with [the trial prompts](examples/portfolio.md).

## License

[MIT](LICENSE) · VELTRIX Studio
