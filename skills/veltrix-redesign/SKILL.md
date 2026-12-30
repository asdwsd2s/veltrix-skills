---
name: veltrix-redesign
description: "Redesign an existing website across multiple sections while preserving routes, brand identity, forms and working interactions."
---

# Redesign

## Map the existing contract

Record current routes, query parameters, anchors, navigation labels, form field names, tracking hooks and primary journeys. Capture representative desktop and phone views. Identify brand assets and interaction patterns the user wants preserved. For review-only requests, deliver the migration plan without editing.

## Migrate in slices

Map each existing section to keep, move, merge or remove, with a reason tied to a user task. Preserve external deep links and content. Change a representative page first using the existing stack. Compare it against the baseline before promoting styles into shared layout components.

For example, changing a gallery grid into an index must preserve direct project URLs, selected filters, Back behavior and keyboard access to previews. Keep the old data contract even if the card markup changes.

## Regressions

Replay the original journeys with real translations and a mocked submit handler. Check no duplicate tracking events, heading order, visible focus and narrow widths. Report deliberate visual changes separately from behavioral differences. Identify the smallest reversible change for each unresolved issue.

## Regression exercise

Open a bookmarked deep link with filters in the baseline and revised builds. Compare selected content ID, anchor position and browser Back behavior. Preserve history semantics when replacing the layout.
