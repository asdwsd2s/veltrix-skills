---
name: veltrix-anti-slop
description: "Find and prevent generic AI slop in web design, dashboards, marketing copy, articles, UI labels and code comments. Use for нейрослоп, ИИ-слоп, шаблонный дизайн or robotic writing. Skip unrelated backend logic and raw data."
---

# Audit usefulness and identity

Read [evidence and limits](sources.md) for ambiguous findings. With the full CLI use `scan ./src --report` for Markdown and `inspect ./index.html` for rendered checks. For a standalone review append `--html review.html` to scan or inspect, using a new filename. Add `--lang en` for English. Review checks.findings and checks.skipped per viewport. Record untested states separately. Never claim WCAG compliance from this sample.

For each candidate cite a line or selector, explain the lost information or blocked action, and give a minimal before/after in the original language. Keep one counterexample where the same technique works if available. Separate unsupported claims from verified errors. For a phrase like “Выведите бизнес на новый уровень”, identify what the next screen actually lets the reader do before rewriting. If evidence is missing, ask for the product detail. Preserve intentional repetition, dialect and author rhythm.

Choose **during** for new work and **after** for existing material. Respond in the user's language. Judge quality and purpose. Never infer authorship or report an AI probability.

Start with a one-line design read naming audience, decision, distinctive material and ENERGY / RHYTHM / MOTION from 1 (restrained) to 3 (expressive). For missing direction mark “draft without direction” and start at 1/1/1. Ask before sourcing new media. For text only, identify reader, voice and concrete takeaway.

## During

Build the composition around real proof. Set one focal point per view, group using space, choose one recognizable motif. Start with 2–3 core colors, one accent and radii tied to role. Explain deviations in a sentence. Avoid default brand imitations. Preserve distinctive details. Give every effect a job in hierarchy, readability, feedback or identity. Test removing it. If nothing useful changes, simplify.

## After

1. Inspect actual content and a rendered wide and narrow view when available. Read [review passes](review.md). Use [copy patterns](copy.md) for prose and microcopy.
2. Optionally run `node audit.mjs <absolute-file>` from this skill folder. In a full checkout use `node cli.mjs scan <path>` or `node cli.mjs inspect <trusted-local-page>`. Review signals with surrounding content. File and DOM scans can miss dynamic content or combine unrelated styles. Never equate a clean report with a pass.
3. Swap the brand name mentally. What would still distinguish this product? Compare neighboring sections and pages. Flag high-volume variations that repeat the same promise without adding information. Look for high production polish hiding absent utility. Also flag sterile sameness when removing decoration erased identity.
4. Require converging evidence for stylistic findings. Independently report broken behavior, factual checks and accessibility failures. Preserve intentional patterns and list dismissed candidates with reasons.
5. Return numbered findings with file or selector, excerpt or observation, visitor impact, evidence, proposed change and retest. Distinguish observed defects, hypotheses and facts needing verification. Wait for approval by number before editing existing work. Change only approved items.

## Delivery

For each scoped control × theme × breakpoint record PASS, FAIL or UNTESTED with actual evidence. Include keyboard, touch, empty/loading/error/success and reduced motion where relevant. For text check factual support, specificity, voice and clear next action. Mark irrelevant checks N/A. A targeted fix needs its affected paths and one unaffected control. Never claim a live test, measured speedup or verified source without evidence.
