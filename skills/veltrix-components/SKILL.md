---
name: veltrix-components
description: "Create reusable frontend components with explicit state, keyboard behavior, styling hooks and examples in the current framework."
---

# UI Components

## Define the smallest contract

Inspect two intended call sites and the existing design system. Choose native HTML or a compatible project primitive. Define the value owner, events, defaults and supported variants. Expose slots for content that actually varies. Keep one source of truth for controlled state.

## Build the state table

For each state list entry action, rendered output, focus destination and exit. Include empty, loading, success, failure and retry when data is asynchronous. Ignore stale responses after the selection changes. Use stable IDs for labels and descriptions across multiple instances.

For a disclosure, use a button with expanded state and an associated panel. Verify that collapsing a panel containing focus returns focus to the trigger. For navigation keep normal link behavior.

## Deliver

Provide a minimal usage example and a stress case with long labels and two instances. Test keyboard, touch, disabled behavior, unmount and theme changes. Check public exports and existing consumers. Document required inputs, emitted events and any intentional breaking change.

## Regression exercise

Mount two instances with identical labels and different selected values. Update the first while the second has focus. Verify unique label targets and independent state after a rerender.
