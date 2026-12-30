---
name: veltrix-seo
description: "Inspect technical SEO of public pages or local builds, including canonical URLs, indexing, metadata, structured data and multilingual links."
---

# Technical SEO

## Sample the site

Use the supplied site or project routes. Select a homepage, detail page, alternate locale and a known missing URL. Compare HTTP status and initial HTML with rendered head tags. Label any unavailable production checks. Keep staging protections intact.

## Reconcile signals

- Compare the final URL, internal links, canonical target and sitemap entry. Inspect redirects, duplicate titles and accidental soft 404s. Preserve query parameters that materially change content.
- Check robots directives in response headers and HTML separately from robots.txt crawl rules. Identify conflicts before proposing changes.
- For language variants verify reciprocal hreflang entries, matching content IDs and appropriate locale-specific canonicals. Verify the language tag independently of the displayed language selector.
- Match structured data to visible content. Never invent ratings, prices or reviews. Check social preview URLs and image responses.

## Return a route matrix

For each defect include the route, observed response or tag, intended value, template responsible and verification step. After authorized edits rebuild and inspect emitted HTML. Separate observed indexing directives from actual search-engine indexing or ranking, which require independent evidence.

## Regression exercise

Inspect the first and last page of a paginated collection with scripts disabled. Check whether the final product can still be reached through links. Record a missing path independently from canonical issues.
