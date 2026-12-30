---
name: veltrix-localization
description: "Fix multilingual web interfaces, locale switching, missing translations and route or form state loss. Use for bilingual sites including Russian and Kazakh, locale-specific formatting and deep links."
---

# Localization

## Trace one item through the switch

Map the active locale from URL, router, saved preference and fallback configuration. Preserve the project's precedence rules. Identify the canonical content ID independent of translated titles. Follow a deep link through refresh, locale switch, Back and direct reopening.

## Preserve meaning and state

- Link localized routes by stable IDs. Preserve allowed filters, active tab, selected item and fragment when equivalent. Do not transfer private form fields into the URL. Explain unavailable localized content and use the declared fallback.
- Inspect translation catalogs for missing and extra keys, empty values, interpolation names and plural variants. Check errors, tooltips, accessible names, document title and metadata. Keep proper names and branded tokens intact.
- Use the project's locale-aware formatting and pluralization. Confirm currency, time zone and units from the data model. Never change monetary values when switching languages.
- Update document language and direction. Keep translated text within flexible containers. Check fallback glyphs, native input behavior and the longest menu label. Flag uncertain translations for a fluent reviewer.

For a RU/KZ portfolio, open the second filtered project in Russian, switch to Kazakh, reload the deep link, switch back, close and verify the same project list. Check both a missing translation and a slow locale load using fixtures. Confirm that late responses cannot revert the latest choice.

Report each failing route or key, state lost, fix and tested locale pair. Avoid claiming translation quality from matching key counts alone.

## Regression exercise

Simulate a slow initial locale request, switch twice and resolve the oldest response last. Verify the final URL, document language and selected project agree after reload.
