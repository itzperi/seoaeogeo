# 01. Segments, ideal customer profiles and offer architecture (2 Dec 2026)

For C S Rushil & Co., Chartered Accountants (one office: Anna Nagar, Chennai; led by CA Rushil C S). Part of the all-services growth system in `seo/growth-system-2026-12/`. Follows `_RULES-FOR-AGENTS.md`.

**This file is in a public repository.** It carries search counts and positions only. Fees, client names and deal values stay in the owner's private tracker and proposals.

**Reads:** `seo/CONTEXT-PROMPT.md`, `seo/progress/2026-11-30-daily-enquiries-plan.md`, `seo/COMPANY-REGISTRATION-LEADS-STRATEGY-2026-12.md`, `seo/company-registration/08-ENQUIRY-SCORING.md`, `seo/ALL-COUNTRIES-COMPETITOR-PLAN-2026-11-21.md`, `seo/OWNER-DECISIONS-2026-11-21.md`, `seo/BOOKKEEPING-AEO-GEO-STRATEGY-2026-11.md`, `seo/gsc/3mo-2026-11-30/` (Queries, Pages, Countries) and `seo/gsc/28d-2026-11-30/`, `src/lib/services.ts`, `src/lib/bookkeeping-markets.ts`, `src/app/*`, `src/content/blog/income-tax-act-2025-section-mapping.tsx`.

**GSC numbers below** are from the 3-month export (27 Sep to 27 Nov 2026) unless marked "28d". Format: impressions, average position.

## Adaptations made in this file

| Brief asked for | What this file does instead | Rule |
|---|---|---|
| "Premium ITR" package | Named **ITR with Review**. "Premium" is a banned word | 5 |
| Prices for packages | Named scopes with inclusions only. Fee fields exist only in the private proposal templates in `02-WHATSAPP-CRM-SALES.md` | 4 |
| "High-ticket" segments | Called "high retainer potential" or "high fit"; tiering lives in the private tracker, never in public copy | 5 |
| Testimonials or results as proof per segment | Proof is depth: cited law, worked examples labelled "Illustration", named CA author | 3 |
| Positioning lines by market | Rewritten with no banned words. The brief's own wording was not in the files I was given, so the five markets are taken as: Chennai and Tamil Nadu; NRIs worldwide; United States; UK and Europe; Gulf, Singapore, Australia and Canada | 5 |
| Services in other countries | The firm prepares; the local CPA, agent or tax adviser files. Stated per package | 10 |
| Country pages for Canada, Germany, Netherlands, Switzerland, Saudi Arabia, Qatar, Oman, Kuwait, Bahrain | No new pages proposed in this file. Each is served by an existing hub until it passes the 300 impressions per 28 days rule and the owner approves | 7 |

---

## 1. Market segmentation

Retainer potential: **High** = monthly or quarterly work all year; **Medium** = annual recurring work; **Low** = one-off, may repeat. "Page" is the existing URL that serves the segment today.

### Engine 1: India (income tax, business tax, audit, GST, ROC, virtual CFO)

| # | Segment | Geography | Need | Typical trigger | Retainer potential | Existing page | GSC evidence |
|---|---|---|---|---|---|---|---|
| 1 | Salaried individuals with more than salary (capital gains, rent, foreign shares) | Chennai, then India online | Accurate return, regime choice, AIS reconciliation | Return season; a mismatch in the AIS | Medium (annual) | `/income-tax-return-filing-chennai` | Page 98, 26.2; "income tax filing in chennai" 9, 44.3 |
| 2 | HNIs, property sellers, landowners in a joint development agreement | Chennai and Tamil Nadu | Capital gains computation, reinvestment planning, advance tax | Sale agreement signed; JDA signed | Medium, plus one-off advisory | `/income-tax-consultant-for-hni-chennai`, `/blog/capital-gains-tax-property-sale`, `/blog/joint-development-agreement-tax-chennai` | Capital gains guide 507, 4.4 (10 clicks); JDA guide 321, 4.56 (12 clicks) |
| 3 | Individuals and businesses with an income-tax notice | Chennai, India | Reply, representation, appeal | Notice on the portal with a response date | Low to Medium (often leads to annual filing) | `/income-tax-notice-reply-chennai`, `/income-tax-assessment-appeals-chennai` | 74, 12.9; 86, 7.0; "income tax notice reply" 5, 32 |
| 4 | Professionals and proprietors (doctors, consultants, freelancers) | Chennai | Business return, GST, tax audit when applicable | Turnover crosses a threshold; first GST notice | High (GST monthly or quarterly plus annual) | `/tax-audit-chennai`, `/gst-return-filing-for-freelancers`, `/gst-return-filing-for-clinics` | Freelancer GST guide 605, 7.13; tax audit page 62, 11.65; clinics page 39, 4.69 |
| 5 | Traders, manufacturers and MSMEs | Chennai and Tamil Nadu | GST returns, TDS, tax audit, books | New GSTIN; bank asks for audited accounts | High | `/gst-return-filing-chennai`, `/tds-return-filing-chennai`, `/gst-return-filing-for-manufacturers` | 129, 8.45; 154, 8.4; "gst return filing in chennai" 41, 11.8 |
| 6 | Businesses facing GST notices and appeals | Chennai and Tamil Nadu cities | Show-cause reply, appeal, GSTAT | Notice under section 73 or 74A; e-way bill detention | Low to Medium (often leads to returns retainer) | `/gst-litigation-chennai`, `/gst-notice-reply-chennai`, 6 city GST litigation pages | 435, 7.55; 297, 6.33; section 74A guide 669, 4.59 (20 clicks) |
| 7 | E-commerce and marketplace sellers | Chennai, India | GST returns, TCS reconciliation | Marketplace onboarding; TCS mismatch | High | `/gst-return-filing-for-ecommerce-sellers`, `/gst-return-filing-for-amazon-sellers` | 202, 6.36; 61, 6.05 |
| 8 | Private limited companies and LLPs needing ROC and audit | Chennai and Tamil Nadu | Annual filings, statutory audit, board compliance | First year end after incorporation; ROC notice | High (annual, with quarterly touchpoints) | `/roc-compliances`, `/annual-compliance-package`, `/statutory-audit-chennai`, `/audit-and-assurance` | 132, 15.1; 56, 8.8 (5 clicks); 189, 8.68; "roc compliance" 20, 34.2 |
| 9 | Startups and owner-run SMEs needing a part-time CFO | Chennai, then India | MIS, cash forecast, investor reporting, bank work | Fundraise; bank facility; founder losing track of cash | High | `/virtual-cfo-services` | 2,979, 50.9; "virtual cfo services in chennai" 377, 30.6; "shared cfo services" 343, 57.1; "part time cfo firm" 236, 45.7 |
| 10 | Companies with international related-party transactions | India | Transfer pricing documentation and accountant's report (Form 48, formerly 3CEB) | Foreign parent or subsidiary; year end | Medium (annual) | `/transfer-pricing-audit`, `/blog/form-3ceb-due-date-applicability` | Form 3CEB guide 2,666, 8.2; TP page 347, 18.6 |

### Company registration

| # | Segment | Geography | Need | Typical trigger | Retainer potential | Existing page | GSC evidence |
|---|---|---|---|---|---|---|---|
| 11 | First-time founders and professionals forming a Pvt Ltd, LLP or OPC | Chennai | Structure advice, incorporation, GST, bank account | Client or investor asks for a company; contract needs a GSTIN | High once ROC and GST follow | `/company-registration-chennai`, `/private-limited-company-incorporation-chennai`, `/llp-registration-chennai`, `/opc-registration-chennai` | 478, 38.8; 345, 27.5; 152, 19.7; "company registration in chennai" 66, 47.0 |
| 12 | Partnership firms and proprietors formalising or upgrading | Tamil Nadu | Firm registration, later conversion to LLP or Pvt Ltd | Bank loan, tender, new partner | Medium to High | `/partnership-firm-registration-chennai`, `/proprietorship-registration-chennai`, 16 `/company-registration-<city>` pages | 1,729, 6.2 (23 clicks); "tamil nadu firm registration online" 87, 8.3; city pages: 15 of 16 with no impressions |
| 13 | Foreign nationals and foreign companies incorporating in India | Abroad | Entity choice, FDI route, FC-GPR, post-incorporation calendar | Board decision to hire or sell in India | High | `/company-registration-india-for-foreigners`, four `/india-subsidiary-for-*` pages | 494, 56.1; "foreign company registration in india" 47, 77.0; "company formation services india" 54, 64.5 |

### Engine 2: NRI tax

| # | Segment | Geography | Need | Typical trigger | Retainer potential | Existing page | GSC evidence |
|---|---|---|---|---|---|---|---|
| 14 | NRIs with Indian rent, NRO interest or dividends | UK, US, Singapore, Australia, Canada | Indian return, refund of excess TDS, credit evidence for the home adviser | Bank TDS at a flat rate; home adviser asks for Indian figures | Medium (annual) | `/nri-tax-services`, `/nri-tax-services-uk`, `/nri-tax-services-usa`, `/nri-tax-services-singapore` | UK page 705, 7.26 (15 clicks); USA page 424, 45.7 (10 clicks); hub 186, 24.8; Singapore 209, 8.1 |
| 15 | NRIs in the Gulf | UAE, Saudi Arabia, Qatar, Oman, Kuwait, Bahrain | Indian return, treaty position, residence certificate | Property sale; bank KYC; first year abroad | Medium | `/nri-tax-services-gulf`, `/nri-tax-services-uae` | Gulf 437, 8.9; UAE 306, 12.7; "tax for nri in bahrain" 32, 11.2; qatar 17, 17.3; saudi arabia 14, 19.9; kuwait 11, 22.6; oman 10, 23.6 |
| 16 | NRIs selling Indian property | All countries | TDS on sale, lower-deduction certificate, capital gains, repatriation | Buyer found; sale agreement | Low per deal, high value per deal, repeat via family | `/nri-property-sale-tds-chennai`, `/tools/nri-property-sale-tds-calculator` | Property page: 0 impressions in 3 months (indexing problem); 2 of the tracker's recent deals were NRI or Singapore property sales |
| 17 | NRIs repatriating money | All countries | Forms 145 and 146 (formerly 15CA and 15CB), RBI limit planning | Sale proceeds or savings to move abroad | Low, repeat | `/form-15ca-15cb-chennai` | 59, 14.2; tracker has a money-remittance deal |
| 18 | NRIs with foreign equity or RSUs, and treaty claims | US, UK, Singapore | Credit for foreign tax, treaty rate claims, Form 41 (formerly 10F) | RSU vesting; dividend withholding | Medium | `/blog/foreign-rsu-tax-schedule-fa-chennai`, `/nri-tax-services` | RSU guide 62, 5.95 |
| 19 | Returning NRIs | All countries, returning to Chennai | Residence status, RNOR window, account redesignation, foreign assets reporting | Move-back date fixed | Medium (2 to 3 transition years) | `/blog/rnor-status-returning-nri`, `/tools/nri-residential-status-calculator` | Calculator 177, 30.2; "nri status calculator" 27, 50.0; "rnor status calculator" 7, 27.1 |
| 20 | NRI and OCI founders starting a business in India | All countries | Company or LLP with NRI shareholding, FEMA route, banking | Family business; return plan | High | `/company-registration-india-for-foreigners`, `/fema-rbi-compliance` | FEMA page 329, 18.9 (6 clicks) |

### Engine 3: United States (bookkeeping, CPA support, virtual CFO, India entry)

| # | Segment | Geography | Need | Typical trigger | Retainer potential | Existing page | GSC evidence |
|---|---|---|---|---|---|---|---|
| 21 | US small businesses on QuickBooks or Xero | US | Monthly close, 1099 tracking, sales tax data, year-end package for the CPA | CPA asks for clean books; catch-up before filing | High | `/outsourced-bookkeeping-usa`, `/outsourced-bookkeeping-services` | Bookkeeping country pages: no impressions yet; "quickbooks bookkeeping services near me" 9, 23.7 |
| 22 | US CPA and EA firms | US | Preparation support for 1040, 1065, 1120-S; workpapers; bookkeeping clean-up | Busy season capacity | High (seasonal plus monthly) | `/outsourced-accounting-for-cpa-firms` | 59, 20.9; "outsource tax preparation services" 25, 66.0; "cpa outsourcing" 5, 46.4 |
| 23 | US companies opening in India | US | Subsidiary or EOR choice, incorporation, FDI reporting, payroll, transfer pricing, CFO | Hiring in India; customer in India | High | `/india-subsidiary-for-us-companies`, `/eor-vs-subsidiary-india`, `/india-subsidiary-compliance-cfo` | 109, 7.4; 52, 9.35; 78, 41.8; "cfo services for foreign companies in india" 45, 68.4 |
| 24 | US individuals wanting a US return filed | US | US individual return | Return season | Not served (owner decision O-US is open) | None; US pages say the firm supports US CPA firms only | "us tax filing services in india" 29, 75.3; "us tax filing in india" 21, 75.2 |

### Engine 4: other countries

| # | Segment | Geography | Need | Typical trigger | Retainer potential | Existing page | GSC evidence |
|---|---|---|---|---|---|---|---|
| 25 | UK accounting practices | UK | Bookkeeping, VAT figures, year-end preparation for the practice to review | Capacity; MTD workload | High | `/outsourced-accounting-for-uk-accountants`, `/outsourced-bookkeeping-uk` | 21, 7.0; UK country 862, 9.6 (20 clicks) |
| 26 | UK parent companies with or planning an Indian subsidiary | UK | Incorporation, FC-GPR, TP, statutory audit coordination, CFO | Indian hiring or contract | High | `/india-subsidiary-for-uk-companies` | 337, 12.4 (7 clicks); "uk company india subsidiary benefits" 105, 25.8; "indian subsidiary of uk company" 7, 10.4 |
| 27 | UAE businesses (bookkeeping, Corporate Tax readiness) and UAE parents entering India | UAE | Books on IFRS, VAT figures; or India entry | Corporate Tax registration; India expansion | High | `/outsourced-bookkeeping-uae`, `/india-subsidiary-for-uae-companies` | UAE subsidiary 166, 5.14; UAE country 443, 9.3 |
| 28 | Singapore companies and Indian founders with Singapore holding companies | Singapore | Bookkeeping for the tax agent; India subsidiary or reverse flip questions | India operations; ODI or FDI filings | High | `/outsourced-bookkeeping-singapore`, `/india-subsidiary-for-singapore-companies` | 261, 14.85; "indian having holding company in singapore" 21, 21.0; "indian companies incorporated in singapore" 22, 21.4 |
| 29 | Australian small businesses | Australia | Bookkeeping for the registered BAS or tax agent | EOFY; bookkeeper leaves | Medium to High | `/outsourced-bookkeeping-australia` | Australia country 108, 15.1 (6 clicks, 5.56% CTR); "company registration in india from australia" 6, 59 |
| 30 | Canada (NRIs and small businesses) | Canada | NRI Indian return; bookkeeping for the local accountant | Rent or sale in India | Medium | `/nri-tax-services` (no Canada page; O-CA open) | Canada 117, 9.4 (1 click); 28d 49, 6.0 |
| 31 | Germany, Netherlands, Switzerland (Indian professionals and companies entering India) | Europe | NRI Indian return; India entry; TP | Posting abroad; India subsidiary | Medium (NRI) to High (entry) | `/nri-tax-services`, `/company-registration-india-for-foreigners`, `/blog/form-3ceb-due-date-applicability` | Germany 61, 9.25; Netherlands 37, 6.6 (3 clicks); Switzerland 18, 4.7 |
| 32 | Saudi Arabia, Qatar, Oman, Kuwait, Bahrain businesses entering India | Gulf | India entry, FDI reporting | India branch or JV plan | High but rare | `/company-registration-india-for-foreigners`, `/india-subsidiary-for-uae-companies` (closest model) | Saudi Arabia 83, 6.7; "nri investment from saudi arabia" 5, 18 |

**Where the money is today (tracker, counts only):** 15 enquiries in 50 days, 9 won. Since 10 Nov at least 4 of 6 were NRI or overseas individuals (TAN, Singapore property sale, remittance, NRI property sale). No foreign company yet. So segments 14 to 17 pay first; segments 9, 13, 21 to 28 are the slower, larger retainers.

---

## 2. Ideal customer profiles (18)

Search lines in quotes are real queries from GSC with impressions and position. AI-assistant questions are written from the AI prompt panel in `seo/COMPANY-REGISTRATION-LEADS-STRATEGY-2026-12.md` and real deal types; replace them with the two ChatGPT clients' actual questions once the owner records them.

### ICP 1. Salaried professional with capital gains (Engine 1)
- **Who, where:** IT or finance employee in Chennai (OMR, Anna Nagar, Velachery), salary plus mutual fund or share sales, sometimes foreign RSUs.
- **Trigger:** AIS shows sales they did not report last year; a refund is held; employer changes.
- **Pain:** Fear of a notice; unsure which regime suits; DIY software does not handle RSUs or foreign assets.
- **Searches or asks AI:** "income tax filing in chennai" (9, 44.3); "Which CA in Chennai can file my return with capital gains and RSUs?"
- **Objections:** "Software does it for less." "My employer's Form 16 is enough."
- **Pays for depth when:** A CA reviews the AIS line by line, shows the regime comparison in writing and handles foreign assets reporting.
- **Retainer path:** ITR with Review every year, Capital-Gains Advisory when a large sale comes up, Notice Defence if needed.

### ICP 2. Chennai landowner or property seller (Engine 1)
- **Who, where:** Family selling an inherited house or entering a joint development agreement in Chennai.
- **Trigger:** Sale agreement or JDA signed.
- **Pain:** Large capital gain; does not know whether reinvestment under section 82 or bonds under section 85 fits; advance tax interest.
- **Searches:** "capital gains tax on sale of property" (6, 11.0); capital gains guide 507 impressions at 4.4; JDA guide 321 at 4.56.
- **Objections:** "The buyer's lawyer will sort the tax."
- **Pays for depth when:** The computation is shown with options side by side before the deal closes, and advance tax dates are planned.
- **Retainer path:** Capital-Gains Advisory, then ITR with Review, then annual HNI filing.

### ICP 3. Taxpayer with a scrutiny or reassessment notice (Engine 1)
- **Who, where:** Individual or small business anywhere in Tamil Nadu.
- **Trigger:** Notice under section 270(8) (formerly 143(2)) or show-cause under section 281 (formerly 148A) with a response date.
- **Pain:** Deadline pressure; previous preparer unreachable.
- **Searches:** "income tax notice reply" (5, 32); notice page 74 at 12.9; "why income tax notices issued".
- **Objections:** "Can I reply myself on the portal?"
- **Pays for depth when:** A CA reads the notice, reconciles the AIS, drafts a reply that cites the law and represents them.
- **Retainer path:** Notice Defence, then ITR with Review or Business Tax every year.

### ICP 4. Doctor or consultant running a practice (Engine 1)
- **Who, where:** Clinic owner or consultant in Anna Nagar, Kilpauk, Adyar, Nungambakkam.
- **Trigger:** Receipts cross the tax audit or GST threshold; a hospital starts deducting TDS.
- **Pain:** No time for books; GST on professional services is confusing.
- **Searches:** "gst on professional services" (7, 20.3); freelancer GST guide 605 at 7.1.
- **Objections:** "My current accountant does it every March."
- **Pays for depth when:** Year-round books, GST and advance tax so March is not a scramble.
- **Retainer path:** Business Tax plus GST returns monthly or quarterly, Tax Audit when applicable (by a different CA if the firm keeps the books; see independence note in section 3).

### ICP 5. Tamil Nadu manufacturer or exporter (Engine 1)
- **Who, where:** Textile, knitwear or engineering unit in Tiruppur, Coimbatore, Hosur, Chennai.
- **Trigger:** Export refund rejected; GST notice; bank asks for audited accounts.
- **Pain:** Refund cash stuck; notices under section 73 or 74A.
- **Searches:** "gst appeal in coimbatore" (9, 18.0); Tiruppur refund guide 76 at 5.4; GST litigation Chennai 435 at 7.6.
- **Objections:** Distance from Chennai.
- **Pays for depth when:** A CA handles the notice and fixes the return process that caused it.
- **Retainer path:** GST notice reply, then GST returns retainer, TDS Compliance, Tax Audit.

### ICP 6. Founder of a Chennai private limited company, year one (Engine 1 and registration)
- **Who, where:** Two or three founders, IT services or D2C, Chennai.
- **Trigger:** First financial year end; first AGM; investor asks for MIS.
- **Pain:** Did not know about the auditor appointment, AOC-4, MGT-7 or DIR-3 KYC.
- **Searches:** "roc compliance" (20, 34.2); annual compliance package 56 at 8.8 (5 clicks).
- **Objections:** "Can't the company secretary do this?"
- **Pays for depth when:** One calendar covers ROC, GST, TDS and income tax with a named person responsible.
- **Retainer path:** Annual compliance (ROC, GST, TDS), Bookkeeping, then Virtual CFO Lite.

### ICP 7. Startup founder preparing for a raise (Engine 1)
- **Who, where:** Seed-stage startup in Chennai or anywhere in India.
- **Trigger:** Term sheet; investor diligence list; runway under a year.
- **Pain:** Books not investor-ready; no cash forecast; ESOP and share capital unclear.
- **Searches:** "virtual cfo services in chennai" (377, 30.6); "part time cfo firm" (236, 45.7); "cfo service for startup" (39, 49.9).
- **Objections:** "We will hire a CFO after the round."
- **Pays for depth when:** A 13-week cash forecast, monthly MIS and a diligence-ready data room are delivered in the first 90 days (the roadmap already on `/virtual-cfo-services`).
- **Retainer path:** Virtual CFO Growth, Catch-Up Books first if needed, then Enterprise after the round.

### ICP 8. Owner of a growing SME without a finance head (Engine 1)
- **Who, where:** Trading or services business in Chennai, family-run.
- **Trigger:** Bank renewal needs CMA data; margins falling; second branch.
- **Pain:** Profit on paper, cash short.
- **Searches:** "shared cfo services" (343, 57.1); "virtual cfo services for small businesses" (59, 73.6); "hire a part time cfo" (179, 53.1).
- **Objections:** "My auditor already gives me numbers once a year."
- **Pays for depth when:** Monthly numbers arrive by an agreed date and are explained in a call.
- **Retainer path:** Virtual CFO Lite, then Growth.

### ICP 9. Tamil Nadu partnership firm ready to become an LLP or company (Registration)
- **Who, where:** Two to five partners, trading or contracting, anywhere in Tamil Nadu.
- **Trigger:** Bank loan, tender eligibility, new investor or partner.
- **Pain:** Unlimited liability; partnership deed outdated.
- **Searches:** "tamil nadu firm registration online" (87, 8.3); "registrar of firms" (57, 5.8); "form c for partnership firm tamil nadu" (39, 7.7).
- **Objections:** Cost and paperwork of conversion.
- **Pays for depth when:** The conversion route, tax position and post-conversion filings are laid out before they commit.
- **Retainer path:** Registration or conversion, then ROC, GST and Business Tax.

### ICP 10. NRI in the UK with Chennai rent (Engine 2)
- **Who, where:** Indian professional in London or the South East, flat in Chennai let out.
- **Trigger:** Tenant deducts TDS; UK accountant asks for Indian tax paid.
- **Pain:** Excess TDS; two returns telling different stories.
- **Searches:** UK NRI page 705 at 7.3 (15 clicks); "nri tax consultant london" (13, 22.2).
- **Objections:** "Can my UK accountant do the Indian side?"
- **Pays for depth when:** The Indian return comes with a tax-paid pack the UK adviser can use under the India-UK DTAA.
- **Retainer path:** NRI ITR Essential every year, NRI DTAA when credits are involved, NRI Property Sale later.

### ICP 11. Gulf NRI with Indian investments (Engine 2)
- **Who, where:** Engineer or manager in Dubai, Riyadh, Doha, Muscat, Kuwait City or Manama with NRO deposits and a Chennai flat.
- **Trigger:** NRO TDS at a flat rate; property sale; first return after moving.
- **Pain:** No tax at home, so does not know what India taxes; treaty position differs by country (Bahrain has only a tax information exchange agreement, verified 21 Nov).
- **Searches:** "tax for nri in bahrain" (32, 11.2), "tax for nri in qatar" (17, 17.3), "tax for nri in saudi arabia" (14, 19.9), "income tax for nri in dubai" (7, 48.9).
- **Objections:** Time zone; trust in an online firm.
- **Pays for depth when:** A CA explains residence, the treaty position for their country and the residence certificate issuer in one call.
- **Retainer path:** NRI ITR Essential, NRI Investment Income, NRI Property Sale and Repatriation.

### ICP 12. NRI selling a Chennai property (Engine 2)
- **Who, where:** NRI anywhere (Singapore, US, UK, Gulf) selling an inherited or self-bought flat.
- **Trigger:** Buyer found; buyer's bank insists on TDS under section 393(2) (formerly 195).
- **Pain:** TDS on the full sale value unless a lower-deduction certificate is obtained; money stuck in NRO.
- **Searches or asks AI:** "How do I reduce TDS when I sell property in India as an NRI?"; property page is unindexed (0 impressions), so most of these enquiries arrive through the capital gains guide and AI answers.
- **Objections:** "The buyer's agent will handle it."
- **Pays for depth when:** One firm does the certificate, the computation, the return and the repatriation in sequence.
- **Retainer path:** NRI Property Sale, then NRI Repatriation, then NRI ITR Essential for the sale year and after.

### ICP 13. Returning NRI (Engine 2)
- **Who, where:** Family moving back to Chennai from the US, UK or Singapore.
- **Trigger:** Move date fixed; employer relocation.
- **Pain:** Foreign salary, 401(k) or pension, RSUs and foreign bank accounts in the transition years.
- **Searches:** "nri status calculator" (27, 50.0); "rnor status calculator" (7, 27.1); RNOR guide 5 at 2.8.
- **Objections:** "We'll sort it out after we land."
- **Pays for depth when:** A year-by-year residence map and an RNOR plan are done before the move.
- **Retainer path:** Returning NRI (RNOR) for two to three years, then ITR with Review as a resident.

### ICP 14. US small-business owner with messy books (Engine 3)
- **Who, where:** E-commerce or services owner in the US, QuickBooks Online or Xero.
- **Trigger:** CPA refuses to file until books are reconciled; 12 months behind.
- **Pain:** Uncategorised transactions; 1099 list missing; sales tax unclear.
- **Searches or asks AI:** "Can someone in India catch up 12 months of QuickBooks before my CPA files?" (from the bookkeeping question map); "quickbooks bookkeeping services near me" (9, 23.7).
- **Objections:** Data security; time zone; "will you file my taxes?" (No: the CPA or EA does.)
- **Pays for depth when:** Work is done inside their own QuickBooks file under named logins they can remove, and the year-end package matches what the CPA asked for.
- **Retainer path:** Catch-Up Books, then Bookkeeping Lite or Growth.

### ICP 15. US CPA firm partner (Engine 3)
- **Who, where:** 2 to 20-person CPA or EA practice in the US.
- **Trigger:** Busy season capacity; staff leaving.
- **Pain:** Reviewers drowning in preparation work.
- **Searches:** "outsource tax preparation services" (25, 66.0); "tax preparation outsourcing" (8, 70.1); "cpa outsourcing" (5, 46.4).
- **Objections:** Quality, data handling, who signs.
- **Pays for depth when:** A pilot of a few returns with a firm-specific checklist, and the CPA keeps the review, signature and client contact (as the CPA page already states).
- **Retainer path:** CPA Support pilot, then a seasonal plus monthly bookkeeping retainer.

### ICP 16. US, UK, UAE or Singapore company opening in India (Engines 3 and 4)
- **Who, where:** Head of finance or founder of a foreign company hiring a first team in India.
- **Trigger:** Board approval; customer contract in India; EOR becoming expensive.
- **Pain:** Entity choice, FDI reporting deadlines, transfer pricing, payroll, statutory audit.
- **Searches:** "uk company india subsidiary benefits" (105, 25.8); "cfo services for foreign companies in india" (45, 68.4); "foreign company registration in india" (47, 77.0); "how to register a foreign company in india" (10, 51.8).
- **Objections:** "Will one firm handle incorporation through to monthly compliance?"
- **Pays for depth when:** The proposal shows the first-year calendar (FC-GPR within 30 days of allotment, per the RBI Master Direction on Foreign Investment; TP report in Form 48; annual FLA return) and a named CA.
- **Retainer path:** India Entry, then Virtual CFO Growth or Enterprise for the subsidiary, with a separate statutory auditor.

### ICP 17. UK accounting practice owner (Engine 4)
- **Who, where:** Small practice in England with MTD clients.
- **Trigger:** MTD for Income Tax workload; staff shortage.
- **Pain:** Bookkeeping and VAT preparation crowding out advisory work.
- **Searches:** UK accountants page 21 at 7.0.
- **Objections:** Data protection; who submits to HMRC.
- **Pays for depth when:** The practice keeps the HMRC agent role and the client; the firm prepares to the practice's checklist.
- **Retainer path:** Bookkeeping Growth for the practice's clients, then year-end preparation support.

### ICP 18. Australian or UAE small business needing books for its local agent (Engine 4)
- **Who, where:** Owner in Sydney, Melbourne, Dubai or Abu Dhabi on Xero, MYOB or QuickBooks.
- **Trigger:** EOFY (Australia); UAE Corporate Tax registration or first return.
- **Pain:** Bookkeeper left; books not on accrual basis.
- **Searches:** Australia country 108 impressions at 15.1 with a 5.56% CTR; UAE country 443 at 9.3.
- **Objections:** "Can you lodge my BAS?" (No: the registered BAS or tax agent does; the firm is not TPB-registered.) "Can you file my VAT or Corporate Tax?" (No: the firm is not an FTA tax agent.)
- **Pays for depth when:** The books arrive reconciled with a handover pack the local agent can file from.
- **Retainer path:** Catch-Up Books, then Bookkeeping Lite or Growth.

---

## 3. Offer architecture (named scopes, inclusions only)

**Rules for every package:**
- No fee, range, "from" amount or discount here, on the site, in ads or in posts. Fees appear only in the private proposal (`02-WHATSAPP-CRM-SALES.md`, section 5) sent to someone who asked.
- Package names are internal and may appear on the site as scope names only, with inclusions, never with a price.
- Cadence words such as "monthly" describe the work rhythm, not a turnaround promise.
- Law references use the Income-tax Act, 2025 numbers from the mapping file. Anything not in that file carries [VERIFY].

**Independence (applies across packages):** a CA who keeps a company's books or acts as its virtual CFO cannot also be its statutory auditor (Companies Act, 2013, section 144 lists accounting and book-keeping and management services among services an auditor may not provide; check the clause text on indiacode.nic.in before quoting it on the site [VERIFY]). The bookkeeping strategy already answers "Can you keep books and audit? No: independence." For tax audit of a non-company client whose books the firm keeps, apply the ICAI guidance on the accountant acting as tax auditor before accepting [VERIFY]. In practice: a client takes either the bookkeeping or CFO path, or the audit path, from this firm, and the other goes to an independent CA.

### Engine 1: India

#### 3.1 ITR with Review
| Field | Detail |
|---|---|
| Who it suits | Salaried individuals and pensioners with other income: capital gains, rent, interest, foreign shares; anyone who has had a mismatch before |
| Inclusions | Document checklist; AIS and tax credit statement reconciliation; old versus new regime comparison in writing; computation of income; return preparation and e-filing after the client approves; e-verification guidance; foreign assets schedule where the client is resident and ordinarily resident |
| Deliverables and cadence | Once a year: written computation, regime note, filed return and acknowledgement; one pre-filing review call with the CA |
| Stays with the client | Source documents; final approval before filing; e-verification; paying the tax |
| Retainer it leads to | Annual ITR with Review; Capital-Gains Advisory; advance tax reminders and computations during the year |

#### 3.2 Business Tax
| Field | Detail |
|---|---|
| Who it suits | Proprietors, professionals, partnership firms, LLPs and companies |
| Inclusions | Review of books or accounts; computation of business income; presumptive scheme check where it applies (section under the 2025 Act [VERIFY]); advance tax computations; return preparation and filing; for companies, a review of the concessional rate option under section 200 (formerly 115BAA) |
| Deliverables and cadence | Advance tax computations at each instalment; annual computation and filed return |
| Stays with the client | Books and supporting documents; payments; approvals |
| Retainer it leads to | GST returns, TDS Compliance, Bookkeeping, Virtual CFO Lite; Tax Audit from an independent CA where the firm keeps the books |

#### 3.3 Capital-Gains Advisory
| Field | Detail |
|---|---|
| Who it suits | Property sellers, JDA landowners, investors with large share or fund sales |
| Inclusions | Facts and documents review; holding period and cost computation; options note on reinvestment in a residential house (section 82, formerly 54), specified bonds (section 85, formerly 54EC) and other long-term assets (section 86, formerly 54F), with the conditions checked against the new text; advance tax plan and interest exposure under sections 423 to 425 (formerly 234A to 234C); JDA timing where relevant |
| Deliverables and cadence | Written computation with options side by side ("Illustration" numbers in any public version); one advisory call; a follow-up when the reinvestment is made |
| Stays with the client | The decision to buy, sell or invest; legal documents with their lawyer; bank and bond transactions |
| Retainer it leads to | ITR with Review for the sale year and the reinvestment years |

#### 3.4 Income-tax Notice Defence
| Field | Detail |
|---|---|
| Who it suits | Anyone with a notice: scrutiny under section 270(8) (formerly 143(2)), reassessment show-cause under section 281 (formerly 148A), mismatch or defective return notices, penalty proceedings under section 439 (formerly 270A) |
| Inclusions | Reading the notice and the record; AIS reconciliation; reply strategy; drafted reply with legal citations; portal submissions; representation before the officer; stay of demand application under section 411(12) (formerly 220(6)) where needed |
| Deliverables and cadence | Written assessment of the notice in the first conversation; drafted replies before each response date; status updates after each hearing |
| Stays with the client | Documents and facts; signing declarations; payment of any demand they choose to pay |
| Retainer it leads to | First appeal to the Commissioner (Appeals) under section 358(3), Form 99 (formerly 249(2), Form 35) as a separate scope; annual ITR with Review or Business Tax |

#### 3.5 TDS Compliance
| Field | Detail |
|---|---|
| Who it suits | Employers, businesses paying contractors, rent or professional fees; buyers of property from residents or non-residents |
| Inclusions | TAN application where needed; monthly deduction and payment schedule; quarterly statements in Forms 138, 140 and 144 (formerly 24Q, 26Q and 27Q); TDS certificates [VERIFY new form numbers]; property purchase TDS in Form 141 (formerly 26QB); correction statements; interest under section 398 (formerly 201(1A)) and late fee under section 427 (formerly 234E) computed if a lapse is found |
| Deliverables and cadence | Monthly payment computations; quarterly filed statements; certificates each quarter or year |
| Stays with the client | Deducting at the time of payment; paying the challans; vendor PAN collection |
| Retainer it leads to | Business Tax, GST returns, Payroll |

#### 3.6 Tax Audit
| Field | Detail |
|---|---|
| Who it suits | Businesses and professionals above the section 63 (formerly 44AB) thresholds, or under the presumptive-scheme conditions that require audit |
| Inclusions | Applicability check; audit planning; verification of books, vouchers and statutory payments; the tax audit report and statement of particulars [VERIFY new form numbers for 3CA, 3CB and 3CD]; management letter on gaps |
| Deliverables and cadence | Annual: signed report uploaded on the portal for the client's acceptance; written list of points to fix before next year |
| Stays with the client | Maintaining the books (the auditor does not keep them); management representations; accepting the report on the portal |
| Retainer it leads to | Annual Tax Audit; Business Tax; GST annual return review. Not bookkeeping for the same client (independence) |

#### 3.7 Supporting India scopes (used by the scripts in `02-WHATSAPP-CRM-SALES.md`)
| Scope | Inclusions | Stays with the client | Leads to | Existing page |
|---|---|---|---|---|
| GST Returns | GSTR-1 and GSTR-3B preparation from the client's sales and purchase data; input tax credit reconciliation with GSTR-2B; annual return review | Invoices, payments, approvals | Bookkeeping, TDS, Business Tax | `/gst-return-filing-chennai` |
| GST Notice and Appeal | Notice reading; reply under section 73 or 74A; personal hearing; appeal and GSTAT steps | Facts, documents, pre-deposit payment | GST Returns retainer | `/gst-notice-reply-chennai`, `/gst-litigation-chennai` |
| ROC Annual Compliance | Board and AGM calendar; financial statements filing (AOC-4); annual return (MGT-7 or MGT-7A); director KYC; auditor appointment filing; LLP Form 8 and Form 11 | Board decisions and signatures; DSCs | Statutory audit by an independent CA where the firm keeps books; Virtual CFO | `/roc-compliances`, `/annual-compliance-package` |
| Statutory Audit | Audit under the Companies Act; CARO reporting where applicable; communication with the previous auditor in writing before acceptance (ICAI requirement) | Books and financial statements; management representations | Annual audit; Tax Audit | `/statutory-audit-chennai` |
| Company Registration | Structure advice; name application and SPICe+ filing; PAN, TAN; GST registration if needed; post-incorporation checklist (auditor appointment, share certificates, bank account) | Documents, DSCs, identity and address proofs, capital | ROC Annual Compliance, GST Returns, Bookkeeping | `/company-registration-chennai` and family |

### Engine 2: NRI tax

#### 3.8 NRI ITR Essential
| Field | Detail |
|---|---|
| Who it suits | NRIs with Indian rent, NRO interest, dividends or small capital gains |
| Inclusions | Residence status check for the year; AIS and tax credit statement reconciliation; computation; return preparation and filing; refund tracking for excess TDS |
| Deliverables and cadence | Once a year: computation, filed return, a short summary of Indian tax paid in English for the home-country adviser |
| Stays with the client or local adviser | The home-country return (UK, US, Gulf, Singapore, Canada, Australia, Europe) stays with the local adviser; the client approves and e-verifies |
| Retainer it leads to | Annual NRI ITR Essential; NRI Investment Income; NRI DTAA |

#### 3.9 NRI Investment Income
| Field | Detail |
|---|---|
| Who it suits | NRIs with mutual funds, shares, NRO deposits, ESOPs or RSUs from an Indian employer, several rental properties |
| Inclusions | Everything in NRI ITR Essential; capital gains statements from brokers and registrars; NRO, NRE and FCNR interest treatment; dividend TDS reconciliation; advance tax where needed |
| Deliverables and cadence | Annual computation and return; mid-year check before large redemptions |
| Stays with the client or local adviser | Investment decisions; the home-country return |
| Retainer it leads to | NRI DTAA, NRI Repatriation |

#### 3.10 NRI Property Sale
| Field | Detail |
|---|---|
| Who it suits | NRIs selling Indian property |
| Inclusions | Capital gains computation before the sale; application for a lower-deduction certificate to the Assessing Officer (International Taxation) through the portal (Form 13 under the 1961 Act; new form number [VERIFY]); TDS under section 393(2) (formerly 195) explained to the buyer and their bank; reinvestment options under sections 82 and 85; return for the sale year |
| Deliverables and cadence | Pre-sale computation; certificate application and follow-up; sale-year return |
| Stays with the client | Sale deed and registration with their lawyer; the buyer deducts and deposits TDS; bank dealings |
| Retainer it leads to | NRI Repatriation; NRI ITR Essential for later years |

#### 3.11 NRI Repatriation (Forms 145 and 146)
| Field | Detail |
|---|---|
| Who it suits | NRIs moving sale proceeds or NRO balances abroad |
| Inclusions | Review of tax paid on the money being moved; the CA certificate in Form 146 (formerly 15CB); guidance on the remitter's declaration in Form 145 (formerly 15CA) under section 397(3)(d) (formerly 195(6)); planning within the RBI limit of USD 1 million a financial year from NRO balances (as stated on the site) |
| Deliverables and cadence | Per remittance: signed certificate and filed declaration acknowledgement for the bank |
| Stays with the client | Bank instructions and the remittance itself; FEMA documents the bank asks for |
| Retainer it leads to | NRI ITR Essential for the year of the remittance |

#### 3.12 NRI DTAA
| Field | Detail |
|---|---|
| Who it suits | NRIs claiming treaty rates on Indian income, or credit abroad for Indian tax |
| Inclusions | Treaty position check for the client's country (Bahrain has only a tax information exchange agreement, so no treaty claim; other countries checked on incometaxindia.gov.in DTAA pages); tax residency certificate guidance from the home authority; Form 41 (formerly 10F) on the portal; treaty-rate claims with banks and payers; tax-paid pack for the home adviser; for residents, foreign tax credit claims (Form 67 under the 1961 Act; new form number [VERIFY]) |
| Deliverables and cadence | Annual: Form 41 filed, treaty note, credit pack |
| Stays with the client or local adviser | Obtaining the residence certificate from their own tax authority; the home-country claim for credit |
| Retainer it leads to | NRI Investment Income |

#### 3.13 Returning NRI (RNOR)
| Field | Detail |
|---|---|
| Who it suits | NRIs moving back to India in the next year or two |
| Inclusions | Year-by-year residence map using the day-count rules (residence section under the 2025 Act [VERIFY]); RNOR window plan; treatment of foreign salary, pensions, retirement accounts and RSUs in the transition years; guidance on redesignating NRE and FCNR accounts with the bank; foreign assets reporting once fully resident; coordination with the foreign adviser for the final foreign return |
| Deliverables and cadence | Pre-move planning note; returns for each transition year |
| Stays with the client or local adviser | The final foreign return; bank account changes |
| Retainer it leads to | ITR with Review as a resident |

#### 3.14 NRI Business Setup
| Field | Detail |
|---|---|
| Who it suits | NRI and OCI founders starting a company or LLP in India |
| Inclusions | Structure choice (Pvt Ltd, LLP); whether investment is on a repatriation or non-repatriation basis under the FEMA non-debt instrument rules [VERIFY schedule]; incorporation; bank account guidance; FEMA reporting where it applies; post-incorporation calendar |
| Deliverables and cadence | Structure note; incorporation documents; first-year calendar |
| Stays with the client | Capital; KYC; signing; banking |
| Retainer it leads to | ROC Annual Compliance, GST Returns, Bookkeeping, Virtual CFO Lite |

### Engine 3: United States (and the same scopes for other countries)

#### 3.15 Bookkeeping Lite
| Field | Detail |
|---|---|
| Who it suits | Small businesses with steady, lower transaction volume (volume band agreed in the proposal) |
| Inclusions | Categorisation of bank, card and payment feeds in the client's QuickBooks Online or Xero; monthly reconciliation of every account; quarterly profit and loss and balance sheet; open-items list |
| Deliverables and cadence | Monthly reconciled books; quarterly reports |
| Stays with the client or local CPA | US: the CPA or EA files federal and state returns; 1099s and sales tax are filed by the client, the CPA or a filing service. UK: VAT and MTD submissions by the client or their HMRC agent. Australia: BAS lodged by a registered BAS or tax agent (the firm is not TPB-registered). UAE: VAT and Corporate Tax filed by the client or an FTA-registered tax agent (the firm is not an FTA tax agent). Singapore: GST F5 and Form C-S by the client or tax agent. Canada, Germany, Netherlands, Switzerland, Saudi Arabia, Qatar, Oman, Kuwait, Bahrain: all filings by the local accountant or agent. Germany: check the rule on keeping books outside Germany (section 146(2b) AO) with the client's Steuerberater before starting [VERIFY] |
| Retainer it leads to | Bookkeeping Growth; Virtual CFO Lite |

#### 3.16 Bookkeeping Growth
| Field | Detail |
|---|---|
| Who it suits | Businesses with higher volume, payroll, inventory or more than one entity |
| Inclusions | Everything in Lite; month-end close by an agreed date; accruals and prepayments; receivables and payables ledgers; payroll journals from the client's payroll provider; 1099 vendor tracking (US); sales tax, VAT or GST figures from the ledger; monthly management pack; year-end package for the CPA (adjusted trial balance, fixed asset roll-forward, loan and equity schedules) |
| Deliverables and cadence | Monthly close and management pack; year-end package |
| Stays with the client or local CPA | Same filing split as Lite; payroll processing stays with the payroll provider |
| Retainer it leads to | Virtual CFO Lite or Growth |

#### 3.17 CPA Support
| Field | Detail |
|---|---|
| Who it suits | US CPA and EA firms only (the firm does not file US returns for individuals; O-US is open) |
| Inclusions | Preparation of 1040, 1065 and 1120-S in the CPA firm's own software from the documents it provides; workpapers and book-to-tax adjustments; review notes flagging judgment items; bookkeeping clean-up for the firm's clients; a firm-specific checklist built from reviewer comments |
| Deliverables and cadence | Pilot batch, then daily or weekly handover through the season; monthly bookkeeping between seasons |
| Stays with the CPA firm | Client relationship and communication; review; signature as paid preparer; e-filing |
| Retainer it leads to | Seasonal plus year-round bookkeeping retainer |

#### 3.18 Catch-Up Books
| Field | Detail |
|---|---|
| Who it suits | Any business months or years behind, in the US, UK, Australia, UAE, Singapore, Canada or India |
| Inclusions | Data collection list; reconstruction of bank and card transactions; reconciliations for every month in the catch-up period; clean-up of opening balances; summary of open questions for the owner and their accountant |
| Deliverables and cadence | One-time: reconciled books for the period, reconciliation reports, open-items list |
| Stays with the client or local CPA | Missing records the bank cannot supply; tax filings for the caught-up years by the local filer |
| Retainer it leads to | Bookkeeping Lite or Growth |

#### 3.19 Virtual CFO Lite
| Field | Detail |
|---|---|
| Who it suits | Owner-run businesses whose books are kept by their own accountant |
| Inclusions | Monthly MIS from the closed books; quarterly cash-flow forecast; quarterly review call; compliance calendar oversight (GST, TDS, ROC, income tax dates tracked, not filed under this scope) |
| Deliverables and cadence | Monthly MIS; quarterly forecast and call |
| Stays with the client | Daily bookkeeping (unless Bookkeeping is added); decisions; filings by whoever is engaged for them |
| Retainer it leads to | Virtual CFO Growth |

#### 3.20 Virtual CFO Growth
| Field | Detail |
|---|---|
| Who it suits | Startups and SMEs with a bank facility, investors or a raise ahead |
| Inclusions | Everything in Lite; rolling 13-week cash forecast with GST and TDS outflows mapped; budget against actual with commentary; monthly review call; costing and pricing analysis; CMA data for bank facilities; investor or board pack; the first-90-days roadmap on `/virtual-cfo-services` |
| Deliverables and cadence | Monthly MIS, forecast and call; packs as needed |
| Stays with the client | Decisions; statutory audit by an independent CA |
| Retainer it leads to | Virtual CFO Enterprise |

#### 3.21 Virtual CFO Enterprise
| Field | Detail |
|---|---|
| Who it suits | Foreign-owned Indian subsidiaries, funded startups after a round, groups with more than one entity |
| Inclusions | Everything in Growth; group or parent reporting in the parent's format and calendar; multi-entity consolidation support; transfer pricing coordination and data for the Form 48 report (formerly 3CEB) under section 172; FEMA calendar (FC-GPR, annual FLA return); audit coordination with the independent statutory auditor; board meeting finance packs; ERP and controls review |
| Deliverables and cadence | Monthly group pack; quarterly board pack; annual audit and TP calendar |
| Stays with the client or parent | Parent's group audit and local filings; statutory audit by an independent CA |
| Retainer it leads to | Continuing Enterprise; additional entities |

#### 3.22 India Entry
| Field | Detail |
|---|---|
| Who it suits | US, UK, UAE, Singapore, Australian, Canadian, European and Gulf companies setting up in India |
| Inclusions | Subsidiary, LLP or EOR comparison (as on `/eor-vs-subsidiary-india`); incorporation; PAN and TAN; GST registration where needed; FDI reporting through FC-GPR within 30 days of allotment (RBI Master Direction on Foreign Investment); payroll and TDS set-up; first-year compliance calendar (ROC, GST, TDS, TP report in Form 48, annual FLA return); introduction to an independent statutory auditor |
| Deliverables and cadence | Entity comparison note; incorporation; filings; first-year calendar |
| Stays with the parent | Board resolutions; document notarisation and apostille or attestation in the home country; capital remittance; the parent's own home-country reporting |
| Retainer it leads to | Virtual CFO Growth or Enterprise for the subsidiary; Bookkeeping Growth; TDS Compliance |

---

## 4. Positioning lines by market (public-safe)

No banned words (free, cheap, affordable, lowest, best, top, No. 1, fastest, guaranteed, premium, high-ticket, "expert in X years"). Each line names what the firm does and what stays with others. Proof points are facts already on the site.

| Market | Line | Supporting facts to use with it | Do not say |
|---|---|---|---|
| Chennai and Tamil Nadu | "Chartered accountants in Anna Nagar for income tax, GST, audit, ROC and company registration. Meet us at the office near Thirumangalam Metro or work with us online in English or Tamil." | One office, Monday to Saturday 9:30 AM to 6:30 PM; led by CA Rushil C S; Income-tax Act, 2025 section numbers used throughout | Any branch, any locality office, ranking claims |
| NRIs worldwide | "Your Indian tax handled from Chennai: returns, property sale TDS, Forms 145 and 146 for repatriation, treaty claims and RNOR planning. We give your local adviser the Indian figures; they file your home return." | Pages for UK, US, UAE, Gulf, Singapore; Bahrain treaty position stated correctly; office hours shown in local time | That the firm files foreign returns |
| United States | "Bookkeeping in your own QuickBooks or Xero, and 1040, 1065 and 1120-S preparation support for CPA firms. Your CPA reviews, signs and files." Second line for entry: "Opening in India? Incorporation, FC-GPR, payroll set-up and a monthly finance function for your Indian subsidiary." | IST is 9.5 to 10.5 hours ahead of US Eastern time, so work handed over at the end of a US day can be ready next morning (as the CPA page explains); named logins the client can remove | Filing US individual returns (O-US open); IRS credentials of any kind |
| UK and Europe | "Bookkeeping and VAT figures prepared for your UK practice or business; you or your agent submit to HMRC. For UK and European companies entering India: subsidiary set-up, transfer pricing and statutory compliance from Chennai." | MTD-ready records; India-UK DTAA credit pack for NRIs; Germany, Netherlands and Switzerland served through the foreigners hub | London office; acting as HMRC agent; Steuerberater or belastingadviseur services |
| Gulf, Singapore, Australia and Canada | "Books kept to the standard your local agent files from: UAE VAT and Corporate Tax records, Singapore GST F5 figures, Australian books for your BAS agent. For Gulf and Singapore companies: India entry and subsidiary compliance." | Firm is not an FTA tax agent and not TPB-registered (state it plainly); Bahrain has no comprehensive DTAA with India | Lodging BAS, filing UAE returns, any Gulf office |

---

## 5. What this file asks of the owner

| Code | Decision | Why it matters here |
|---|---|---|
| O-US | Will the firm file US individual returns? | Segment 24 stays unserved until yes |
| O-CA | Canada NRI page? | Segment 30 runs through the NRI hub until yes |
| O-GCC | Per-country Gulf pages? | Segments 15 and 32 |
| O-PACKAGE-NAMES (new) | Approve the 22 internal scope names in section 3 for use in proposals, and decide whether scope names (never fees) may appear on service pages | Rule 4 allows named scopes with inclusions only |
| O-INDEPENDENCE (new) | Confirm the ICAI and Companies Act position on bookkeeping or CFO work and audit for the same client, so the proposals state it correctly | Section 3 independence note |
