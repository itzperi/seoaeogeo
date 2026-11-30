# F07: Location-led pages audit (30 Nov 2026)

Scope: 50 location-led pages in four families, taken from the live sitemap (https://www.csrushil.com/sitemap.xml) and the registries `src/lib/areas.ts`, `src/lib/tn-cities.ts` and `src/lib/location-pages.ts`. Row-level data is in `F07-location-pages-audit.csv`. Nothing was edited, merged or redirected; every merge item below is a recommendation that needs the owner's approval (locked rule 10).

## Result

| Family | Pages | Keep | Improve | Merge |
|---|---|---|---|---|
| Chennai neighbourhood (`/chartered-accountant-<area>-chennai`) | 19 | 19 | 0 | 0 |
| Tamil Nadu company registration (`/company-registration-<city>`) | 16 | 10 | 5 | 1 |
| Income-tax consultant city pages | 9 | 9 | 0 | 0 |
| GST litigation city pages | 6 | 5 | 1 | 0 |
| Total | 50 | 43 | 6 | 1 |

The three biggest findings:

1. The pages are mostly sound. 43 of 50 have at least 600 unique words after the place name is normalised and carry real local or audience facts. The weak pages are concentrated in the Tamil Nadu company-registration family, where about half of each page is the same process, FAQ and boilerplate with the town name swapped.
2. Disclosure of the Anna Nagar office is good in the body (all 50 pages say so in the first or second paragraph) but absent where Google and users look first. None of the 50 titles or H1s say it, and 49 of 50 titles and H1s read as "X in Place". Four meta descriptions give no hint of where the firm is.
3. One page is below the doorway floor: `/company-registration-thanjavur` has 625 words and 170 unique words, against 600 unique required.

## Method

1. URLs: the sitemap lists exactly the registry slugs (19 + 16 + 9 + 6 = 50). The brief also named RA Puram, Besant Nagar, Gopalapuram, Neelankarai and Alwarpet income-tax pages. They do not exist: `/income-tax-consultant-ra-puram`, `-besant-nagar` and `-alwarpet` return 404 and are in no registry or sitemap. Those places appear only inside the body of `/income-tax-consultant-for-hni-chennai` (and Adyar and Mylapore pages), so nothing was audited for them.
2. Raw HTML was fetched with curl (all 200). Visible text is the page minus script, style, nav, header, footer, noscript and svg. Scripts: `python -I`, kept in the session scratchpad (not in the repo).
3. Total words: count of word tokens in that text.
4. Unique words: words not covered by any 5-word shingle that also appears on any other page of the same family or on the parent page. Parents used: `/company-registration-chennai` (company registration), `/gst-litigation-chennai` (GST), `/income-tax-consultant-for-hni-chennai` (income tax). The 19 Chennai area pages are compared with each other only (there is no single parent service page; `/locations` is the hub). Two runs were made. The plain run (raw) is in `unique_words_raw`. The reported `unique_words` is the stricter run in which the page's own place name (and aliases such as Trichy or Bengaluru) is replaced by one token first, because a plain 5-word shingle test is defeated by a swapped place name. The stricter figure is 3 to 20 percent lower.
5. Place-anchored unique words (`place_anchored_unique_words`, approximate): words in paragraphs that are less than 40 percent shared with siblings and that also contain the place name or a place or audience fact. This separates "unique but generic" text (for example a generic FAQ answer that is worded differently) from text a visitor could only get from that page.
6. Place facts (`place_facts`): count of distinct matches of a heuristic regex: distances in km, named roads and landmarks (Road, Salai, Nagar, Metro, Station, Estate, Park), courts, benches, commissionerates, registrars, ROC names, SIPCOT and SEZ names, GCC zone numbers, district names, named local sectors (turmeric, coir, granite, sago, knitwear and so on) and audience terms (HUF, Dayabhaga, AIF, PMS, F&O, RSU, ESOP, tenanted property, redevelopment).
7. Disclosure: searched in title and H1, then the first two body paragraphs (paragraphs of 8 or more words, the "Published by" line skipped), then meta description, then the rest of the body.
8. Links: `links_to_service` looks in main content only for the matching service page (company registration: `/company-registration-chennai` or `/private-limited-company-incorporation-chennai`; GST: `/gst-litigation-chennai`; income tax: `/income-tax-consultant-for-hni-chennai`; Chennai area pages: any core service page). `links_back` checks whether that parent (or `/locations` for area pages) links to the page in its main content.
9. Search Console: `seo/gsc/3mo-2026-11-30/Pages.csv` (188 rows, runs down to 1-impression pages). A page not in the file is shown as 0 impressions.

### Calibration of the place-facts heuristic

I read the unique paragraphs in full for 14 pages: Mogappair, Ambattur, Kilpauk (area); Thanjavur, Nagercoil, Erode, Coimbatore, Kanchipuram (company registration); Hosur and Madurai (GST); Mumbai, Kolkata and Coimbatore (income tax); and the lead paragraphs of T Nagar, OMR, Karur, Tiruppur, Salem GST and Pune. I counted real, specific facts by hand (for example Mogappair about 10, Ambattur 10, Kilpauk 8, Nagercoil 7, Erode 6, Thanjavur 3, Hosur GST 8, Madurai GST 7, Mumbai 4 audience facts, Kolkata about 6). The heuristic ran 1.3 to 2 times the hand count (it counts generic nouns such as "Zone", "Nagar" and "Corporation"), but ranked pages in the same order. So `place_facts` of 6 or more was set as the Keep floor (roughly 4 real facts), and the heuristic is used only as a supporting test. The decisive tests are unique words and place-anchored unique words, which I checked against the manual read.

Decision rule used in the script:
- Keep: 600 or more unique words (stricter run), 300 or more place-anchored unique words, 6 or more place facts, and the office disclosed in the title, H1 or first two paragraphs.
- Improve: some specific content but templated or generic blocks dominate.
- Merge: under 300 unique words and under 100 place-anchored words.
- A page with 600 or more unique words and real local facts is Keep even with no impressions (applies to Aminjikarai, Mogappair, Shenoy Nagar and Villivakkam, which have 0 impressions).

Limits: shingle overlap measures reuse of wording, not truth. Legal statements on the pages (ROC jurisdiction by district, GSTAT bench locations and roster, Income-tax Act, 2025 section numbers) were not verified here. ROC statements are consistent across the 16 pages (for example Erode and Tiruppur to Coimbatore, Karur and Madurai to Chennai) but should be re-checked on mca.gov.in before the pages are promoted.

## Search Console (3 months)

| Family | Impressions | Clicks | Pages with 0 impressions |
|---|---|---|---|
| Chennai neighbourhood | 3,489 | 51 | 4 of 19 (Aminjikarai, Mogappair, Shenoy Nagar, Villivakkam) |
| Tamil Nadu company registration | 37 | 0 | 15 of 16 |
| Income-tax city | 162 | 1 | 2 of 9 |
| GST litigation city | 62 | 1 | 4 of 6 |

Tambaram (297 impressions, 9 clicks, position 9.4), Adyar (6 clicks) and Velachery (6 clicks) are the best earners outside the Anna Nagar page itself (664, 7). Zero impressions are not used as grounds for any Merge or Improve call.

## The ten strongest pages (the model)

Chosen on unique words, place-anchored unique words and specificity of facts. The first six are Chennai areas; the last four show the same quality in the other families.

1. `/chartered-accountant-omr-sholinganallur-chennai`: 1,472 unique words, about 1,597 place-anchored; Rajiv Gandhi Salai corridor from Thoraipakkam to Sholinganallur, GST on exports, LUT, ESOP and RSU tax, 27 km from the office, says "no branch anywhere on OMR".
2. `/chartered-accountant-tambaram-chennai`: 1,216 unique, 297 impressions, 9 clicks; MEPZ supplier compliance, 28 km from the office, handled online.
3. `/chartered-accountant-ambattur-chennai`: 1,406 unique; Ambattur Industrial Estate at 4.7 km, centre of zone at 6.9 km, Ambattur OT at 9.6 km, GCC Zone 7 versus the office's Zone 8, job-work challans under Section 143, MSMED 45-day rule and Section 43B(h), payroll for estate units. Explicit "There is no Ambattur branch".
4. `/chartered-accountant-mylapore-chennai`: 1,169 unique; trusts, sabhas, 12A and 80G, clinics and inherited property.
5. `/chartered-accountant-nungambakkam-chennai`: 1,140 unique; company and LLP work, ROC and FEMA reporting, 6.6 km from the office.
6. `/chartered-accountant-guindy-chennai`: 1,176 unique; industrial estate units, 13.2 km, statutory audit and payroll.
7. `/gst-litigation-hosur`: 1,501 unique; Karnataka border place-of-supply disputes, Principal Bench in New Delhi for place-of-supply appeals, SIPCOT units, inter-state job work e-way bills, why Karnataka detentions need a Karnataka-based representative (an honest limit on the service).
8. `/income-tax-consultant-kolkata`: 1,416 unique; Dayabhaga succession, HUF partition rules, tenanted property, West Bengal stamp duty basis, deemed dividend on family company loans.
9. `/income-tax-consultant-coimbatore`: 2,061 unique; profit extraction across firm, company and HUF, SIPCOT-era industrial land, guideline values, farmland, joint development agreements, plus a plain "one office in Anna Nagar, no Coimbatore branch" statement.
10. `/company-registration-kanchipuram`: 1,005 unique; Sriperumbudur and Oragadam corridor, seven named SIPCOT parks with Vallam Vadagal as the aerospace park, Kancheevaram silk weavers' co-operative under the TN Co-operative Societies Act (not ROC), contractor OPC questions.

What these share: facts a visitor cannot get from the generic service page, a stated distance or jurisdiction, sector-specific legal points, and the disclosure in the first paragraph. Mogappair, Kilpauk and T Nagar follow the same pattern and are Keep.

## Pages to Improve (6)

Cause in each case: after normalising the place name, more than half of the text is the shared process, FAQ and boilerplate, and the unique text is mostly generic questions (shareholding splits, LLP versus company, loan-company registration) rather than place-anchored facts.

| Page | Unique words | Place-anchored | Missing fact types (source them; never invent) |
|---|---|---|---|
| `/company-registration-erode` | 565 (35 under the 600 floor) | 464 | Erode district industrial estates or clusters beyond turmeric and handloom, District Industries Centre and Udyam handling for Erode, the sub-registrar for lease of the registered office, Spices Board CRES detail with official source. Needs 35 more unique words minimum, ideally 150. |
| `/company-registration-karur` | 641 | 138 | Named Karur industrial clusters (home textile export units, bus body building) with district administration source, local export-support bodies, Nidhi company approvals, sub-registrar for office lease. Most of the unique words are generic FAQ (Nidhi, lending, partnership conversion). |
| `/company-registration-nagercoil` | 611 | 234 | Kanyakumari district sources for rubber, coir and seafood clusters, Rubber Board, Coir Board and MPEDA registration steps with official links, Kerala border address question (Thiruvananthapuram), plantation land vs company. Partly present; the rest is generic. |
| `/company-registration-namakkal` | 677 | 192 | Namakkal poultry and egg sector licences (animal husbandry, FSSAI), lorry body-building cluster, named trade bodies, ROC Coimbatore handling. 54 percent of its shingles are shared with siblings. |
| `/company-registration-tiruchirappalli` | 743 | 288 | Named Tiruchirappalli engineering and fabrication belts, PSU vendor registration (named PSUs and the vendor portals, sourced), BHEL-linked supplier norms if documented officially, Trichy sub-registrar. |
| `/gst-litigation-tiruchirappalli` | 1,392 | 245 | Jurisdictional GST commissionerate for Tiruchirappalli, the nearest GSTAT bench and High Court bench, engineering and works-contract dispute types with notification references, worked anonymised notice. Borderline (245 against a 300 floor); the page is otherwise rich. Also add "online" or "from Anna Nagar" to the meta. |

Fallback if sourced facts cannot be added in one cycle (owner to decide, no action now): Erode and Namakkal to `/company-registration-coimbatore` (same ROC); Karur and Nagercoil to `/company-registration-chennai` (same ROC Chennai); `/gst-litigation-tiruchirappalli` to `/gst-litigation-chennai`. `/company-registration-tiruchirappalli` to `/company-registration-chennai`.

Watch list (Keep, but only just): `/company-registration-coimbatore` (408 place-anchored), `/company-registration-tiruppur`, `/gst-litigation-tiruppur` (303 place-anchored) and `/gst-litigation-salem` (347) pass the floor narrowly; they would benefit from the same fact types.

## Merge candidate (1)

- `/company-registration-thanjavur`: 625 words, 170 unique words (55 percent of its shingles shared with siblings), about 13 place-anchored words. It has the lead paragraph, a short process list and one FAQ-style fact block, but is missing the local-economy section, FAQ and fuller process that its 15 sister pages have. It fails the 600 unique-word rule (locked rule 8). Proposed future single-hop 301 target: `/company-registration-chennai` (Thanjavur falls under ROC Chennai, as the page itself states). Alternative the owner may prefer: rebuild it to the sibling standard with sourced Thanjavur facts (Cauvery delta rice mills, farmer-producer companies, handicraft makers are already named) and re-audit. No redirect should be added until the owner approves.

No other page qualifies for Merge: even the weakest of the remaining pages contains at least 560 unique words and several genuine local facts.

## Honesty fixes (titles, H1s and metas)

Findings:
- 49 of 50 titles and H1s have the form "Service in Place" with no mention of the office. All 50 pages state in paragraph 1 or 2 that the only office is in Anna Nagar (48 in paragraph 1, 2 in paragraph 2: `/income-tax-consultant-madurai` and `/income-tax-consultant-tiruchirappalli`). So the disclosure exists, but the headline reads as if the firm is based there. The Chennai area titles ("Chartered Accountant in Adyar, Chennai | C S Rushil & Co.") are the clearest case, and 9 area titles also drop the word Chennai ("Chartered Accountant in Aminjikarai | C S Rushil & Co.").
- Meta descriptions that do not say where the firm is or that the work is online: `/gst-litigation-madurai`, `/gst-litigation-salem`, `/gst-litigation-tiruppur`, `/income-tax-consultant-tiruchirappalli`. Compare the better wording already used on `/gst-litigation-coimbatore` ("handled from Chennai") and every area page ("from our Anna Nagar office, 15.4 km by road").
- JSON-LD on the pages checked (Adyar, Erode, Salem GST, Pune) correctly shows the Anna Nagar address and the place only under `areaServed`. No schema fix needed.

Recommended pattern (copy only, no new facts), to be applied by the owner or a later task:
- Area titles: "Chartered Accountant for Adyar, from Our Anna Nagar Office | C S Rushil & Co." and keep "Chennai" in all.
- City titles: "Company Registration for Coimbatore Founders, Online from Chennai | C S Rushil & Co."; "GST Appeals for Salem Businesses, Handled Online | C S Rushil & Co."
- H1: keep the place, add a short descriptor such as "served from Anna Nagar, Chennai" or "online".
- Metas: every meta should carry "from our Anna Nagar office" or "online from Chennai" (4 need it).
- Do not use "in <place>" alone as a title for a page that has no office there. The Anna Nagar page is the one place where "in Anna Nagar" is literally true.

## Other variants noticed (not audited)

Sector variants: `/gst-return-filing-for-ecommerce-sellers`, `-amazon-sellers`, `-freelancers`, `-restaurants`, `-clinics`, `-startups`, `-manufacturers`, `-import-export-businesses`; `/outsourced-accounting-for-cpa-firms`, `/outsourced-accounting-for-uk-accountants`.

Country variants: `/nri-tax-services-uk`, `-usa`, `-uae`, `-gulf`, `-singapore`; `/outsourced-bookkeeping-usa`, `-uk`, `-singapore`, `-australia`, `-uae`; `/india-subsidiary-for-us-companies`, `-uk-companies`, `-uae-companies`, `-singapore-companies`; `/company-registration-india-for-foreigners`. Blog pages with place names (for example `/blog/roc-chennai-vs-roc-coimbatore`, `/blog/company-registration-for-it-startups-chennai`) were also left out. `/nri-tax-services-uk` (15 clicks) and `/nri-tax-services-usa` (10 clicks) already earn clicks and should be audited separately.

## Files

- `seo/hyperwrike/F07-location-pages-audit.csv`: one row per page (50 rows). Required columns first; extra columns at the end: `unique_words_raw`, `place_anchored_unique_words`, `title`, `h1`, `meta_description`.
