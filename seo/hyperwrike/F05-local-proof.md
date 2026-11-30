# F05 Local and third-party proof

Prepared 30 Nov 2026. Nothing here has been submitted, claimed or posted. The firm acts; this file prepares. Firm facts come only from `src/lib/site.ts`, `src/components/Footer.tsx` and `src/lib/schema.tsx`. Anything not confirmed is marked NOT VERIFIED. No GBP, ICAI or directory account was accessed.

## 1. Google Business Profile audit (additions only)

Already documented, do not repeat: `seo/GBP-CHECKLIST.md` (setup steps, categories, services, description, hours, photos) and `seo/GBP-ACTION-CHECKLIST-2026-11-13.md` (identity, pin, booking link, photos, citations, measurement). Work through those first. Add only the following, with dashboard access.

| # | Check | Detail |
|---|---|---|
| 1 | Verification status | Record "verified" or the pending method, date and who checked. |
| 2 | Name field | Exactly `C S Rushil & Co.` with the full stop. No keywords, no "Chartered Accountants" appended (the older checklist writes "(Chartered Accountants)" in brackets; do not put that in the name field). |
| 3 | Primary category | "Chartered accountant". Confirm the exact label exists in the picker (NOT VERIFIED, no account access). |
| 4 | Secondary categories | Add only labels that exist in the picker and match services in `src/lib/services.ts`. Candidates to look for, each NOT VERIFIED until seen in the picker: Tax consultant, Accountant, Accounting firm, Bookkeeping service, Payroll service, Business management consultant. Map: GST and income tax pages to tax consultant; bookkeeping and payroll pages to the matching service labels; virtual CFO and management consultancy to business management consultant. Do not add a category for a service the site does not describe. The older checklist says "exactly 3" categories; treat that as superseded and follow what the current picker allows. |
| 5 | Services list | `GBP-CHECKLIST.md` lists 11 services. `src/lib/services.ts` now also has, among others: Statutory Audit, Tax Audit, Transfer Pricing Audit, Income Tax Return Filing, MSME / Udyam Registration, Bookkeeping Services, Payroll Services, NRI Tax Services, OPC, Partnership, Proprietorship, Section 8, Startup India (DPIIT) Recognition, GST Return Filing, TDS Return Filing. Compare and add only names that match the site. No prices. |
| 6 | Website link | `https://www.csrushil.com/` (www, trailing slash). The older checklist says `https://csrushil.com`; the bare domain redirects, so use www. |
| 7 | Address string | Must match the footer: Old Door No. AP-890, New No. 18, J-Block, 1st Street, 13th Main Rd, Anna Nagar, Chennai 600040. The older checklist writes "Main Road" and "600 040"; use "Main Rd" and "600040" as on the site. |
| 8 | Pin | Site coordinates are 13.085989, 80.199684; the 13 Nov checklist cites 13.0859694, 80.1997378 (the map embed). The two differ by a few metres. Check the pin on the building; do not change either without a site visit. |
| 9 | Hours | Monday to Saturday 9:30 AM to 6:30 PM, Sunday closed. |
| 10 | Description | Reuse the older draft only after removing claims not on the site; no superlatives, no "free". Keep within the platform limit. |
| 11 | Old advice now on hold | The older checklist says to send a review link after every engagement and to seed Q&A with "Is the first consultation free?". Both are on hold: reviews until O-REVIEWS is settled, and "free" until O-FREE is settled. |
| 12 | Duplicates | Search Maps for the old Vadapalani address and old number 74492 73374 and any second listing; report, do not create. |
| 13 | Sync log | Record date, checker and result for each field. |

## 2. NAP sheet (one page)

| Field | Value (source) |
|---|---|
| Name, display | C S Rushil & Co. (`BUSINESS_NAME`, footer, schema `name`) |
| Name, formal | C S Rushil & Co, Chartered Accountants (`BUSINESS_LEGAL_NAME`, schema `legalName`) |
| Allowed variants | Only the two above. Do not use "CS Rushil" (not found in `src`). |
| Address | Old Door No. AP-890, New No. 18, J-Block, 1st Street, 13th Main Rd, Anna Nagar, Chennai - 600040 (`ADDRESS_FULL`) |
| State, country | Tamil Nadu, IN |
| Phone | +91 72001 49711 (tel +917200149711) |
| Email | admin@csrushil.com |
| Hours | Monday to Saturday 9:30 AM to 6:30 PM; Sunday closed |
| Website | https://www.csrushil.com/ |
| Languages | English, Tamil |
| Founded | 2024 |
| Founder | CA Rushil C S |
| Social profiles linked by the site | LinkedIn company https://in.linkedin.com/company/csrushil-co ; LinkedIn for CA Rushil C S https://in.linkedin.com/in/rushil-cs ; Instagram https://www.instagram.com/carushil_c_s/ |
| Google profile | https://maps.google.com/?cid=9218487927688159679 |
| ICAI membership no., FRN | Not published (`null`); owner decision O-ICAI-NUMBERS |

### Inconsistencies found

1. Schema `addressLocality` is "Anna Nagar, Chennai"; `ADDRESS` in `site.ts` has locality "Anna Nagar" and city "Chennai". Schema should carry "Chennai" as the locality or match the site's split.
2. Instagram: schema `sameAs` uses `https://instagram.com/carushil_c_s/`; `SOCIALS.instagram` uses `https://www.instagram.com/carushil_c_s/`. Make them identical.
3. Founder LinkedIn: the homepage links `FOUNDER_LINKEDIN` (/in/rushil-cs) but both the Organization `founder.sameAs` and the Person `sameAs` in `schema.tsx` use the company page. A code comment says this follows an owner brief; owner to confirm whether the personal profile should be added.
4. Name: two forms (with and without full stop and the ", Chartered Accountants" suffix) are intentional, but the older docs mix them. Footer and schema `name` agree. Client review text on the site writes "C S Rushil & Co" without the stop; that is the client's wording, not a NAP source.
5. Footer shows address, phone, email and a map link but no opening hours; hours appear in schema only.
6. Phone formatting differs (footer "+91 72001 49711", schema "+91-72001-49711"); same number, acceptable.
7. Pin coordinates differ slightly between the site and the 13 Nov checklist (see section 1 item 8).
8. `ENTITY_PROFILES` entries are all null, so `sameAs` has no ICAI, Facebook or directory profile yet. `seo/ICAI-COMPLIANCE.md` still says the establishment year is missing; the site now has 2024.
9. The map embed is in the footer and `/contact`. It was not found in the `/locations` code search; engineers to confirm.

## 3. Directories

See `directory-tracker.csv`. Key points:
- Only ICAI CA Connect is confirmed as an ICAI-run directory; it needs the firm's FRN. Its FAQ says it is in addition to already permitted platforms and names directory listing as one. Research results also quoted an ICAI statement that third-party aggregator listing is not permitted; the sources conflict, so every commercial directory is marked "ICAI check needed".
- Advisorkhoj, RegisterKaro and Kanakkupillai: a firm listing route was not confirmed (NOT VERIFIED).
- No sponsored, paid or lead-selling slots are recommended anywhere.
- Status column is "not started" except Google; the firm must confirm real status.

## 4. Review invitation (use only after O-REVIEWS is decided yes)

WARNING. Do not use this message until CA Rushil has settled O-REVIEWS under ICAI advertising and solicitation rules. Reviews must not be incentivised (no discount, gift or service in return). Review gating is not allowed: send the same message to every client at the same milestone, never only to those likely to be happy, and never ask clients to remove or change a review. Nothing about reviews goes on the website. Do not write or suggest any review text.

Message:

> Dear [name], thank you for working with C S Rushil & Co. If you wish, you may share your experience on our Google profile: [GBP_REVIEW_URL from site.ts]. This is entirely optional and your engagement is not affected either way. Please do not include confidential details.

## 5. Site-side items for engineers (list only)

- Identical footer NAP on every page; add opening hours to the footer if wanted.
- Embedded map and Google profile link on `/contact` and `/locations`.
- `sameAs` in Organization markup: align Instagram URL, decide on founder personal LinkedIn, add ICAI CA Connect and other profiles only once they exist (`ENTITY_PROFILES`).
- Schema `addressLocality` to match the site.
- No `AggregateRating` or `Review` schema (locked rule 5).

## 6. Brand-search check (monthly)

Search: `C S Rushil & Co Chartered Accountants Chennai`. Use a private window.

| Date | Location setting | Device | Site in organic results (position) | Google profile shown (panel or map pack) | Notes |
|---|---|---|---|---|---|
| | | | | | |

Record observations only; do not treat one check as a ranking measure.
