# Orbit Press · mobile layout experiment

Two independent coding-agent sessions received the same [local storefront](store.html) and task to fix the mobile layout while preserving desktop styling and every product option. One used its usual approach without additional skills. The other read the v0.2 mobile skill. The new regression exercise in v0.3 follows from this trial.

![The original page scrolls horizontally while the guided repair keeps scrolling inside the format chooser](../docs/mobile.gif)

## Observed results

Chrome 158 on Windows, 844 CSS pixels high. Each number measures document width beyond the viewport in CSS pixels. The action column checks the whole button against the right and bottom edges on first load.

| Version | 320 | 390 | 520 | 1280 | Action visible at 390 | Format picker at 390 |
| --- | ---: | ---: | ---: | ---: | --- | --- |
| [Original](store.html) | 200 | 130 | 0 | 0 | No | Partly offscreen |
| [Default agent](plain.html) | 0 | 0 | 0 | 0 | Yes | Two rows |
| [With veltrix-mobile](guided.html) | 0 | 0 | 0 | 0 | Yes | Single row with 133px local scroll range |

Both repairs pass the same layout and keyboard checks. The two-row option exposes all choices immediately. The single row preserves the original interaction and uses less vertical space. This is one task with one attempt per condition. It cannot establish an overall performance advantage or predict physical-device behavior.

## Replay locally

From the repository checkout, install Playwright and Chromium in your development environment, then run `node tests/compare.cjs`. Set CHROME_PATH if using a local Chrome executable. The script opens three offline pages at four widths, activates all four options by keyboard, and checks selection and prices. It replays the saved results without calling a model. To repeat the generation step, start two fresh sessions with the original file, changing only the skill instruction.
