---
name: veltrix-performance
description: "Investigate slow web page loads, delayed clicks, layout shifts and media-heavy portfolios using network data and browser traces. Use for LCP, CLS, interaction latency and frontend performance regressions."
---

# Performance

## Establish a repeatable baseline

Use the existing production build locally when available. Record route, viewport, browser, cache state, throttling and build mode. Run the same journey three times where practical. Compare medians with the same settings, separating cold and warm navigation. Label lab measurements explicitly.

## Follow the expensive path

- For a late largest element, identify the actual candidate in the trace. Separate server wait, discovery delay, transfer and render delay. If a poster is the candidate, check if JS or a stylesheet hides its URL. Avoid lazy-loading critical media. Preload only after confirming discovery is late and the selected resource matches.
- For layout shifts, inspect the element that moved and the preceding insertion or resize. Reserve media dimensions, stabilize fallback text and keep asynchronous banners from displacing controls.
- For a slow interaction, reproduce one specific tap. Split input delay, handler work and time to paint. Look for synchronous filtering, forced layout, excess rendering and work repeated on every scroll. Defer unrelated work and retest the same input.
- For portfolios, count active video decoders and frame callbacks with one preview visible, then after closing all previews. Defer inactive media and pause off-screen loops. Recheck first play, posters, reduced motion and data-saving behavior.

Choose one change with a measurable hypothesis. Retest the same journey, including a visual comparison. Report baseline, change, result and tradeoffs. Keep field metrics separate from local traces. If measurement is unavailable, deliver ranked hypotheses and the exact observations needed to confirm them.

## Regression exercise

In a fresh browser profile repeat a single interaction three times per build. Sort elapsed times and record the middle value with browser, mode and input. Investigate the slowest run separately before claiming an improvement.
