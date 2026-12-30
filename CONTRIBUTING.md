# Contributing to Veltrix Skills

Start with a frontend task the current collection handles poorly. Open an issue with the smallest example that reproduces it. Remove private URLs, customer content and credentials.

## Improve a skill

1. Update the relevant folder under `skills/`. Keep the directory name, frontmatter name and prompt in `agents/openai.yaml` consistent.
2. Include a realistic request, an observable success condition and one nearby case where the skill should stay inactive.
3. Run `npm test`. For layout probe changes, also run `npm run test:browser` with Playwright and Chromium installed.
4. Describe the observed behavior before and after the change. Identify the agent, browser and viewport where relevant. Flag untested assumptions.

Keep the installer offline and dependency-free. Avoid changes to unrelated skills.
