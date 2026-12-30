---
name: veltrix-accessibility
description: "Review or repair keyboard navigation, focus order, screen-reader labels and interaction semantics in web interfaces. Use for inaccessible dialogs, menus, forms and custom controls."
---

# Accessibility

## Follow a complete journey

Pick the requested interaction. Start from a fresh page with the pointer idle. Tab forward and backward, activate controls with their native keys, dismiss layers and return to the starting control. Record visible focus, name, role and state at each point using the accessibility tree where available.

## Resolve failures by interaction type

- For navigation, keep links as links. Use a disclosure button with an accurate expanded state for a collapsible group. Avoid application-menu semantics unless implementing their keyboard model.
- For modal content, give the dialog an accessible title, move focus into it, keep background controls inactive and restore focus to a surviving trigger or logical neighbor. Provide an explicit close control and Escape handling. Test the second opening.
- For forms, associate labels, hints and errors programmatically. Retain input values after validation. On failed submission, make errors discoverable and move focus deliberately. Use a local mock for submission tests.
- For dynamic results, announce meaningful changes once. Preserve focus on the filter when the result list updates. Check disabled, pending and empty states.
- Check focus visibility against each background, including sticky headers, forced colors and zoom. Measure actual foreground/background color pairs. Check text over images at the weakest crop.

For an audit, provide steps, affected users, evidence and retest criteria. For requested changes, prefer native elements, preserve callbacks and repeat the journey. Distinguish keyboard, automated, accessibility-tree and real screen-reader checks. Never infer full conformance from a partial run.

## Regression exercise

Tab into an open dialog, remove the originating item in test data, then dismiss. Record which surviving control receives focus. Check its visible outline at 200% zoom.
