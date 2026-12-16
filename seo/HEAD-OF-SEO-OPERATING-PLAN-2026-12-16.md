# C S Rushil & Co.: SEO, AEO and GEO operating plan (16 Dec 2026)

Owner's brief of 16 Dec 2026 ("Head of SEO, AEO and GEO"), executed and reconciled against the live site, Search Console, ICAI rules and the house rules in `seo/CONTEXT-PROMPT.md`. Internal document: the commercial targets here never go on the website.

Companion files in `seo/`:
- `KEYWORD-MAP-2026-12-16.csv`: 2,115 keywords, every one mapped to a live URL or a named proposed page.
- `PAGE-INVENTORY-2026-12-16.csv`: all 234 live URLs by layer.
- `audit-2026-12-16/`: the six specialist reports (crawl, GEO, schema, local, backlinks, SXO).

---

## 1. Execution summary (one page)

**Where the site stands (live crawl, 16 Dec 2026).** 234 URLs, all return 200, one H1 each, self-canonical, JSON-LD on every page, no forbidden schema (no price, offer, rating or review), WhatsApp, call and booking on every page. AI crawlers are allowed in robots.txt and llms.txt is current. The site is technically sound; it is not the bottleneck.

**What holds growth back.**
1. **Authority.** No referring domain could be verified, and the site is still outside the Common Crawl sample. Google profile has about 57 reviews against 199 to 726 for map-pack rivals.
2. **Intent fit on national queries.** "GST notice reply", "Form 15CA 15CB" and "virtual CFO services India" reward national guides; our pages are framed as Chennai service pages.
3. **Measurement.** GA4 is off, so leads cannot be traced to a page, country or keyword.
4. **Review capacity.** Every tax page needs CA sign-off, which caps publishing pace.

**Baseline.** About 6,060 impressions and 84 clicks a week (7 days to 1 Dec 2026); about 2 enquiries a week across all channels.

**Honest read on the target.** 100 to 150 new clients a month needs roughly 500 to 1,500 qualified enquiries a month. Today the site produces about 8. A one-office firm founded in 2024 with no link authority will not reach that from organic search in 12 to 18 months. A realistic, well-executed band is 4 to 8 times today's clicks by month 12 (about 1,500 to 3,000 clicks a month, 30 to 60 enquiries, perhaps 10 to 25 new clients). Keep 100 to 150 as the internal stretch target. Weight the effort toward high-value work (virtual CFO, transfer pricing, NRI tax, India subsidiaries, CPA-firm support), where fewer clients carry the revenue target.

**The plan in five moves.**
1. **No pricing, site wide.** Done today for the firm's own fee language (section 2). Statutory fee amounts need your decision (D1).
2. **Win the click on page-1 pages and fix intent on national queries** (sections 7 and 10).
3. **Fill the real content gaps:** 5 industry hubs, 3 comparison guides, Tamil Nadu compliance guides, checklists, trust pages. No cloned city pages.
4. **Build authority the ICAI way:** ICAI SIRC talks, TaxGuru and CAclubindia articles, StartupTN and Startup India listings, CPA publications, factual directory listings, and Google reviews asked for in person.
5. **Measure the chain:** switch GA4 on, tag WhatsApp and call clicks by page, and keep a weekly impressions → clicks → enquiries → consultations → clients report.

---

## 2. Done today (16 Dec 2026)

| Work | Result |
|---|---|
| Live crawl of all 234 URLs | Technically clean; 0 errors. Fee mentions found on 68 pages (amounts) and about 95 pages (fee wording in a shared block) |
| Removed fee language from the firm's own process copy | Commit `628e98e` on branch `seo/no-pricing-brief-2026-12-16` (not pushed). 57 files. The shared "How does our quote work?" block (about 95 pages) is now "How does an engagement start?": 15-minute consultation, then a written scope (filings, deliverables, timelines, exclusions), then your approval. Same change on the homepage and about-us trust items, 19 Chennai area pages, 3 Tamil Nadu city pages and the GST registration page. "Free" removed before "15-minute consultation" site wide, which also closes open item O-FREE. Type-check passes; no dashes added |
| 2,115-keyword map | `KEYWORD-MAP-2026-12-16.csv`. 515 real Search Console queries plus candidates. Banned terms (cost, price, fees, charges, cheap, jobs, course, salary) are excluded; 33 real fee queries were dropped as a result |
| Page inventory by layer | `PAGE-INVENTORY-2026-12-16.csv` |
| Six specialist audits | GEO, schema, local and NAP, backlinks, SXO, technical crawl (section 9 onward) |

**Not done, and why:** nothing was pushed or published (going live needs your approval); fee guides, the fee calculator and statutory amounts were left alone pending D1; no new pages were written, because each tax page needs CA sign-off before it goes live.

---

## 3. Owner decisions needed

| # | Decision | Evidence | Recommendation |
|---|---|---|---|
| **D1** | The brief bans government fees, stamp duty and filing fees on the site. The house rule allowed statutory amounts with an official citation. Which applies? | `/blog/tamil-nadu-stamp-duty-company-incorporation`: position 4.7, 379 impressions and 15 clicks in 3 months, one of the site's best click earners. `/blog/government-fees-company-registration`: 944 impressions, position 13.8. `/tools/company-registration-government-fee-calculator`: 0 impressions. Statutory amounts also appear on about 40 money and city pages, and in llms.txt | **Option A (strict, follows the brief):** remove every amount; noindex or merge the two fee guides and the calculator into "documents and steps" guides. This loses about 1,300 impressions and 19 clicks a quarter. **Option B:** keep statutory amounts only in those two educational guides, with citations, and remove them everywhere else. I recommend B. |
| **D2** | Late fees, penalties and interest (section 234F, DIR-3 KYC, GST late fee, TDS calculators, transfer-pricing penalties) | These are consequences of non-compliance, not the cost of a service, and they sit in the brief's own Layer 5 trigger pages ("DIR-3 KYC not filed") | Keep. Confirm that you read the brief the same way |
| **D3** | Push today's branch to master (goes live on Vercel) | 57 files, wording only | Approve |
| **D4** | Publishing pace: the brief asks for 40 to 60 pages a month; the CA must review every tax page | Prior agreed pace was 4 to 6 a month | 12 to 16 a month if the CA can give about an hour a day to review; otherwise stay at 4 to 6. Never publish unreviewed tax content |
| **D5** | New location pages (38 districts, every state, international cities) | 15 of 16 existing Tamil Nadu company-registration city pages had 0 impressions in 3 months; those pages are only 48% to 54% unique against their siblings | Build none. Consolidate or strengthen the zero-impression city pages. Districts are served from the Chennai page ("served online") |
| **D6** | Short web form (name, email, country, service) | The form was retired; `/api/leads` returns 410; data handling falls under the DPDP Act and the privacy policy | Keep WhatsApp, call and booking. If you want the form back, approve it with the privacy-policy wording |
| **D7** | Reviews page and anonymised case studies | ICAI: no testimonials or outcome claims | Case studies only with written client consent, anonymised, no results claimed. A reviews page only as a factual link to the Google profile, if at all |
| **D8** | Facts still missing | ICAI membership number, FRN, personal LinkedIn URL for CA Rushil C S (the homepage links linkedin.com/in/rushil-cs, which is not in schema), a photo | Supply them; they go into the about page, Person schema and llms.txt |

---

## 4. Corrections to the brief

| Brief says | Corrected | Why |
|---|---|---|
| Pages for all 38 districts, top-three cities in every state, international city pages | None. Country hubs already exist (US, UK, UAE, Singapore, Australia, Gulf). Germany, Netherlands, Ireland and Canada only if you confirm the firm serves them and Search Console shows demand | Doorway-page rule; zero-impression evidence |
| 40 to 60 pages a month | Gated by CA review (D4) | Accuracy and ICAI exposure |
| Publish original data (GST notice trends, incorporation trends, backlog benchmarks) | Only from real sources: the firm's own anonymised counts, or public MCA and GST data, with the method stated | Never invent statistics |
| Directory listings on Clutch, GoodFirms, DesignRush | Factual listings only; skip paid "top firm" rankings and review-solicitation plans | ICAI: no self-laudatory or paid ranking |
| Team and credentials page | Founder profile only; no team size (owner decision, 4 Dec) | Facts are locked |
| Lead magnets as downloads | Open checklist pages with a WhatsApp follow-up; no email gate unless D6 is approved | No form today |
| Milestones of 5,000 sessions in month 3 and 100,000 in month 12 | Internal stretch only; the realistic band is in section 13 | Baseline is about 360 clicks a month |

---

## 5. Site architecture (seven layers mapped to the live site)

| Layer | Live pages | Hub | Gaps to build |
|---|---|---|---|
| 1. Money | 46 | `/` and the service catalogue (`src/lib/services.ts`) | None missing from the brief's list. Upgrades only (section 7) |
| 2. Location | 50 (20 Chennai areas, 16 TN company-registration cities, 6 TN GST litigation, 8 income-tax cities) | `/locations` | None new (D5). Strengthen Anna Nagar and nearby pages; consolidate zero-impression TN pages |
| 3. Industry | 11 (GST filing for clinics, restaurants, startups, freelancers, manufacturers, Amazon and e-commerce sellers, import-export) | none yet | `/industries` hub plus 5 hubs: construction and real estate, professional services (law firms, consultants), recruitment and staffing, logistics and transport, family businesses. Each only after you confirm the firm serves that sector |
| 4. Education | 72 guides | `/blog`, plus `/goods-and-services-tax` and `/direct-tax` as pillars | Pillar pages for TDS, company law and ROC, audit, NRI, FEMA, bookkeeping, payroll, virtual CFO, startup compliance, MSME, professional tax, Tamil Nadu compliance. Glossary. Guides on depreciation for companies, Tamil Nadu professional tax, Tamil Nadu shops and establishments registration |
| 5. Problem and trigger | 15 | none | `/urgent-help` hub linking the 15 plus new ones: bookkeeper resigned, Form 15CA rejected by the bank, GST registration cancelled, payroll deadline missed |
| 6. Comparison | 7 | none | Proprietorship vs partnership vs company; GST composition vs regular; old vs new tax regime (2025 Act); a neutral all-India table on the private limited vs LLP guide |
| 7. Trust and support | 12 | `/about-us` | Terms of use, disclaimer, confidentiality and data security, glossary, HTML sitemap, case studies (D7), ICAI details (D8) |
| Tools | 7 | `/tools` | ROC annual compliance calendar (domestic), month-end close checklist |

URL rules: keep live URLs (single-hop 301s only), lowercase hyphenated slugs, service and audience in the slug, no dates.

---

## 6. Page inventory and keyword map

- **Inventory:** `PAGE-INVENTORY-2026-12-16.csv` (234 rows: URL, layer, title, H1, words, schema, fee flag).
- **Keyword map:** `KEYWORD-MAP-2026-12-16.csv`. By layer: Money 675, Education 410, Location 354, Problem 185, Industry 184, Comparison 156, International 151. 2,043 map to live pages and 72 to proposed pages. The 515 Search Console rows carry real impressions and position; the rest are candidates with no volume data (no paid keyword tool is connected), so rank them with Search Console after 4 to 8 weeks.
- **Excluded on purpose:** cost, price, fees, charges, cheap, jobs, courses, salary.
- **One page per primary query.** Known cannibalisation: `/company-registration-chennai` vs `/private-limited-company-incorporation-chennai`. Keep the first as the all-structures hub and the second for "private limited" queries only, with distinct titles.

---

## 7. Content calendar (12 months)

Pace assumes D4 at 12 to 16 assets a month; halve it if review time is not available. The existing calendar (`seo/portfolio-plan-2026-12/03-CONTENT-CALENDAR-12M.md`, 70 assets) stays the base; this adds the brief's gaps. Every tax page goes through CA sign-off (`seo/CONTENT-REVIEW-PROCESS.md`).

| Month | Focus | New pages | Upgrades and refreshes |
|---|---|---|---|
| Jan 2027 | Notices and deadlines season | `/urgent-help` hub; bookkeeper resigned; Form 15CA rejected by the bank; old vs new regime (2025 Act) | Direct answers (40 to 60 words) on `/`, company registration, NRI, 15CA/15CB, transfer pricing; reviewer line on all money pages |
| Feb 2027 | Startups and company law | Proprietorship vs partnership vs company; company law and ROC pillar; ROC annual compliance calendar | Private limited vs LLP all-India table; Startup India and Udyam pages |
| Mar 2027 | Year end | Month-end close checklist; depreciation for companies; GST composition vs regular | Advance tax, TDS deadlines, belated and revised return |
| Apr 2027 | New tax year 2027-28 | Income tax pillar (2025 Act); NRI pillar | All section references re-checked against the 2025 Act mapping |
| May 2027 | Industries 1 | `/industries` hub; construction and real estate; professional services | GST industry pages linked to the hubs |
| Jun 2027 | Industries 2 and payroll | Recruitment and staffing; logistics; payroll pillar; Tamil Nadu professional tax | Payroll services page |
| Jul 2027 | ITR season and NRI | NRI property-sale checklist; DTAA explainer by country | NRI country pages, 15CA/15CB |
| Aug 2027 | International bookkeeping | Bookkeeping pillar; QuickBooks and Xero clean-up guide | US, UK, UAE, Singapore, Australia pages with official-source links (IRS, HMRC, FTA, IRAS, ATO) |
| Sep 2027 | Audit and transfer pricing | Audit pillar; tax audit readiness checklist; transfer pricing study explainer | Tax audit, Form 48 (formerly 3CEB), transfer pricing audit |
| Oct 2027 | GST | GST notice checklist; GSTAT appeals update | GST notice, litigation and return pages |
| Nov 2027 | FEMA and subsidiaries | FEMA pillar; FLA and FC-GPR calendar | India subsidiary pages, subsidiary compliance calendar |
| Dec 2027 | Original data and annual review | Data piece 1 (section 11) and family-business hub | Quarterly refresh (section 15) |

---

## 8. Page templates

All templates: one H1; a 40 to 60 word direct answer right under it; question-style H2s; tables for documents, timelines and eligibility; numbered steps; a visible "Reviewed by CA Rushil C S" line with a date; official-source links; WhatsApp (prefilled with the page), call and 15-minute consultation CTAs; no prices; no dashes.

| Template | Sections in order |
|---|---|
| **Money** | H1 (service plus Chennai or audience) · direct answer · who it is for · the problem it solves · process (numbered) · documents required (table) · timelines and deadlines (table) · included and excluded · how an engagement starts (scope factors, no figures) · compliance and confidentiality · common mistakes · FAQs (5 to 8) · CA review box · CTA · 3 links to guides plus 1 related service |
| **Location** | H1 (CA or service in the area) · direct answer naming the Anna Nagar office and how the area is served · local industry context (verifiable only) · local compliance hooks · how to reach the office or work remotely · services most used locally · local FAQs · links to the Chennai hub, `/locations` and the service page. At least 60% unique text |
| **Industry** | H1 · direct answer · the sector's compliance pain · records needed (table) · reporting rhythm (monthly, quarterly, annual) · risks of getting it wrong · services that fit · FAQs · links to 2 money pages and 2 guides |
| **Education** | H1 (the question) · answer in the first 60 words · explanation with a worked example · table · official citations · what to do next · FAQs (3 to 5) · links to the pillar and one money page · author and reviewer |
| **Problem and trigger** | H1 (the situation) · what happened · what it means · the immediate next step and deadline · documents to gather · how a CA can help · FAQs · urgent CTA (WhatsApp prefilled with the trigger) |
| **Comparison** | H1 (A vs B) · one-line verdict by situation · side-by-side table · when to choose each · switching later · FAQs · links to both money pages. Balanced; no competitor names |

---

## 9. Technical SEO and schema

**Crawl, 16 Dec:** 234 of 234 return 200; 0 duplicate or missing H1s; 0 canonical errors; 0 noindex; 0 titles over 65 characters; 0 missing descriptions; 0 pages under 600 words; JSON-LD on every page.

**Schema audit:** one Organization @id everywhere, identical address and phone, required types all present (ProfessionalService/AccountingService, Service, Person with ICAI credential, FAQPage on visible FAQs, BreadcrumbList, Article). Fixes, in order:
1. Add `reviewedBy` (Person @id) on a WebPage node for blog posts, and give each Article an @id.
2. Turn the /about-us WebPage stub into a `ProfilePage` whose mainEntity is the Person.
3. Merge duplicate WebPage blocks (company registration, T Nagar, US bookkeeping, about-us, contact) into one node per URL with a `breadcrumb` reference.
4. Person `sameAs` (personal LinkedIn) and image, and ICAI `identifier`, once D8 is answered.

**Other technical items:** fix the two update dates on `/form-15ca-15cb-chennai`; add `/blog/income-tax-act-2025-section-mapping` to llms.txt; resubmit the sitemap in Search Console and Bing after each deploy, and run IndexNow (`npm run indexnow`) with your approval; Core Web Vitals checked monthly through Search Console field data.

---

## 10. AEO plan

| Action | Pages | When |
|---|---|---|
| Rewrite the opening as a 40 to 60 word answer | `/` (68 now), `/company-registration-chennai` (65), `/nri-tax-services` (30, topic list), `/form-15ca-15cb-chennai` (21), `/transfer-pricing-audit` (29), section-mapping guide (byline only) | Week 2 |
| Visible "Reviewed by CA Rushil C S" with a date | All money pages (none show it now) | Week 2 |
| Match national intent | `/gst-notice-reply-chennai`: lead with a notice-type to reply-form table; `/form-15ca-15cb-chennai`: guide first, noting Forms 145 and 146 under the 2025 Act (CA to verify); `/india-subsidiary-compliance-cfo`: deadline calendar first, retainer second; `/nri-tax-services`: country picker on the first screen | Weeks 2 to 4 |
| Official-source links | `/virtual-cfo-services` and `/outsourced-bookkeeping-services` have none; NRI has 2 | Week 3 |
| FAQPage schema only on visible FAQs; no HowTo | Site wide (already true) | Ongoing |

---

## 11. GEO plan (AI search visibility)

- **Entity consistency:** name, address, phone and hours are identical on the homepage, contact page, JSON-LD and llms.txt. Fix the third-party listings that still show the old Vadapalani/Ottagapalayam address (Justdial, YouTube, Firm Dhundo); they could not be re-checked signed out.
- **llms.txt:** remove the fee amounts (lines 102 and 208 in llms.txt; lines 44 and 95 in llms-full.txt) under D1; add the section-mapping guide.
- **Crawlers:** GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Claude-SearchBot, Google-Extended, Bingbot and Applebot are allowed. Bing indexing feeds ChatGPT and Copilot, so submit to Bing Webmaster Tools.
- **Citable facts:** dated tables, definitions and section references (2025 Act) on every pillar.
- **Monthly AI-citation test:** 20 prompts across ChatGPT, Perplexity, Gemini, Copilot and AI Overviews (`audit-2026-12-16/geo.md`), logged in `seo/AI-VISIBILITY-LOG.md`.
- **Original data (real sources only):** (1) anonymised count of notice types handled per quarter; (2) Chennai and Tamil Nadu incorporations from MCA's public master data; (3) Form 15CA/15CB rejection reasons seen by the firm; (4) catch-up bookkeeping backlog lengths at onboarding; (5) GST appeal timelines once GSTAT benches sit. Each needs the CA's own records and a stated method.

---

## 12. Authority, digital PR and backlinks

**Now:** 0 verifiable referring domains; not in the Common Crawl sample; Google Search Console Links is the only authoritative source (owner export).

**Targets (ICAI-safe), in order:** 1. ICAI SIRC (talks on the Income-tax Act 2025 or GST appeals) · 2. TaxGuru (articles) · 3. CAclubindia (profile and expert answers) · 4. StartupTN (mentor or service-provider list) · 5. TiE Chennai (founder compliance session) · 6. Startup India (service-provider registration) · 7. IIT Madras Research Park incubator clinic · 8. FISME (MSME workshop) · 9. NRI chamber bodies (15CA/15CB and property TDS explainers) · 10. CII Southern Region (member listing, no paid sponsorship) · 11. CPA Practice Advisor and 12. Accounting Today (non-promotional offshore-bookkeeping articles) · 13. ICAEW and 14. AccountingWEB (UK practice pieces) · 15. Anna University guest lecture. Factual citations: Bing Places, Apple Business Connect, ICAI CA Connect, Justdial (fix the address first), Sulekha, IndiaMART, Facebook, Crunchbase, Chennai and Indian chambers.

**Never:** bought links, link exchanges, PBNs, paid "top firm" lists, review gating or fake reviews. Reviews are asked for in person after a completed engagement, with the Google review link.

**Target:** 10 to 15 real referring domains in 6 months, 25 to 40 in 12.

---

## 13. Conversion, lead tracking and measurement

**Every page has:** WhatsApp with a prefilled message naming the page and service, click-to-call, and the 15-minute consultation booking. Gap: the homepage hero and the cross-border block do not add the page to the WhatsApp message; fix in week 2.

**Tracking (the first fix):** switch GA4 on (owner: create the property and paste the measurement ID into Vercel). Then events `whatsapp_click`, `call_click`, `booking_click`, with page, service and country. Every new enquiry is logged in the sales tracker with source page, country, service and, where known, the keyword (Search Console landing-page data).

**Monthly dashboard rows:** indexed pages · impressions · clicks · non-branded positions for the 20 priority queries · WhatsApp and call clicks by page · enquiries by service and market · qualified consultations · clients closed · revenue from organic clients · AI citations (20-prompt test) · referring domains · page conversion rate (enquiries ÷ clicks).

**Milestones: realistic band vs the brief's stretch**

| Month | Clicks a month (realistic) | Enquiries a month (realistic) | Brief's stretch |
|---|---|---|---|
| Now | about 360 | about 8 | |
| 3 (Mar 2027) | 500 to 700 | 10 to 15 | 5,000 sessions, 30 to 50 leads |
| 6 (Jun 2027) | 800 to 1,300 | 15 to 30 | 20,000 sessions, 100 to 150 leads |
| 12 (Dec 2027) | 1,500 to 3,000 | 30 to 60 | 100,000 sessions, 400 to 600 leads |

If enquiries outrun capacity, shift new content to virtual CFO, transfer pricing, NRI tax and India subsidiaries.

---

## 14. Twelve-month roadmap

| Quarter | Outcome |
|---|---|
| Q1 (Jan to Mar 2027) | No-pricing rule fully live; GA4 on; direct answers and reviewer lines on all money pages; intent fixes on 4 national pages; `/urgent-help`; 3 comparison guides; 10 referring-domain targets approached; review requests built into every engagement close |
| Q2 (Apr to Jun 2027) | 2025 Act pillars; industry hubs; payroll and Tamil Nadu compliance guides; first podcast and guest articles; zero-impression TN city pages consolidated |
| Q3 (Jul to Sep 2027) | NRI and international bookkeeping depth; audit and transfer pricing season pages; first original-data piece |
| Q4 (Oct to Dec 2027) | GST and FEMA pillars; second data piece; full refresh; plan for year 2 based on which services converted |

---

## 15. Quarterly content refresh

Each quarter: (1) export Search Console pages; (2) refresh pages at positions 4 to 15 with impressions but low clicks (title, direct answer, dated table); (3) re-check every section reference and deadline against official sources and the 2025 Act; (4) merge or redirect pages with 0 impressions for 6 months (with your approval); (5) update "Reviewed on" dates only when the CA has actually reviewed.

Fixed review dates: 1 April (new tax year), 1 July (ITR season), 1 September (audit season), after each Budget and each GST Council meeting.

---

## 16. First 30 days (17 Dec 2026 to 15 Jan 2027)

| Week | Task | Owner | Deliverable |
|---|---|---|---|
| 1 (17 to 23 Dec) | Decide D1 to D8 | Owner (CA Rushil C S) | Decisions noted in `seo/OWNER-DECISIONS-2026-11-21.md` |
| 1 | Push today's branch after D3; run IndexNow | Agency (SEO) with owner approval | Fee wording gone live; IndexNow 200 |
| 1 | Switch GA4 on | Owner (Vercel and Google account) | Measurement ID live |
| 1 | Apply D1 to money pages, city pages and llms.txt | Agency, then CA check | Commit plus CA sign-off sheet |
| 2 (24 to 30 Dec) | Direct-answer rewrites on 6 pages; reviewer line on money pages; 15CA date fix | Agency; CA reviews | Commit; review sheet |
| 2 | WhatsApp prefill on the homepage hero and cross-border block; GA4 events | Agency | Commit |
| 2 | Fix the Justdial, YouTube and Firm Dhundo addresses; claim Bing Places and Apple Business Connect | Owner (signed in) | Screenshots in `seo/offsite/` |
| 3 (31 Dec to 6 Jan) | Schema fixes 1 to 3 (reviewedBy, ProfilePage, merged WebPage) | Agency | Commit; schema re-check |
| 3 | Intent fixes: GST notice, 15CA/15CB, India subsidiary compliance, NRI picker | Agency; CA reviews | Commit; review sheet |
| 3 | Pitch ICAI SIRC talk, TaxGuru article, StartupTN listing | Owner sends; agency drafts | 3 pitches out |
| 4 (7 to 15 Jan) | `/urgent-help` hub plus 2 trigger pages; old vs new regime guide | Agency; CA reviews before publishing | 3 pages live after sign-off |
| 4 | First monthly report: chain rows, AI-citation test, referring domains | Agency | `seo/progress/2027-01-15-monthly.md` |
