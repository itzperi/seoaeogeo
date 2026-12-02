# 03. SEO architecture and keyword map (2 Dec 2026)

Part of the all-services growth system for C S Rushil & Co. Companion file: `03-KEYWORD-MAP.csv` (776 keywords, 529 with real Search Console data, 247 researched and marked "no GSC data").

**Reads:** `_RULES-FOR-AGENTS.md`, `seo/CONTEXT-PROMPT.md`, `seo/progress/2026-11-30-daily-enquiries-plan.md`, `seo/OWNER-DECISIONS-2026-11-21.md`, `seo/COMPANY-REGISTRATION-LEADS-STRATEGY-2026-12.md`, `seo/CITY-PAGE-DECISIONS.md`, the 3-month and 28-day GSC exports of 30 Nov (Queries, Pages, Countries), `ls src/app`, `src/lib/services.ts`, `areas.ts`, `tn-cities.ts`, `location-pages.ts`, `city-services.ts`, `bookkeeping-markets.ts`, `blog.ts` (99 posts in `BLOG_INDEX`), and the verified section table in `src/content/blog/income-tax-act-2025-section-mapping.tsx`.

**Data windows:** "3mo" = 27 Sep to 27 Nov 2026; "28d" = 31 Oct to 27 Nov 2026. "imp" = impressions, "pos" = average position.

**One note on the brief:** the brief's exact lists are in `_OWNER-BRIEF-LISTS.md`. The country table (3.2) now uses the brief's 14 countries (Switzerland in place of New Zealand). The industry table (3.3) and the clusters (section 5) were drafted before that file existed: where they differ from the brief's 15 industries and 16 clusters, use the brief's lists; the decision rules stay the same.

**Adaptations made (one line each):**
- Metro and most out-of-town city pages are called doorways where that is true (rule 7); no new city, pincode or locality page is proposed.
- Price-intent queries ("virtual cfo fees", "gst registration charges") are mapped, but the page answers with scope and statutory fees only, never a firm fee (rule 4).
- Queries containing "best" or "top" are kept as targets because people search them; the words never appear in the firm's copy (rule 5).
- US individual return queries, investment and financial-planning queries and UK corporation tax registration are excluded (rule 10 and services not offered).
- Every proposed new URL is marked "NEW: owner approval" (14 in total, 13 of them guides or a tool, 1 a country page held for O-CA).

---

## 1. The model applied to this site

The brief's model is Service x Geography x Buyer type x Industry x Urgency. Multiplying all five into URLs would create thousands of near-identical pages, which is exactly what rule 7 and Google's doorway policy forbid. So each dimension has one job:

| Dimension | Values on this site | Becomes a URL only when | Otherwise lives as |
|---|---|---|---|
| Service | 25 keyword categories in the CSV; about 70 service pages in `services.ts` | Always (one money page per service) | n/a |
| Geography | Anna Nagar office; 19 Chennai area pages; Tamil Nadu cities; India; foreign countries | The place changes the authority, law, documents or process: Registrar of Firms Tamil Nadu, Tamil Nadu stamp duty, ROC Chennai vs ROC Coimbatore, a country's treaty and local filing rules | A paragraph on the service page ("served online from Anna Nagar") |
| Buyer type | Salaried, HNI, NRI, founder, SME owner, foreign parent company, US CPA firm, UK accounting practice, NGO | The buyer's legal position differs: NRI (residency, TDS on sale, repatriation), foreign parent (FEMA, FC-GPR), CPA firm (preparation support only) | A "who this is for" block and the WhatsApp qualifying questions |
| Industry | 8 GST-by-industry pages, real estate (RERA, JDA), trusts | The industry has its own compliance rule (e-commerce TCS, restaurant rate, export LUT and refunds, RERA) and GSC shows demand | A section on the service page, or one guide |
| Urgency | Notices, deadlines, deal closings | Never a URL on its own | Answer-first blocks, calculators, "first 48 hours" guides, the WhatsApp prompt |

**URL rule:** a URL may combine Service with at most one other dimension, and only where the row above says it may. "GST notice reply for restaurants in Coimbatore" is never a page.

---

## 2. Hub-and-spoke map per service family (existing URLs only)

GSC figures are 3-month page totals unless marked 28d. "0" means the page had no impressions at all in 3 months.

### 2.1 Income tax
| Role | URL | 3mo imp / pos |
|---|---|---|
| Hub | `/direct-tax` | 109 / 23.4 |
| Money | `/income-tax-return-filing-chennai` | 98 / 26.2 |
| Money (urgent) | `/income-tax-notice-reply-chennai` | 74 / 12.9 |
| Money | `/income-tax-assessment-appeals-chennai` | 86 / 7.0 |
| Buyer: HNI pillar | `/income-tax-consultant-for-hni-chennai` | 0 |
| City (TN) | `/income-tax-consultant-coimbatore`, `-madurai`, `-tiruchirappalli` | 2 / 6.5; 18 / 11.6; 21 / 23.6 |
| City (metro) | `/income-tax-consultant-bangalore`, `-hyderabad`, `-mumbai`, `-delhi-ncr`, `-pune`, `-kolkata` | 0; 23 / 5.9; 16 / 17.1; 1; 81 / 15.3; 0 |
| Guides | `capital-gains-tax-property-sale` (507 / 4.4), `joint-development-agreement-tax-chennai` (321 / 4.6), `foreign-rsu-tax-schedule-fa-chennai` (62 / 6.0), `safe-cash-deposit-limit` (171 / 10.9), `why-income-tax-notices-issued`, `advance-tax-deadlines`, `income-tax-act-2025-section-mapping`, `section-140-startup-tax-holiday`, `business-personal-expenses-separate` | |
| Tools | none for income tax (gap) | |

### 2.2 NRI tax
| Role | URL | 3mo imp / pos |
|---|---|---|
| Hub | `/nri-tax-services` | 186 / 24.8 |
| Country | `/nri-tax-services-uk`, `-usa`, `-uae`, `-gulf`, `-singapore` | 705 / 7.3; 424 / 45.7; 306 / 12.7; 437 / 8.9; 209 / 8.1 |
| Money (deal type) | `/nri-property-sale-tds-chennai` | **0** (tracker shows NRI property deals) |
| Money (deal type) | `/form-15ca-15cb-chennai` | 59 / 14.2 |
| Tools | `/tools/nri-residential-status-calculator` (177 / 30.2), `/tools/nri-property-sale-tds-calculator` (0) | |
| Guides | `nri-itr-filing` (79 / 25.9), `rnor-status-returning-nri`, `capital-gains-tax-property-sale`, `foreign-rsu-tax-schedule-fa-chennai`, `nri-director-private-limited-company`, `returning-to-india-from-singapore-tax-checklist` (dated 29 Dec) | |

### 2.3 US and outsourced bookkeeping
| Role | URL | 3mo imp / pos |
|---|---|---|
| Global hub | `/outsourced-bookkeeping-services` | 0 |
| Markets | `/outsourced-bookkeeping-usa`, `-uk`, `-singapore`, `-australia`, `-uae` | all 0 |
| Buyer: practices | `/outsourced-accounting-for-cpa-firms` (US CPA firms, preparation support only), `/outsourced-accounting-for-uk-accountants` | 59 / 20.9; 21 / 7.0 |
| India money | `/bookkeeping-services-chennai`, `/accounting-outsourcing-chennai`, `/payroll-services-chennai` | 250 / 24.7; 645 / 39.0; 181 / 27.2 |
| Guides | `is-it-safe-to-outsource-bookkeeping-to-india`, `catch-up-bookkeeping-how-long-what-to-send`, `can-overseas-bookkeeper-do-bas-australia`, `mtd-income-tax-records-sole-traders-2026`, `uae-e-invoicing-2027-bookkeeping-checklist` | |

Generic "outsourced accounting services" queries are searched mostly from India, and `/accounting-outsourcing-chennai` is the page Google shows for them (645 imp). The CSV maps India-market variants there and foreign-market variants to the global hub, so the two pages stop competing.

### 2.4 Virtual CFO
| Role | URL | 3mo imp / pos |
|---|---|---|
| Money | `/virtual-cfo-services` | 2,979 / 50.9 (28d: 1,612 / 46.0) |
| Buyer: foreign parent | `/india-subsidiary-compliance-cfo` | 78 / 41.8 |
| Related | `/management-consultancy`, `/annual-compliance-package` | |
| Guides | `part-time-vs-shared-vs-virtual-cfo` (dated 5 Dec), `what-virtual-cfo-reviews-monthly` (6 / 4.8), `virtual-cfo-omr-startups` (10 / 19.6), `cash-flow-not-profit-business-failure` | |

### 2.5 Company registration and India subsidiary
| Role | URL | 3mo imp / pos |
|---|---|---|
| Money (Chennai) | `/company-registration-chennai`, `/private-limited-company-incorporation-chennai` | 478 / 38.8; 345 / 27.5 (they compete) |
| Other entities | `/llp-registration-chennai`, `/opc-registration-chennai`, `/partnership-firm-registration-chennai`, `/proprietorship-registration-chennai`, `/section-8-company-registration-chennai`, `/startup-india-registration-chennai` | 152 / 19.7; 78 / 12.4; **1,729 / 6.2**; 203 / 36.2; 101 / 6.7; 127 / 11.7 |
| City (TN) | 16 `/company-registration-<city>` pages | 15 of 16 at 0; Nagercoil 37 / 6.2 |
| Foreign buyers | `/company-registration-india-for-foreigners` | 494 / 56.1 |
| Subsidiary by parent country | `/india-subsidiary-for-us-companies`, `-uk-`, `-singapore-`, `-uae-companies` | 109 / 7.4; 337 / 12.4; 261 / 14.9; 166 / 5.1 |
| Related | `/eor-vs-subsidiary-india` (52 / 9.4), `/fema-rbi-compliance` (329 / 18.9) | |
| Tools | `/tools/company-registration-government-fee-calculator`, `/tools/foreign-subsidiary-compliance-calendar` | |
| Guides | 30+ incorporation guides; strongest: `spice-plus-incorporation-explained` (562 / 5.4), `company-name-rejection-reasons` (798 / 4.9), `tamil-nadu-stamp-duty-company-incorporation` (304 / 4.9), `government-fees-company-registration` (876 / 13.9), `private-limited-company-registration-documents` (220 / 21.3), `partnership-firm-registration-tamil-nadu-online`, `proprietorship-registration-tamil-nadu` (73 / 4.8) | |

### 2.6 GST
| Role | URL | 3mo imp / pos |
|---|---|---|
| Hub | `/goods-and-services-tax` | |
| Money | `/gst-registration-chennai`, `/gst-return-filing-chennai`, `/gst-notice-reply-chennai`, `/gst-litigation-chennai` | 332 / 30.6; 129 / 8.5; 297 / 6.3; 435 / 7.6 |
| City litigation | `/gst-litigation-coimbatore`, `-madurai`, `-tiruppur`, `-salem`, `-tiruchirappalli`, `-hosur` | 0; 0; 34 / 9.2; 0; 28 / 4.3; 0 |
| Industry | `/gst-return-filing-for-ecommerce-sellers`, `-amazon-sellers`, `-freelancers`, `-restaurants`, `-clinics`, `-startups`, `-manufacturers`, `-import-export-businesses` | 202 / 6.4; 61 / 6.1; 0; 109 / 6.1; 39 / 4.7; 14 / 4.6; 11 / 3.1; 57 / 8.3 |
| Tools | `/tools/gst-late-fee-interest-calculator` (74 / 17.4), `/tools/gst-appeal-deadline-pre-deposit-calculator` | |
| Guides | `section-74a-gst-notice` (669 / 4.6), `after-gst-show-cause-reply` (155 / 9.0), `gst-show-cause-notice-first-48-hours` (162 / 7.7, merge pending), `gst-freelancers-consultants` (605 / 7.1), `eway-bill-detention-section-129-appeal` (147 / 6.0), `itc-mismatch-notices` (93 / 7.2), `tiruppur-export-refund-rejection` (76 / 5.4), `asmt-10-gst-scrutiny-notice-reply`, `drc-01a-gst-intimation`, `gst-appellate-tribunal-gstat-explained`, `gstr9-annual-return-checklist`, `lut-for-exporters`, `gst-threshold-is-a-trigger`, `gst-registration-after-company-incorporation`, `cost-of-diy-gst-filing` | |

### 2.7 TDS
| Role | URL | 3mo imp / pos |
|---|---|---|
| Money | `/tds-return-filing-chennai` | 154 / 8.4 |
| Tool | `/tools/tds-interest-late-fee-calculator` | 204 / 25.4 |
| Guides | `tds-return-filing-deadlines` (47 / 34.6), `tds-on-rent` (40 / 13.2) | |
| Cross-family | `/nri-property-sale-tds-chennai` (TDS on payments to non-residents, now section 393(2)) | |

### 2.8 Audit
| Role | URL | 3mo imp / pos |
|---|---|---|
| Hub | `/audit-and-assurance` | 95 / 7.4 |
| Money | `/statutory-audit-chennai`, `/tax-audit-chennai` | 189 / 8.7; 62 / 11.7 |
| Guides | `statutory-vs-tax-vs-internal-audit` (113 / 7.4), `documents-checklist-before-auditor-visit` (169 / 6.6), `statutory-audit-checklist` (43 / 12.5), `first-auditor-appointment-adt-1` | |

### 2.9 Transfer pricing
| Role | URL | 3mo imp / pos |
|---|---|---|
| Money | `/transfer-pricing-audit` | 347 / 18.6 |
| Guide | `form-3ceb-due-date-applicability` | **2,666 / 8.2, CTR 0.45%** |
| Reference | `income-tax-act-2025-section-mapping` (Form 3CEB is now Form 48, section 172) | |

### 2.10 ROC compliance
| Role | URL | 3mo imp / pos |
|---|---|---|
| Money | `/roc-compliances`, `/annual-compliance-package` | 132 / 15.1; 56 / 8.8 |
| Guides | `roc-chennai-vs-roc-coimbatore` (1,070 / 5.0), `llp-annual-filing-form8-form11` (181 / 18.7), `strike-off-vs-winding-up` (72 / 31.4), `aoc-4-mgt-7-late-fee`, `dir-3-kyc-due-date-late-fee`, `inc-20a-commencement-of-business`, `first-board-meeting-checklist`, `change-registered-office-company`, `increase-authorised-capital-sh-7`, `add-remove-director`, `share-allotment-after-incorporation`, `private-limited-company-penalties-non-compliance`, `post-incorporation-compliance-checklist` | |

---

## 3. Gap tables

Decision key: **Keep** (working, leave alone); **Improve** (exists, needs unique content, links or indexing); **NEW** (owner approval, with the reason it is not a doorway); **Do not build** (with why); **Retire** (noindex or 301; owner approval under O-CITY, because deleting or merging needs the owner first).

### 3.1 Cities (23 from the brief)

Evidence that frames every row: 15 of 16 Tamil Nadu company-registration city pages, 4 of 6 GST litigation city pages and 2 of 6 metro income-tax pages had **zero impressions in three months**. The firm has one office; every city outside Chennai is served online. A city page earns its place only where the city changes the authority or the process, and only with 600+ words not shared with siblings.

| City | What exists (3mo imp / pos) | Decision | Reason |
|---|---|---|---|
| Chennai | Every money page, 19 area pages, homepage ("ca firm in chennai" 107 / 8.6) | **Keep** | The office city. Area pages with 0 impressions (Aminjikarai, Mogappair, Shenoy Nagar, Villivakkam) stay: they are within reach of the office, which is a real reason, but each needs its own facts |
| Mumbai | `/income-tax-consultant-mumbai` (16 / 17.1) | **Retire** (owner) | Doorway: an online income tax service is identical for a Mumbai client; nothing in the law or process is Mumbai-specific. Move any unique paragraph into the HNI pillar, then noindex or 301 to `/income-tax-consultant-for-hni-chennai` |
| Delhi NCR | `/income-tax-consultant-delhi-ncr` (1 / 3) | **Retire** (owner) | Doorway, no demand. "virtual cfo services in gurgaon" (3 / 77.7) is served by `/virtual-cfo-services`; do not build a Gurugram page |
| Bengaluru | `/income-tax-consultant-bangalore` (0) | **Retire** (owner) | Doorway, no demand. "foreign company registration bangalore" (4 / 67) goes to the foreigners page |
| Hyderabad | `/income-tax-consultant-hyderabad` (23 / 5.9) | **Retire** (owner) | Doorway in substance even though it collects a little demand; that demand is served as well by the HNI pillar. "us tax filing from india hyderabad" is a service the firm does not offer |
| Pune | `/income-tax-consultant-pune` (81 / 15.3) | **Retire** (owner) after 28 days of watching | The largest metro page, but still a template swap. Fold into the HNI pillar's "clients outside Tamil Nadu" section |
| Ahmedabad | Nothing | **Do not build** | Doorway; no GSC demand; no Gujarat-specific process the firm handles |
| Kolkata | `/income-tax-consultant-kolkata` (0) | **Retire** (owner) | Doorway, no demand |
| Kochi | Nothing | **Do not build** | Doorway; Kerala clients are served online from the service pages |
| Coimbatore | Company registration (0), GST litigation (0), income tax (2 / 6.5) | **Improve** company registration; **Improve** GST litigation; **Retire** income tax (owner) | Real reason exists: ROC Coimbatore. "roc coimbatore" 134 / 3.6 and "registrar of companies coimbatore" 68 / 9.0 show the interest; the ROC guide has 1,070 imp. The company page must state which districts the ROC Coimbatore covers [VERIFY on mca.gov.in] and link the guide. GST: "gst appeal in coimbatore" (9 / 18) and "gst notice reply in coimbatore" (3 / 31) exist but the page has 0 impressions, so check indexing first |
| Madurai | Company registration (0), GST litigation (0), income tax (18 / 11.6) | **Improve** one page (company registration), **Retire** the other two (owner) | Keep at most one Madurai page. Its unique content must be a process fact (which ROC office, which GST appellate authority) [VERIFY], not landmarks |
| Trichy | Company registration (0), GST litigation (28 / 4.3), income tax (21 / 23.6) | **Keep** GST litigation; **Improve** company registration; **Retire** income tax (owner) | GST litigation ranks 4.3. "partnership firm registration in tiruchirappalli" (8 / 24) is served by the Chennai partnership page |
| Salem | Company registration (0; "company registration in salem" 5 / 54), GST litigation (0) | **Improve** company registration, **Retire** GST litigation (owner) | One page per city at most until demand shows |
| Tirupur | Company registration (0), GST litigation (34 / 9.2); guide `tiruppur-export-refund-rejection` (76 / 5.4) | **Keep and Improve** GST litigation; **Retire** company registration (owner) | Real reason: knitwear exporters and GST export refund disputes. Link the refund guide into the litigation page |
| Erode | Company registration (0; query 7 / 61) | **Improve** or **Retire** (owner, O-CITY) | Keep only if the ROC jurisdiction fact makes it distinct; otherwise noindex |
| Vellore | Company registration (0) | **Retire** (owner) | No demand, no distinct process |
| Hosur | Company registration (0), GST litigation (0) | **Improve** GST litigation, **Retire** company registration (owner) | Real reason: border industrial town, inter-state supplies with Karnataka and e-way bill detentions (guide `eway-bill-detention-section-129-appeal` ranks 6.0) |
| Tirunelveli | Company registration (0) | **Retire** (owner) | No demand |
| Thanjavur | Company registration (0) | **Retire** (owner) | No demand |
| Nagercoil | Company registration (37 / 6.2) | **Keep** | The only TN company-registration city page Google shows |
| Karur | Company registration (0) | **Retire** (owner) | No demand; textile-export angle is already covered by Tirupur |
| Sivakasi | Nothing ("virudhunagar" 2 / 3) | **Do not build** | No demand; its industries (fireworks, printing, matches) would be an industry guide, not a city page, and only if the firm confirms such clients |
| Cuddalore | Nothing | **Do not build** | No demand, no distinct process |

Also on the site but not in the brief's list: `/company-registration-thoothukudi`, `-kanchipuram`, `-chengalpattu`, `-namakkal` (all 0 impressions). Same treatment: **Retire** under O-CITY unless a process fact makes one distinct. `seo/CITY-PAGE-DECISIONS.md` already has the sign-off sheet.

### 3.2 Countries (14)

Set used (the brief's 14, per `_OWNER-BRIEF-LISTS.md`): USA, UK, UAE, Singapore, Australia, Canada, Switzerland, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain, Germany, Netherlands. Threshold from earlier owner decisions: a country page needs 300 impressions in 28 days, a distinct legal angle and owner approval. In every country the firm prepares; the local CPA or agent files (rule 10).

| Country | 28d imp / pos (site-wide) | What exists | Decision | Reason |
|---|---|---|---|---|
| USA | 649 / 11.0 | NRI USA (424 / 45.7, 10 clicks), US subsidiary (109 / 7.4), US bookkeeping (0), CPA firms (59 / 20.9) | **Improve** | NRI USA converts but ranks 46: answer-first rewrite. US bookkeeping: indexing first. US individual returns: **Do not build** (firm does not file them; O-US) |
| UK | 557 / 7.4 | NRI UK (705 / 7.3), UK subsidiary (337 / 12.4), UK bookkeeping (0), UK accountants (21 / 7.0) | **Keep**, snippet pass from 15 Dec | Best foreign market; "uk company india subsidiary benefits" 105 / 25.8 |
| UAE | 251 / 9.8 | NRI UAE (306 / 12.7), UAE subsidiary (166 / 5.1, 0 clicks in 28d), UAE bookkeeping (0) | **Improve** | Wave 2 rewrite; subsidiary page needs a click-worthy title. Firm is not an FTA tax agent |
| Singapore | 223 / 11.1 | NRI Singapore (209 / 8.1), subsidiary (261 / 14.9), bookkeeping (0), 4 Singapore guides (2 dated 1 Dec, 15 Dec, 29 Dec) | **Keep** | Publish guides only after CA sign-off |
| Australia | 54 / 18.3 | Bookkeeping Australia (0), BAS guide | **Keep** (indexing first); NRI Australia **Do not build** | Under threshold; add a section to the NRI hub. Firm is not a TPB-registered agent |
| Canada | 49 / 6.0 | Nothing | NRI Canada **Do not build** (hub section); `/outsourced-bookkeeping-canada` **NEW: owner approval (O-CA)**, priority P3 | Distinct angle is real (CRA, GST/HST, provincial rules, what the Canadian accountant files) but demand is well under 300 |
| Switzerland | 15 / 4.6 | Nothing | **Do not build** | No demand (15 impressions in 28 days); Swiss founders are served by the foreigners hub and the subsidiary pages |
| Saudi Arabia | 70 / 6.6 | NRI Gulf page (437 / 8.9) | **Improve** the Gulf page | Under threshold per country (O-GCC); one verified FAQ per country, country names in the title (Wave 2) |
| Qatar | 33 / 5.5 | Gulf page | **Improve** Gulf page | "tax for nri in qatar" 17 / 17.3 |
| Kuwait | 27 / 7.7 | Gulf page | **Improve** Gulf page | "tax for nri in kuwait" 11 / 22.6 |
| Oman | 21 / 7.4 | Gulf page | **Improve** Gulf page | "tax for nri in oman" 10 / 23.6 |
| Bahrain | 29 / 5.9 | Gulf page | **Improve** Gulf page | "tax for nri in bahrain" 32 / 11.2; the page must keep saying Bahrain has a TIEA only, no DTAA |
| Germany | 39 / 8.8 | Nothing | **Do not build** | Under threshold; O-DE-NL requires the GoBD and StBerG checks first |
| Netherlands | 23 / 6.6 | Nothing | **Do not build** | Under threshold |

Watched but not in the set: Ireland (15 in 28d), Malaysia (41 at 31.7).

### 3.3 Industries (15)

Set used: startups, IT and SaaS, e-commerce and Amazon sellers, manufacturing, import-export, textile and garment exporters, clinics and doctors, restaurants and food, real estate and landowners, freelancers and professionals, NGOs and trusts, retail traders and jewellers, construction and works contractors, education and coaching, logistics and transport.

| Industry | What exists (3mo imp / pos) | Decision | Reason |
|---|---|---|---|
| Startups | `/gst-return-filing-for-startups` (14 / 4.6), `/startup-india-registration-chennai` (127 / 11.7), guides on section 140, ESOP articles, shareholders' agreements | **Keep** | Covered |
| IT and SaaS | Guide `company-registration-for-it-startups-chennai`; "cfo services for saas companies" 2 / 28.5 | **Improve** (SaaS section on `/virtual-cfo-services`) | No separate page; demand too thin |
| E-commerce and Amazon sellers | `-ecommerce-sellers` (202 / 6.4, 1 click), `-amazon-sellers` (61 / 6.1, 0 clicks), guide on Pvt Ltd for sellers | **Improve** | CTR 0.5%: titles and descriptions. Check the two pages pass the 5-word-shingle test against each other |
| Manufacturing | `-manufacturers` (11 / 3.1), guide for TN manufacturers | **Keep** | |
| Import-export | `-import-export-businesses` (57 / 8.3, 3 clicks), `/iec-registration-chennai`, `lut-for-exporters` | **Keep** | |
| Textile and garment exporters | `tiruppur-export-refund-rejection` (76 / 5.4), `/gst-litigation-tiruppur` (34 / 9.2) | **Improve** (link the two) | No new page; Tirupur is the industry's city |
| Clinics and doctors | `-clinics` (39 / 4.7) | **Keep**; add a doctors section to the HNI and tax audit pages | |
| Restaurants and food | `-restaurants` (109 / 6.1, 0 clicks), `/fssai-license-chennai` | **Improve** (title for clicks) | |
| Real estate and landowners | `/rera` (180 / 6.1, 6 clicks), JDA guide (321 / 4.6), RERA calendar | **Keep** | |
| Freelancers and professionals | `-freelancers` (**0**), guide `gst-freelancers-consultants` (605 / 7.1) | **Improve**; owner decides merge | The guide outranks the money page for the same queries |
| NGOs and trusts | `/trust` (248 / 9.7, 8 clicks), Section 8 page, 12A/80G and FCRA guides | **Keep** | |
| Retail traders and jewellers | None | **Do not build** | No GSC demand; T Nagar area page carries the trader context |
| Construction and works contractors | None | **Do not build** | No demand evidence; works-contract GST needs a CA-confirmed scope first |
| Education and coaching | None | **Do not build** | No demand evidence |
| Logistics and transport | None | **Do not build** | No demand evidence; GTA rules need a confirmed client base |

---

## 4. Keyword map (`03-KEYWORD-MAP.csv`)

**Columns:** keyword, category, intent (informational, commercial, transactional, local), market (Chennai, TN, India, Global, Foreign parent, or a country), gsc_impressions, gsc_position, gsc_clicks, gsc_window, mapped_url, url_status, priority, priority_reason.

**Counts:** 776 keywords. 529 from GSC (3-month figures where the query is in the 3-month top 1,000; otherwise the 28-day figure, labelled). 247 researched, marked "no GSC data". Priorities: 104 P1, 357 P2, 315 P3. URL status: 718 existing, 27 existing city pages awaiting O-CITY, 3 existing guides with publish dates, 28 rows on 14 NEW URLs (owner approval).

**How priority was set:**
- GSC rows: P1 if 15+ impressions at position 20 or better (striking distance), or 80+ impressions at any position; P2 for 40 to 79 impressions beyond position 20, or 5+ impressions; P3 below that. Manual overrides are written in the reason (for example, money pages with deal evidence, doorway-held city pages, price-intent queries).
- Researched rows: P1 only where the tracker or a ranking page gives evidence (NRI property sale, 15CA/15CB, repatriation, core Chennai money terms); P2 for spokes of ranking pages; P3 for long tail and held pages.

**Rows by category:** Virtual CFO 72; India company registration 62; NRI tax consultant 58; India subsidiary and FEMA 55; Outsourced bookkeeping 50; LLP, OPC and firm registration 46 (added: the site's largest service page); Transfer pricing 43; ROC compliance 34; TDS 32; US bookkeeping and CPA support 30; GST return filing 29; GST notice reply 29; CA firm Chennai 26 (added: goal 1); Income tax consultant 24; ITR filing 22; Income tax notice 22; GST registration 21; Statutory and internal audit 18; NRI ITR 18; NRI property sale TDS 18; Capital gains 17; Form 15CA and 15CB 14; Tax audit 13; DTAA 13; NRI repatriation 10.

**What the GSC data says about demand vs pages:**
- NRI property sale, repatriation and 15CA/15CB have almost no GSC queries because the money pages are not indexed or not seen (property page: 0 impressions). That is why their rows are researched and still P1: the tracker shows these deals close.
- Virtual CFO has the most demand (about 2,800 impressions across 72 queries) at positions 30 to 80. It is P1 for value, but it is a slow win that needs depth and outside links, not a title change.
- Transfer pricing is almost entirely one guide's due-date queries, and seasonal: 2,666 impressions over 3 months, 526 in the last 28 days.

**Excluded (rule 10 and junk), with the larger examples:**

| Group | Examples (3mo imp / pos) | Why excluded |
|---|---|---|
| US individual returns | "us tax filing services in india" 29 / 75.3, "dollar tax filer" 31 / 72, "nonresident alien tax preparation" 23 / 84.3, "us tax filing in india" 21, "us tax consultants in india" 19, "us tax services" 17, "us tax filing from india" 15, "fbar for nri" | Firm does not file US individual returns (O-US) |
| US payroll and other foreign filings | "employment tax services" 55 / 42.9, "payroll tax service", "register for corporation tax" 5, "corporation tax registration" 7, "ssm registration fee" | Not a service; local agent files |
| Investment and planning | "nri investment from saudi arabia" 5, "nri financial planning kuwait" 3, "how can nri in singapore invest in india", "inheritance tax consultants" | Investment advice not offered; India has no inheritance tax |
| Brand and navigational | "cs rushil and co" 199, "ca rushil" 42 | Brand terms, already position 1 to 2 |
| Careers and education | "ca firms in chennai for articleship" 13, "ca institute in chennai" 12 | Not buyers |
| Out-of-scope services | trademark, FSSAI, DSC, MSME and Udyam, IEC, MSME loans | Firm offers some of these, but they are outside this brief's categories; they stay with their own pages |
| Junk | "tamilnadu", "yes", "cs", a listed-company share query, app-name queries, "virtual cfo software", "tds software in chennai", a Hindi transfer pricing query, a bank's show-cause query | No service intent |

---

## 5. Topical authority clusters (16 pillars)

Pillars chosen to cover the brief's categories without splitting one buyer's journey across two hubs. Existing spokes come from `BLOG_INDEX`, tools and service pages. Missing spokes are the guides to write next; each needs CA review before publishing, and new guides count as new URLs for owner approval.

| # | Pillar | Pillar URL | Existing spokes | Missing spokes |
|---|---|---|---|---|
| 1 | Income tax returns | `/income-tax-return-filing-chennai` | `advance-tax-deadlines`, `business-personal-expenses-separate`, `foreign-rsu-tax-schedule-fa-chennai`, `income-tax-act-2025-section-mapping`, `/direct-tax` | ITR form selection for salaried, business and capital gains; updated and belated returns; old vs new regime worked Illustration |
| 2 | Income tax notices and appeals | `/income-tax-notice-reply-chennai` | `why-income-tax-notices-issued`, `safe-cash-deposit-limit`, `/income-tax-assessment-appeals-chennai` | NEW `/blog/income-tax-scrutiny-and-reassessment-notices-2025-act` (sections 270(8) and 281); stay of demand (section 411(12)); first appeal Form 99 |
| 3 | Capital gains | `/income-tax-consultant-for-hni-chennai` (commercial) with `capital-gains-tax-property-sale` as lead guide | `joint-development-agreement-tax-chennai`, `foreign-rsu-tax-schedule-fa-chennai` | NEW `/blog/capital-gains-exemptions-sections-82-to-86`; NEW `/blog/capital-gains-inherited-property`; NEW `/blog/capital-gains-shares-mutual-funds-itr` |
| 4 | TDS | `/tds-return-filing-chennai` | `tds-return-filing-deadlines`, `tds-on-rent`, `/tools/tds-interest-late-fee-calculator` | NEW `/blog/tds-return-correction-and-default-notices`; new TDS forms 138, 140, 144 explained |
| 5 | Audit (statutory, tax, internal) | `/audit-and-assurance` | `statutory-vs-tax-vs-internal-audit`, `statutory-audit-checklist`, `documents-checklist-before-auditor-visit`, `first-auditor-appointment-adt-1`, `/statutory-audit-chennai`, `/tax-audit-chennai` | NEW `/blog/tax-audit-applicability-section-63` (the tax audit page has no current guide) |
| 6 | NRI tax and NRI ITR | `/nri-tax-services` | `nri-itr-filing`, `rnor-status-returning-nri`, `returning-to-india-from-singapore-tax-checklist` (29 Dec), five country pages, `/tools/nri-residential-status-calculator` | NEW `/blog/nro-account-interest-tax-nri`; Canada and Australia sections inside the hub |
| 7 | NRI property sale, repatriation and 15CA/15CB | `/nri-property-sale-tds-chennai` | `/form-15ca-15cb-chennai`, `/tools/nri-property-sale-tds-calculator`, `capital-gains-tax-property-sale` | NEW `/blog/nri-remittance-nro-repatriation-guide`; NEW `/blog/tan-for-non-residents`; lower deduction certificate guide |
| 8 | DTAA and cross-border tax | `/nri-tax-services` (treaty section) | `india-singapore-dtaa-for-businesses` (1 Dec), country NRI pages, Gulf page (Bahrain TIEA) | NEW `/tools/dtaa-withholding-rate-lookup` (rates from treaty texts only); NEW `/blog/foreign-tax-credit-india-guide`; Form 41 (old Form 10F) and the tax residency certificate |
| 9 | Outsourced bookkeeping (all markets) | `/outsourced-bookkeeping-services` | 5 market pages, `is-it-safe-to-outsource-bookkeeping-to-india`, `catch-up-bookkeeping-how-long-what-to-send`, `can-overseas-bookkeeper-do-bas-australia`, `mtd-income-tax-records-sole-traders-2026`, `uae-e-invoicing-2027-bookkeeping-checklist` | Xero vs QuickBooks handover checklist; month-end close scope; NEW `/outsourced-bookkeeping-canada` only on O-CA |
| 10 | US bookkeeping and CPA firm support | `/outsourced-accounting-for-cpa-firms` | `/outsourced-bookkeeping-usa`, `/outsourced-accounting-for-uk-accountants` | Data security and engagement scope for CPA firms; what an India preparer may and may not do (preparation support only) |
| 11 | Virtual CFO | `/virtual-cfo-services` | `part-time-vs-shared-vs-virtual-cfo` (5 Dec), `what-virtual-cfo-reviews-monthly`, `virtual-cfo-omr-startups`, `cash-flow-not-profit-business-failure`, `/india-subsidiary-compliance-cfo` | NEW `/blog/finance-function-foreign-owned-startup-india`; monthly MIS pack Illustration; board-reporting guide |
| 12 | Company registration | `/company-registration-chennai` (choose one Chennai money page per query; Pvt Ltd page for "private limited") | 30+ guides (`spice-plus-incorporation-explained`, `company-name-rejection-reasons`, `tamil-nadu-stamp-duty-company-incorporation`, `government-fees-company-registration`, `private-limited-company-registration-documents`, `private-limited-vs-llp-chennai-startups`, conversions, `din-and-dsc-for-company-directors`), entity pages, fee calculator | None urgent; the gap is links and the cannibalisation fix, not more guides |
| 13 | India subsidiary and FEMA | `/company-registration-india-for-foreigners` | 4 subsidiary pages, `/eor-vs-subsidiary-india`, `/fema-rbi-compliance`, `fc-gpr-filing-deadline`, `fla-return-due-date`, `foreign-national-director-indian-company`, `compliance-calendar-singapore-owned-indian-subsidiary`, `reverse-flip-singapore-to-india` (15 Dec), compliance calendar tool | Employee benefits set-up for a new subsidiary (queries for UK, US, Singapore parents); UK and UAE subsidiary guides (already planned) |
| 14 | GST registration and returns | `/goods-and-services-tax` | `/gst-registration-chennai`, `/gst-return-filing-chennai`, 8 industry pages, `gst-threshold-is-a-trigger`, `gst-registration-after-company-incorporation`, `gstr9-annual-return-checklist`, `lut-for-exporters`, `gst-freelancers-consultants`, `cost-of-diy-gst-filing`, late fee calculator | GST registration rejection and revocation guide |
| 15 | GST notices and litigation | `/gst-litigation-chennai` | `/gst-notice-reply-chennai`, `section-74a-gst-notice`, `after-gst-show-cause-reply`, `gst-show-cause-notice-first-48-hours`, `asmt-10-gst-scrutiny-notice-reply`, `drc-01a-gst-intimation`, `itc-mismatch-notices`, `gst-appellate-tribunal-gstat-explained`, `eway-bill-detention-section-129-appeal`, `tiruppur-export-refund-rejection`, appeal pre-deposit calculator | GST demand order to first appeal walkthrough; GSTAT Chennai bench status [VERIFY] |
| 16 | Transfer pricing and ROC compliance | `/transfer-pricing-audit` and `/roc-compliances` | `form-3ceb-due-date-applicability`, `income-tax-act-2025-section-mapping`; ROC guides listed in 2.10 | NEW `/blog/transfer-pricing-safe-harbour-india` (section 167); ROC annual filing calendar guide (the old URL `annual-roc-filing-calendar` now 301s to `/roc-compliances` and still showed 16 impressions) |

---

## 6. First 20 moves, ranked by evidence

Ranked by 28-day impressions at positions 5 to 20 with low CTR (the cheapest wins), then by deal evidence. Pages last edited on 16 Nov become editable from 15 Dec (the 28-day rule in the daily plan); check `src/lib/page-dates.ts` before touching any page.

| # | Move | URL | Evidence (28d unless marked) |
|---|---|---|---|
| 1 | Title and answer-first block naming the Registrar of Firms, Tamil Nadu and the online process; link the Form C guide | `/partnership-firm-registration-chennai` | 1,009 imp at 5.8, CTR 1.4%; "tamil nadu firm registration online" 87 / 8.3, "registrar of firms" 57 / 5.8, "partnership firm registration" 45 / 10.8 (3mo) |
| 2 | Statutory fee table with the MCA source; link the fee calculator; title says "government fees" | `/blog/government-fees-company-registration` | 655 imp at 14.9, CTR 0.3%; "company registration fees" 39 / 35.5 (3mo) |
| 3 | Title leads with "Form 3CEB (now Form 48)" and the due-date answer, before the next filing season | `/blog/form-3ceb-due-date-applicability` | 526 imp at 8.6 (3mo: 2,666 at 8.2, CTR 0.45%); 13 query variants at 7 to 10 |
| 4 | Gulf country names in the title; one verified FAQ per country (Wave 2) | `/nri-tax-services-gulf` | 437 imp at 8.9, CTR 0.46%; Bahrain 32 / 11.2, Qatar 17 / 17.3, Saudi 14 / 19.9 |
| 5 | Snippet fix on the guide; clear link to the money page; owner decides merge | `/blog/gst-freelancers-consultants`, `/gst-return-filing-for-freelancers` | Guide 430 imp at 7.0, CTR 0.7%; money page 0 impressions |
| 6 | Title naming the rejection reasons and the fix; link to the Pvt Ltd page | `/blog/company-name-rejection-reasons` | 425 imp at 5.0, CTR 0.24% |
| 7 | Title with the office street and nearest metro; align with GBP | `/chartered-accountant-anna-nagar-chennai` | 271 imp at 8.4, CTR 0.7%; "ca firms in anna nagar" 93 / 5.8, "ca firm in anna nagar" 49 / 6.4 (3mo) |
| 8 | GBP posts, citations and earned links; no new pages | `/` | "ca firm in chennai" 75 / 8.7, "ca firms in chennai" 94 / 8.7 |
| 9 | GSTAT section with the bench status [VERIFY]; link the GSTAT guide | `/gst-litigation-chennai` | 311 imp at 7.9; "gst appellate tribunal chennai" 13 / 8.5, "gst tribunal chennai" 12 / 9.5 (3mo) |
| 10 | Answer-first rewrite; owner decides the 48-hour guide merge | `/gst-notice-reply-chennai` | 117 imp at 7.7; "gst show cause notice reply" 20 / 9.8 (3mo); 48-hour guide 61 imp at 8.0, 0 clicks |
| 11 | Titles that say what each page gives; unique local facts | `/chartered-accountant-t-nagar-chennai`, `-mylapore-`, `-porur-` | T Nagar 214 / 8.2 (1 click); Mylapore 100 / 10.7 (0); Porur 90 / 7.3 (0) |
| 12 | Title and description rewrite for clicks | `/india-subsidiary-for-uae-companies` | 143 imp at 5.3, 0 clicks |
| 13 | Answer-first rewrite (Wave 2) | `/nri-tax-services-uae` | 167 imp at 13.2; "income tax for nri in dubai" 7 / 48.9 (3mo) |
| 14 | Section for Indian founders with a Singapore holding; link the reverse-flip guide after 15 Dec | `/india-subsidiary-for-singapore-companies` | 175 imp at 8.5; "indian companies incorporated in singapore" 22 / 21.4, "indian having holding company in singapore" 21 / 21.0 (3mo) |
| 15 | Benefits section answered in the first lines | `/india-subsidiary-for-uk-companies` | 178 imp at 7.0; "uk company india subsidiary benefits" 105 / 25.8 (3mo) |
| 16 | Titles naming the seller's actual compliance problem | `/gst-return-filing-for-ecommerce-sellers`, `-restaurants`, `-amazon-sellers` | 131 / 7.2, 62 / 6.1, 39 / 6.1, all 0 clicks |
| 17 | Add the tabular comparison the query asks for; link both audit money pages | `/blog/statutory-vs-tax-vs-internal-audit`, `/statutory-audit-chennai` | "difference between internal audit and statutory audit tabular form" 17 / 13.3 (3mo); statutory audit page 96 / 9.4 |
| 18 | Calculator title aligned to "TDS interest calculator"; link the TDS page | `/tools/tds-interest-late-fee-calculator`, `/tds-return-filing-chennai` | Tool 204 / 25.4; "tds interest calculator" 37 / 59.1; TDS page 74 / 11.5 |
| 19 | Request indexing; links from the capital gains guide and every NRI country page (already scheduled 3 Dec) | `/nri-property-sale-tds-chennai`, `/form-15ca-15cb-chennai` | Property page 0 impressions; NRI property and remittance deals in the tracker; capital gains guide 297 / 3.9 |
| 20 | January rebuild plus the 5 Dec CFO guide; earned links. Largest demand, slowest win | `/virtual-cfo-services` | 1,612 imp at 46.0, CTR 0.25%; "shared cfo services" 169 / 49.3, "part time cfo firm" 143 / 37.7 |

---

## 7. Owner decisions this file depends on

| Code | Decision | Rows affected |
|---|---|---|
| O-CITY | Keep and deepen, or retire (noindex or 301), each out-of-town city page | 23 cities in 3.1; 27 CSV rows marked "O-CITY decision pending" |
| O-CA | Canada bookkeeping page | 1 NEW URL |
| O-GCC | Separate Gulf country pages (recommendation: still no) | Gulf rows |
| O-US | US individual returns (recommendation: stays excluded until yes) | Excluded rows |
| New guides and tool | 13 NEW guide and tool URLs in section 5 | 27 CSV rows |
| Merges | Freelancer guide vs page; 48-hour GST guide into the notice page | Moves 5 and 10 |

## 8. Items to verify before any copy goes live
- ROC Coimbatore's district jurisdiction [VERIFY on mca.gov.in].
- Which ROC office and GST appellate authority cover Madurai [VERIFY].
- GSTAT Chennai bench operational status [VERIFY on the GSTAT or cbic-gst.gov.in notification].
- Tax audit due date under section 63 for the NEW guide [VERIFY on incometax.gov.in].

Section and form numbers used in this file (63, 82, 85, 86, 167, 172, 270(8), 281, 393(2), 411(12), Forms 41, 48, 99, 138, 140, 144, 145, 146) come from the site's verified mapping file, not from memory.
