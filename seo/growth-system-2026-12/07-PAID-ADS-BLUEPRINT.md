# 07. Paid ads blueprint, all services (2 Dec 2026)

> **HELD until O-ADS: CA Rushil confirms from ICAI's own Code of Ethics text which format is permitted.** Nothing in this file launches, is uploaded to an ad account or is shown to anyone outside the firm before that written confirmation. If ICAI's text permits some formats and not others, delete the sections that are not permitted rather than editing them to fit.

Part of the growth system in `seo/growth-system-2026-12/` (rules: `_RULES-FOR-AGENTS.md`). Reads: `seo/CONTEXT-PROMPT.md`, `seo/progress/2026-11-30-daily-enquiries-plan.md`, `seo/COMPANY-REGISTRATION-LEADS-STRATEGY-2026-12.md` (its section 6 already holds the Chennai and Tamil Nadu company-registration campaigns; they are not repeated here), `seo/OWNER-DECISIONS-2026-11-21.md`, `seo/gsc/3mo-2026-11-30/Queries.csv`, `Pages.csv`, `Countries.csv`, `src/lib/track.ts`, `src/lib/site.ts`, `src/components/WhatsAppEnquiry.tsx`, `src/content/blog/income-tax-act-2025-section-mapping.tsx`. Public repository: counts only, no client names or amounts.

## 0. What this file contains, and every adaptation made

| Section | Contents | Count |
|---|---|---|
| 1 | Shared Google Search settings, budget split, shared negatives | 1 split table |
| 2 | The 15 Google Search campaigns from the brief | 15 campaigns |
| 3 | Google Search ad variations | 100 |
| 4 | Meta ad hooks | 100 |
| 5 | LinkedIn ad variations | 50 |
| 6 | Retargeting ads | 10 |
| 7 | Click-to-WhatsApp ads | 10 |
| 8 | Meta and LinkedIn audience definitions | 8 Meta sets, 8 LinkedIn sets |
| 9 | Conversion tracking on the existing click events | |
| 10 | Launch checklist after O-ADS, and the baseline | |
| 11 | [VERIFY] list | |

All ad copy: 270 ads in total.

**Adaptations from the owner's brief (one line each):**
1. Paid ads are written as complete drafts but HELD until O-ADS (rule 1). The brief asked for launch-ready campaigns; they are load-ready, not launched.
2. Budgets are percentage splits only. No rupee amounts until the owner sets a budget after O-ADS.
3. No prices, "from" amounts, discounts or "free" offers in any ad (rule 4, rule 5). Price-seeking queries ("fees", "charges", "cost") are negatives, because the landing pages cannot answer them.
4. No banned words in ad copy (free, cheap, affordable, lowest, best, top, No. 1, fastest, guaranteed, premium, high-ticket, expert). Some of these words appear in the negative keyword lists only, where they exclude searches and are never shown to anyone.
5. No claims of results, client counts, reviews, turnaround times or years of experience (rules 3 and 9). Hooks are educational and cite the new Income-tax Act numbers only where the site's own mapping file verifies them.
6. No lead forms: no Meta instant forms and no LinkedIn Lead Gen Forms. Capture is the WhatsApp prefilled message, the call and the booking link (rule 8).
7. No new landing pages. Every campaign points to an existing URL. The one code change proposed (a campaign reference in the WhatsApp message and the beacon) is marked "NEW: owner approval".
8. US and other foreign campaigns state the firm's scope: preparation support for US CPA firms only, no US individual returns; the local CPA or agent files (rule 10).
9. No KPI targets are given as forecasts. Each campaign names the metric to watch and today's baseline where one exists (rule 12).

---

## 1. Shared Google Search settings

> **HELD until O-ADS: CA Rushil confirms from ICAI's own Code of Ethics text which format is permitted.**

| Setting | Value | Why |
|---|---|---|
| Networks | Google Search only. Search partners off, Display expansion off | Keeps spend on people who typed a query |
| Location option | "Presence: people in or regularly in your targeted locations". Never "presence or interest" | Stops India-located searches leaking into the NRI campaigns and foreign searches into the Chennai ones |
| Languages | English for all; add Tamil for the Chennai and Tamil Nadu campaigns | Office languages are English and Tamil |
| Ad schedule | Ads all hours. Call asset only Monday to Saturday, 9:30 AM to 6:30 PM IST | Calls outside hours go unanswered |
| Bidding | Start on Maximise clicks with a max CPC cap set by the owner. Move a campaign to Maximise conversions only after it records 30 contact conversions (section 9) in 30 days | Too few conversions at the start for automated bidding |
| Match types | Exact and phrase only at launch. No broad match until search-term reports show clean intent | The query data shows many navigational and job searches |
| Assets | Sitelinks to existing pages only (listed per campaign); callouts: "One office, Anna Nagar", "English and Tamil", "Mon to Sat, 9:30 AM to 6:30 PM IST", "Chartered Accountant firm"; structured snippet "Services" with the campaign's services; call asset +91 72001 49711 (Chennai and Tamil Nadu, UAE, Gulf campaigns only) | Phone numbers are not allowed in ad text; the call asset carries it |
| Final URL tracking | `{lpurl}?utm_source=google&utm_medium=cpc&utm_campaign={_campaign}&utm_content={creative}` with custom parameter `_campaign` set to the campaign code, for example `g07-nri-property-tds` | GA4 attributes the session; the WhatsApp reference (section 9) attributes the chat |
| Ad review | CA Rushil reads every ad and every landing page before it goes live | ICAI responsibility sits with him |

### 1.1 Budget split (percentages only)

The weights follow the evidence in the 30 Nov plan: NRI and overseas individuals (Track A) convert soonest, the CFO theme carries the largest demand, and local tax services fill the Chennai base. If the company-registration campaigns in `COMPANY-REGISTRATION-LEADS-STRATEGY-2026-12.md` section 6 run at the same time, the owner sets their share first and these percentages apply to the rest.

| Code | Campaign | Geography | Share of budget |
|---|---|---|---|
| G01 | Income tax consultant | Chennai and Tamil Nadu | 7% |
| G02 | Income tax notice | Chennai and Tamil Nadu | 7% |
| G03 | Capital gains tax | Chennai and Tamil Nadu | 5% |
| G04 | TDS return filing | Chennai and Tamil Nadu | 4% |
| G05 | Tax audit | Chennai and Tamil Nadu | 4% |
| G06 | NRI tax consultant | Named NRI countries | 10% |
| G07 | NRI property sale TDS | Named NRI countries | 10% |
| G08 | NRI repatriation | Named NRI countries | 7% |
| G09 | US bookkeeping | United States | 6% |
| G10 | Virtual CFO for US companies | United States | 8% |
| G11 | India company registration (India entry) | US, UK, UAE, Singapore, Canada, Australia | 8% |
| G12 | GST registration | Chennai and Tamil Nadu | 6% |
| G13 | GST notice reply | Chennai and Tamil Nadu | 7% |
| G14 | Transfer pricing | India-wide (high-value service) | 6% |
| G15 | ROC compliance | Chennai and Tamil Nadu | 5% |
| | **Total** | | **100%** |

Rebalance once a month on contact conversions per click, never on clicks alone. Move no more than 5 percentage points between campaigns in one month.

**Geography definitions.**
- *Chennai and Tamil Nadu:* Chennai district plus Chengalpattu, Kanchipuram and Tiruvallur, and the Tamil Nadu cities the site already serves (Coimbatore, Madurai, Tiruchirappalli, Salem, Tiruppur, Erode, Hosur, Vellore, Tirunelveli, Thoothukudi, Thanjavur, Karur, Namakkal, Nagercoil). Bid adjustment +20% for Chennai district.
- *India-wide:* only G14 transfer pricing, a high-value service with an India-wide buyer.
- *Named NRI countries:* United Arab Emirates, United Kingdom, United States, Singapore, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain, Canada, Australia. These are the countries in `Countries.csv` with NRI pages or NRI query volume.
- *United States:* G09 and G10.
- *India entry:* US, UK, UAE, Singapore, Canada, Australia.

**Call hours abroad.** Office hours are 9:30 AM to 6:30 PM IST. That is 8:00 AM to 5:00 PM in the UAE and Oman; 7:00 AM to 4:00 PM in Saudi Arabia, Qatar, Kuwait and Bahrain; 12:00 PM to 9:00 PM in Singapore; 4:00 AM to 1:00 PM in the UK in winter (5:00 AM to 2:00 PM in summer); and 11:00 PM to 8:00 AM US Eastern. So the call asset runs in the Gulf and UAE campaigns only. UK, US, Singapore, Canada and Australia campaigns lead with WhatsApp and the booking link (`https://calendly.com/ceo-csrushil/30min`), which shows slots in the visitor's own time zone.

### 1.2 Shared negative keywords (apply to every campaign)

Base list carried from the brief into `COMPANY-REGISTRATION-LEADS-STRATEGY-2026-12.md` section 6, extended from the 3-month query export. Phrase match unless shown otherwise.

| Group | Negatives |
|---|---|
| From the brief | free, govt, government, mca login, job, salary, internship, pdf, template, download, course, how to register myself, cheap, lowest cost, online in 7 days |
| Jobs and study | jobs, vacancy, career, hiring freshers, articleship (real query: "ca firms in chennai for articleship", 13 impressions), ca final, ca inter, syllabus, exam, notes, ppt, mcq, training |
| Price seekers (pages carry no fees) | fees, fee, charges, cost, price, rate card |
| DIY and documents | format, sample, excel, how to fill, myself, diy |
| Portals and navigation | login, portal, customer care, helpline, contact number, toll free, status check |
| Tools the site already gives organically | calculator (for example "tds interest calculator", 37 impressions at position 59; "nri status calculator", 27 at 50) |
| Superlative and list searches | Not bid on as keywords. Phrase match may still match them; the ads make no superlative claim, so no negative is needed |

---

## 2. The 15 Google Search campaigns

> **HELD until O-ADS: CA Rushil confirms from ICAI's own Code of Ethics text which format is permitted.**

How to read the keyword tables: `[exact]` and `"phrase"` match. "3mo" figures are from `seo/gsc/3mo-2026-11-30/Queries.csv` (organic impressions and average position, 27 Sep to 27 Nov 2026). "No GSC data" means the query is written from the service and the page, not from the export.

Each WhatsApp prefilled message below follows the format the site already uses (`enquiryMessage()` in `src/components/WhatsAppEnquiry.tsx`) and adds a reference code. The reference only reaches the chat if the change in section 9.3 is approved; until then the page's own message is sent and the source is asked in the first reply.

Common optimisation rules (each campaign adds its own):
- **Search terms:** review weekly; add irrelevant terms as negatives the same week.
- **Ads:** after 1,000 impressions, pause any variation whose CTR is under half its ad group's average.
- **Landing page:** if a campaign's contact conversions per click stay under half the account average for 4 weeks, review the landing page before the keywords.

### G01. Income tax consultant

| Field | Value |
|---|---|
| Campaign name | G01 Income Tax Consultant - Chennai TN |
| Geography | Chennai and Tamil Nadu (presence) |
| Budget share | 7% |
| Landing pages | `/direct-tax` (consultant searches; 109 impressions, position 23.4 in 3 months), `/income-tax-return-filing-chennai` (ITR searches; 98, 26.2), `/income-tax-consultant-for-hni-chennai`, `/income-tax-consultant-coimbatore`, `/income-tax-consultant-madurai`, `/income-tax-consultant-tiruchirappalli` |
| Sitelinks | `/income-tax-notice-reply-chennai`, `/blog/capital-gains-tax-property-sale`, `/tds-return-filing-chennai`, `/contact` |
| WhatsApp prefilled message | Hi C S Rushil & Co., I'd like help with my income tax return. / Tax year: / Income types (salary, rent, capital gains, business): / City: / (ref: G01) |
| Call CTA | "Call +91 72001 49711, Monday to Saturday, 9:30 AM to 6:30 PM" (call asset) |
| KPI to watch | Contact conversions (whatsapp_click + call_click + consultation_booking_click) per click. Organic baseline for comparison: 1.6% of clicks become an enquiry |
| Optimisation rule | Pause a keyword after 40 clicks with no WhatsApp, call or booking click. Before pausing, check its search terms: a keyword with clean terms gets 20 more clicks |

| Ad group | Keyword | Match | Data |
|---|---|---|---|
| Income tax consultant | tax consultant in chennai | [exact] | 3mo: 7 impressions, position 21.0 |
| | income tax filing consultants in chennai | [exact] | 3mo: 2, position 50.0 |
| | income tax consultant chennai | "phrase" | No GSC data |
| | tax consultant near me | "phrase" | 3mo: 3, position 5.3 |
| ITR filing | income tax filing in chennai | [exact] | 3mo: 9, position 44.3 |
| | it return filing consultants chennai | [exact] | 3mo: 2, position 86.0 |
| | income tax return filing chennai | "phrase" | No GSC data |
| | itr filing chennai | "phrase" | No GSC data |
| HNI and several incomes | hni tax consultant chennai | "phrase" | No GSC data |
| | tax planning chennai | "phrase" | No GSC data |
| Tamil Nadu cities | income tax consultant coimbatore | "phrase" | No GSC data (page exists) |
| | income tax consultant madurai | "phrase" | No GSC data (page exists) |
| | income tax consultant trichy | "phrase" | No GSC data (page exists) |

Campaign negatives (plus the shared list): income tax office, income tax department address, itr status, refund status, e filing login, form 16 download, income tax slab, income tax officer, raid.

### G02. Income tax notice

| Field | Value |
|---|---|
| Campaign name | G02 Income Tax Notice Reply - Chennai TN |
| Geography | Chennai and Tamil Nadu (presence) |
| Budget share | 7% |
| Landing pages | `/income-tax-notice-reply-chennai` (74 impressions, position 12.9, CTR 4.1% in 3 months), `/income-tax-assessment-appeals-chennai` (appeals group) |
| Sitelinks | `/blog/income-tax-act-2025-section-mapping`, `/income-tax-assessment-appeals-chennai`, `/direct-tax`, `/contact` |
| WhatsApp prefilled message | Hi C S Rushil & Co., I have received an income tax notice. / Notice date and reply due date: / Tax year it relates to: / City: / (ref: G02) |
| Call CTA | Call asset in office hours; ad copy says "Call or WhatsApp" |
| KPI to watch | Contact conversions per click; share of WhatsApp chats that state a reply due date (shows notice-holders, not researchers) |
| Optimisation rule | Pause a keyword after 30 clicks with no contact click. Notice searches are urgent, so a keyword that does not convert in 30 clicks is attracting researchers |

| Ad group | Keyword | Match | Data |
|---|---|---|---|
| Notice reply | income tax notice reply | [exact] | 3mo: 5, position 32.0 |
| | income tax notice reply chennai | "phrase" | No GSC data |
| | reply to income tax notice | "phrase" | No GSC data |
| | income tax notice consultant | "phrase" | No GSC data |
| Scrutiny and reassessment | scrutiny notice reply | "phrase" | No GSC data |
| | section 143(2) notice | "phrase" | No GSC data (old number still searched; ads explain the new Section 270(8)) |
| | section 148 notice reply | "phrase" | No GSC data (new Section 281 for the show-cause stage) |
| | reassessment notice income tax | "phrase" | No GSC data |
| Appeals | income tax appeal chennai | "phrase" | No GSC data |
| | cit appeals chennai | "phrase" | No GSC data |

Campaign negatives: notice format, reply letter format, sample reply, fake notice, notice meaning, income tax tribunal (navigational: "income tax tribunal chennai", 3 impressions, looks for the tribunal itself), case law, judgement.

### G03. Capital gains tax

| Field | Value |
|---|---|
| Campaign name | G03 Capital Gains Tax - Chennai TN |
| Geography | Chennai and Tamil Nadu (presence) |
| Budget share | 5% |
| Landing page | `/blog/capital-gains-tax-property-sale` (507 impressions, position 4.4, 10 clicks in 3 months; the strongest organic guide in this theme) |
| Sitelinks | `/income-tax-consultant-for-hni-chennai`, `/blog/income-tax-act-2025-section-mapping`, `/income-tax-return-filing-chennai`, `/contact` |
| WhatsApp prefilled message | Hi C S Rushil & Co., I have sold (or plan to sell) a property and need help with capital gains tax. / Sale month: / Year of purchase: / City of the property: / (ref: G03) |
| Call CTA | Call asset in office hours |
| KPI to watch | Contact conversions per click. Also watch whether paid clicks reduce organic clicks on the same guide (it already ranks 4.4); if organic clicks fall by about what paid adds, cut this campaign's share |
| Optimisation rule | Pause a keyword after 40 clicks with no contact click |

| Ad group | Keyword | Match | Data |
|---|---|---|---|
| Property capital gains | capital gains tax on sale of property | [exact] | 3mo: 6, position 11.0 |
| | capital gains tax on property sale | [exact] | 3mo: 2, position 23.5 |
| | capital gains on property | "phrase" | 3mo: 1, position 3.0 |
| | capital gains tax consultant chennai | "phrase" | No GSC data |
| Exemptions | section 54 exemption | "phrase" | No GSC data (ads explain it is now Section 82) |
| | section 54ec bonds | "phrase" | No GSC data (now Section 85) |
| | capital gains exemption on house | "phrase" | No GSC data |

Campaign negatives: cost inflation index, index table, crypto, stock market, intraday, ltcg on shares, mutual fund nav.

### G04. TDS return filing

| Field | Value |
|---|---|
| Campaign name | G04 TDS Return Filing - Chennai TN |
| Geography | Chennai and Tamil Nadu (presence) |
| Budget share | 4% |
| Landing page | `/tds-return-filing-chennai` (154 impressions, position 8.4 in 3 months) |
| Sitelinks | `/tools/tds-interest-late-fee-calculator`, `/payroll-services-chennai`, `/blog/income-tax-act-2025-section-mapping`, `/contact` |
| WhatsApp prefilled message | Hi C S Rushil & Co., I need help with TDS returns. / Business type: / Quarters pending: / Do you have a TAN (yes/no): / (ref: G04) |
| Call CTA | Call asset in office hours |
| KPI to watch | Contact conversions per click; share of chats from businesses (TAN holders) rather than salaried people asking about a deduction |
| Optimisation rule | Pause a keyword after 40 clicks with no contact click |

| Ad group | Keyword | Match | Data |
|---|---|---|---|
| TDS filing | tds filing in chennai | [exact] | 3mo: 9, position 34.7 |
| | tds chennai | [exact] | 3mo: 11, position 8.0 |
| | tds return filing chennai | "phrase" | No GSC data |
| | tds consultant chennai | "phrase" | No GSC data |
| TDS defaults | tds default notice | "phrase" | No GSC data |
| | traces notice reply | "phrase" | No GSC data |
| | tds late fee | "phrase" | 3mo: 2, position 17.5 |

Campaign negatives: tds rate chart, tds certificate download, form 16a download, traces login, tds refund status, tds on salary, tds on rent (salaried tenants; real query "tds on rent payment", position 86.5), tds return due date (informational; 3 impressions at 70.7).

### G05. Tax audit

| Field | Value |
|---|---|
| Campaign name | G05 Tax Audit - Chennai TN |
| Geography | Chennai and Tamil Nadu (presence) |
| Budget share | 4% |
| Landing page | `/tax-audit-chennai` (62 impressions, position 11.7, 2 clicks in 3 months) |
| Sitelinks | `/statutory-audit-chennai`, `/audit-and-assurance`, `/bookkeeping-services-chennai`, `/contact` |
| WhatsApp prefilled message | Hi C S Rushil & Co., I'd like to discuss a tax audit. / Business or profession: / Turnover range last year: / Books kept in (Tally, Zoho, other): / (ref: G05) |
| Call CTA | Call asset in office hours |
| KPI to watch | Contact conversions per click. Seasonal: expect most demand in the months before the tax audit due date [VERIFY the tax year 2026-27 due date before scheduling]; do not judge the campaign outside that window |
| Optimisation rule | Pause a keyword after 40 clicks with no contact click, counted only inside the season |

| Ad group | Keyword | Match | Data |
|---|---|---|---|
| Tax audit | tax audit chennai | "phrase" | No GSC data (page exists) |
| | tax auditors near me | [exact] | 3mo: 1, position 1.0 |
| | tax audit consultant | "phrase" | No GSC data |
| | tax audit for professionals | "phrase" | No GSC data |
| Applicability | tax audit applicability | "phrase" | No GSC data |
| | statutory audit vs tax audit | [exact] | 3mo: 4, position 13.3 |

Campaign negatives: tax audit report format, 3cd format, tax audit limit for ay (informational), articleship, ca final.

### G06. NRI tax consultant

| Field | Value |
|---|---|
| Campaign name | G06 NRI Tax Consultant - NRI Countries |
| Geography | Named NRI countries (presence). Optional split into "Gulf" and "UK, US, Singapore, Canada, Australia" campaigns if one region takes all the budget |
| Budget share | 10% |
| Landing pages | `/nri-tax-services` (hub), `/nri-tax-services-uk` (705 impressions, position 7.3, 15 clicks in 3 months: the highest-converting foreign page), `/nri-tax-services-usa` (424, 45.7, 10 clicks), `/nri-tax-services-uae`, `/nri-tax-services-gulf`, `/nri-tax-services-singapore` (209, 4 clicks) |
| Sitelinks | `/nri-property-sale-tds-chennai`, `/form-15ca-15cb-chennai`, `/tools/nri-residential-status-calculator`, `/contact` |
| WhatsApp prefilled message | Hi C S Rushil & Co., I am an NRI and need help with Indian tax. / Country I live in: / Indian income (rent, interest, capital gains): / Tax year: / (ref: G06) |
| Call CTA | Gulf and UAE: call asset in office hours (8:00 AM to 5:00 PM UAE). UK, US, Singapore, Canada, Australia: no call asset; "Book a 15-minute call in your time zone" |
| KPI to watch | Contact conversions per click by country. Baseline: since 10 Nov, at least 4 of 6 tracker enquiries were overseas or NRI-linked |
| Optimisation rule | Pause a keyword after 30 clicks with no contact click. Pause a country (location exclusion) after 60 clicks with none |

| Ad group | Keyword | Match | Data |
|---|---|---|---|
| NRI tax, general | nri taxation services | [exact] | 3mo: 14, position 50.5 |
| | nri tax filing services | [exact] | 3mo: 12, position 33.1 |
| | income tax return for nri | [exact] | 3mo: 13, position 19.7 |
| | income tax return in india for nri | [exact] | 3mo: 8, position 25.9 |
| | nri tax consultant | "phrase" | 3mo: 5, position 36.8 |
| | nri tax services | "phrase" | 3mo: 5, position 19.4 |
| UK (LP `/nri-tax-services-uk`) | nri tax consultant london | [exact] | 3mo: 13, position 22.2 |
| | nri tax consultant uk | "phrase" | No GSC data |
| UAE (LP `/nri-tax-services-uae`) | income tax for nri in dubai | [exact] | 3mo: 7, position 48.9 |
| | nri tax consultant dubai | "phrase" | No GSC data |
| Gulf (LP `/nri-tax-services-gulf`) | tax for nri in bahrain | [exact] | 3mo: 32, position 11.2 (ads must not claim a Bahrain treaty: India has only an information exchange agreement with Bahrain) |
| | tax for nri in qatar | [exact] | 3mo: 17, position 17.3 |
| | tax for nri in saudi arabia | [exact] | 3mo: 14, position 19.9 |
| | tax for nri in kuwait | [exact] | 3mo: 11, position 22.6 |
| | tax for nri in oman | [exact] | 3mo: 10, position 23.6 |
| USA (LP `/nri-tax-services-usa`) | tax for nri in usa | [exact] | 3mo: 9, position 37.2 |
| Singapore (LP `/nri-tax-services-singapore`) | tax for nri in singapore | [exact] | 3mo: 4, position 9.8 |

Campaign negatives: us tax filing, us tax return, 1040, itin, irs, hmrc, self assessment, uk tax return, uae corporate tax, zakat, nri account opening, nre interest rates, visa, passport, oci, nri quota, nri jobs.

### G07. NRI property sale TDS

| Field | Value |
|---|---|
| Campaign name | G07 NRI Property Sale TDS - NRI Countries |
| Geography | Named NRI countries (presence) |
| Budget share | 10% |
| Landing page | `/nri-property-sale-tds-chennai`. **This page had 0 impressions in the 3-month export**, although NRI property sales are a real deal type in the tracker. Paid search is the only way it gets seen before indexing is fixed, which is why it gets one of the two largest shares |
| Sitelinks | `/form-15ca-15cb-chennai`, `/blog/capital-gains-tax-property-sale`, `/tools/nri-property-sale-tds-calculator`, `/nri-tax-services` |
| WhatsApp prefilled message | Hi C S Rushil & Co., I am an NRI planning to sell property in India. / Country I live in: / Property city: / Planned sale month: / (ref: G07) |
| Call CTA | As G06 |
| KPI to watch | Contact conversions per click; chats that name a sale month within 6 months |
| Optimisation rule | Pause a keyword after 30 clicks with no contact click. No GSC data exists, so add the converting search terms as exact keywords every week |

| Ad group | Keyword | Match | Data |
|---|---|---|---|
| NRI seller | nri property sale tds | "phrase" | No GSC data (page had 0 impressions) |
| | tds on sale of property by nri | "phrase" | No GSC data |
| | nri selling property in india | "phrase" | No GSC data |
| | tax on sale of property by nri | "phrase" | No GSC data |
| Lower deduction certificate | lower tds certificate nri | "phrase" | No GSC data |
| | lower deduction certificate nri | "phrase" | No GSC data |
| Buyer side | buying property from nri tds | "phrase" | No GSC data |
| Chennai property | nri property sale chennai | "phrase" | No GSC data |

Campaign negatives: property for sale, flats for sale, plots, real estate agent, magicbricks, 99acres, property valuation, stamp duty calculator, registration charges, home loan, rent agreement.

### G08. NRI repatriation

| Field | Value |
|---|---|
| Campaign name | G08 NRI Repatriation 15CA 15CB - NRI Countries |
| Geography | Named NRI countries (presence) |
| Budget share | 7% |
| Landing page | `/form-15ca-15cb-chennai` (59 impressions, position 14.2 in 3 months) |
| Sitelinks | `/nri-property-sale-tds-chennai`, `/fema-rbi-compliance`, `/nri-tax-services`, `/contact` |
| WhatsApp prefilled message | Hi C S Rushil & Co., I want to send money from India abroad. / Source of the money (sale, inheritance, savings): / Bank: / Country I live in: / (ref: G08) |
| Call CTA | As G06 |
| KPI to watch | Contact conversions per click; chats that name a bank and a source of funds |
| Optimisation rule | Pause a keyword after 30 clicks with no contact click |

| Ad group | Keyword | Match | Data |
|---|---|---|---|
| Forms 145 and 146 (earlier 15CA and 15CB) | form 15ca cb | [exact] | 3mo: 3, position 9.7 |
| | form 15ca 15cb | "phrase" | No GSC data |
| | 15cb certificate | "phrase" | No GSC data |
| | ca certificate for remittance | "phrase" | No GSC data |
| | form 146 income tax | "phrase" | No GSC data (new number) |
| Repatriation | nri repatriation of funds | "phrase" | No GSC data |
| | repatriation of sale proceeds | "phrase" | No GSC data |
| | send money from nro account abroad | "phrase" | No GSC data |
| | nro to nre transfer | "phrase" | No GSC data |

Campaign negatives: exchange rate, remitly, wise, western union, money transfer app, forex rate, swift code, ifsc, bank customer care.

### G09. US bookkeeping

| Field | Value |
|---|---|
| Campaign name | G09 US Bookkeeping - United States |
| Geography | United States (presence) |
| Budget share | 6% |
| Landing pages | `/outsourced-bookkeeping-usa` (no impressions in the 3-month export), `/outsourced-accounting-for-cpa-firms` (59 impressions, position 20.9) for the CPA group |
| Sitelinks | `/outsourced-bookkeeping-services`, `/outsourced-accounting-for-cpa-firms`, `/how-we-work`, `/contact` |
| Scope line (must appear on the landing page and in at least one description) | The firm keeps the books; the business's CPA or Enrolled Agent prepares and files US tax returns. The firm does not file US returns for individuals |
| WhatsApp prefilled message | Hi C S Rushil & Co., I'm looking for bookkeeping support for a US business. / State: / Accounting software (QuickBooks, Xero): / Rough number of transactions a month: / (ref: G09) |
| Call CTA | No call asset (office hours are US night). "Book a 15-minute call in your time zone" via the booking link |
| KPI to watch | Booking clicks and WhatsApp clicks per click. Baseline: no US company in the tracker today |
| Optimisation rule | Pause a keyword after 25 clicks with no contact click, but not in the first 14 days (B2B buyers compare several firms before writing) |

| Ad group | Keyword | Match | Data |
|---|---|---|---|
| Outsourced bookkeeping | outsourced bookkeeping services | [exact] | 3mo: 3, position 48.0 |
| | bookkeeping outsourcing services | [exact] | 3mo: 6, position 50.5 |
| | outsourced accounting and bookkeeping services | [exact] | 3mo: 2, position 44.5 |
| | outsource bookkeeping services | "phrase" | 3mo: 1, position 4.0 |
| Software | quickbooks bookkeeping services | "phrase" | 3mo: "quickbooks bookkeeping services near me" 9, position 23.7 |
| | xero bookkeeping services | "phrase" | No GSC data |
| | catch up bookkeeping | "phrase" | No GSC data |
| CPA firms (LP `/outsourced-accounting-for-cpa-firms`) | outsourced bookkeeping services for cpa firms | [exact] | 3mo: 3, position 59.7 |
| | cpa outsourcing | [exact] | 3mo: 5, position 46.4 |
| | 1120s outsourcing | "phrase" | 3mo: "1120s outsourcing service" 3, position 95.3 |

Campaign negatives: us tax filing, tax return, file taxes, irs, itin, h1b, nonresident alien tax (real query: 23 impressions, a service the firm does not offer), bookkeeper jobs, remote job, work from home, certification, quickbooks login, quickbooks download, quickbooks support, near me.

### G10. Virtual CFO for US companies

| Field | Value |
|---|---|
| Campaign name | G10 India Subsidiary CFO - United States |
| Geography | United States (presence) |
| Budget share | 8% |
| Scope | CFO and compliance support for the **Indian subsidiary** of a US company. The site does not describe US-side CFO work, so the ads never offer it |
| Landing pages | `/india-subsidiary-compliance-cfo` (78 impressions, position 41.8), `/india-subsidiary-for-us-companies` (109 impressions, position 7.4) |
| Sitelinks | `/transfer-pricing-audit`, `/fema-rbi-compliance`, `/virtual-cfo-services`, `/contact` |
| WhatsApp prefilled message | Hi C S Rushil & Co., we are a US company with (or planning) an Indian subsidiary and need finance support. / Indian entity status (planned, set up, operating): / Headcount in India: / What you need (accounts, compliance, CFO reporting): / (ref: G10) |
| Call CTA | No call asset. Booking link |
| KPI to watch | Booking clicks per click. Baseline: 0 foreign-company enquiries a week |
| Optimisation rule | Pause a keyword after 25 clicks with no contact click, not before day 14 |

| Ad group | Keyword | Match | Data |
|---|---|---|---|
| India subsidiary CFO | cfo services for foreign companies in india | [exact] | 3mo: 45, position 68.4 |
| | india subsidiary cfo | "phrase" | No GSC data |
| | cfo for indian subsidiary | "phrase" | No GSC data |
| | india subsidiary accounting | "phrase" | No GSC data |
| Subsidiary compliance (LP `/india-subsidiary-for-us-companies`) | india subsidiary compliance | "phrase" | No GSC data |
| | us company india subsidiary | "phrase" | 3mo: "us company india subsidiary employee benefits setup" 5, position 25.6 |
| Part-time CFO in India | hire virtual cfo in india | [exact] | 3mo: 32, position 42.0 |
| | virtual cfo services in india | [exact] | 3mo: 68, position 74.0 |

Campaign negatives: cfo jobs, cfo salary, fractional cfo near me, us gaap, sec reporting, cfo course, cpa exam, chief financial officer meaning.

### G11. India company registration (India entry)

| Field | Value |
|---|---|
| Campaign name | G11 India Entry Company Registration - US UK UAE SG CA AU |
| Geography | United States, United Kingdom, UAE, Singapore, Canada, Australia (presence). The Chennai and Tamil Nadu company-registration campaigns sit in `COMPANY-REGISTRATION-LEADS-STRATEGY-2026-12.md` section 6 |
| Budget share | 8% |
| Landing pages | `/company-registration-india-for-foreigners` (494 impressions, position 56.1), `/india-subsidiary-for-us-companies` (109, 7.4), `/india-subsidiary-for-uk-companies`, `/india-subsidiary-for-uae-companies`, `/india-subsidiary-for-singapore-companies` |
| Sitelinks | `/fema-rbi-compliance`, `/eor-vs-subsidiary-india`, `/india-subsidiary-compliance-cfo`, `/contact` |
| WhatsApp prefilled message | Hi C S Rushil & Co., we plan to set up an Indian subsidiary. / Parent company country: / What the Indian company will do: / Number of owners, and whether any live outside India: / Planned start: / (ref: G11) |
| Call CTA | UAE: call asset in office hours. Others: booking link |
| KPI to watch | Contact conversions per click by country |
| Optimisation rule | Pause a keyword after 25 clicks with no contact click, not before day 14. Pause a country after 50 clicks with none |

| Ad group | Keyword | Match | Data |
|---|---|---|---|
| Foreign company registration | foreign company registration in india | [exact] | 3mo: 47, position 77.0 |
| | foreign company registration india | [exact] | 3mo: 42, position 72.1 |
| | foreign company incorporation services | [exact] | 3mo: 14, position 72.0 |
| | incorporation of company with foreign shareholders | [exact] | 3mo: 12, position 57.9 |
| From the USA | company registration in india from usa | [exact] | 3mo: 4, position 58.3 |
| | india subsidiary of us company | "phrase" | No GSC data |
| UK | uk company india subsidiary benefits | [exact] | 3mo: 105, position 25.8 |
| | set up indian subsidiary uk company | "phrase" | No GSC data |
| UAE | india subsidiary for uae company | "phrase" | No GSC data |
| Singapore | singapore company india subsidiary | "phrase" | 3mo: related query "singapore company india subsidiary health insurance" 22, position 73.2 (not a service; add "health insurance" as negative) |

Campaign negatives: llc, delaware, us company formation, dubai company formation, free zone, uk company formation, health insurance, employee benefits, company registration fees (real query: 39 impressions; price seekers), govt fees.

### G12. GST registration

| Field | Value |
|---|---|
| Campaign name | G12 GST Registration - Chennai TN |
| Geography | Chennai and Tamil Nadu (presence) |
| Budget share | 6% |
| Landing page | `/gst-registration-chennai` (332 impressions, position 30.6 in 3 months) |
| Sitelinks | `/gst-return-filing-chennai`, `/gst-return-filing-for-freelancers`, `/gst-return-filing-for-ecommerce-sellers`, `/contact` |
| WhatsApp prefilled message | Hi C S Rushil & Co., I need GST registration. / Business type (proprietorship, partnership, company): / What the business sells: / City: / (ref: G12) |
| Call CTA | Call asset in office hours |
| KPI to watch | Contact conversions per click; chats that go on to monthly returns (repeat work) |
| Optimisation rule | Pause a keyword after 40 clicks with no contact click |

| Ad group | Keyword | Match | Data |
|---|---|---|---|
| Chennai | gst registration in chennai | [exact] | 3mo: 104, position 36.4 |
| | gst registration chennai | [exact] | 3mo: 4, position 36.5 |
| | online gst registration in chennai | [exact] | 3mo: 4, position 59.5 |
| | gst registration online in chennai | [exact] | 3mo: 7, position 67.3 |
| Tamil Nadu | online gst registration in tamil nadu | [exact] | 3mo: 9, position 62.8 |
| | gst registration online tamilnadu | [exact] | 3mo: 2, position 44.5 |
| Services and consultants | gst registration for consultancy services | [exact] | 3mo: 2, position 17.0 |
| | gst registration for freelancers | "phrase" | No GSC data |

Campaign negatives: gst login, gst portal, gst number search, gstin search, gst verification, certificate download, registration status, gst rate, hsn code, gst registration fees (real queries: "gst registration fees in chennai" 14, "gst registration fees by ca" 14, "gst registration charges in chennai" 5).

### G13. GST notice reply

| Field | Value |
|---|---|
| Campaign name | G13 GST Notice Reply - Chennai TN |
| Geography | Chennai and Tamil Nadu (presence) |
| Budget share | 7% |
| Landing pages | `/gst-notice-reply-chennai` (297 impressions, position 6.3, 5 clicks in 3 months), `/gst-litigation-chennai`, `/gst-litigation-coimbatore` (appeals group) |
| Sitelinks | `/gst-litigation-chennai`, `/gst-return-filing-chennai`, `/tools/gst-late-fee-interest-calculator`, `/contact` |
| WhatsApp prefilled message | Hi C S Rushil & Co., I have received a GST notice. / Notice form (for example ASMT-10, DRC-01): / Reply due date: / City: / (ref: G13) |
| Call CTA | Call asset in office hours |
| KPI to watch | Contact conversions per click; chats that state a reply due date |
| Optimisation rule | Pause a keyword after 30 clicks with no contact click |

| Ad group | Keyword | Match | Data |
|---|---|---|---|
| Show cause notice reply | gst show cause notice reply | [exact] | 3mo: 20, position 9.8 |
| | gst notice reply | [exact] | 3mo: 13, position 19.9 |
| | gst notice response | [exact] | 3mo: 5, position 25.4 |
| | reply of show cause notice | [exact] | 3mo: 2, position 20.0 |
| | how to reply gst notice | "phrase" | 3mo: 2, position 27.0 |
| Procedure | what happens after show cause notice | [exact] | 3mo: 18, position 6.3 |
| | gst show cause notice time limit | [exact] | 3mo: 2, position 8.5 |
| Appeals and Tamil Nadu cities | gst appeal in coimbatore | [exact] | 3mo: 9, position 18.0 |
| | gst notice reply in coimbatore | [exact] | 3mo: 3, position 31.0 |
| | gst appeal chennai | "phrase" | No GSC data |

Campaign negatives: show cause notice to employee, employee show cause notice, show cause notice format for employee, school, police, icici bank (real query "icici bank cgst show cause notice": news about a bank, not a buyer), news, judgement, case law.

### G14. Transfer pricing

| Field | Value |
|---|---|
| Campaign name | G14 Transfer Pricing - India |
| Geography | India-wide (presence). High-value service with buyers in every metro |
| Budget share | 6% |
| Landing pages | `/transfer-pricing-audit` (347 impressions, position 18.6, 5 clicks in 3 months), `/blog/form-3ceb-due-date-applicability` (2,666 impressions, position 8.2, 12 clicks) |
| Sitelinks | `/india-subsidiary-compliance-cfo`, `/fema-rbi-compliance`, `/blog/income-tax-act-2025-section-mapping`, `/contact` |
| WhatsApp prefilled message | Hi C S Rushil & Co., we need transfer pricing support. / Company and parent country: / Main intercompany transactions (services, royalty, loans, goods): / Financial year: / (ref: G14) |
| Call CTA | Call asset in office hours |
| KPI to watch | Contact conversions per click. The Form 3CEB guide already ranks on page 1 organically: run the "Form 48" group only if paid clicks do not simply replace organic clicks (compare the guide's organic clicks in the 4 weeks before and after) |
| Optimisation rule | Pause a keyword after 25 clicks with no contact click. The due-date group runs only in the 8 weeks before the report due date [VERIFY the tax year 2026-27 date] |

| Ad group | Keyword | Match | Data |
|---|---|---|---|
| TP audit (LP `/transfer-pricing-audit`) | transfer pricing audit | [exact] | 3mo: 10, position 56.0 |
| | transfer pricing audit due date | [exact] | 3mo: 6, position 45.8 |
| | transfer pricing consultant india | "phrase" | No GSC data |
| Form 3CEB, now Form 48 (LP guide) | 3ceb due date | [exact] | 3mo: 166, position 8.7 |
| | form 3ceb due date | [exact] | 3mo: 131, position 9.9 |
| | 3ceb applicability | [exact] | 3mo: 66, position 8.3 |
| | form 3ceb | [exact] | 3mo: 27, position 13.0 |
| | form 48 transfer pricing | "phrase" | No GSC data (new number) |
| TP study (LP `/transfer-pricing-audit`) | transfer pricing study report | [exact] | 3mo: 48, position 63.7 |
| | transfer pricing documentation india | "phrase" | No GSC data |
| | benchmarking study transfer pricing | "phrase" | No GSC data |

Campaign negatives: oecd guidelines, transfer pricing course, icai, ca final, jobs, manager salary, notes, pdf, ppt, mcq, case law.

### G15. ROC compliance

| Field | Value |
|---|---|
| Campaign name | G15 ROC Compliance - Chennai TN |
| Geography | Chennai and Tamil Nadu (presence) |
| Budget share | 5% |
| Landing pages | `/roc-compliances` (132 impressions, position 15.1), `/annual-compliance-package` (56 impressions, position 8.8, CTR 8.9%: the highest CTR of any service page in this file) |
| Sitelinks | `/annual-compliance-package`, `/llp-registration-chennai`, `/statutory-audit-chennai`, `/contact` |
| WhatsApp prefilled message | Hi C S Rushil & Co., I need help with ROC compliance. / Company or LLP: / Year of incorporation: / Filings pending (if known): / (ref: G15) |
| Call CTA | Call asset in office hours |
| KPI to watch | Contact conversions per click; chats that become an annual scope (repeat work) |
| Optimisation rule | Pause a keyword after 40 clicks with no contact click |

| Ad group | Keyword | Match | Data |
|---|---|---|---|
| ROC compliance | roc compliance | [exact] | 3mo: 20, position 34.2 |
| | roc filing services | [exact] | 3mo: 2, position 42.0 |
| | roc compliance services | [exact] | 3mo: 1, position 3.0 |
| | roc filing chennai | "phrase" | No GSC data |
| Annual package (LP `/annual-compliance-package`) | annual compliance for private limited company | "phrase" | No GSC data |
| | llp annual filing | "phrase" | No GSC data |
| Late filings | pending roc filings | "phrase" | No GSC data |

Campaign negatives (the largest ROC queries are people looking for the government office, not a CA): roc coimbatore (134 impressions, position 3.6), roc chennai (64, 6.7), roc tamil nadu (15), roc office, roc chennai address, roc coimbatore address, address, phone number, mca master data, company search.

---

## 3. Google Search ad variations (100)

> **HELD until O-ADS: CA Rushil confirms from ICAI's own Code of Ethics text which format is permitted.**

Each variation is one pair of headlines and one description. In Google Ads, load each campaign's rows into its responsive search ads: every headline and every description of that campaign goes into the same ad, so Google can combine them (a responsive search ad takes up to 15 headlines and 4 descriptions; with 12 to 14 headlines per campaign, use two ads per ad group where needed). Pin nothing at launch. Character counts are spaces included; Google's limits are 30 per headline and 90 per description.

| # | Campaign | Headline 1 | Ch | Headline 2 | Ch | Description | Ch |
|---|---|---|---|---|---|---|---|
| 1 | G01 | Income Tax Consultant Chennai | 29 | Chartered Accountant Firm | 25 | Returns, notices and tax planning handled by a Chartered Accountant in Anna Nagar. | 82 |
| 2 | G01 | ITR Filing in Chennai | 21 | WhatsApp a CA Your Question | 27 | Salary, rent, capital gains or business income. Tell us your income types on WhatsApp. | 86 |
| 3 | G01 | Tax Consultant in Chennai | 25 | Anna Nagar, Near Thirumangalam | 30 | One office in Anna Nagar, Chennai. Meet in person or work with us online in Tamil Nadu. | 87 |
| 4 | G01 | File Your ITR With a CA | 23 | English and Tamil Spoken | 24 | Share your documents on WhatsApp. A Chartered Accountant reviews them before filing. | 84 |
| 5 | G01 | Income Tax Returns, Chennai | 27 | Book a 15-Minute Consultation | 29 | Tax year 2026-27 falls under the Income-tax Act, 2025. Ask what changed for your return. | 88 |
| 6 | G01 | HNI Tax Advice in Chennai | 25 | Capital Gains, Rent, Business | 29 | Income tax work for people with several income sources, by a CA firm in Anna Nagar. | 83 |
| 7 | G01 | Income Tax Filing Chennai | 25 | Call or WhatsApp Us | 19 | Monday to Saturday, 9:30 AM to 6:30 PM. Send your question on WhatsApp at any hour. | 83 |
| 8 | G02 | Income Tax Notice Reply | 23 | Chartered Accountant, Chennai | 29 | Received a notice from the Income Tax Department? Send it on WhatsApp for a first read. | 87 |
| 9 | G02 | Reply to Your Tax Notice | 24 | Read the Due Date First | 23 | Every notice carries a response date. A CA reads the notice and tells you what is asked. | 88 |
| 10 | G02 | Scrutiny Notice Reply | 21 | Section 270(8), New Act | 23 | Scrutiny notices under the Income-tax Act, 2025 replace the old Section 143(2) notices. | 87 |
| 11 | G02 | Reassessment Notice Help | 24 | Old Section 148A, Now 281 | 25 | Show-cause notices for reassessment now sit under Section 281. A CA can draft your reply. | 89 |
| 12 | G02 | Income Tax Notice Chennai | 25 | Anna Nagar CA Firm | 18 | Notices, replies on the e-filing portal and appeals, from one office in Anna Nagar. | 83 |
| 13 | G02 | Mismatch Notice on a Return? | 28 | Talk to a Chartered Accountant | 30 | Notices often come from income in department data that is missing from the return. | 82 |
| 14 | G02 | Tax Notice Reply in Tamil Nadu | 30 | Work Online With a Chennai CA | 29 | Send the notice and your return copy on WhatsApp. We reply with what is needed next. | 84 |
| 15 | G03 | Capital Gains Tax on Property | 29 | Guide by a Chennai CA | 21 | How capital gains on a property sale are worked out, with exemptions under the new Act. | 87 |
| 16 | G03 | Sold a Property This Year? | 26 | Plan the Capital Gains Tax | 26 | Section 82 now covers the old Section 54 house exemption. Check the conditions with a CA. | 89 |
| 17 | G03 | Section 54 Is Now Section 82 | 28 | Capital Gains Help, Chennai | 27 | The Income-tax Act, 2025 renumbered the capital gains exemptions. Read the mapping. | 83 |
| 18 | G03 | Property Sale Tax, Chennai | 26 | WhatsApp a CA the Dates | 23 | Share the sale and purchase dates on WhatsApp. A CA explains which rules apply to you. | 86 |
| 19 | G03 | Capital Gains Bonds, Sec 85 | 27 | Old Section 54EC Explained | 26 | Section 85 replaces Section 54EC for specified bonds. Ask a CA how the time limit works. | 88 |
| 20 | G03 | Capital Gains Return Filing | 27 | Anna Nagar CA Firm | 18 | Report a property sale correctly in your return. Book a 15-minute consultation. | 79 |
| 21 | G04 | TDS Return Filing Chennai | 25 | Quarterly Statements Filed | 26 | TDS statements for salary and payments to residents and non-residents, prepared by a CA. | 88 |
| 22 | G04 | TDS Forms 138, 140 and 144 | 26 | Earlier 24Q, 26Q and 27Q | 24 | The new Act renumbered the quarterly TDS statements. We file them under the new numbers. | 88 |
| 23 | G04 | TDS Late Fee: Section 427 | 25 | TDS Interest: Section 398 | 25 | Late fee and interest sections changed with the new Act. Try our TDS interest calculator. | 89 |
| 24 | G04 | TDS Compliance for Business | 27 | Chartered Accountant, Chennai | 29 | Deduction, deposit, quarterly statements and certificates, handled every quarter. | 81 |
| 25 | G04 | TDS Filing in Chennai | 21 | WhatsApp Your TAN Details | 25 | Send your TAN and the quarter on WhatsApp. A CA replies with the documents needed. | 82 |
| 26 | G04 | TDS Defaults and Notices | 24 | Anna Nagar CA Firm | 18 | Short deduction or late filing notice on TRACES? Share the notice for a first read. | 83 |
| 27 | G05 | Tax Audit in Chennai | 20 | Section 63, New Act | 19 | Tax audit moves from Section 44AB to Section 63 under the Income-tax Act, 2025. | 79 |
| 28 | G05 | Tax Audit by a CA Firm | 22 | Anna Nagar, Chennai | 19 | Tax audit reports for businesses and professionals, prepared and signed by a CA. | 80 |
| 29 | G05 | Is a Tax Audit Required? | 24 | Check Applicability With a CA | 29 | Turnover, receipts and presumptive tax choices decide it. Ask a CA before the due date. | 87 |
| 30 | G05 | Statutory vs Tax Audit | 22 | Know Which Audit Applies | 24 | Companies may need both audits. Read how they differ and when each one is due. | 78 |
| 31 | G05 | Tax Audit for Professionals | 27 | Doctors, Consultants, Firms | 27 | Professional receipts above the limit bring a tax audit. Talk to a CA in Chennai. | 81 |
| 32 | G05 | Tax Audit, Tamil Nadu | 21 | Work Online With a Chennai CA | 29 | Send last year's audit report and current books. We tell you what the audit will need. | 86 |
| 33 | G06 | NRI Tax Consultant in India | 27 | Chartered Accountant, Chennai | 29 | Indian tax returns, residential status and treaty claims for NRIs, from Anna Nagar. | 83 |
| 34 | G06 | Indian Tax Return for NRIs | 26 | Rent, Interest, Capital Gains | 29 | Income earned in India may need a return. A CA checks your status and what to report. | 85 |
| 35 | G06 | NRI Tax Consultant London | 25 | Indian Tax for UK Residents | 27 | Indian returns for UK-based NRIs. Your UK tax stays with your UK adviser. | 73 |
| 36 | G06 | Income Tax for NRIs in Dubai | 28 | India Returns for UAE NRIs | 26 | Rent, NRO interest or a property sale in India? A Chennai CA prepares your Indian return. | 89 |
| 37 | G06 | Tax for NRIs in the Gulf | 24 | Qatar, Saudi, Kuwait, Oman | 26 | Indian tax for Gulf residents. Treaty position differs by country, so we check yours. | 85 |
| 38 | G06 | Residential Status Check | 24 | NRI, RNOR or Resident? | 22 | Days in India decide your status and what India taxes. Use our calculator, then ask a CA. | 89 |
| 39 | G06 | NRI Return Under the New Act | 28 | WhatsApp a Chennai CA | 21 | Tax year 2026-27 is the first under the Income-tax Act, 2025. Ask what it means for you. | 88 |
| 40 | G07 | NRI Property Sale in India | 26 | TDS Explained by a CA | 21 | When an NRI sells, the buyer deducts TDS. A CA helps both sides get the figures right. | 86 |
| 41 | G07 | Selling Property as an NRI? | 27 | Plan TDS Before the Sale | 24 | TDS on NRI sales now sits under Section 393(2). Speak to a CA before you sign. | 78 |
| 42 | G07 | Lower TDS Certificate, NRI | 26 | Apply Before Registration | 25 | A lower deduction certificate is an option when tax due is below TDS. Ask a CA if it fits. | 90 |
| 43 | G07 | NRI Property Sale Chennai | 25 | Anna Nagar CA Firm | 18 | Sale deed timing, TDS and your Indian return, coordinated from one office in Chennai. | 85 |
| 44 | G07 | Buying From an NRI Seller? | 26 | TDS Rules Differ for NRIs | 25 | Buyers of NRI property deduct TDS and file statements. A CA can handle the filings. | 83 |
| 45 | G07 | NRI Property Sale TDS | 21 | From UK, US, UAE or Singapore | 29 | Selling a flat in India from abroad? Share the details on WhatsApp for a first read. | 84 |
| 46 | G07 | Capital Gains for NRI Sellers | 29 | Indian Return After the Sale | 28 | Report the sale in your Indian return and claim credit for the TDS. A CA can prepare it. | 88 |
| 47 | G08 | Form 15CA and 15CB, Chennai | 27 | Now Forms 145 and 146 | 21 | Moving money abroad from India? The CA certificate is now Form 146. We prepare it. | 82 |
| 48 | G08 | Repatriate Sale Proceeds | 24 | NRO to Abroad, With a CA | 24 | Sending property sale money abroad needs the right forms. A CA explains the steps. | 82 |
| 49 | G08 | NRO Account Tax and Transfer | 28 | Chartered Accountant, Chennai | 29 | Interest on NRO accounts is taxed in India. Ask how it is reported and remitted. | 80 |
| 50 | G08 | CA Certificate for Remittance | 29 | Form 146, Earlier 15CB | 22 | Banks ask for a CA certificate for many remittances. Share the transfer details. | 80 |
| 51 | G08 | Send Money From India Abroad | 28 | FEMA Limits Explained | 21 | NRO remittances have an annual limit under FEMA. A Chennai CA walks you through it. | 83 |
| 52 | G08 | NRI Repatriation Help | 21 | UK, US, UAE, Singapore NRIs | 27 | Inheritance, sale proceeds or savings in India. A CA prepares the remittance forms. | 83 |
| 53 | G08 | 15CA and 15CB for NRIs | 22 | WhatsApp a Chennai CA | 21 | Tell us the source of the money and your bank. We reply with the documents needed. | 82 |
| 54 | G09 | Outsourced Bookkeeping, USA | 27 | QuickBooks and Xero Books | 25 | Monthly reconciliations and a year-end package your CPA can work from. CA-led, India. | 85 |
| 55 | G09 | Bookkeeping for US Startups | 27 | Month-End Close From India | 26 | Books kept by a Chartered Accountant firm in Chennai. Your CPA still files your taxes. | 86 |
| 56 | G09 | Remote Bookkeeping Service | 26 | Clean Books for Your CPA | 24 | Reconciled accounts, schedules and a tidy ledger every month. Scope agreed in writing. | 86 |
| 57 | G09 | QuickBooks Bookkeeping | 22 | Reconciled Every Month | 22 | Bank, card and payroll entries reconciled in QuickBooks Online by a CA firm in India. | 85 |
| 58 | G09 | Catch-Up Bookkeeping, US | 24 | Months Behind on Books? | 23 | We bring past months up to date, then keep books current. Your CPA handles the return. | 86 |
| 59 | G09 | US Bookkeeping From India | 25 | Book a Call in Your Time Zone | 29 | Pick a slot on our booking page for a 15-minute call with the Chartered Accountant. | 83 |
| 60 | G10 | CFO for Your India Subsidiary | 29 | Compliance and Reporting | 24 | Monthly close, MIS, tax and FEMA filings for the Indian arm of a US company. | 76 |
| 61 | G10 | India Subsidiary CFO Support | 28 | One Contact in Chennai | 22 | A Chartered Accountant runs finance and compliance for your Indian entity. | 74 |
| 62 | G10 | CFO Services, Foreign Firms | 27 | Indian Entity Finance | 21 | Budgets, board reporting and statutory filings for foreign-owned companies in India. | 84 |
| 63 | G10 | Part-Time CFO in India | 22 | For US-Owned Subsidiaries | 25 | Part-time CFO cover for an Indian subsidiary, with reports in the format HQ asks for. | 85 |
| 64 | G10 | US Parent, Indian Subsidiary | 28 | Transfer Pricing Covered | 24 | Intercompany pricing, the Form 48 report and annual filings, aligned with your US books. | 88 |
| 65 | G10 | Board-Ready Monthly Reports | 27 | For Your Indian Company | 23 | Month-end reports for HQ, plus GST, TDS and ROC compliance for your Indian company. | 83 |
| 66 | G10 | India Entity Finance Lead | 25 | Book a 15-Minute Call | 21 | Talk to a Chartered Accountant in Chennai about running your Indian subsidiary's finance. | 89 |
| 67 | G11 | Register a Company in India | 27 | For Foreign Founders | 20 | Private limited set-up for overseas owners, with FEMA reporting after the investment. | 85 |
| 68 | G11 | India Subsidiary for US Firms | 29 | Incorporation and FC-GPR | 24 | Set up an Indian subsidiary of a US company, from name approval to first-year filings. | 86 |
| 69 | G11 | India Subsidiary, UK Company | 28 | Set-Up and First-Year Filings | 29 | Indian subsidiary for a UK parent: structure, incorporation and post-investment filings. | 88 |
| 70 | G11 | India Entity for UAE Firms | 26 | Chartered Accountant, Chennai | 29 | Subsidiary or branch? A CA explains the options for a UAE company entering India. | 81 |
| 71 | G11 | Singapore Firm Into India | 25 | Indian Subsidiary Set-Up | 24 | Incorporation, FEMA filings, GST and tax registration for a Singapore parent's Indian arm. | 90 |
| 72 | G11 | Foreign Shareholders, India | 27 | Company Registration Steps | 26 | DSC, name check and SPICe+ filing for Indian companies with foreign owners. | 75 |
| 73 | G11 | Company Formation in India | 26 | Work With a Chennai CA | 22 | Set up and run your Indian company from abroad. Book a 15-minute call in your time zone. | 88 |
| 74 | G12 | GST Registration in Chennai | 27 | Handled by a CA in Anna Nagar | 29 | New GST registration for proprietors, firms and companies in Chennai. WhatsApp to start. | 88 |
| 75 | G12 | GST Registration Tamil Nadu | 27 | Work Online With a Chennai CA | 29 | Register for GST from anywhere in Tamil Nadu. Share your business details on WhatsApp. | 86 |
| 76 | G12 | Need GST Registration? | 22 | Check the Threshold First | 25 | Turnover, inter-state supply and e-commerce sales decide it. A CA confirms your case. | 85 |
| 77 | G12 | GST for Consultants | 19 | Registration for Services | 25 | Freelancers and consultants: when GST applies to your services and how to register. | 83 |
| 78 | G12 | GST Registration Documents | 26 | PAN, Address Proof, Bank | 24 | Know the documents before you apply. We list them for your business type on WhatsApp. | 85 |
| 79 | G12 | GST Number for New Business | 27 | Anna Nagar CA Firm | 18 | Proprietorship, partnership or company: GST registration with the first returns planned. | 88 |
| 80 | G12 | GST Registration Chennai | 24 | English and Tamil Spoken | 24 | Register for GST and set up monthly returns with one CA firm in Anna Nagar, Chennai. | 84 |
| 81 | G13 | GST Notice Reply in Chennai | 27 | Drafted by a CA | 15 | Show cause notices, scrutiny notices and demand orders answered on the GST portal. | 82 |
| 82 | G13 | GST Show Cause Notice Reply | 27 | Read the Reply Date First | 25 | Each notice sets a reply date. Send it on WhatsApp for a first read by a CA. | 76 |
| 83 | G13 | What Happens After an SCN? | 26 | GST Notice Steps Explained | 26 | Reply, personal hearing, order and appeal. Read the steps, then talk to a CA. | 77 |
| 84 | G13 | GST Notice Response Help | 24 | ASMT-10, DRC-01 and More | 24 | Scrutiny and demand notices each need a different reply. A CA drafts yours. | 75 |
| 85 | G13 | GST Appeal in Tamil Nadu | 24 | Appeals Against GST Orders | 26 | Appeals against GST orders before the appellate authority. Talk to a CA in Chennai. | 83 |
| 86 | G13 | GST Notice for Your Company | 27 | Anna Nagar CA Firm | 18 | Input tax credit mismatches, late returns or registration issues. Share the notice. | 83 |
| 87 | G13 | GST Notice Reply Coimbatore | 27 | Work Online With a Chennai CA | 29 | Notices from any Tamil Nadu jurisdiction, answered online from our Anna Nagar office. | 85 |
| 88 | G14 | Transfer Pricing Audit India | 28 | Form 48 Report by a CA | 22 | Form 48 replaces Form 3CEB under the Income-tax Act, 2025. We prepare and certify it. | 85 |
| 89 | G14 | Form 3CEB Is Now Form 48 | 24 | Check Your Due Date | 19 | Transfer pricing report rules for tax year 2026-27. Read the guide, then talk to a CA. | 86 |
| 90 | G14 | Transfer Pricing Study Report | 29 | Benchmarking and Documentation | 30 | Comparable search, functional analysis and the report your Form 48 relies on. | 77 |
| 91 | G14 | Intercompany Pricing, India | 27 | For Foreign-Owned Companies | 27 | Service fees, royalties and loans with a foreign parent need arm's length support. | 82 |
| 92 | G14 | TP Audit for Subsidiaries | 25 | Chartered Accountant, Chennai | 29 | Transfer pricing audit for Indian subsidiaries of US, UK, Singapore and UAE groups. | 83 |
| 93 | G14 | Form 3CEB Applicability | 23 | Does Your Company Need It? | 26 | International transactions with associated enterprises trigger the report. Check yours. | 87 |
| 94 | G14 | Transfer Pricing, Section 172 | 29 | Accountant's Report Explained | 29 | Form 48 under Section 172 of the new Act. A CA explains what the report covers. | 79 |
| 95 | G15 | ROC Compliance in Chennai | 25 | AOC-4, MGT-7 and More | 21 | Annual ROC filings for private limited companies and LLPs, handled by a CA in Chennai. | 86 |
| 96 | G15 | Annual Compliance Package | 25 | Company and LLP Filings | 23 | ROC returns, director KYC, board minutes and tax filings in one yearly scope. | 77 |
| 97 | G15 | ROC Filing for Pvt Ltd | 22 | Know Your Due Dates | 19 | AOC-4 and MGT-7 dates follow your AGM. Read the calendar, then talk to a CA. | 76 |
| 98 | G15 | LLP Annual Filing, Chennai | 26 | Form 8 and Form 11 | 18 | LLP returns to the Registrar, prepared and filed by a Chartered Accountant in Anna Nagar. | 89 |
| 99 | G15 | Missed ROC Filings? | 19 | Bring Your Company Current | 26 | Late ROC filings attract additional fees. A CA lists what is pending and files it. | 82 |
| 100 | G15 | ROC Compliance Tamil Nadu | 25 | Work Online With a Chennai CA | 29 | Companies registered with ROC Chennai or ROC Coimbatore, served from Anna Nagar. | 80 |

Count: 100 variations (200 headlines, 100 descriptions). Per campaign: G01 7, G02 7, G03 6, G04 6, G05 6, G06 7, G07 7, G08 7, G09 6, G10 7, G11 7, G12 7, G13 7, G14 7, G15 6. Longest headline 30 characters (limit 30); longest description 90 characters (limit 90). Counted by script, spaces included.

---

## 4. Meta ad hooks (100)

> **HELD until O-ADS: CA Rushil confirms from ICAI's own Code of Ethics text which format is permitted.**

A hook is the first line of the primary text, the part shown before "See more". Each ad uses one hook, a link to the matching existing page (or click-to-WhatsApp, section 7), and a plain image: the office exterior, a page screenshot or a simple text card. No stock photos of "happy clients", no client names, no figures that look like results.

Meta policy notes: hooks avoid asserting a viewer's personal attributes (Meta rejects "Are you in debt?"-style lines), so they speak about the situation, not the person. Tamil hooks: CA Rushil checks the Tamil wording before use. Gulf hooks follow the verified treaty position (Qatar, Kuwait, Oman, Saudi Arabia and the UAE have treaties; Bahrain has only an information exchange agreement).


**Income tax** (15 hooks)

| # | Hook (primary text, first line) | Ch |
|---|---|---|
| 1 | Tax year 2026-27 is the first under the Income-tax Act, 2025. Section numbers changed; your return needs the same care. | 119 |
| 2 | Salary plus rent plus a share sale? Each income type sits in a different part of the return. Here is how they fit. | 114 |
| 3 | Before filing, compare the return with the annual information statement. Mismatches are a common cause of notices. | 114 |
| 4 | Section 44AB is now Section 63. Section 54 is now Section 82. A quick table of the new income tax numbers. | 106 |
| 5 | Changed jobs this year? Two employers can mean two sets of TDS. A short guide on putting them in one return. | 108 |
| 6 | Selling a house? The capital gains exemption moved to Section 82 under the new Act. Here is what stayed the same. | 113 |
| 7 | Rent from a flat in Chennai is income from house property. What can be deducted, explained by a Chartered Accountant. | 117 |
| 8 | Freelancers and consultants: when income may need a tax audit, and what the presumptive scheme means. | 101 |
| 9 | A tax refund taking long? Bank account validation and return processing are the usual places to check first. | 108 |
| 10 | An income tax return is more than a form. A 3-minute read on what to keep ready before filing. | 94 |
| 11 | Old regime or new regime? The answer depends on deductions. How to compare them with your own figures. | 102 |
| 12 | Interest from fixed deposits is taxable every year, even when it has not been withdrawn. A short explainer. | 107 |
| 13 | Doctors, lawyers and architects: how professional income is reported, and when books of account are required. | 109 |
| 14 | One office in Anna Nagar. Income tax returns, notices and planning, in English and Tamil. | 89 |
| 15 | Filing for parents or a family member? What you need from them, and how e-verification works. | 93 |

**GST registration** (14 hooks)

| # | Hook (primary text, first line) | Ch |
|---|---|---|
| 16 | Starting a business in Tamil Nadu? GST registration depends on turnover, inter-state supply and how you sell. | 109 |
| 17 | Selling through Amazon or Flipkart has its own GST registration rules. Read them before the first listing. | 106 |
| 18 | GST may apply to your services once receipts cross the threshold. How freelancers check and register. | 101 |
| 19 | GST registration documents for a proprietorship: PAN, Aadhaar, address proof and bank details. The full checklist. | 114 |
| 20 | Partnership firm or company? The GST registration documents differ. A checklist for each. | 89 |
| 21 | Crossing the threshold in GST means more than turnover. What counts and what does not. | 86 |
| 22 | Registered for GST? Returns start from the month the registration takes effect. Plan them on day one. | 101 |
| 23 | A GST number on the invoice lets B2B customers claim input tax credit. What that means for your sales. | 102 |
| 24 | Composition scheme or regular GST? What each means for invoices and returns. | 76 |
| 25 | Home office as the principal place of business for GST? The proof officers usually ask for. | 91 |
| 26 | GST registration query raised by the officer? Most queries ask for documents. How to reply. | 91 |
| 27 | Restaurants, clinics and manufacturers: GST rules differ by trade. Find the guide for yours. | 92 |
| 28 | Opening a second shop or a godown? When an additional place of business must be added in GST. | 93 |
| 29 | GST registration in Chennai, with the first returns planned, from a CA firm in Anna Nagar. | 90 |

**Income tax notice** (14 hooks)

| # | Hook (primary text, first line) | Ch |
|---|---|---|
| 30 | Every income tax notice has a reply date. Read that first, then what the notice asks for. | 89 |
| 31 | A scrutiny notice is now issued under Section 270(8) of the Income-tax Act, 2025. What it asks and how replies work. | 116 |
| 32 | A mismatch notice usually means data the department holds is missing from the return. How to check. | 99 |
| 33 | Reassessment show-cause notices now sit under Section 281. What the process looks like, step by step. | 101 |
| 34 | An income tax email? Check it on the e-filing portal to confirm it is genuine, then read the deadline. | 102 |
| 35 | An intimation is not always a demand. How to read the summary of a processed return. | 84 |
| 36 | A defective return notice usually lists what is missing. A short guide to fixing and refiling. | 94 |
| 37 | Notices on high-value transactions: what the department sees, and which records answer it. | 90 |
| 38 | Replies to income tax notices go through the e-filing portal. What to attach and how to keep proof. | 99 |
| 39 | Penalty notice after an assessment? There are time limits to respond and to appeal. Know them. | 94 |
| 40 | A notice for a year with no return filed: what to check before replying. | 72 |
| 41 | A tax demand that looks wrong: rectification and appeal are different routes. Which one fits. | 93 |
| 42 | NRIs receive income tax notices too, often about property or interest income. How to respond from abroad. | 105 |
| 43 | Income tax notices and replies, read by a Chartered Accountant in Anna Nagar, Chennai. | 86 |

**NRI tax awareness** (15 hooks)

| # | Hook (primary text, first line) | Ch |
|---|---|---|
| 44 | Living abroad does not end Indian tax on Indian income. Rent, NRO interest and capital gains may still need a return. | 117 |
| 45 | NRI, RNOR or resident? Days in India decide it, and the status decides what India taxes. | 88 |
| 46 | Selling a flat in India while living abroad? The buyer deducts TDS on the sale. What sellers should plan. | 105 |
| 47 | NRO interest is taxed in India. NRE interest is treated differently. A side-by-side explainer. | 94 |
| 48 | Sending money from an NRO account abroad needs forms. Form 15CA and 15CB are now Forms 145 and 146. | 99 |
| 49 | Moving back to India? RNOR status can apply for a period. What it means for foreign income. | 91 |
| 50 | UK resident with income in India? Indian tax and UK tax are separate filings with separate advisers. | 100 |
| 51 | Gulf NRIs: Qatar, Kuwait, Oman and the UAE have tax treaties with India. Bahrain has an information exchange pact only. | 119 |
| 52 | Living in the US with Indian accounts? US reporting stays with your US CPA. Here is what India needs from you. | 110 |
| 53 | Inherited property in India? Selling it later has its own capital gains rules. A short guide for NRIs. | 102 |
| 54 | A tax residency certificate and Form 41 (earlier Form 10F) support treaty claims in India. When they are needed. | 112 |
| 55 | Indian income below the basic exemption limit? Filing can still matter to claim back TDS. When it helps. | 104 |
| 56 | NRIs and Indian mutual funds: TDS applies on redemptions. How the credit works in the return. | 93 |
| 57 | Singapore NRIs: Indian rent, interest and property sales, explained for Singapore residents. | 92 |
| 58 | Indian tax for NRIs, prepared by a Chartered Accountant in Chennai. Your local adviser handles your country's tax. | 114 |

**Bookkeeping** (14 hooks)

| # | Hook (primary text, first line) | Ch |
|---|---|---|
| 59 | Books updated only at year end make every decision late. What a monthly close looks like for a small business. | 110 |
| 60 | Bank reconciliation every month catches missing entries early. A one-page checklist. | 84 |
| 61 | QuickBooks, Xero or Tally: the tool matters less than the monthly routine. Here is the routine. | 95 |
| 62 | Bookkeeping for Chennai businesses: GST, TDS and payroll entries in one set of books. | 85 |
| 63 | An accountant can only file from the books kept. Why clean ledgers make year end simpler. | 89 |
| 64 | Personal and business spending in one account? A simple way to separate them in the books. | 90 |
| 65 | US small business owner? Monthly books in QuickBooks, ready for your CPA. Your CPA files your taxes. | 100 |
| 66 | UK accountants: bookkeeping and year-end preparation support. The UK practice keeps the client and files. | 105 |
| 67 | Catch-up bookkeeping: bringing months of missing entries up to date, then keeping them current. | 95 |
| 68 | What a monthly management report should show: cash, receivables, payables and margins. A sample layout. | 103 |
| 69 | Receivables and payables ageing in five minutes a month. How to read them. | 74 |
| 70 | Singapore, UAE and Australia businesses: bookkeeping prepared in India, filed by your local agent. | 98 |
| 71 | Payroll entries, statutory deductions and the books: how they connect each month. | 81 |
| 72 | Bookkeeping and accounting from a Chartered Accountant firm in Anna Nagar, Chennai. | 83 |

**Chennai and Tamil Nadu reach** (14 hooks)

| # | Hook (primary text, first line) | Ch |
|---|---|---|
| 73 | One CA office in Anna Nagar, near Thirumangalam Metro. Income tax, GST, company registration and audit. | 103 |
| 74 | Running a business in Coimbatore, Madurai or Trichy? Work online with a Chartered Accountant in Chennai. | 104 |
| 75 | Company registration in Tamil Nadu: ROC Chennai or ROC Coimbatore depends on the registered office. | 99 |
| 76 | Partnership firm registration in Tamil Nadu goes through the Registrar of Firms. The steps, explained. | 102 |
| 77 | Professional tax in Chennai applies to employers and employees. A short explainer for new employers. | 100 |
| 78 | Shops in T Nagar, offices on OMR, units in Ambattur: GST and income tax rules for each, explained. | 98 |
| 79 | Monday to Saturday, 9:30 AM to 6:30 PM. Visit the Anna Nagar office or message us on WhatsApp. | 94 |
| 80 | English and Tamil spoken. Income tax, GST and company law explained in the language you prefer. | 95 |
| 81 | Hosur, Salem, Tiruppur, Erode: company and GST work handled online from Anna Nagar, Chennai. | 92 |
| 82 | Starting up in Chennai? Proprietorship, partnership, LLP or company: how to choose. | 83 |
| 83 | வருமான வரி கணக்கு தாக்கல்: சென்னை அண்ணா நகரில் உள்ள பட்டயக் கணக்காளர் அலுவலகம். *(English sense: Income tax return filing: a Chartered Accountant's office in Anna Nagar, Chennai.)* | 79 |
| 84 | ஜிஎஸ்டி பதிவு செய்ய என்ன ஆவணங்கள் தேவை? எளிய விளக்கம். *(English sense: What documents does GST registration need? A simple explanation.)* | 54 |
| 85 | வருமான வரி அறிவிப்புக்கு பதில் அனுப்பும் முன், கடைசி தேதியை முதலில் பாருங்கள். *(English sense: Before replying to an income tax notice, look at the last date first.)* | 78 |
| 86 | நிறுவனப் பதிவு: தனியுரிமை, கூட்டாண்மை, எல்எல்பி அல்லது பிரைவேட் லிமிடெட், எதைத் தேர்வு செய்வது? *(English sense: Business registration: proprietorship, partnership, LLP or private limited, which to choose?)* | 95 |

**Diaspora abroad** (14 hooks)

| # | Hook (primary text, first line) | Ch |
|---|---|---|
| 87 | Tamil families in Singapore with a flat in Chennai: Indian tax on rent and on a future sale, explained. | 103 |
| 88 | In Dubai, Abu Dhabi or Sharjah with income in India? What Indian tax still applies. | 83 |
| 89 | UK-based Indians: Indian property, NRO interest and Indian returns. Your UK adviser keeps your UK tax. | 102 |
| 90 | In the US with family property in Chennai? How inheritance and a later sale are taxed in India. | 95 |
| 91 | Planning a property sale in India from abroad? Start with TDS and the remittance forms, not the sale deed. | 106 |
| 92 | Indian founders abroad: setting up an Indian subsidiary of an overseas company, step by step. | 93 |
| 93 | Canada and Australia NRIs: Indian returns for Indian income, prepared in Chennai. Local filings stay local. | 107 |
| 94 | Office hours are 9:30 AM to 6:30 PM IST: 8:00 AM to 5:00 PM in Dubai, 12:00 PM to 9:00 PM in Singapore. | 103 |
| 95 | Gulf NRIs in Qatar, Kuwait, Oman and Saudi Arabia: Indian tax on Indian income, country by country. | 99 |
| 96 | Returning to India after years abroad? Plan residential status before the move. | 79 |
| 97 | Sending Indian savings abroad? The bank may ask for Form 145 and a CA certificate in Form 146. | 94 |
| 98 | Bought property in India while abroad? Keep the purchase papers: they decide the capital gains later. | 101 |
| 99 | Tamil-speaking NRIs: Indian tax explained in Tamil or English, by a Chartered Accountant in Chennai. | 100 |
| 100 | Indian tax filings for NRIs worldwide, from one office in Anna Nagar, Chennai, working online. | 94 |

Count: 100 Meta hooks across 7 themes. Longest 119 characters (kept within 125 so the hook shows before "See more").

---

## 5. LinkedIn ad variations (50)

> **HELD until O-ADS: CA Rushil confirms from ICAI's own Code of Ethics text which format is permitted.**

Format: single-image sponsored content linking to the existing page. Document ads may carry an existing guide, ungated. No Lead Gen Forms (rule 8). The CPA-firm and UK-practice ads state the scope: the firm prepares; the CPA or UK practice reviews, signs and files (rule 10).

Landing pages: Virtual CFO and investor reporting to `/virtual-cfo-services`; tax audit to `/tax-audit-chennai`; transfer pricing to `/transfer-pricing-audit` or `/blog/form-3ceb-due-date-applicability`; foreign subsidiary compliance to `/india-subsidiary-compliance-cfo` and the four `/india-subsidiary-for-*` pages; outsourced bookkeeping to `/outsourced-bookkeeping-usa`, `-uk`, `-singapore`, `-uae`, `-australia` and `/outsourced-accounting-for-uk-accountants`; CPA firms to `/outsourced-accounting-for-cpa-firms`.


**Virtual CFO** (8 ads)

| # | Headline | Ch | Introductory text | Ch |
|---|---|---|---|---|
| 1 | Part-time CFO support for growing companies in India | 52 | Monthly MIS, cash flow, budgets and board packs, led by a Chartered Accountant in Chennai. Scope agreed in writing. | 115 |
| 2 | What a virtual CFO typically does in the first 90 days | 54 | Close the books, build a cash view, set the reporting calendar. A short read for founders. | 90 |
| 3 | Shared CFO or full-time CFO: how to decide | 42 | Stage, transaction volume and investor needs decide it. A practical comparison from a CA firm in Chennai. | 105 |
| 4 | Board packs your investors can read in ten minutes | 50 | Revenue, burn, runway and variances on one page. How a virtual CFO structures the monthly pack. | 95 |
| 5 | A finance function for a startup without a CFO hire | 51 | Bookkeeping, compliance and reporting brought together under one Chartered Accountant. | 86 |
| 6 | Hire a part-time CFO in India | 29 | For founders who need CFO judgement a few days a month. Talk to CA Rushil C S in Chennai. | 89 |
| 7 | Cash flow you can plan around | 29 | Weekly cash and monthly forecasts tied to actual books. How part-time CFO support works. | 88 |
| 8 | Virtual CFO services in Chennai | 31 | Budgets, MIS, GST and tax oversight for SMEs and startups, from one office in Anna Nagar. | 89 |

**Tax audit** (7 ads)

| # | Headline | Ch | Introductory text | Ch |
|---|---|---|---|---|
| 9 | Tax audit under Section 63 of the Income-tax Act, 2025 | 54 | Section 44AB is now Section 63. What changed for the tax audit report, and what did not. | 88 |
| 10 | Does your company need a tax audit this year? | 45 | Turnover, receipts and presumptive tax choices decide it. A short applicability check for finance heads. | 104 |
| 11 | Statutory audit and tax audit: how they differ | 46 | Different laws, different reports, different due dates. A one-page comparison for company directors. | 100 |
| 12 | Prepare your books for the tax audit | 36 | Ledger scrutiny, fixed asset register, TDS reconciliation. A checklist finance teams can use now. | 97 |
| 13 | Tax audit for professionals and firms in Chennai | 48 | Doctors, consultants and partnership firms: when receipts bring a tax audit and what to keep ready. | 99 |
| 14 | Tax audit reports, prepared and signed by a CA | 46 | A Chartered Accountant firm in Anna Nagar, Chennai, working with businesses across Tamil Nadu. | 94 |
| 15 | Tax audit and GST reconciliation in one review | 46 | Books, GST returns and the audit report should agree. How a joint review catches gaps early. | 92 |

**Transfer pricing** (7 ads)

| # | Headline | Ch | Introductory text | Ch |
|---|---|---|---|---|
| 16 | Form 3CEB is now Form 48 | 24 | Under Section 172 of the Income-tax Act, 2025. What the transfer pricing report covers for tax year 2026-27. | 108 |
| 17 | Transfer pricing for Indian subsidiaries | 40 | Service fees, royalties, cost allocations and loans with a foreign parent. The documentation each one needs. | 108 |
| 18 | Benchmarking for intercompany services | 38 | How comparables are searched and why the method matters. A short note for group finance teams. | 94 |
| 19 | Transfer pricing calendar for the financial year | 48 | Agreements, pricing, documentation and the accountant's report: what happens when, for Indian group companies. | 110 |
| 20 | Transfer pricing audit from Chennai, India-wide | 47 | Form 48 reports for foreign-owned companies across India, prepared by a Chartered Accountant. | 93 |
| 21 | Intercompany agreements before year end | 39 | Pricing set in the agreement is easier to support than pricing set after. Why timing matters. | 93 |
| 22 | Transfer pricing for GCCs in India | 34 | Cost-plus captive centres and their documentation. What a global capability centre's finance team needs. | 104 |

**Foreign subsidiary compliance** (7 ads)

| # | Headline | Ch | Introductory text | Ch |
|---|---|---|---|---|
| 23 | Compliance calendar for an Indian subsidiary | 44 | ROC, GST, TDS, FEMA and income tax dates in one view. For foreign parents with an Indian entity. | 96 |
| 24 | FC-GPR and annual FEMA filings | 30 | Reporting foreign investment to the RBI after allotment. What foreign-owned companies must file. | 96 |
| 25 | Indian subsidiary of a US company? | 34 | One Chartered Accountant firm in Chennai for accounts, tax and ROC compliance of the Indian entity. | 99 |
| 26 | UK parent, Indian subsidiary: the first year | 44 | Board meetings, auditor appointment, commencement filing and FEMA reporting. The first-year list. | 97 |
| 27 | Singapore holding, Indian operating company | 43 | Structure, treaty position and annual filings for Singapore-held Indian companies. | 82 |
| 28 | UAE company entering India | 26 | Subsidiary, LLP or branch: what each means for tax and compliance. Explained by a CA in Chennai. | 96 |
| 29 | Run India compliance from headquarters | 38 | Monthly status reports on every Indian filing, so HQ sees what is due and what is done. | 87 |

**Investor reporting** (7 ads)

| # | Headline | Ch | Introductory text | Ch |
|---|---|---|---|---|
| 30 | Investor updates that match your books | 38 | Monthly MIS reconciled to the ledger, in the format your investors ask for. | 75 |
| 31 | Before your next board meeting | 30 | Variance analysis, cash runway and KPIs on a single page. How CFO support builds the pack. | 90 |
| 32 | Due diligence starts with clean books | 37 | What investors ask for first, and how to have it ready before the term sheet arrives. | 85 |
| 33 | Share allotments and FEMA filings in order | 42 | Allotments to foreign investors need RBI reporting. A checklist for funded startups. | 84 |
| 34 | Investor reporting for funded startups in India | 47 | Monthly packs, annual accounts and compliance status from a Chartered Accountant firm in Chennai. | 97 |
| 35 | Runway numbers your board can rely on | 37 | Cash forecasts built from actual books, updated monthly. Part-time CFO support from Chennai. | 92 |
| 36 | Quarterly investor reports without a finance team | 49 | How founders get investor reporting in place through part-time CFO support. | 75 |

**Outsourced bookkeeping** (7 ads)

| # | Headline | Ch | Introductory text | Ch |
|---|---|---|---|---|
| 37 | Outsourced bookkeeping for US small businesses | 46 | Monthly QuickBooks or Xero books and a year-end package for your CPA. Your CPA files the return. | 96 |
| 38 | Bookkeeping support for UK practices | 36 | Preparation work for UK accountancy firms. The UK practice reviews, signs and files. | 84 |
| 39 | Month-end close, done from India | 32 | Bank, card and payroll reconciliations every month by a Chartered Accountant firm in Chennai. | 93 |
| 40 | Bookkeeping for Singapore companies | 35 | Monthly books prepared in India. Your Singapore corporate secretary or agent handles local filings. | 99 |
| 41 | Outsourced accounting for UAE businesses | 40 | Bookkeeping and VAT-ready ledgers. Filing stays with your FTA-registered tax agent. | 83 |
| 42 | Australian businesses: bookkeeping from India | 45 | Ledgers and reconciliations prepared in India. BAS and tax lodgement stay with your registered agent. | 101 |
| 43 | Catch-up bookkeeping before year end | 36 | Months behind on the books? We bring them current so your accountant can close the year. | 88 |

**CPA-firm partnerships** (7 ads)

| # | Headline | Ch | Introductory text | Ch |
|---|---|---|---|---|
| 44 | Preparation support for US CPA firms | 36 | 1040, 1065 and 1120-S preparation. Your firm reviews, signs and files. We do not file for individuals. | 102 |
| 45 | Busy season capacity for your CPA firm | 38 | Return preparation and workpapers prepared in India, reviewed and signed by your CPA. | 85 |
| 46 | Outsourcing tax preparation to India: how it works | 50 | Engagement scope, data access, review points and sign-off. A practical note for US CPA firm partners. | 101 |
| 47 | Bookkeeping clean-up for CPA firm clients | 41 | Monthly books and year-end schedules for your clients, prepared to your firm's standards. | 89 |
| 48 | Workpapers your reviewers can follow | 36 | Referenced schedules and tie-outs prepared in India for US CPA firm review. | 75 |
| 49 | A Chartered Accountant firm for your back office | 48 | Preparation support from Chennai, India. The client relationship stays with your firm. | 86 |
| 50 | UK accountants: year-end preparation support | 44 | Accounts and working papers prepared in India for UK practices. The practice files with HMRC and Companies House. | 113 |

Count: 50 LinkedIn variations across 7 themes. Headlines within 70 characters, introductory text within 150 (the part shown before "see more").

---

## 6. Retargeting ads (10)

> **HELD until O-ADS: CA Rushil confirms from ICAI's own Code of Ethics text which format is permitted.**

Retargeting needs the Meta Pixel, the LinkedIn Insight Tag or a Google Ads remarketing tag on the site, none of which exists today (section 9), plus a consent and privacy-policy update [VERIFY: consent requirements under the Digital Personal Data Protection Act, 2023 and its rules]. Ads never name the visitor's matter ("your notice", "your sale"); they offer the guide. Frequency cap: 2 impressions per person per week. Audience window shown per ad. Exclude anyone who clicked WhatsApp, call or booking in the last 30 days.

| # | Audience | Platform | Ad text | Ch | Headline | Ch |
|---|---|---|---|---|---|---|
| R01 | Visited income tax pages, last 30 days | Google Display and Meta | Guides on income tax returns under the new Act, by a Chartered Accountant in Anna Nagar. | 88 | Read the return checklist | 25 |
| R02 | Visited GST registration or return pages, 30 days | Google Display and Meta | GST registration and return rules for your trade, explained by a CA firm in Chennai. | 84 | GST guides by trade | 19 |
| R03 | Visited notice reply pages (income tax or GST), 30 days | Meta only, after [VERIFY] policy check | Every notice has a reply date. Our guide explains the steps after an income tax or GST notice. | 94 | Notice reply steps | 18 |
| R04 | Visited NRI pages, 60 days (named countries) | Meta and LinkedIn | Indian tax for NRIs: residential status, rent, NRO interest and property sales, explained. | 90 | NRI tax guide | 13 |
| R05 | Visited the NRI property sale page, 60 days | Meta | Planning a property sale in India from abroad? Read how TDS and the remittance forms work. | 90 | NRI property sale guide | 23 |
| R06 | Visited company registration pages, 30 days | Google Display and Meta | Structure, documents and first-year filings for a new company in India. A CA's checklist. | 89 | First-year checklist | 20 |
| R07 | Visited outsourced bookkeeping pages, 60 days (abroad) | LinkedIn and Meta | Monthly books for your CPA or local agent, prepared by a CA firm in Chennai, India. | 83 | How outsourced books work | 25 |
| R08 | Visited CFO pages, 60 days | LinkedIn | What part-time CFO support covers: MIS, cash flow, board packs and compliance. | 78 | Part-time CFO scope | 19 |
| R09 | Visited transfer pricing pages, 60 days | LinkedIn | Form 48 (earlier Form 3CEB) for tax year 2026-27: what the transfer pricing report covers. | 90 | Transfer pricing guide | 22 |
| R10 | All site visitors, 90 days, minus anyone with a whatsapp_click in 30 days | Meta | Questions on tax, GST or company law? Message a Chartered Accountant in Chennai on WhatsApp. | 92 | WhatsApp C S Rushil & Co. | 25 |

Count: 10 retargeting ads.

---

## 7. Click-to-WhatsApp ads (10)

> **HELD until O-ADS: CA Rushil confirms from ICAI's own Code of Ethics text which format is permitted.**

Meta ads with the "Send WhatsApp message" button on +91 72001 49711 (the same NAP number; never a second number). The prefilled message opens in the person's WhatsApp, editable, and nothing is sent until they tap send. Each message carries the qualifying questions (rule 8 replaces form fields with these) and a reference code for the tracker. Replies follow the firm's normal enquiry handling; a person who does not reply after the last follow-up is not messaged again (rule 6).

| Code | Service | Geography | Primary text | Ch | Headline | Ch | Prefilled WhatsApp message |
|---|---|---|---|---|---|---|---|
| M01 | Income tax return | Chennai and Tamil Nadu | Send your income types on WhatsApp and a Chartered Accountant replies with what your return needs. | 98 | WhatsApp a CA about your ITR | 28 | Hi C S Rushil & Co., I'd like help with my income tax return.<br>Tax year:<br>Income types (salary, rent, capital gains, business):<br>City:<br>(ref: M01) |
| M02 | GST registration | Chennai and Tamil Nadu | Share what your business does and where it operates. We reply with the GST registration documents you need. | 107 | GST registration on WhatsApp | 28 | Hi C S Rushil & Co., I need GST registration.<br>Business type (proprietorship, partnership, company):<br>What the business sells:<br>City:<br>(ref: M02) |
| M03 | Income tax notice | Chennai and Tamil Nadu | Every notice has a reply date. Send the notice type and date on WhatsApp for a first read by a CA. | 98 | Send your notice details | 24 | Hi C S Rushil & Co., I have received an income tax notice.<br>Notice date and reply due date:<br>Tax year it relates to:<br>City:<br>(ref: M03) |
| M04 | GST notice | Chennai and Tamil Nadu | Show cause, scrutiny or demand notice? Tell us the form and the reply date on WhatsApp. | 87 | GST notice: message a CA | 24 | Hi C S Rushil & Co., I have received a GST notice.<br>Notice form (for example ASMT-10, DRC-01):<br>Reply due date:<br>City:<br>(ref: M04) |
| M05 | NRI tax return | Named NRI countries | Living abroad with income in India? Tell us your country and income types on WhatsApp. | 86 | NRI tax: WhatsApp a CA | 22 | Hi C S Rushil & Co., I am an NRI and need help with Indian tax.<br>Country I live in:<br>Indian income (rent, interest, capital gains):<br>Tax year:<br>(ref: M05) |
| M06 | NRI property sale | Named NRI countries | Selling property in India from abroad? Share the city and the planned sale month on WhatsApp. | 93 | NRI property sale: start here | 29 | Hi C S Rushil & Co., I am an NRI planning to sell property in India.<br>Country I live in:<br>Property city:<br>Planned sale month:<br>(ref: M06) |
| M07 | NRI repatriation | Named NRI countries | Moving money from India abroad? Tell us the source of the funds and your bank on WhatsApp. | 90 | Forms 145 and 146 help | 22 | Hi C S Rushil & Co., I want to send money from India abroad.<br>Source of the money (sale, inheritance, savings):<br>Bank:<br>Country I live in:<br>(ref: M07) |
| M08 | Company registration | Chennai and Tamil Nadu | Proprietorship, partnership, LLP or company? Answer five questions on WhatsApp and we suggest a structure. | 106 | Register your business | 22 | Hi C S Rushil & Co., I'm interested in registering a business.<br>City I will operate from:<br>What the business does:<br>Number of owners, and whether any live outside India:<br>When I want to start:<br>(ref: M08) |
| M09 | India entry for a foreign company | US, UK, UAE, Singapore, Canada, Australia | Setting up an Indian subsidiary? Tell us the parent's country and the planned activity on WhatsApp. | 99 | Indian subsidiary: message us | 29 | Hi C S Rushil & Co., we plan to set up an Indian subsidiary.<br>Parent company country:<br>What the Indian company will do:<br>Planned start:<br>(ref: M09) |
| M10 | Bookkeeping | Chennai, Tamil Nadu and named countries | Tell us your accounting software and monthly transaction volume on WhatsApp. We reply with how the work would run. | 114 | Bookkeeping on WhatsApp | 23 | Hi C S Rushil & Co., I'm looking for bookkeeping support.<br>Country and city:<br>Accounting software (Tally, QuickBooks, Xero, Zoho):<br>Rough number of transactions a month:<br>(ref: M10) |

Count: 10 click-to-WhatsApp ads.

---

## 8. Audience definitions

> **HELD until O-ADS: CA Rushil confirms from ICAI's own Code of Ethics text which format is permitted.**

Rules for every audience: no uploaded contact or company lists (rule 6), no lookalikes built from client data, no audience built from a bought list. Meta placements: Facebook and Instagram feeds, Stories and Reels; Audience Network off. [VERIFY: whether Meta treats accounting and tax services as a special ad category ("financial products and services") in India, the US or the UK; if it does, age, gender and postcode targeting are restricted and the sets below lose those fields.]

### 8.1 Meta

| Set | Use for | Location | Age | Language | Detailed targeting |
|---|---|---|---|---|---|
| M-A Chennai | Income tax, notices, GST registration, bookkeeping hooks | Chennai, 40 km radius from Anna Nagar | 25 to 65+ | English, Tamil | None at launch (broad); let the creative select |
| M-B Tamil Nadu cities | Chennai and Tamil Nadu reach hooks | Coimbatore, Madurai, Tiruchirappalli, Salem, Tiruppur, Erode, Hosur, Vellore, Tirunelveli (25 km each) | 25 to 65+ | English, Tamil | None at launch |
| M-C Business owners, Tamil Nadu | GST registration, bookkeeping, company registration | Chennai and the M-B cities | 25 to 60 | English, Tamil | Behaviour "Small business owners" and "Facebook page admins", interest "Entrepreneurship" [VERIFY each option still exists in Ads Manager] |
| M-D Gulf diaspora | NRI tax awareness, diaspora hooks, M05 to M07 | UAE, Saudi Arabia, Qatar, Kuwait, Oman, Bahrain | 25 to 65 | English, Tamil, Malayalam | Behaviour "Expats (India)" or "Lived in India (formerly expats)" [VERIFY availability] |
| M-E Western and Asian diaspora | NRI and diaspora hooks | UK, US, Singapore, Canada, Australia | 25 to 65 | English, Tamil | As M-D |
| M-F Founders abroad | India-entry hook, M09 | US, UK, UAE, Singapore | 28 to 60 | English | Interest "Entrepreneurship", "Startup company" plus the M-D/M-E expat behaviour |
| M-G Bookkeeping abroad | US, UK, Singapore, UAE, Australia bookkeeping hooks | US, UK, Singapore, UAE, Australia | 28 to 60 | English | Behaviour "Small business owners" [VERIFY] |
| M-H Site retargeting | Section 6 | Any | Any | Any | Custom audiences from the Pixel by URL group (section 6 windows); exclusion: contact event in 30 days |

### 8.2 LinkedIn

| Set | Use for | Location | Job titles | Seniority | Company size | Industries or skills |
|---|---|---|---|---|---|---|
| L-A Virtual CFO, India | Virtual CFO, investor reporting | India-wide (high-value) with Chennai, Bengaluru, Hyderabad, Mumbai, Pune and Delhi NCR | Founder, Co-Founder, CEO, Managing Director, Director | Owner, Partner, CXO | 11 to 50, 51 to 200 | Software development, IT services, E-commerce, Manufacturing, Hospitals and health care |
| L-B India subsidiary, abroad | Foreign subsidiary compliance, G10 support, transfer pricing for groups | US, UK, Singapore, UAE | CFO, VP Finance, Finance Director, Financial Controller, Head of Finance, International Controller, Head of Tax | Director, VP, CXO | 51 to 200, 201 to 500, 501 to 1,000 | Software development, IT services, Financial services, Manufacturing |
| L-C Tax audit, Tamil Nadu | Tax audit | Chennai and Tamil Nadu | Finance Manager, Accounts Manager, Chief Accountant, Owner, Managing Partner | Manager, Owner, Partner | 11 to 50, 51 to 200, 201 to 500 | Manufacturing, Wholesale, Construction, Hospitals and health care, Professional services |
| L-D Transfer pricing, India | Transfer pricing | India-wide | CFO, Financial Controller, Head of Tax, Tax Manager, Finance Director | Manager, Director, CXO | 51 to 200 and above | Skill "Transfer Pricing"; IT services, Software development, Pharmaceutical manufacturing, Engineering services |
| L-E Funded startups, India | Investor reporting | India-wide | Founder, CEO, CFO, Head of Finance | Owner, CXO, Director | 11 to 50, 51 to 200 | Software development, IT services, E-commerce; member interest "Venture capital" [VERIFY facet] |
| L-F Small businesses abroad | Outsourced bookkeeping | US, UK, Singapore, UAE, Australia | Owner, Founder, CEO, Office Manager, Controller | Owner, Manager | 2 to 10, 11 to 50 | Professional services, Retail, E-commerce, Hospitals and health care |
| L-G US CPA firms | CPA-firm partnerships | United States | Managing Partner, Partner, Tax Partner, Tax Manager, Director of Tax, Practice Owner | Owner, Partner, Director, Manager | 2 to 10, 11 to 50, 51 to 200 | Industry "Accounting" |
| L-H UK accountancy practices | UK practice ads, bookkeeping support | United Kingdom | Practice Owner, Director, Partner, Practice Manager | Owner, Partner, Director | 2 to 10, 11 to 50 | Industry "Accounting" |

Retargeting on LinkedIn uses Insight Tag website audiences only (section 6).

---

## 9. Conversion tracking (built on the existing click events)

> **HELD until O-ADS: CA Rushil confirms from ICAI's own Code of Ethics text which format is permitted.**

### 9.1 What already exists

`src/lib/track.ts` sends each funnel click to GA4 (when `NEXT_PUBLIC_GA_ID` is set) and to `/api/track` by beacon:

| track.ts action | GA4 event | Use in ads |
|---|---|---|
| whatsapp | `whatsapp_click` (or `calculator_lead_click` from a calculator) | **Primary conversion** |
| call | `call_click` | **Primary conversion** |
| book | `consultation_booking_click` | **Primary conversion** |
| enquiry_open | `enquiry_open` (WhatsApp enquiry box opened) | Secondary (observation only) |
| email | `email_click` | Secondary |
| form_start, form_submit | (form retired; `/api/leads` returns 410) | Do not import |

Each GA4 event already carries `page_path`, `service_cluster` and `buyer_country_or_city`, so conversions can be read by service and market without new code.

### 9.2 Steps after O-ADS (no code change needed)

1. Confirm `NEXT_PUBLIC_GA_ID` is set in Vercel production, and that the four events above are marked as key events in GA4.
2. Link GA4 to Google Ads; import `whatsapp_click`, `call_click`, `consultation_booking_click` and `calculator_lead_click` as primary conversions, `enquiry_open` as secondary. Count: one per click. Attribution: data-driven (Google's default).
3. Turn on call reporting for the call asset [VERIFY: Google forwarding number availability for Indian numbers; without it, calls from ads are counted as clicks on the call asset only].
4. Tag every final URL with the UTM template in section 1, so GA4 separates paid from organic. Note that `withBookingUtm()` in `src/lib/site.ts` re-tags the Calendly link as `utm_source=website`; the paid source is read from the GA4 session, not from Calendly.
5. Owner's tracker (private): set **source** to "Google Ads G07", "Meta M06", "LinkedIn" and so on, from the reference code in the WhatsApp message or the answer to "how did you find us?". This is the only place an enquiry becomes a confirmed client, so the monthly review compares tracker clients per campaign, not GA4 clicks.

### 9.3 Code changes, each "NEW: owner approval" (not made)

| Change | Where | What it gives |
|---|---|---|
| Append "(ref: Gxx)" to the WhatsApp prefilled message when the landing URL carries `utm_source=google` and a campaign code | `enquiryMessage()` in `src/components/WhatsAppEnquiry.tsx` | Paid chats arrive already labelled; the tracker source is exact |
| Add `utm_source` and `utm_campaign` to the `/api/track` beacon payload | `track()` in `src/lib/track.ts` and the Supabase table | The `/admin` view shows paid against organic contact clicks |
| Meta Pixel with a `Contact` event fired inside `track()` for whatsapp, call and book | `src/app/layout.tsx`, `src/lib/track.ts` | Meta optimises on contact clicks; needed for section 6 |
| LinkedIn Insight Tag with one conversion per action | same files | LinkedIn conversion reporting and retargeting |
| Privacy policy and consent text for the new tags | privacy page | Required before any tag loads [VERIFY DPDP Act requirements] |

Click-to-WhatsApp ads (section 7) need none of these: Meta reports "messaging conversations started" itself.

---

## 10. Launch checklist after O-ADS, and the baseline

| Step | Who |
|---|---|
| CA Rushil's written confirmation of which formats ICAI's own text permits, filed with the firm's records | Owner |
| Delete any section of this file whose format is not permitted | Agent, after the owner's note |
| Owner sets the monthly budget and the max CPC caps | Owner |
| CA Rushil reads every ad and landing page that will run | Owner |
| GA4 and Google Ads steps in 9.2 | Owner (accounts are not signed in for the agent) |
| Decide on the 9.3 code changes | Owner |
| Load G07, G06 and G13 first (the 0-impression NRI page, the highest-converting NRI pages, and the most urgent local intent), then the rest over two weeks | Owner or agency |
| First review after 4 weeks, then monthly | Agent, from exports the owner saves |

**Baseline (no targets set; rule 12).** Paid channels have no history, so there is no paid baseline. Every result is compared with today's organic figures:

| Metric | Today | Source |
|---|---|---|
| Enquiries a day (all sources) | 0.30 | Tracker, 6 Oct to 24 Nov |
| Organic clicks that become an enquiry | 1.6% | Tracker against GSC |
| Enquiries with a source recorded | 7 of 15 | Tracker |
| Foreign-company enquiries a week | 0 | Tracker |
| Organic clicks a day | 11 to 14 | GSC |
| Paid contact conversions | Not running | |

---

## 11. [VERIFY] list

Every [VERIFY] in this file, to settle before loading:
1. The tax audit due date for tax year 2026-27 under the Income-tax Act, 2025 (G05 season).
2. The Form 48 report due date for tax year 2026-27 (G14 season).
3. Consent requirements for tracking tags under the Digital Personal Data Protection Act, 2023 and its rules (sections 6 and 9.3).
4. Whether Meta's special ad category for financial products and services covers accounting and tax ads in India, the US and the UK (section 8).
5. Meta detailed targeting options: "Small business owners", "Facebook page admins", "Expats (India)", "Lived in India" (section 8.1).
6. LinkedIn member interest facet "Venture capital" (section 8.2).
7. Google forwarding numbers and call reporting for Indian numbers (section 9.2).
8. Meta and Google personalised-advertising policy on retargeting visitors of notice pages (R03 in section 6).
