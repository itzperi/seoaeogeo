## Summary

SEO overhaul for csrushil.com plus growth plans for 11 services.

**Site changes**
- One canonical page per keyword cluster, with new titles, H1s and 40–55 word lead answers:
  - `/` for "CA firm in Chennai"
  - `/private-limited-company-incorporation-chennai`
  - `/virtual-cfo-services`
  - `/gst-litigation-chennai`
- Header menu cut from 88 to 28 links and footer from 99 to 29. The full catalogue moves to in-page silo blocks (`SiloLinks`, area cross-links).
- Area pages link to the 4 money pages, and every blog post gets a "Need CA assistance?" callout.
- One connected JSON-LD `@graph` per money page: WebPage authored and reviewed by `#ca-rushil`, Service with OfferCatalog, FAQPage and BreadcrumbList.
- `llms.txt` gets a core-services section, `llms-full.txt` is new, and `robots.txt` names the crawlers explicitly.
- Keeps master's 301 from `/chartered-accountant-chennai` to `/`.
- Live-site fixes:
  - Removes the `StartingFees` block, since ICAI rules don't allow published fees.
  - NRI residency FAQ and UAE salary FAQ.
  - Removes turnaround promises.
  - s.149(3) now reads "during the financial year" across the site.
  - Adds an audit-independence line to the subsidiary page.
  - Five meta descriptions fixed.

**Planning docs** (`seo/growth/`)
- Growth plans 01, 02, 03, 16, 20, 21, 22, 24, 25 and 27, plus 90 (high-ticket client acquisition).
- `00-RECONCILIATION.md` lists single owners for shared assets, the thin-page gate, and the items the firm still has to decide.

## Verification
- `next build` passes (262 pages).
- `npm run verify:seo` against `next start`: 90/90 checks pass. Covers titles, H1s, lead answers, JSON-LD graph, FAQ parity, footer and header link cuts, area links, blog callouts, llms.txt, robots.txt, and sitemap (every URL returns 200 and is self-canonical).

## Before merging (merging deploys via Vercel)
- CA Rushil C S signs off the verify registers and the new local facts (GST forum addresses, ROC Chennai address, notice-card time limits).
- ICAI check on "free", the "₹₹" price range and "Call now".
- Decide on the GST litigation page title and cards (`seo/growth/00-RECONCILIATION.md`).
- Outside the code: fix the GBP hours (currently "Open 24 hours") and add the ICAI membership and firm registration numbers.
- Not checked: mobile rendering at 375 px, and Core Web Vitals.

🤖 Generated with [Claude Code](https://claude.com/claude-code)
