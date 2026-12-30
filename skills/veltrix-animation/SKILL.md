---
name: veltrix-animation
description: "Implement GSAP timelines, ScrollTrigger pinning and synchronized multi-element web animations. Use veltrix-motion for general interaction design."
---

# GSAP Animation

## Plan the timeline

Inspect the installed GSAP integration and existing scroll owner. Choose a trigger, readable resting layout and end state. Sketch named beats such as reveal, compare and settle. Assign one owner per animated property. Keep content visible when initialization fails.

## Implement

Scope selectors to the section. Register plugins once. Use timeline labels for overlaps and a single playhead for scroll-driven sequences. For input-driven transitions reverse or resume the current timeline on rapid toggles. Avoid attaching a second scrub controller to a nested tween.

Measure after fonts and media settle. Recompute function-based bounds on refresh. Use breakpoint-specific cleanup to remove pins on cramped viewports. Keep reduced motion in the final reading order. Revert the scoped context on unmount and release custom listeners. Avoid killing triggers owned by other sections.

## Exercise edge cases

Reload mid-page, scroll backward, interrupt a toggle, rotate the phone and revisit the route twice. Count triggers before and after navigation. Check pinned spacing, keyboard access and layout shifts. Report trace measurements only where captured.

## Regression exercise

Seek to 40% of a pinned sequence, resize across the mobile breakpoint twice and navigate back. Compare trigger count and the next section’s top offset against a clean load.
