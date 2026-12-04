# Portfolio SEO, AEO, GEO and local plan for C S Rushil & Co. (December 2026)

This folder is the completed output of `seo/prompts/MASTER-PROMPT-PORTFOLIO-SEO-RECONCILED-2026-12.md`. It is built on real data: Search Console exports of 3 Dec 2026 (3 months, 28 days, 7 days, 24 hours), the live sitemap (232 pages), live Google checks on 3 Dec, and six specialist audits the same day (`seo/FULL-ANALYSIS-GSC-AND-SPECIALISTS-2026-12-03.md`).

## Contents

| File | What it is |
|---|---|
| 00-README-AND-STRATEGY.md | This page: the strategy on one page |
| 01-KEYWORD-INTENT-MAP.md + .csv | 548 real queries with intent, buyer, owner page, position, value, priority and next action |
| 02-SITE-ARCHITECTURE-REVIEW.md + .csv | All 232 pages: keep, strengthen, fix title, link or watch, with evidence |
| 03-CONTENT-CALENDAR-12M.md | 12 months of guides, tools and refreshes timed to statutory dates |
| 04-AEO-TEMPLATE.md | How every money page and guide answers (structure, schema, writing rules, refresh schedule) |
| 05-GEO-AI-VISIBILITY.md | Being named and cited by AI search: cluster plan, entity consistency, measurement |
| 06-LOCAL-SEO-AND-GBP-PLAN.md | Google profile settings, 90-day post calendar, reviews, citations, local links, KPIs |
| 07-CONVERSION-SYSTEM.md | CTAs, WhatsApp qualifying questions, follow-up, discovery call, CRM stages |
| 08-DIGITAL-PR-AND-LINKS.md | Link rules, assets, outreach targets, quarterly PR assets, monthly targets |
| 09-MEASUREMENT-AND-KPIS.md | The weekly chain report, events, Search Console routine, forecast model |
| 10-90-DAY-PLAN.md | Week-by-week tasks for the website team and the firm, with targets at 7 March 2027 |

## The strategy on one page

**Where the site stands (3 Dec 2026).** 6,063 impressions and 84 clicks a week; 1.4% click rate; average position 15.9. Impressions per day grew 2.7 times in three months (311 to 832). Page 1 already for nearby "ca firm in chennai" searchers (average 9.1 in Search Console), "ca firm in anna nagar" (#2 to #6), GST notice reply and GST litigation (#8), ROC Coimbatore (#2.5), partnership firm queries (#4 to #10). Technically clean (232 pages, all 200, single H1, valid schema); on-page quality ahead of the competitors named by the owner.

**What holds it back.**
1. **Google profile strength:** about 57 reviews against a median of 133 among the Maps leaders; closes at 6:30 PM while most leaders stay open to 8 PM or later; missing the "Online appointments" and "On-site services" attributes.
2. **Links:** no confirmed referring domains; competitors have 25 to 80 years of them.
3. **National intent mismatch:** virtual CFO, outsourced accounting and broad company registration searches sit at 35 to 70, held by national guides, marketplaces and aggregators.
4. **Clicks on page-1 results:** 3 to 8 positions convert at 0.5 to 0.7% because titles did not match the question (partly fixed on 3 Dec).

**The three levers, in order.**
1. **The Google profile** (`06`): reviews every week, true hours, attributes, categories, weekly posts tied to deadlines. This decides the Maps pack, which sits above every organic result for local searches.
2. **Links** (`08`): one outreach a week built on assets the site already has (the Income-tax Act 2025 section map, the GSTAT guide, the NRI tools), plus one new PR asset a quarter.
3. **Pages already at 4 to 20** (`01`, `02`): strengthen 140 striking-distance queries and 56 pages before writing anything new; then add national deadline guides and tools on a fixed calendar (`03`).

**Targets (not promises).** March 2027: 15,000 to 20,000 impressions and 300 to 450 clicks a week. December 2027: 40,000 to 100,000 impressions and 1,000 to 3,000 clicks a week if guides, tools and links land. The pasted goal of 100,000 impressions and 10,000 clicks a day is not realistic for this firm and is not planned for.

**Rules that apply to everything.** ICAI (no professional fees, no superlatives, no testimonials or client names, no guarantees, no comparisons with other firms); no new location, city or area pages; no self-ranked lists; no paid links; no HowTo markup; no em or en dashes; every fact from a primary source, dated, with CA sign-off where needed; no team size on the site; client languages English and Tamil; no Google Ads until the owner confirms ICAI permits them.

## Open items for the owner

1. ICAI membership number and firm registration number (homepage trust strip and schema).
2. Whether the firm does on-site client visits (Google profile attribute).
3. Whether calls and WhatsApp are answered until 8 PM (Google profile hours).
4. O-ADS: whether ICAI rules permit search ads.
5. Revised-return deadline for FY 2025-26 (sources conflict: 31 December 2026 or 31 March 2027; the site states 31 March 2027).
6. CA re-verification of the NRI property TDS pages against the 2025 Act forms.
7. **Measurement is off (checked 4 Dec 2026):** the live site has no GA4 tag (`NEXT_PUBLIC_GA_ID` is not set in Vercel) and `/api/track` acknowledges clicks without storing them, so WhatsApp and call clicks are not recorded anywhere. Put up a privacy page, then set the GA4 ID in Vercel (`07` and `09` have the details).
8. Old enquiry rows from the retired web form are still in Supabase (visible only behind the `/admin` login): keep, export or delete them.
9. Profile facts: the real opening month in 2024 (LinkedIn suggests July 2024), whether the FRN "029931S" shown on Firm Dhundo is correct, and whether a Clutch listing is acceptable under ICAI rules.
