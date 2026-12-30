---
name: veltrix-design-tokens
description: "Extract or consolidate CSS variables, theme roles and component styles in existing web projects. Use for inconsistent styling, duplicate values, theme migrations and maintaining a design system."
---

# Design Tokens

## Inventory by role

Read theme sources, generated files, utility configuration and representative components. Find the authoritative editable source. Sample computed colors, spacing, radii, shadows and typography across default, hover, focus, disabled, error and dark states. Record intentional exceptions.

## Migrate a single component family first

1. Group repeated values by intended use. Two identical hex values may be a border and muted text that need to diverge in another theme. Preserve that distinction. Avoid a new token for every one-off coordinate.
2. Use existing conventions for primitives and semantic aliases. Example — keep palette values in the theme and let a button use action-background and action-foreground. Define focus and disabled roles independently. Check alias chains for cycles.
3. Update the authoritative source and regenerate derived files with the project's own command. Keep public names as aliases while downstream consumers still reference them. Avoid global overrides that accidentally cross theme boundaries.
4. Compare the first migrated family at two widths in every supported theme. Capture intentional changes separately from regression checks. Expand only within the requested scope.

Test nested theme overrides, missing optional values, contrast of paired roles and state changes. Search for old names before removing aliases. Deliver a compact mapping of old value, new role, consumers and exceptions, plus before/after evidence. For a planning request, stop at the proposed mapping.

## Regression exercise

Place the component in a dark panel within a light page and then reverse the nesting. Compare computed text, border and focus values. Trace unexpected inheritance to the token scope.
