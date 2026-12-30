---
name: veltrix-motion
description: "Design or repair web animations, transitions and scroll effects in CSS, Motion, GSAP or the current framework. Use for motion polish, interrupted transitions, touch behavior and reduced-motion alternatives."
---

# Motion Design

## Define the transition

Identify the trigger, starting state, visible subject, final state and interruption behavior. Read existing animation hooks and route cleanup first. Keep the current stack. For a simple hover or toggle prefer CSS. Use an existing timeline for coordinated elements and a single owner for each animated property.

## Implement the behavior

- Lay out the final readable state first. Only opt into entrance motion once initialization succeeds. Preserve functional controls and visible text when scripts fail.
- Animate the object whose state changed. For a gallery opening, reveal the chosen image from its thumbnail, settle the caption and focus the dialog. Keep the close action available immediately. If the source thumbnail moved or disappeared, use a short fade on exit.
- Start with a short response on input. Test against real content. For rapid toggles, reverse from the current state or cancel and settle deterministically. Do not enqueue competing timelines.
- For scroll scenes, reserve space, recalculate after fonts and images settle, and avoid intercepting normal scroll. Disable pinning when content cannot fit. Release observers, frames, media and listeners on teardown.
- Handle prefers-reduced-motion at initialization and on change. Remove continuous movement and parallax. Reach the same final state without waiting on animationend. Keep keyboard and tap equivalents for hover effects.

## Test interruptions

Try open-close-open, resizing mid-transition, backgrounding the tab, navigating away and back, and reduced motion. Inspect a trace if available for layout on each frame and long tasks. State measured results separately from perceived smoothness. Report remaining device gaps.

## Regression exercise

Open the same panel three times in quick succession, then activate reduced motion halfway through. Verify the final state matches the last input and no invisible layer intercepts the next click.
