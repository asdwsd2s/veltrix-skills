![Veltrix Skills — 20 frontend workflows for Codex and OpenCode](docs/cover.svg)

<p align="center"><a href="README.md">English</a> &nbsp; / &nbsp; <a href="README.ru.md">Русский</a> &nbsp; · &nbsp; <a href="examples/portfolio.md">Demo</a> &nbsp; · &nbsp; <a href="LICENSE">MIT</a> &nbsp; · &nbsp; Node.js 20+</p>

## Give your coding agent a frontend checklist it can run

Find the element that breaks a phone layout, test a gallery with the keyboard, or replace generic landing page copy with evidence from your project. Each skill pairs a focused brief with a way to check the result.

**[Browse all 20 skills](#pick-a-workflow)** · [Run a local exercise](examples/portfolio.md) · [Contribute](CONTRIBUTING.md)

## Install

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

## Choose a workflow · v0.2

The offline helper suggests steps from keywords. It never edits your site. Run it from the collection folder. For existing installations rerun install to add missing skills.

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
