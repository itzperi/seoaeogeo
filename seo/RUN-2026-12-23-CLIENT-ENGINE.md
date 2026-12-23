# Client-acquisition run, 23 December 2026

Status: pushed to branch seo/client-engine-2026-12-23 on 23 December 2026. Not on master, not live. No build or visual render was done locally.

## Stage 0: what the live site shows

Crawl of the sitemap as mobile Googlebot: 236 URLs, all 200, self-canonical, no noindex, one H1 each, JSON-LD on every page.

- The HNI and NRI property-sale pages are technically fine. "No impressions" is not a crawl fault. Check them in Search Console URL Inspection.
- Money pages already run 2,000 to 5,800 words with answer, FAQ and Service schema. More text is unlikely to be the lever; links, authority and time are.
- The income tax notice page already covers 139(9), 143(1), 142(1), 143(2), 148A/148, 245, 270A, SFT/AIS and NRI notices.
- Not done: cannibalisation export, mobile Core Web Vitals, location page merges (need Search Console data by page and query).

## Changed

- New: /nri-tax-services-australia and /blog/repatriate-money-from-india-nro.
- Brought over from D:\csrushil-website (uncommitted, 9 Dec): /nri-tax-services-canada and its links. Delete or discard that copy there once this is committed, to avoid a clash.
- USA page: "Which situation are you in?" table and a 120-day / RNOR section.
- Blog guides about tax notices, property sales and repatriation now point to the matching service page.
- CA-verification guide: "what to ask before you hire", service links, WhatsApp button, GA4 event verify_box_click.

## Not done, and why

| Item | Reason |
|---|---|
| Membership number and FRN on pages and schema | Not on file. Set ICAI_MEMBERSHIP_NO and FIRM_REGISTRATION_NO in src/lib/site.ts |
| Separate page per notice section, DRC-01, 73/74/74A | Already covered by existing pages; official sources could not be fetched; separate pages would compete |
| HNI new guides, lower TDS certificate guide, CIT(A) guide | Not written |
| Virtual CFO page rewrite | Held until 24 December by the three-week rule |
| "Reviewed by CA" lines | No review has happened |
| Location page 301 merges | Needs per-page Search Console data |

## CA to check before publishing

1. Australia page: foreign income tax offset wording; worldwide-income statement (ATO blocks automated fetches).
2. Australia page: resident savings account to NRO redesignation under FEMA.
3. Repatriation guide: the ₹5 lakh Form 146 threshold (taken from the existing Form 15CA page), the document table and the worked example.
4. USA page: the 120-day paragraph (matches the existing RNOR guide).
5. Canada page (written 9 December, not re-checked today).

## Owner actions

- Send the ICAI membership number and FRN.
- Export Search Console queries by page (3 months).
- GA4 was not loading on the live site on 4 December: set NEXT_PUBLIC_GA_ID in Vercel, or none of the events record.
- Google Business Profile, citations, reviews, articles and talks (brief Stages 6 and 7) are yours to publish. Existing packs: seo/GBP-*.
- Prompt panel: run the 12 prompts monthly and log them in seo/AI-VISIBILITY-LOG.md.
