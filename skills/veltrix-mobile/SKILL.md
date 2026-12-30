---
name: veltrix-mobile
description: "Fix responsive web layouts, touch navigation and portfolio previews on phones. Use for broken mobile menus, hover-only actions, sideways scrolling or overlays that trap the user. For a read-only multi-page review use veltrix-visual-qa."
---

# Mobile UX

## Reproduce the task

Choose one desktop journey and map each action to its touch equivalent. Record the route, locale, selected item and scroll position before changing code. Respect review-only requests. Try 320×640, 390×844, landscape and the current desktop width. Drag across the actual breakpoint. Emulation cannot establish physical-device behavior.

## Repair the first broken interaction

- If the page is wider than the viewport, walk from the first protruding child to the nearest flex or grid item. Compare bounding boxes and computed minimum sizes. Try min-inline-size: 0 on that item, minmax(0, 1fr) on the track, or overflow-wrap: anywhere on a long identifier. Preserve intentionally scrolling galleries. Avoid masking the root with overflow-x: hidden.
- Give every hover action a visible tap target. Keep separate links for opening a demo and buttons for previews. Avoid nesting interactive elements. Reserve hover enhancements for fine pointers. Check a vertical swipe starting on the preview.
- For a preview dialog, keep close controls outside a cross-origin frame. Give the frame a title and a normal link fallback. Constrain the panel to the dynamic viewport with safe-area padding and a scrollable body. Use the existing accessible dialog primitive. Preserve page scroll, focus and filter state on exit. Stop hidden video and release the frame when appropriate.
- If the keyboard covers submit, inspect which element scrolls. Allow the focused field and action to scroll above sticky UI. Try a real phone if available.

## Verify

Open project B, close it, open C, rotate, close again and return to B. Verify correct media, no ghost audio, visible focus and the original list position. Test failure with a blocked frame or absent poster. Report the broken step, the change, widths tested and any device-only checks still open.

## Regression exercise

At 320px select the last item in a horizontal picker. Confirm the page itself stays at scrollX zero while the picker can still move. Check the updated price, action visibility and keyboard focus at 200% text size.
