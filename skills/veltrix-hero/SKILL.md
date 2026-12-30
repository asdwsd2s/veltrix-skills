---
name: veltrix-hero
description: "Design or implement the first viewport of a website, including headline, action, responsive media and initial loading behavior."
---

# Hero Section

## Decide what must be visible

Read the actual offer, destination and assets. Write one concrete headline, an optional qualifier and one action that describes the destination. If the main proof is a live demo, show its useful state in the poster. Preserve an ordinary link if playback fails.

## Build the composition

Start in reading order with heading, action and proof. Use a split layout only while the copy can wrap naturally and the subject remains legible. Determine the switch point with the longest real translation. Keep the focal point in frame with object-position. Reserve intrinsic media dimensions. Avoid forcing a full screen height that pushes the action below a short phone screen.

Inspect the loading trace before prioritizing media. Keep the heading readable during font swap and before hydration. Avoid competing preloads for mobile and desktop.

## Check

Test at 320×568 and 1440×900, with images unavailable, keyboard focus and reduced motion. Follow the primary action up to a safe destination. Report what is visible on first paint and whether layout changes as media loads.

## Regression exercise

Test a cached image with delayed fonts and then cached fonts with delayed imagery. Identify which element shifts the first action. Reserve the correct box before changing its visual size.
