---
name: veltrix-3d
description: "Build or repair Three.js and WebGL scenes, product viewers and interactive 3D objects for websites."
---

# 3D Scenes

## Establish a usable fallback

Inspect the current renderer, asset licenses and page loading order. Start with an approved poster, descriptive text and a normal link. Keep product details and actions in the DOM. Load the scene near the viewport. If initialization or asset loading fails, retain the poster and expose retry.

## Fit and interact

Measure the loaded object's bounds after world transforms. Aim at its center. For a perspective camera, fit the bounding sphere using radius divided by the sine of half the smaller horizontal or vertical field of view. Add framing margin. Recalculate on container resize. Check portrait crops with the widest model.

Choose one gesture per axis. Preserve vertical page scrolling on phones. Provide keyboard rotation and reset. Avoid idle rotation under reduced motion. Use a single frame loop, drawing on demand when controls settle. Limit pixel ratio according to measured frame cost.

## Prove recovery

Test a missing model, viewport rotation, tab switching and two mount/unmount cycles. Cancel frames and listeners. Dispose owned geometry, materials and textures without destroying shared cache entries. Report tested devices, asset bytes and any unmeasured frame cost.

## Regression exercise

Disable WebGL before loading the viewer. Navigate to the product details using only the fallback. After restoring support, verify exactly one canvas and no second animation loop.
