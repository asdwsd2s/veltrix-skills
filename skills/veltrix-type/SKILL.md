---
name: veltrix-type
description: "Improve website typography, heading wraps, fallback fonts and multilingual text layout. Use when titles clip, reading hierarchy is weak, font swaps shift content or character coverage varies across locales."
---

# Typography

## Diagnose before choosing a font

Collect the longest real heading, a typical paragraph, dense labels and a number-heavy sample. Inspect computed styles and the actual rendered fonts after load. Compare with network fonts disabled in a test context. Distinguish a missing glyph, a missing weight and a narrow container.

## Set a scale that survives content

1. Group roles by purpose. Retain existing accessible body sizes and zoom behavior. Adjust measure and leading before adding weights. Use the available approved families. Verify licensing before redistributing any new font.
2. For fluid titles, derive a slope from two chosen container or viewport widths. Example for 32px at 360 and 64px at 1320 with a 16px root — clamp(2rem, 1.25rem + 3.333vw, 4rem). Check intermediate widths and zoom. Use container units when the component can live in a sidebar.
3. Give headings a sensible maximum measure. Test balanced wrapping on short titles. Remove hard line breaks tied to one language. Keep long tokens breakable. Avoid fixed line counts on essential text.
4. For fallback shifts, compare line boxes using real copy. Match fallback metrics only from measurements. Load used weights and subsets, and check that preload requests match the actual font URL and CORS mode.

For Kazakh samples include Ә Ғ Қ Ң Ө Ұ Ү Һ І and lowercase variants. Verify punctuation, currency and uppercase. Check labels at 320px, desktop and 200% zoom. Report the failing text, role-level changes and any remaining fallback fonts.

## Regression exercise

Compare screenshots using the actual project font and a forced fallback at the same widths. Record the first failing line, its computed line-height and container height before changing the scale.
