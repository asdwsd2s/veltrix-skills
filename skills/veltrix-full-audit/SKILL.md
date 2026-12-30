---
name: veltrix-full-audit
description: "Run a comprehensive website audit spanning navigation, visual QA, performance, accessibility, SEO and mobile behavior across routes."
---

# Full Site Audit

## Define coverage

Default to read-only work. Inventory supplied routes and local router entries. Track each requested URL, device width, locale and state as passed, failed, blocked or untested. Distinguish shared templates from independently checked pages. Never extrapolate a sample to the whole site.

## Run the passes

1. Follow primary navigation, deep links, filters, dialogs and Back. Check keyboard and touch. Use local mocks for forms and transactions. Never send real submissions.
2. Compare initial and settled views at phone and desktop widths. Check overflow, font fallback, fixed controls, empty results and long translations.
3. Record accessible names, focus order, reduced motion and error recovery. Check console exceptions, failed resources, page status, canonical and locale links. Capture a trace for reproducible delays when available.
4. Repeat each suspected blocker in a fresh state. Keep private information out of screenshots. When only source is available, mark runtime behavior unverified.

## Prioritize

Group findings by shared cause. Lead with blocked tasks, then degraded paths and polish. Give exact steps, evidence, impact, fix location and a retest for each. End with coverage totals and exclusions. If explicitly asked for fixes, preserve baseline evidence and rerun affected paths plus a passing control.

## Regression exercise

Cross-check one failing route and one passing sibling that share the same template. Record the first differing state before assigning the bug to a shared component. Include both in the retest.
