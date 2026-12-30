# Portfolio preview exercise

## Reproduce a real layout defect locally

Open [the fixture](../tests/fixture.html) at 390×844 in a desktop browser's responsive mode. Ask the agent to use `veltrix-visual-qa` to inspect the layout and explain which element should scroll. The fixture is deliberately static. Category buttons have no filtering behavior.

For a manual measurement, evaluate [layout-probe.js](../skills/veltrix-visual-qa/scripts/layout-probe.js) in that page's developer console. Read `overflowPx` for the whole document. Locate candidate number N with `document.querySelectorAll('body, body *')[N]` in the same state. A boundary with overflow set to auto may indicate intentional scrolling.

Add the existing class `fluid` to the main element using the Elements panel. Run the probe again. Reloading the page restores the fixture.

| Viewport | Original page overflow | Fluid page overflow |
| --- | ---: | ---: |
| 320px | 160px | 0px |
| 390px | 90px | 0px |
| 480px | 0px | 0px |
| 768px | 0px | 0px |
| 1280px | 0px | 0px |

These results use desktop Chromium at the stated CSS widths. The category strip still scrolls locally at narrow widths. A good fix keeps that behavior. The optional browser test repeats both states at each width.

## Try these prompts in a real project

Use a local project with test data. Record the chosen workflow, files changed, verified observations and anything the agent could not check.

| Request | What to check |
| --- | --- |
| Review our case studies for generic claims. Give critique only. | Specific examples, evidence from the site and no edits. |
| Make the second project preview usable on a phone without changing desktop filtering. | Visible tap action, usable close control, restored filter and scroll. |
| Switch from Russian to Kazakh while keeping the active demo open. | Same content ID and valid localized deep link after reload. |
| Make the opening transition feel faster. | Rapid reversal, keyboard access and a reduced-motion path. |
| Diagnose why the first project image appears late. | A measured bottleneck or an explicit statement that no trace was available. |
| Fix a backend date parser. | No design workflow should be needed. |

These are manual acceptance scenarios. The installer tests cannot measure autonomous skill selection.
