# Evidence and limits

Use these references to review a finding. The cluster thresholds are local heuristics. No source establishes who wrote a passage.

| Review | Decision |
| --- | --- |
| [WCAG contrast](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html) | Compare the unrounded ratio against 4.5 for ordinary text or 3 for large text. Check overlays, images, logos and incidental text manually. |
| [WCAG link purpose](https://www.w3.org/WAI/WCAG22/Understanding/link-purpose-in-context.html) | Check the accessible name and associated context. A surrounding paragraph can identify the destination. Verify that it actually does. |
| [WCAG labels](https://www.w3.org/WAI/WCAG22/Understanding/labels-or-instructions.html) | Type into the field. Can the user still identify its purpose and required format? Check visible instructions even with an accessible name. |
| [GOV.UK buttons](https://design-system.service.gov.uk/components/button/) | Follow the action. If it opens a date picker, try “Выбрать дату” instead of “Начать”. |
| [Nielsen Norman Group](https://www.nngroup.com/articles/ten-usability-heuristics/) | Remove a decorative layer temporarily. Keep it if it clarifies grouping, state or priority. |
| [Google helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) | Ask what each repeated section adds. Keep parallel pricing tiers. Merge paragraphs making the same unsupported promise. |
| [Liang et al.](https://arxiv.org/abs/2304.02819) | False positives in English detector studies warrant caution. Do not extrapolate error rates to Russian or use these checks to assign authorship. |

## Manual follow-up

- [WCAG reflow](https://www.w3.org/WAI/WCAG22/Understanding/reflow.html) · Recheck at 320 CSS pixels. Distinguish page overflow from components that require a two-dimensional layout.
- [GOV.UK error messages](https://design-system.service.gov.uk/components/error-message/) · Trigger a validation error with test input. Check whether it identifies the problem and tells the reader how to recover without losing their input.
