# 04: Landing pages, content briefs and headlines (2 Dec 2026)

Part of the all-services growth system for C S Rushil & Co., Chartered Accountants (one office: J-Block, Anna Nagar, Chennai 600040; led by CA Rushil C S). Follows `seo/growth-system-2026-12/_RULES-FOR-AGENTS.md` and the locked rules in `seo/CONTEXT-PROMPT.md`.

**What this file contains**

| Part | Count |
|---|---|
| A. Landing-page outlines | 50 (40 existing money pages, 10 proposed NEW pages marked "NEW: owner approval", one of them HELD) |
| B. Blog content briefs | 50 (27 new guides, 23 updates of existing posts) |
| C. Landing-page headlines | 100, grouped by service |

**Data used:** `seo/gsc/3mo-2026-11-30/Pages.csv` and `Queries.csv` (27 Sep to 27 Nov 2026: 33,841 impressions, 620 clicks, CTR 1.83%). Figures are written as "impressions / clicks / average position" for pages and "impressions, position" for queries. Every existing page below was read from `src/app/<slug>/page.tsx` on 2 Dec 2026 before its "3 biggest changes" were written.

**Adaptations made in this file (one line each, as the rules file asks)**
- "Lead form fields" in the brief: the web form is retired (rule 8), so every outline gives WhatsApp qualifying questions as a prefilled message instead.
- Testimonials, client logos, case results and review counts: none anywhere (rule 3); proof is cited law, worked "Illustration" numbers and the named CA.
- Prices: none. Fee-intent queries ("company registration fees", "virtual cfo rates") are answered with statutory government fees cited to the official source, never the firm's fee (rule 4).
- Queries containing "best", "top" or "free" are targeted by topic; the words never appear in titles, H1s, headlines or CTAs (rule 5).
- Schema: `ProfessionalService`/`LocalBusiness` only on the homepage and `/chartered-accountant-anna-nagar-chennai` (pages about the Chennai office); all other pages use `Service` with `provider` pointing at the sitewide firm `@id`. Never `Review` or `AggregateRating`.
- New URLs: 10 proposals, each marked "NEW: owner approval" with the reason it is not a doorway (rule 7). The Canada NRI page is written but HELD, following the owner-decision recommendation O-CA.
- US: every US outline says the firm prepares and the US CPA reviews, signs and files; the firm does not file US individual returns (rule 10, O-US open).
- Homepage H1: an outline is given, but the H1 itself is unchanged because a homepage H1 change needs the owner (CONTEXT-PROMPT rule 10).
- Law: section numbers are only those in `src/content/blog/income-tax-act-2025-section-mapping.tsx`; anything else is written without a number or tagged [VERIFY].

---

## Standards that apply to every outline (read once)

**CTA set (no form):**
- Primary button: "Send your details on WhatsApp" (opens the prefilled message given in each outline; the visitor edits and sends it).
- Secondary: "Call +91 72001 49711" (Monday to Saturday, 9:30 AM to 6:30 PM IST).
- Tertiary: "Book a 15-minute call" (Calendly `BOOKING_LINK`, with `withBookingUtm`).
- Never "free", "limited offer", "lowest fee" or a turnaround promise. `src/components/QuoteProcess.tsx` and `src/app/gst-registration-chennai/page.tsx` still say "free 15-minute consultation"; replacing it with "15-minute first consultation" is decision O-FREE and is listed as a change wherever it shows.

**WhatsApp prefill format:** every prefill starts `Hi C S Rushil & Co., I'm interested in <service>.`, puts each question on its own line ending with ": ", and ends with `(Sent from csrushil.com/<path>)`, matching `enquiryMessage()` in `src/components/WhatsAppEnquiry.tsx`. In this file the line breaks are shown as " / ".

**Answer-first rule (AEO):** under every question H2, a 40 to 60-word direct answer, then detail. One table per page minimum. FAQ answers come from the same array that feeds FAQPage schema (`src/lib/schema.tsx`).

**Schema key:** S = `Service` (provider = firm `@id`, `areaServed` as stated), F = `FAQPage`, B = `BreadcrumbList`, W = `WebPage` (already emitted by the templates), PS = `ProfessionalService` (office pages only), A+P = `Article` + `Person` (guides only). Never `Review`, `AggregateRating`, `Offer` or `priceRange`.

**External links:** official sources only (incometaxindia.gov.in, incometax.gov.in, cbic-gst.gov.in, gst.gov.in, mca.gov.in, rbi.org.in, indiacode.nic.in, tnreginet.gov.in, irs.gov, fincen.gov, gov.uk, iras.gov.sg, canada.ca). Where only the domain is given, the writer links the exact page on that domain that states the rule, and checks it on the day of editing.

**Edit gate:** pages edited on 16 Nov become editable from 15 Dec (Wave 2); `/virtual-cfo-services` is rebuilt in January (Wave 3). Nothing here overrides those dates.

---

## Part A. Landing-page outlines

### How the 40 existing pages were picked

The top service pages by 3-month impressions in `Pages.csv` (blog posts, `/contact`, `/about-us`, `/career` and redirected URLs excluded), then every service family in the brief was checked and the missing ones were added: US bookkeeping (`/outsourced-bookkeeping-usa`, 0 impressions), outsourced bookkeeping hub (0), NRI property-sale TDS (0), Form 15CA/15CB (59), income tax notices (74). Area pages other than Anna Nagar are left to the area-page programme (T Nagar 403, Nungambakkam 378 impressions) so this file stays on service intent.

| # | URL | Family | 3-month GSC |
|---|---|---|---|
| 1 | `/` | Firm (CA firm in Chennai) | 2,707 / 177 / 6.9 |
| 2 | `/chartered-accountant-anna-nagar-chennai` | Firm (office) | 664 / 7 / 8.0 |
| 3 | `/virtual-cfo-services` | Virtual CFO | 2,979 / 8 / 50.9 |
| 4 | `/india-subsidiary-compliance-cfo` | Virtual CFO (foreign-owned) | 78 / 0 / 41.8 |
| 5 | `/company-registration-chennai` | Company registration | 478 / 3 / 38.8 |
| 6 | `/private-limited-company-incorporation-chennai` | Company registration | 345 / 0 / 27.5 |
| 7 | `/partnership-firm-registration-chennai` | Company registration | 1,729 / 23 / 6.2 |
| 8 | `/llp-registration-chennai` | Company registration | 152 / 2 / 19.7 |
| 9 | `/proprietorship-registration-chennai` | Company registration | 203 / 3 / 36.2 |
| 10 | `/company-registration-india-for-foreigners` | Company registration (foreign) | 494 / 0 / 56.1 |
| 11 | `/india-subsidiary-for-uk-companies` | Company registration (foreign) | 337 / 7 / 12.4 |
| 12 | `/india-subsidiary-for-singapore-companies` | Company registration (foreign) | 261 / 2 / 14.9 |
| 13 | `/india-subsidiary-for-us-companies` | Company registration (foreign) | 109 / 1 / 7.4 |
| 14 | `/fema-rbi-compliance` | FEMA (supports foreign registration) | 329 / 6 / 18.9 |
| 15 | `/nri-tax-services` | NRI tax | 186 / 7 / 24.8 |
| 16 | `/nri-tax-services-uk` | NRI tax | 705 / 15 / 7.3 |
| 17 | `/nri-tax-services-usa` | NRI tax | 424 / 10 / 45.7 |
| 18 | `/nri-tax-services-gulf` | NRI tax | 437 / 2 / 8.9 |
| 19 | `/nri-tax-services-uae` | NRI tax | 306 / 3 / 12.7 |
| 20 | `/nri-tax-services-singapore` | NRI tax | 209 / 4 / 8.1 |
| 21 | `/nri-property-sale-tds-chennai` | NRI tax / TDS | 0 / 0 / none |
| 22 | `/form-15ca-15cb-chennai` | NRI tax / TDS | 59 / 2 / 14.2 |
| 23 | `/income-tax-return-filing-chennai` | Income tax | 98 / 1 / 26.2 |
| 24 | `/direct-tax` | Income tax | 109 / 2 / 23.4 |
| 25 | `/income-tax-notice-reply-chennai` | Income tax | 74 / 3 / 12.9 |
| 26 | `/gst-registration-chennai` | GST | 332 / 4 / 30.6 |
| 27 | `/gst-return-filing-chennai` | GST | 129 / 1 / 8.5 |
| 28 | `/gst-notice-reply-chennai` | GST | 297 / 5 / 6.3 |
| 29 | `/gst-litigation-chennai` | GST | 435 / 9 / 7.6 |
| 30 | `/gst-return-filing-for-ecommerce-sellers` | GST | 202 / 1 / 6.4 |
| 31 | `/tds-return-filing-chennai` | TDS | 154 / 2 / 8.4 |
| 32 | `/statutory-audit-chennai` | Audit | 189 / 2 / 8.7 |
| 33 | `/audit-and-assurance` | Audit | 95 / 5 / 7.4 |
| 34 | `/transfer-pricing-audit` | Transfer pricing | 347 / 5 / 18.6 |
| 35 | `/roc-compliances` | ROC | 132 / 1 / 15.1 |
| 36 | `/accounting-outsourcing-chennai` | Outsourced bookkeeping (India) | 645 / 4 / 39.0 |
| 37 | `/bookkeeping-services-chennai` | Outsourced bookkeeping (India) | 250 / 7 / 24.7 |
| 38 | `/outsourced-bookkeeping-services` | Outsourced bookkeeping (abroad) | 0 / 0 / none |
| 39 | `/outsourced-bookkeeping-usa` | US bookkeeping | 0 / 0 / none |
| 40 | `/outsourced-accounting-for-cpa-firms` | US bookkeeping / tax prep support | 59 / 1 / 20.9 |

---

### O1. `/` (homepage, existing)
- **GSC:** 2,707 / 177 / 6.9. Queries: ca firms in chennai (129, 10.0), ca firm in chennai (107, 8.6), ca in chennai (39, 15.5), ca firm chennai (37, 6.2), chartered accountancy firm (19, 5.2), chennai ca firms (11, 9.7), brand "cs rushil and co" (199, 2.0).
- **Primary keyword:** CA firm in Chennai
- **Secondary:** ca firms in chennai; chartered accountant in chennai; chartered accountancy firm; ca office chennai; chennai ca firms
- **Intent:** commercial, local plus navigational (brand)
- **Persona:** Chennai business owner or professional choosing a CA firm; NRI family member looking for a Chennai CA
- **Title:** CA Firm in Chennai | C S Rushil & Co. Chartered Accountants
- **Meta:** CA firm in Anna Nagar, Chennai, led by CA Rushil C S: company registration, GST, income tax, audit, NRI tax and virtual CFO, in person or online.
- **H1:** unchanged: "CA Firm in Chennai: Chartered Accountants for Tax, GST, Audit & Incorporation" (any change needs the owner, rule 10)
- **H2s:** What does a CA firm in Chennai do, and how is C S Rushil & Co. set up? / Which services does the firm handle, by family? / What should you check before choosing a CA firm in Chennai? / How do NRIs and overseas companies work with a Chennai CA firm? / Which Chennai areas and Tamil Nadu cities are served from Anna Nagar? / Who leads C S Rushil & Co.? / How does the first conversation work?
- **H3s:** under services: Registration; GST; Income tax and TDS; Audit; ROC; Virtual CFO; Bookkeeping; NRI tax; Foreign subsidiaries. Under checks: ICAI verification; written engagement letter; itemised quote; physical office.
- **FAQs (8):** What does a chartered accountant firm in Chennai do? / How do I verify a CA firm on the ICAI website? / Can I meet a CA in person at your Anna Nagar office? / Do you work with clients outside Chennai and outside India? / Which languages can we speak in? / How are fees decided if they are not on the website? / What should I bring to the first meeting? / Do you file returns for US individuals? (No: preparation support for US CPA firms only.)
- **Links in:** every area page, `/blog/how-to-choose-a-chartered-accountant-in-chennai`, `/blog/what-does-a-ca-firm-in-chennai-do`, `/about-us`, `/locations`
- **Links out:** one per family hub: `/company-registration-chennai`, `/goods-and-services-tax`, `/direct-tax`, `/audit-and-assurance`, `/roc-compliances`, `/virtual-cfo-services`, `/bookkeeping-services-chennai`, `/outsourced-bookkeeping-services`, `/nri-tax-services`, `/company-registration-india-for-foreigners`, `/chartered-accountant-anna-nagar-chennai`
- **External (3):** icai.org (member and firm verification); incometax.gov.in (e-filing portal); mca.gov.in (company master data)
- **CTA:** "Send your details on WhatsApp" / "Call +91 72001 49711" / "Book a 15-minute call"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'd like to speak to a chartered accountant. / What I need help with: / Individual, business or company: / City or country I am in: / Any deadline or notice date: / (Sent from csrushil.com/)
- **Word target:** 1,800 to 2,200 (now about 1,500 in source strings)
- **Schema:** PS (sitewide `siteGraph()` already), W, F, B
- **3 biggest changes vs current page:**
  1. Replace the generic prefill ("Please share the next steps") with the four qualifying questions above so the first reply can be specific.
  2. Add an "NRIs and overseas companies" H2 with links to the NRI hub and foreigners hub: 13.7% of 3-month impressions are from outside India and the homepage has no routing for them.
  3. Raise FAQs from 7 to 8 and put a 40 to 60-word answer directly under each H2; add the ICAI verification FAQ the "how to choose" guide already promises.

### O2. `/chartered-accountant-anna-nagar-chennai` (existing, office page)
- **GSC:** 664 / 7 / 8.0. Queries: ca firms in anna nagar (93, 5.8), ca firm in anna nagar (49, 6.4), auditor in anna nagar (3, 20.7), gst office anna nagar (2, 23).
- **Primary keyword:** CA firm in Anna Nagar
- **Secondary:** chartered accountant in anna nagar; auditor in anna nagar; tax consultant anna nagar; ca office near thirumangalam metro
- **Intent:** local, transactional (walk-in)
- **Persona:** Anna Nagar resident, shop or clinic owner; parents of NRIs handling a flat sale
- **Title:** CA Firm in Anna Nagar, Chennai | Walk-in J-Block Office
- **Meta:** Chartered accountant office in J-Block, Anna Nagar, near Thirumangalam Metro: income tax, GST, company registration and audit. Monday to Saturday.
- **H1:** Chartered Accountant in Anna Nagar, Chennai (keep)
- **H2s:** Where is the office, and how do you reach it from Thirumangalam Metro? / What can you get done in one visit? / Which services do Anna Nagar businesses use most? / Can my Anna Nagar home be a company's registered office? / What should a family bring for a property sale or an NRI's return? / Do Anna Nagar shops and clinics need professional tax enrolment? / When is the office open?
- **H3s:** Directions (Metro, 13th Main Road, parking); Walk-in or appointment; Tamil and English; Documents checklist
- **FAQs (8):** Can I walk in without an appointment? / How far is the office from Thirumangalam Metro? / Can my home be the registered office of my company? / Which documents should a family bring for a property sale? / Do shops and clinics need professional tax enrolment? / Can you handle my parents' NRI paperwork while I am abroad? / Do you speak Tamil? / Is the office open on Saturdays?
- **Links in:** `/`, `/contact`, `/locations`, every area page (as "the office"), `/blog/choosing-ca-firm-anna-nagar` redirect target
- **Links out:** `/income-tax-return-filing-chennai`, `/gst-registration-chennai`, `/company-registration-chennai`, `/nri-property-sale-tds-chennai`, `/direct-tax`, `/contact`
- **External (3):** tnreginet.gov.in (property registration); incometax.gov.in; Greater Chennai Corporation professional tax page [VERIFY URL on chennaicorporation.gov.in]
- **CTA:** "Get directions" / "Call +91 72001 49711" / "Send your details on WhatsApp"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'd like to visit your Anna Nagar office. / What I need help with: / Preferred day and time: / Tamil or English: / (Sent from csrushil.com/chartered-accountant-anna-nagar-chennai)
- **Word target:** 1,600 to 1,900
- **Schema:** PS (office page: may carry the full node with address, geo, hours), W, F, B
- **3 biggest changes vs current page:**
  1. Remove "You start with a free 15-minute consultation" from the body (rule 5, O-FREE) and use "15-minute first consultation".
  2. Raise FAQs from 5 to 8 with the parents-of-NRIs, Tamil and Saturday questions; the page's 1.05% CTR at position 8 says the snippet does not answer the visitor.
  3. Retitle for click-through (now "CA Firm in Anna Nagar, Chennai | Chartered Accountant") so it names the J-Block walk-in office, which no rival in the pack states.

### O3. `/virtual-cfo-services` (existing; Wave 3 rebuild in January)
- **GSC:** 2,979 / 8 / 50.9 (last 7 days about 34.8). Queries: virtual cfo services in chennai (377, 30.6), shared cfo services (343, 57.1), part time cfo firm (236, 45.7), hire a part time cfo (179, 53.1), cfo support services (97, 58.0), part time cfo services (86, 36.0), hire a virtual cfo (86, 48.5), part time cfo for hire (85, 40.5), virtual cfo services for small businesses (59, 73.6).
- **Primary keyword:** virtual CFO services in Chennai
- **Secondary:** part time cfo services; shared cfo services; hire a part time cfo; cfo support services; virtual cfo for small business
- **Intent:** commercial investigation, then transactional
- **Persona:** founder or MD of a ₹5 crore to ₹100 crore Chennai or Tamil Nadu business, or a funded startup, without a full-time finance head
- **Title:** Virtual CFO Services in Chennai: Part-Time and Shared CFO
- **Meta:** Part-time and shared CFO support from a Chennai CA firm: monthly MIS, cash-flow forecasts, budgets, board packs and investor reporting.
- **H1:** Virtual CFO Services in Chennai: Part-Time, Shared and Fractional CFO (keep)
- **H2s:** What does a part-time or shared CFO do each month? / Virtual, part-time, shared or interim CFO: which one fits your stage? / When has a business outgrown its bookkeeper? / What is in the monthly CFO pack? / What happens in the first 90 days? / How do you hire a part-time CFO, and what should you ask? / How does a virtual CFO support foreign-owned subsidiaries and funded startups? / Which tools does the team work in?
- **H3s:** Monthly MIS; 13-week cash flow; Budget and variance; Board and investor pack; Banking and working capital; Compliance oversight (GST, TDS, ROC)
- **FAQs (9, trimmed from 17):** What is the difference between a virtual, part-time and shared CFO? / Should a small business hire a part-time or a full-time CFO? / What does a virtual CFO do each month? / How many hours a month does an engagement take? / How is a CFO engagement scoped and quoted? / Can I meet the CFO in person in Anna Nagar? / How is a virtual CFO different from my accountant? / Do you support foreign-owned Indian subsidiaries? / Which accounting software do you work with?
- **Links in:** `/blog/part-time-vs-shared-vs-virtual-cfo` (live 5 Dec), `/blog/what-virtual-cfo-reviews-monthly`, `/blog/virtual-cfo-omr-startups`, `/blog/cash-flow-not-profit-business-failure`, `/bookkeeping-services-chennai`, `/accounting-outsourcing-chennai`, `/india-subsidiary-compliance-cfo`, `/`
- **Links out:** `/india-subsidiary-compliance-cfo`, `/bookkeeping-services-chennai`, `/management-consultancy`, `/transfer-pricing-audit`, `/fema-rbi-compliance`, `/blog/ca-engagement-letter-what-it-should-cover`
- **External (3):** mca.gov.in (board reporting and financial statements); icai.org (Accounting Standards); rbi.org.in (working capital and banking norms)
- **CTA:** "Send your business details on WhatsApp" / "Book a 15-minute call" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in part-time or virtual CFO support. / What the business does: / Annual turnover range: / Accounting software used: / Main need (cash flow, MIS, fundraising, bank, board reporting): / Start date: / (Sent from csrushil.com/virtual-cfo-services)
- **Word target:** 3,500 to 4,000 (now about 4,700; tighten, do not pad)
- **Schema:** S (areaServed Chennai, Tamil Nadu, India), F, B, W
- **3 biggest changes vs current page:**
  1. Title is 65 characters and meta 192: both are cut in results. Use the 57-character title and 155-limit meta above.
  2. Put the part-time/shared/virtual comparison table in the first screen: 451 of the top 7-day impressions are "part time" and "shared" queries at positions 35 to 57, and the page opens on Chennai instead.
  3. Cut FAQs from 17 to 9 and H2s from 14+ to 8 so each answer is quotable; link in from the new CFO guide on its publish day.

### O4. `/india-subsidiary-compliance-cfo` (existing)
- **GSC:** 78 / 0 / 41.8. Queries: cfo services for foreign companies in india (45, 68.4), our india subsidiary compliance is constantly flagged by auditors (long query, 1 to 2), foreign company taxation india (9, 39.9).
- **Primary keyword:** CFO services for foreign companies in India
- **Secondary:** india subsidiary compliance; GCC finance and compliance; subsidiary compliance retainer; foreign company taxation india
- **Intent:** commercial, B2B
- **Persona:** finance director or controller at a US, UK, Singapore or UAE parent with a small Indian subsidiary or GCC
- **Title:** India Subsidiary Compliance and CFO Retainer | Chennai
- **Meta:** One retainer for a foreign-owned Indian subsidiary: ROC, FEMA, transfer pricing, GST, TDS, payroll and a monthly reporting pack for the parent.
- **H1:** CFO and Compliance Retainer for Foreign-Owned Indian Subsidiaries and GCCs
- **H2s:** What does a foreign-owned Indian subsidiary file each year? / What is in the monthly reporting pack for the parent? / Why do group auditors keep flagging Indian subsidiaries? / How does the retainer run across time zones? / What changes when the subsidiary becomes a GCC? / What is outside the retainer?
- **H3s:** 12-month calendar; Board meetings and minutes; FC-GPR, FLA, Form DI; Form 48 and documentation; IFRS or US GAAP reporting
- **FAQs (9):** How many board meetings must an Indian subsidiary hold? / What is the FLA return and who files it? / Does the subsidiary need transfer pricing documentation in year one? / Can you report in IFRS or US GAAP? / What are the main annual deadlines? / Do you act as the resident director? (No) / Is this suitable for a GCC? / How does onboarding start? / Who signs the statutory audit report? (an independent auditor; the firm cannot audit books it keeps)
- **Links in:** all four `/india-subsidiary-for-*` pages, `/company-registration-india-for-foreigners`, `/fema-rbi-compliance`, `/statutory-audit-chennai`, `/virtual-cfo-services`, `/eor-vs-subsidiary-india`
- **Links out:** `/fema-rbi-compliance`, `/transfer-pricing-audit`, `/payroll-services-chennai`, `/statutory-audit-chennai`, `/blog/compliance-calendar-singapore-owned-indian-subsidiary`, `/blog/fla-return-due-date`
- **External (3):** rbi.org.in (Master Direction on Foreign Investment); mca.gov.in (Companies Act forms); incometaxindia.gov.in (transfer pricing provisions)
- **CTA:** "Send your subsidiary's details on WhatsApp" / "Book a call in your time zone" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in a compliance and CFO retainer for our Indian subsidiary. / Parent company country: / Year the Indian company was formed: / Number of staff in India: / Current gaps or auditor comments: / Reporting framework (Ind AS, IFRS, US GAAP): / (Sent from csrushil.com/india-subsidiary-compliance-cfo)
- **Word target:** 2,800 to 3,200
- **Schema:** S (areaServed India; audience foreign parent companies), F, B, W
- **3 biggest changes vs current page:**
  1. Add "CFO services for foreign companies in India" to the first 100 words and an H2; it is the page's biggest query and appears nowhere verbatim.
  2. Add an independence line: the firm cannot be statutory auditor of books it keeps (ICAI independence), which buyers ask and rivals skip.
  3. Add a prefilled WhatsApp with the parent-company questions above (the page uses the generic message today) and a time-zone call line.

### O5. `/company-registration-chennai` (existing; hub)
- **GSC:** 478 / 3 / 38.8. Queries: company registration in chennai (66, 47.0), company registration services in chennai (17, 38.2), incorporation online in chennai (14, 60.9), company registration in tamil nadu (10, 35.6), how to register a company in tamilnadu (8, 26.1).
- **Primary keyword:** company registration in Chennai
- **Secondary:** company registration services in chennai; register a company in tamil nadu; business registration chennai; pvt ltd vs llp vs opc
- **Intent:** commercial (choosing a structure), then transactional
- **Persona:** first-time founder or proprietor in Chennai or Tamil Nadu deciding between structures
- **Title:** Company Registration in Chennai: Pvt Ltd, LLP, OPC, Firm
- **Meta:** Compare private limited, LLP, OPC, Section 8, partnership and proprietorship, then register online or at our Anna Nagar office. Steps and documents.
- **H1:** Company Registration in Chennai: Choose the Right Structure
- **H2s:** Which business structure should you register in Chennai? / How do Pvt Ltd, LLP, OPC, partnership, proprietorship and Section 8 compare? / What documents does each structure need? / What government fees and stamp duty apply in Tamil Nadu? / Can you register from anywhere in Tamil Nadu? / What do the first 180 days of compliance look like? / What happens at the Anna Nagar office?
- **H3s:** one per structure, each linking to its own page; Tamil Nadu cities served online
- **FAQs (9):** How long does company registration take? / Pvt Ltd, LLP or OPC: which should I choose? / Can I register online from home? / Is there a minimum capital? / Can NRIs or foreign nationals be directors? / Can my home be the registered office? / What compliance follows incorporation? / Can a proprietorship become a private limited company? / Which ROC handles a Tamil Nadu company?
- **Links in:** `/`, all registration guides (`/blog/spice-plus-incorporation-explained`, `/blog/government-fees-company-registration`, `/blog/tamil-nadu-stamp-duty-company-incorporation`, `/blog/company-name-rejection-reasons`), all 16 `/company-registration-<city>` pages, `/partnership-firm-registration-chennai`
- **Links out:** each structure page once, `/company-registration-india-for-foreigners`, `/gst-registration-chennai`, `/tools/company-registration-government-fee-calculator`, every `/company-registration-<city>` page (strategy item 3)
- **External (3):** mca.gov.in (SPICe+ and fee schedule); indiacode.nic.in (Companies Act, 2013; LLP Act, 2008); tnreginet.gov.in (Registrar of Firms)
- **CTA:** "Send your company details on WhatsApp" / "Book a 15-minute call" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in Company Registration. / City I will operate from: / What the business does: / Number of owners, and whether any live outside India: / GST needed from day one (yes/no/not sure): / When I want to start: / (Sent from csrushil.com/company-registration-chennai)
- **Word target:** 2,800 to 3,200
- **Schema:** S (areaServed Chennai, Tamil Nadu), F, B, W
- **3 biggest changes vs current page:**
  1. Make this the comparison hub and stop competing with the Pvt Ltd page: H1 and first 100 words move to "choose the right structure" (strategy item 1; both pages sit at 27 to 39 for the same queries).
  2. Add the government-fee and stamp-duty H2 with a link to the fee calculator and the stamp-duty guide (4.9) instead of leaving fee intent to a blog post.
  3. Link every Tamil Nadu city page from a "Register from anywhere in Tamil Nadu" table (15 of 16 have zero impressions and need internal links).

### O6. `/private-limited-company-incorporation-chennai` (existing)
- **GSC:** 345 / 0 / 27.5. Queries: private limited company registration in chennai (90, 41.1), pvt ltd company registration in tamilnadu (11, 46.8), private limited company registration (8, 43.3), pvt ltd company registration documents required (18, 3.6, held by the guide).
- **Primary keyword:** private limited company registration in Chennai
- **Secondary:** pvt ltd company registration tamil nadu; spice plus incorporation; pvt ltd registration documents; roc chennai incorporation
- **Intent:** transactional
- **Persona:** founder who has already chosen Pvt Ltd (startup, IT services, D2C, manufacturer)
- **Title:** Private Limited Company Registration in Chennai | SPICe+
- **Meta:** SPICe+ registration of a private limited company with the ROC for Tamil Nadu: DSC, DIN, name approval, e-MoA, e-AoA, PAN, TAN and first-year compliance.
- **H1:** Private Limited Company Registration in Chennai (keep)
- **H2s:** How does SPICe+ incorporation work, step by step? / Who can register a private limited company? / What documents do Indian and NRI or foreign directors need? / What are the government fees and Tamil Nadu stamp duty? / Why do applications get resubmitted, and how is that avoided? / What falls due in the first year? / Can you set up ESOPs or convert an existing business? / Can you meet in person in Anna Nagar?
- **H3s:** Name reservation; DSC and DIN; e-MoA and e-AoA; AGILE-PRO-S; INC-20A; ADT-1; first board meeting
- **FAQs (9):** How long does registration take? / What are the minimum capital and number of directors? / Which ROC registers a Chennai company? / What does an NRI or foreign director need? / What is due in the first six months? / Pvt Ltd or LLP for a Chennai startup? / Can my home be the registered office? / Can a proprietorship or partnership become a Pvt Ltd? / Is there a government fee for Udyam registration after incorporation?
- **Links in:** `/company-registration-chennai`, `/blog/spice-plus-incorporation-explained`, `/blog/private-limited-company-registration-documents`, `/blog/company-registration-timeline-day-by-day`, `/blog/convert-proprietorship-to-private-limited`, `/startup-india-registration-chennai`
- **Links out:** `/company-registration-chennai` (once, in context), `/roc-compliances`, `/annual-compliance-package`, `/gst-registration-chennai`, `/tools/company-registration-government-fee-calculator`, `/blog/first-board-meeting-checklist`, `/blog/inc-20a-commencement-of-business`
- **External (3):** mca.gov.in (SPICe+ forms and fees); indiacode.nic.in (Companies Act, 2013); tnreginet.gov.in or the Tamil Nadu stamp schedule [VERIFY page]
- **CTA:** "Send your company details on WhatsApp" / "Book a 15-minute call" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in Private Limited Company Registration. / City I will operate from: / What the business does: / Number of directors and shareholders, and whether any live outside India: / Proposed company names (two options): / GST needed from day one (yes/no/not sure): / (Sent from csrushil.com/private-limited-company-incorporation-chennai)
- **Word target:** 3,000 to 3,400 (now about 3,700)
- **Schema:** S, F, B, W, plus the existing HowTo only if the steps stay visible on the page
- **3 biggest changes vs current page:**
  1. Remove the three location sections ("Which Chennai areas", "Anna Nagar in person", "across Tamil Nadu") that duplicate the hub; keep one line linking to the hub, so the page owns Pvt Ltd intent only.
  2. Reword "Udyam registration is free" to "Udyam registration has no government fee" (rule 5 applies even to factual uses on the site).
  3. Add the name-reservation question to the prefill and a "why resubmissions happen" table that links to the name-rejection guide (798 impressions at 4.9).

### O7. `/partnership-firm-registration-chennai` (existing)
- **GSC:** 1,729 / 23 / 6.2. Queries: tamil nadu firm registration online (87, 8.3), registrar of firms (57, 5.8), partnership firm registration (45, 10.8), form c for partnership firm tamil nadu (39, 7.7), tamil nadu partnership firm registration online (39, 9.2), firm registration (34, 5.2), registrar of firms chennai (29, 7.6), partnership firm registration online tamilnadu (13, 1.1).
- **Primary keyword:** partnership firm registration in Tamil Nadu
- **Secondary:** tamil nadu firm registration online; registrar of firms chennai; form c partnership firm tamil nadu; partnership deed registration
- **Intent:** transactional
- **Persona:** two or more partners starting a trading, contracting or service firm in Tamil Nadu
- **Title:** Partnership Firm Registration in Chennai and Tamil Nadu
- **Meta:** Register a partnership firm with the Tamil Nadu Registrar of Firms on tnreginet: deed drafting, stamp duty, Form No. I, Form C changes, PAN and GST.
- **H1:** Partnership Firm Registration in Chennai and Tamil Nadu
- **H2s:** How do you register a partnership firm online in Tamil Nadu? / Who is the Registrar of Firms for your district? / What goes into Form No. I, field by field? / What is Form C, and when is it filed? / What clauses should the deed include? / What stamp duty and government fees apply? / When should a partnership become an LLP or a private limited company? / What compliance follows registration?
- **H3s:** tnreginet steps; Documents; Deed clauses; Partner joins or leaves; Conversion routes (LLP Act section 55 and Schedule II; Companies Act Part I of Chapter XXI [VERIFY on indiacode.nic.in])
- **FAQs (9):** Is registration compulsory in Tamil Nadu? / Who is the Registrar of Firms in Tamil Nadu? / What is Form C? / What documents are needed? / How much stamp duty applies to a deed? / What is the government fee on tnreginet? / How many partners can a firm have? / What happens when a partner joins or leaves? / Partnership firm or LLP?
- **Links in:** `/company-registration-chennai`, `/blog/partnership-firm-registration-tamil-nadu-online`, `/blog/convert-partnership-firm-to-llp`, `/llp-registration-chennai`, `/gst-registration-chennai`
- **Links out:** `/llp-registration-chennai`, `/private-limited-company-incorporation-chennai`, `/gst-registration-chennai`, `/blog/convert-partnership-firm-to-llp`, new Form C guide (Brief B13), Registrar of Firms guide (Brief B14)
- **External (3):** tnreginet.gov.in (firm registration); indiacode.nic.in (Indian Partnership Act, 1932); indiacode.nic.in (LLP Act, 2008, conversion schedule)
- **CTA:** "Send your firm details on WhatsApp" / "Call +91 72001 49711" / "Book a 15-minute call"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in Partnership Firm Registration. / District where the firm will operate: / What the firm does: / Number of partners: / Is a deed already drafted (yes/no): / GST needed from day one (yes/no/not sure): / (Sent from csrushil.com/partnership-firm-registration-chennai)
- **Word target:** 3,200 to 3,600 (now about 3,000)
- **Schema:** S (areaServed Tamil Nadu), F, B, W
- **3 biggest changes vs current page:**
  1. Add the answer-first "When should a partnership become an LLP or a private limited company?" section with conversion routes (strategy item 4): the page is the top registration earner and its buyers grow into LLPs.
  2. Make "Registrar of Firms" and "Form C" their own question H2s: 57 + 29 + 39 + 7 impressions sit at positions 6 to 8 and are answered only inside FAQs.
  3. Replace the generic registration prefill with partnership questions (district, partners, deed ready), since the Registrar depends on the district.

### O8. `/llp-registration-chennai` (existing)
- **GSC:** 152 / 2 / 19.7. Queries: llp registration in chennai (47, 23.9), llp registration near me (19, 8.3), govt fee for llp registration (5, 89.2), llp audit applicability (2, 4.0).
- **Primary keyword:** LLP registration in Chennai
- **Secondary:** llp registration near me; llp agreement form 3; llp government fee; llp vs private limited
- **Intent:** transactional
- **Persona:** professionals (consultants, architects, CAs, doctors) and small partnerships moving to limited liability
- **Title:** LLP Registration in Chennai: FiLLiP, LLP Agreement, Form 3
- **Meta:** LLP registration in Chennai: DSC and DIN for designated partners, FiLLiP, the LLP agreement in Form 3 within 30 days, and Form 8 and 11 each year.
- **H1:** LLP Registration in Chennai
- **H2s:** Who should choose an LLP over a partnership or a company? / How does FiLLiP registration work, step by step? / What must the LLP agreement say, and why is the 30-day limit important? / What government fees apply? / LLP or private limited company: how do they differ? / Which conversions can be handled? / What does an LLP file every year, and when is an audit needed?
- **H3s:** Designated partners; Capital contribution; Form 3 and Form 4; Form 8 and Form 11; audit threshold [VERIFY on mca.gov.in]
- **FAQs (9):** How many partners does an LLP need? / How long does registration take? / Can I register without visiting an office? / What is the government fee? / What if the LLP agreement is late? / LLP or Pvt Ltd? / Is audit mandatory for an LLP? / Can a partnership convert to an LLP? / What should partners have ready before FiLLiP?
- **Links in:** `/company-registration-chennai`, `/partnership-firm-registration-chennai`, `/blog/llp-annual-filing-form8-form11`, `/blog/private-limited-vs-llp-chennai-startups`, `/blog/convert-partnership-firm-to-llp`, `/roc-compliances`
- **Links out:** `/roc-compliances`, `/private-limited-company-incorporation-chennai`, `/blog/llp-annual-filing-form8-form11`, `/blog/convert-llp-to-private-limited`, LLP partner-change guide (Brief B15)
- **External (3):** mca.gov.in (FiLLiP and LLP fee schedule); indiacode.nic.in (LLP Act, 2008); indiacode.nic.in (LLP Rules, 2009)
- **CTA:** "Send your LLP details on WhatsApp" / "Call +91 72001 49711" / "Book a 15-minute call"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in LLP Registration. / City: / What the LLP will do: / Number of partners, and whether any live outside India: / Total capital contribution planned: / Converting an existing firm (yes/no): / (Sent from csrushil.com/llp-registration-chennai)
- **Word target:** 2,200 to 2,600 (now about 1,800)
- **Schema:** S, F, B, W
- **3 biggest changes vs current page:**
  1. Title now ends with "Steps | C S Rushil & Co."; replace with the form names searchers use (FiLLiP, Form 3) to lift a position-24 money query.
  2. Turn the two statement headings ("LLP or private limited company: how they differ", "Why do professionals choose an LLP?") into answer-first question H2s with a comparison table.
  3. Add an annual filing table (Form 11, Form 8, audit threshold) so the page answers the LLP due-date queries now sent to a blog post at position 18.7.

### O9. `/proprietorship-registration-chennai` (existing)
- **GSC:** 203 / 3 / 36.2. Queries: proprietorship firm registration in chennai (17, 25.9), proprietorship registration in tamilnadu (17, 55.9), proprietorship firm registration in tamilnadu (15, 55.8), sole proprietorship registration in tamilnadu (14, 57.5), how to register proprietorship firm in chennai (13, 44.9), sole proprietorship registration in chennai (12, 25.0).
- **Primary keyword:** proprietorship registration in Chennai
- **Secondary:** sole proprietorship registration tamil nadu; how to register a proprietorship firm; shops and establishments registration; udyam for proprietors
- **Intent:** transactional (often low-budget, high volume)
- **Persona:** individual starting a shop, service or online business alone in Chennai or Tamil Nadu
- **Title:** Proprietorship Registration in Chennai and Tamil Nadu
- **Meta:** How to set up a sole proprietorship in Tamil Nadu: GST, Udyam, Shops and Establishments, trade licence and the papers banks ask for a current account.
- **H1:** Proprietorship Registration in Chennai and Tamil Nadu
- **H2s:** Is there a single registration for a sole proprietorship? / Which registrations does a proprietorship need, and in what order? / What documents do you need? / What do banks ask for to open a current account? / How is a proprietorship taxed? / When should a proprietor move to an LLP or a private limited company?
- **H3s:** GST; Udyam; Shops and Establishments; Trade licence; Professional tax; Current account
- **FAQs (9):** Is there a registration certificate for a proprietorship? / What do banks need for a current account? / Is Shops and Establishments registration mandatory in Tamil Nadu? / Do I need GST as a proprietor? / Does a proprietor pay profession tax in Chennai? / Is there a government fee for Udyam registration? / When should I move to an LLP or Pvt Ltd? / How is a proprietorship taxed? / Proprietorship, OPC or LLP?
- **Links in:** `/company-registration-chennai`, `/blog/proprietorship-registration-tamil-nadu` (73 impressions at 4.8), `/msme-udyam-registration-chennai`, `/gst-registration-chennai`
- **Links out:** `/gst-registration-chennai`, `/msme-udyam-registration-chennai`, `/opc-registration-chennai`, `/blog/convert-proprietorship-to-private-limited`, `/income-tax-return-filing-chennai`
- **External (3):** udyamregistration.gov.in (Udyam portal); gst.gov.in (registration); labour.tn.gov.in (Shops and Establishments) [VERIFY URL]
- **CTA:** "Send your details on WhatsApp" / "Call +91 72001 49711" / "Visit the Anna Nagar office"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in Proprietorship Registration. / City or district: / What the business does: / Expected yearly turnover: / Selling online or across states (yes/no): / Need a current account opened (yes/no): / (Sent from csrushil.com/proprietorship-registration-chennai)
- **Word target:** 2,000 to 2,400 (now about 1,550)
- **Schema:** S, F, B, W
- **3 biggest changes vs current page:**
  1. Reword the FAQ "Is Udyam registration free?" to "Is there a government fee for Udyam registration?" (rule 5).
  2. Put "Tamil Nadu" in the title and H1: the Tamil Nadu queries sit at 45 to 58 while the blog guide outranks the service page at 4.8.
  3. Add a "registrations in order" table (GST, Udyam, Shops and Establishments, trade licence, profession tax, current account) as the answer block, and link the guide to the page in its first paragraph.

### O10. `/company-registration-india-for-foreigners` (existing)
- **GSC:** 494 / 0 / 56.1. Queries: company formation services india (54, 64.5), foreign company registration in india (47, 77.0), foreign company registration india (42, 72.1), register overseas company (37, 78.0), foreign company incorporation services (14, 72.0), incorporation of company with foreign shareholders (12, 57.9), how to register a foreign company in india (10, 51.8).
- **Primary keyword:** foreign company registration in India
- **Secondary:** company formation services india; incorporation of company with foreign shareholders; india entity setup for foreign companies; subsidiary vs branch vs liaison office
- **Intent:** commercial, B2B, high value
- **Persona:** founder or head of international expansion at a foreign company choosing an Indian entity
- **Title:** Foreign Company Registration in India: Subsidiary Setup
- **Meta:** How a foreign company sets up in India: subsidiary, LLP, branch or liaison office, the FDI route, SPICe+ and FC-GPR within 30 days, served from Chennai.
- **H1:** Foreign Company Registration in India: Subsidiary, LLP or Branch
- **H2s:** Can a foreign company own 100% of an Indian company? / Subsidiary, LLP, branch or liaison office: which fits? / How does incorporation work from abroad, step by step? / How are foreign documents apostilled or legalised? / Who can be the resident director? / What must be reported to the RBI after the money arrives? / What does the first year of compliance look like? / Which country guide fits your parent company?
- **H3s:** Automatic and approval routes; sectoral caps; FC-GPR; FLA; Form DI; post-incorporation calendar
- **FAQs (9):** Can a foreigner own 100% of an Indian company? / Does the subsidiary need a resident director? / Subsidiary, branch or liaison office: what is the difference? / How long does it take from abroad? / What is FC-GPR and when is it due? / What ongoing compliance applies? / Why set up in Chennai or Tamil Nadu? / Do you act as resident director or nominee shareholder? (No) / Can you handle finance and CFO work afterwards?
- **Links in:** all four subsidiary pages (in the first section), `/fema-rbi-compliance`, `/eor-vs-subsidiary-india`, `/company-registration-chennai`, `/blog/foreign-national-director-indian-company`, Brief B11 guide
- **Links out:** the four subsidiary pages, `/fema-rbi-compliance`, `/india-subsidiary-compliance-cfo`, `/eor-vs-subsidiary-india`, `/transfer-pricing-audit`, `/blog/fc-gpr-filing-deadline`
- **External (3):** rbi.org.in (Master Direction on Foreign Investment in India); dpiit.gov.in (Consolidated FDI Policy) [VERIFY current edition]; mca.gov.in (SPICe+)
- **CTA:** "Send your company details on WhatsApp" / "Book a call in your time zone" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in setting up an Indian company for a foreign business. / Parent company country: / What the Indian entity will do: / Will a foreign company or foreign nationals hold the shares: / Is anyone available to be the resident director (yes/no): / Target start month: / (Sent from csrushil.com/company-registration-india-for-foreigners)
- **Word target:** 2,800 to 3,200 (now about 2,300)
- **Schema:** S (areaServed worldwide; audience foreign companies), F, B, W
- **3 biggest changes vs current page:**
  1. Rewrite in the short-answer, three-table format the subsidiary pages use (entity choice; FDI route and FC-GPR; first-year calendar), strategy item 5; the page sits at 56 while its children rank 5 to 15.
  2. Shorten the H1 (now 76 characters) and put "foreign company registration in India" in the title and first sentence; the current title leads with "company formation services".
  3. Add a prefill that asks for parent country and resident-director availability, the two facts that decide the timeline.
### O11. `/india-subsidiary-for-uk-companies` (existing)
- **GSC:** 337 / 7 / 12.4. Queries: uk company india subsidiary benefits (105, 25.8), indian subsidiary of uk company (7, 10.4), how should a uk company set up employee benefits for its india subsidiary (1, 3.0).
- **Primary keyword:** UK company India subsidiary
- **Secondary:** uk company india subsidiary benefits; indian subsidiary of uk company; uk india subsidiary employee benefits; india-uk tax treaty subsidiary
- **Intent:** commercial, B2B
- **Persona:** UK SME founder or finance director planning an Indian team or entity
- **Title:** India Subsidiary for UK Companies: Benefits, Setup and Tax (keep, 58)
- **Meta:** Why UK companies set up an Indian subsidiary and how: FCDO apostille, resident director, FDI route, FC-GPR, staff benefits and the India-UK tax treaty.
- **H1:** Set Up a Subsidiary in India from the UK (keep)
- **H2s:** What are the benefits of an Indian subsidiary for a UK company? / Can a UK limited company own 100% of an Indian company? / What documents does a UK parent need, and how are they apostilled? / Who can be the resident director? / How should a UK parent set up employee benefits for Indian staff? / How is the subsidiary paid for work done for the UK parent? / Which India-UK agreements matter? / What should the UK parent check with its UK tax adviser?
- **H3s:** PF, ESI, gratuity, group health cover; cost-plus service agreement; Form 48 reporting; India-UK DTAA articles [VERIFY article numbers on incometaxindia.gov.in]
- **FAQs (9):** What are the benefits of an Indian subsidiary for a UK company? / When is an EOR or branch a better fit? / Can a UK limited company own 100%? / How are UK documents apostilled? / Does the subsidiary need a director living in India? / Does the India-UK trade agreement change set-up? / How does the tax treaty affect payments to the parent? / What employee benefits must Indian staff receive? / What if we post UK employees to India?
- **Links in:** `/company-registration-india-for-foreigners`, `/outsourced-accounting-for-uk-accountants`, `/nri-tax-services-uk` (one line for UK founders), `/eor-vs-subsidiary-india`, Brief B18 guide
- **Links out:** `/company-registration-india-for-foreigners`, `/fema-rbi-compliance`, `/india-subsidiary-compliance-cfo`, `/transfer-pricing-audit`, `/payroll-services-chennai`, `/eor-vs-subsidiary-india`
- **External (3):** gov.uk (Legalisation Office apostille service); rbi.org.in (Master Direction on Foreign Investment); incometaxindia.gov.in (India-UK DTAA text)
- **CTA:** "Send your company details on WhatsApp" / "Book a call in UK hours" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in an Indian subsidiary for our UK company. / UK company name or sector: / What the Indian entity will do: / Number of staff planned in India: / Resident director available (yes/no): / Target start month: / (Sent from csrushil.com/india-subsidiary-for-uk-companies)
- **Word target:** 3,000 to 3,400
- **Schema:** S (areaServed United Kingdom, India), F, B, W
- **3 biggest changes vs current page:**
  1. Remove the word "best" from the body copy (rule 5) and rephrase that sentence by fact.
  2. Move the "benefits" answer to the first H2 with a 40 to 60-word answer: the top query (105 impressions) sits at 25.8 although the title says "Benefits".
  3. Add an employee-benefits H2 (PF, ESI, gratuity, group health) because UK, US and Singapore parents now search for it and no subsidiary page answers it.

### O12. `/india-subsidiary-for-singapore-companies` (existing)
- **GSC:** 261 / 2 / 14.9 (8.5 in the last 7 days). Queries: indian companies incorporated in singapore (22, 21.4), singapore company india subsidiary health insurance (22, 73.2), indian having holding company in singapore (21, 21.0).
- **Primary keyword:** Singapore company India subsidiary
- **Secondary:** singapore company india subsidiary health insurance; indian subsidiary of singapore company; india-singapore dtaa subsidiary; fc-gpr singapore
- **Intent:** commercial, B2B
- **Persona:** Singapore regional HQ or founder (often of Indian origin) setting up or fixing an Indian subsidiary
- **Title:** Indian Subsidiary from Singapore: Setup, FC-GPR and Tax
- **Meta:** Set up and run an Indian subsidiary from Singapore: apostille, resident director, FC-GPR, staff benefits, transfer pricing and yearly filings.
- **H1:** Set Up a Subsidiary in India from Singapore (keep)
- **H2s:** How does a Singapore company set up an Indian subsidiary? / What documents are needed, and how are they legalised? / Does the subsidiary need a director living in India? / What FEMA reporting follows the investment? / How should staff health insurance and benefits be set up? / How are payments to the Singapore parent documented? / What does the subsidiary file every year? / Our auditors keep flagging the Indian subsidiary: what is usually missing?
- **H3s:** Automatic route; FC-GPR; FLA; Form 48; India-Singapore DTAA; group health cover and statutory benefits
- **FAQs (9):** Can a Singapore company own 100% of an Indian company? / Do Singapore documents need an apostille? / Does the subsidiary need a resident director? / Which RBI reports follow? / How is pricing with the parent documented? / How should employee health insurance be arranged? / What should we check with our Singapore adviser? / How long does set-up take? / Can an Indian founder hold an Indian company through a Singapore company? (link to the ODI page or guide)
- **Links in:** `/company-registration-india-for-foreigners`, `/nri-tax-services-singapore`, `/outsourced-bookkeeping-singapore`, `/blog/india-singapore-dtaa-for-businesses`, `/blog/compliance-calendar-singapore-owned-indian-subsidiary`, `/blog/reverse-flip-singapore-to-india`
- **Links out:** `/fema-rbi-compliance`, `/india-subsidiary-compliance-cfo`, `/transfer-pricing-audit`, `/form-15ca-15cb-chennai`, `/payroll-services-chennai`, Brief B19 ODI guide
- **External (3):** rbi.org.in (Master Direction on Foreign Investment); incometaxindia.gov.in (India-Singapore DTAA); iras.gov.sg (Certificate of Residence for companies)
- **CTA:** "Send your company details on WhatsApp" / "Book a call in Singapore hours" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in an Indian subsidiary for our Singapore company. / Set up already or planning (which): / What the Indian entity does: / Number of staff in India: / Current gaps or auditor comments: / (Sent from csrushil.com/india-subsidiary-for-singapore-companies)
- **Word target:** 3,200 to 3,600 (now about 3,750 with 15 H2s; tighten)
- **Schema:** S (areaServed Singapore, India), F, B, W
- **3 biggest changes vs current page:**
  1. Cut H2s from 15 to 8 and move the outbound (Indian founder holding through Singapore) questions to the ODI page or guide, so this page serves the Singapore parent only.
  2. Add a health insurance and benefits H2: 22 impressions at 73.2 for a question no page answers.
  3. Shorten the title to keep "FC-GPR" and drop "FDI, ... Tax" listing; the 7-day climb to 8.5 makes click-through the next lever.

### O13. `/india-subsidiary-for-us-companies` (existing)
- **GSC:** 109 / 1 / 7.4. Queries: us company india subsidiary employee benefits setup (5, 25.6); US market total for the site 3.7% of impressions.
- **Primary keyword:** India subsidiary for a US company
- **Secondary:** delaware c-corp indian subsidiary; us company india subsidiary employee benefits; fc-gpr us parent; india-us tax treaty subsidiary
- **Intent:** commercial, B2B
- **Persona:** US startup founder (often Indian-origin) or US SME CFO building an Indian engineering or ops team
- **Title:** India Subsidiary for a US Company: Setup and Compliance
- **Meta:** CA-led help for US companies opening an Indian subsidiary: apostille, resident director, FC-GPR, staff benefits, transfer pricing and year-one filings.
- **H1:** Set Up an Indian Subsidiary from the US: Incorporation, FEMA and First-Year Compliance (keep)
- **H2s:** Can a Delaware C-corp own 100% of an Indian company? / What documents does a US parent need, and how are they apostilled? / Who can be the resident director? / How should employee benefits be set up for Indian staff? / How is the subsidiary paid for services to the US parent? / What should the US parent coordinate with its US CPA? / How does the India-US tax treaty affect the subsidiary? / How do US and India hours overlap for calls?
- **H3s:** Secretary of State apostille; FC-GPR; cost-plus agreement; Form 48; Form 5471 (US CPA's job, not ours)
- **FAQs (9):** Can a Delaware C-corp own 100%? / Does the subsidiary need a director living in India? / How are US documents apostilled? / What is FC-GPR and who files it? / How is the subsidiary paid? / Does the treaty help the subsidiary? / Do you advise on Form 5471? (No; your US CPA does) / Should we use an EOR first? / What benefits must Indian staff receive?
- **Links in:** `/company-registration-india-for-foreigners`, `/outsourced-bookkeeping-usa`, `/outsourced-accounting-for-cpa-firms`, `/eor-vs-subsidiary-india`, Brief B18
- **Links out:** `/fema-rbi-compliance`, `/india-subsidiary-compliance-cfo`, `/transfer-pricing-audit`, `/payroll-services-chennai`, `/eor-vs-subsidiary-india`, `/outsourced-bookkeeping-usa`
- **External (3):** rbi.org.in (Master Direction on Foreign Investment); incometaxindia.gov.in (India-US DTAA); irs.gov (Form 5471 instructions, for the CPA hand-off)
- **CTA:** "Send your company details on WhatsApp" / "Book an evening IST call (US morning)" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in an Indian subsidiary for our US company. / US state of incorporation: / What the Indian entity will do: / Staff planned in India in year one: / Resident director available (yes/no): / Your time zone for calls: / (Sent from csrushil.com/india-subsidiary-for-us-companies)
- **Word target:** 2,800 to 3,200
- **Schema:** S (areaServed United States, India), F, B, W
- **3 biggest changes vs current page:**
  1. Add the employee-benefits H2 and FAQ (the only US-subsidiary query with volume).
  2. Add a US time-zone call line (evening IST equals US morning) and the prefill above; the page uses the generic message.
  3. Shorten the title (now "Set Up an India Subsidiary for a US Company | Chennai") to lead with the searched phrase and drop "Chennai", which US buyers do not search.

### O14. `/fema-rbi-compliance` (existing)
- **GSC:** 329 / 6 / 18.9. Queries: fema compliance (14, 79.6), rbi flair (12, 55.6), flair rbi (5, 43.6), fema compliance certificate (5, 94.4), fema filings for inbound and outbound investments (3, 15.3), fema filings with rbi (2, 18.5), form fc odi (2, 23).
- **Primary keyword:** FEMA compliance for foreign-owned companies
- **Secondary:** fc-gpr filing; fla return flair; fema filings inbound and outbound; late submission fee fema; downstream investment form di
- **Intent:** transactional, B2B
- **Persona:** company secretary, CFO or founder of an Indian company with foreign shareholders, or an Indian company investing abroad
- **Title:** FEMA and RBI Compliance: FC-GPR, FLA, ODI Filings
- **Meta:** FEMA and RBI filings for Indian companies with foreign investment or overseas investment: FC-GPR, FC-TRS, FLA on FLAIR, Form DI, ODI forms and late fees.
- **H1:** FEMA and RBI Compliance for Foreign-Owned Companies in India (keep)
- **H2s:** Which FEMA filings does a foreign-owned company make, and when? / How is the FLA return filed on the RBI's FLAIR portal? / What does an Indian company file when it invests abroad? / How is the late submission fee calculated? / When is compounding needed? / When does downstream investment need Form DI? / How does FEMA reporting fit with ROC, tax and audit?
- **H3s:** FC-GPR (30 days from allotment); FC-TRS; FLA (15 July [VERIFY current date on rbi.org.in]); ODI forms; LSF; compounding
- **FAQs (8):** What is the time limit for FC-GPR? / Who files FC-TRS, and by when? / Who files the FLA return? / What is FLAIR? / What is the late submission fee? / What if a report is more than three years late? / When is Form DI needed? / What does an Indian company file when it invests abroad?
- **Links in:** all subsidiary pages, `/company-registration-india-for-foreigners`, `/india-subsidiary-compliance-cfo`, `/blog/fc-gpr-filing-deadline`, `/blog/fla-return-due-date`, ODI page or guide
- **Links out:** `/company-registration-india-for-foreigners`, `/india-subsidiary-compliance-cfo`, `/transfer-pricing-audit`, `/statutory-audit-chennai`, `/blog/fc-gpr-filing-deadline`, `/blog/fla-return-due-date`
- **External (3):** rbi.org.in (Master Direction on Foreign Investment in India); rbi.org.in (Master Direction on Overseas Investment); rbi.org.in (FLAIR portal notice) [VERIFY each URL]
- **CTA:** "Send your FEMA question on WhatsApp" / "Book a 15-minute call" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in FEMA and RBI compliance. / Inbound (foreign shareholder) or outbound (investing abroad): / Filing needed (FC-GPR, FC-TRS, FLA, ODI, not sure): / Date of the allotment, transfer or remittance: / Any filing already late (yes/no): / (Sent from csrushil.com/fema-rbi-compliance)
- **Word target:** 2,800 to 3,200
- **Schema:** S (areaServed India), F, B, W
- **3 biggest changes vs current page:**
  1. Replace the brand-suffix title with the filing names people search ("FLAIR", "FC-GPR", "ODI").
  2. Add a FLAIR portal H2 and FAQ: 17 impressions for "rbi flair"/"flair rbi" at 44 to 56 with no answer on the site.
  3. Remove "Book a consultation online" from the meta in favour of filing names, and add the inbound/outbound prefill so the first reply is the right specialist answer.

### O15. `/nri-tax-services` (existing; hub)
- **GSC:** 186 / 7 / 24.8. Queries: nri taxation services (14, 50.5), nri tax filing services (12, 33.1), nri services (8, 59.4), nri tax services (5, 19.4), nri tax consultant (5, 36.8), ca for nri tax filing (4, 61.5), nri tax consultant near me (3, 29.0).
- **Primary keyword:** NRI tax services in India
- **Secondary:** nri tax filing services; nri tax consultant; ca for nri tax filing; nri taxation services
- **Intent:** commercial, then transactional
- **Persona:** NRI or returning NRI with Chennai or Tamil Nadu income or property; parents managing an NRI's affairs
- **Title:** NRI Tax Services in India: ITR, DTAA, Property TDS
- **Meta:** Indian tax for NRIs, handled online by a Chennai CA firm: residential status, ITR filing, DTAA claims, property-sale TDS, NRO repatriation, RNOR.
- **H1:** NRI Tax Services in India (keep)
- **H2s:** Do NRIs need to file an income tax return in India? / What is my residential status this year? / What is taxable in India for an NRI, an RNOR and a resident? / How does DTAA relief work with a TRC and Form 41? / How is tax deducted when an NRI sells a flat in Chennai? / How do I move money from an NRO account abroad? / Which country page fits me? / What if I live in Canada, Australia or elsewhere? / How do calls and filing work across time zones?
- **H3s:** 182-day, 120-day and deemed-residency tests; NRE, NRO, FCNR; Form 145 and 146; lower deduction certificate; RSUs on return
- **FAQs (9, trimmed from 17):** Who counts as an NRI for Indian tax? / Is NRE interest taxable in India? / Do I need a return if TDS was deducted? / How do I claim DTAA relief? / How is TDS deducted when I sell property? / How much can I send abroad from an NRO account? / What is RNOR status? / Can everything be done without travelling to India? / Do you file my foreign country's tax return? (No; the local adviser files)
- **Links in:** `/`, `/direct-tax`, every NRI country page, `/blog/nri-itr-filing`, `/blog/rnor-status-returning-nri`, `/blog/capital-gains-tax-property-sale`, `/tools/nri-residential-status-calculator`
- **Links out:** the five country pages, `/nri-property-sale-tds-chennai`, `/form-15ca-15cb-chennai`, `/income-tax-notice-reply-chennai`, `/tools/nri-residential-status-calculator`, `/income-tax-consultant-for-hni-chennai`
- **External (3):** incometaxindia.gov.in (DTAA texts); incometax.gov.in (e-filing for NRIs); rbi.org.in (Master Direction on remittance from NRO accounts) [VERIFY URL]
- **CTA:** "Send your details on WhatsApp" / "Book a call in your time zone" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in NRI Tax Services. / Country I live in: / Indian income or assets (rent, interest, shares, property sale): / Tax year concerned: / Any notice received (yes/no): / Good time to call in my time zone: / (Sent from csrushil.com/nri-tax-services)
- **Word target:** 3,500 to 3,900 (now about 4,300)
- **Schema:** S (areaServed worldwide; audience NRIs), F, B, W
- **3 biggest changes vs current page:**
  1. Add a Canada and Australia section (owner decision O-CA recommends a section in the hub instead of a page; about 60 Canada impressions a month), with what the firm files in India and what stays with the local adviser.
  2. Cut FAQs from 17 to 9 and keep answers quotable; move detail into the H2 bodies.
  3. Retitle (now "NRI Tax Services in India | Chartered Accountants, Chennai") to name the three tasks NRIs search for.

### O16. `/nri-tax-services-uk` (existing)
- **GSC:** 705 / 15 / 7.3. Queries: nri tax consultant london (13, 22.2), nri tax consultant wallington (7, 30.3), nri tax advisor london (2, 12.0).
- **Primary keyword:** NRI tax services UK (India tax for UK residents)
- **Secondary:** nri tax consultant london; india uk dtaa nri; hmrc foreign tax credit relief india; nre interest uk tax
- **Intent:** transactional
- **Persona:** Indian-origin professional in London, Leicester, Birmingham or Manchester with Indian rent, interest or a property sale
- **Title:** India Tax for NRIs in the UK: ITR, DTAA & HMRC Credit (keep, 53)
- **Meta:** keep current (158 characters is over the 155 limit; trim to): Indian ITR filing for NRIs in the UK, India-UK DTAA claims, and the computation and TDS proof your UK accountant needs for HMRC relief.
- **H1:** India Tax for NRIs in the UK: DTAA, HMRC Credit & Indian Income (keep)
- **H2s:** How do NRIs in the UK avoid paying tax twice on Indian income? / Which Indian tax services do UK-based NRIs need? / Is NRE interest taxable in the UK? / What happens when I sell a Chennai flat from the UK? / What documents does a UK-based NRI need? / What are the India and UK tax dates for 2026-27? / When can we talk, given UK time?
- **H3s:** Foreign tax credit relief evidence pack; tax-year apportionment (1 April vs 6 April); Form 41 and HMRC certificate of residence; non-dom changes from April 2025
- **FAQs (9):** Do I report Indian income to HMRC if I paid tax in India? / How does the tax-year mismatch affect me? / What changed for non-doms from April 2025? / Is NRE interest taxable in the UK? / What does my UK accountant need from India? / Do I file in India if TDS was deducted? / Which comes first, the Indian return or Self Assessment? / Can you advise on my UK tax position? (No; your UK adviser does) / What TDS applies when I sell a Chennai property?
- **Links in:** `/nri-tax-services`, `/blog/foreign-rsu-tax-schedule-fa-chennai` (ranks 6.8 in the UK), `/nri-property-sale-tds-chennai`, Brief B29 guide
- **Links out:** `/nri-property-sale-tds-chennai`, `/form-15ca-15cb-chennai`, `/nri-tax-services`, `/india-subsidiary-for-uk-companies` (for UK founders), Brief B22 NRO guide
- **External (3):** gov.uk (Tax on foreign income: if you're taxed twice); gov.uk (HMRC certificate of residence); incometaxindia.gov.in (India-UK DTAA)
- **CTA:** "Send your details on WhatsApp" / "Book a call in UK hours" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in Indian tax help as an NRI in the UK. / City in the UK: / Indian income (rent, NRO interest, shares, property sale): / Indian tax year concerned: / Does your UK accountant need an evidence pack (yes/no): / (Sent from csrushil.com/nri-tax-services-uk)
- **Word target:** 2,400 to 2,800 (now about 1,900)
- **Schema:** S (areaServed United Kingdom), F, B, W
- **3 biggest changes vs current page:**
  1. Add the UK contact block planned for 2 Dec: office hours in UK time, the prefill above, and a line on what the firm files (India) and what stays with the UK adviser.
  2. Add question H2s on NRE interest and the property sale (the page has only two H2s beyond the template), answer-first, for the Wave 2 snippet pass from 15 Dec.
  3. Name London in the body where a fact supports it (served online from Chennai, UK hours), for the 22 impressions of London consultant queries; no UK address is implied.

### O17. `/nri-tax-services-usa` (existing)
- **GSC:** 424 / 10 / 45.7. Queries: tax for nri in usa (9, 37.2), us india tax consultant (35, 76.5; asks for US filing the firm does not do), nri tax filing india (6, 33.2).
- **Primary keyword:** NRI tax filing for NRIs in the USA
- **Secondary:** tax for nri in usa; india us dtaa; fbar indian bank accounts; nro interest tds us
- **Intent:** transactional
- **Persona:** Indian-origin employee or green-card holder in the US with Indian rent, NRO interest, mutual funds or property
- **Title:** NRI Tax Filing for NRIs in the USA: ITR and DTAA (keep shorter form, 49)
- **Meta:** Indian ITR filing for NRIs in the USA: TDS on NRO interest, Forms 145 and 146, DTAA relief, and the account records your US CPA needs for FBAR.
- **H1:** India Tax for NRIs in the USA: ITR, DTAA, FBAR/FATCA Touchpoints (keep)
- **H2s:** Do NRIs in the USA file taxes in both countries? / What do we file in India, and what does your US CPA file? / Do I report Indian accounts on FBAR and Form 8938? / Are Indian mutual funds a problem for US tax? / What documents does a US-based NRI need? / What are the India and US dates for 2026-27? / How do calls work across US time zones?
- **H3s:** NRO interest and TDS; NRE interest; PFIC flag for the CPA; property sale TDS and repatriation; IRS foreign tax credit evidence
- **FAQs (9):** Which Indian filings do you handle for a US-based NRI? / Do you file my US return? (No; your US CPA files) / Do I need FBAR for Indian accounts? / FBAR or Form 8938: what is the difference? / Are Indian mutual funds a problem? / Can I claim US credit for Indian tax? / Is NRE interest taxable for a US resident? / How do the tax years line up? / When are the deadlines for 2026-27?
- **Links in:** `/nri-tax-services`, `/outsourced-accounting-for-cpa-firms`, `/blog/nri-itr-filing`, Brief B22 NRO guide
- **Links out:** `/form-15ca-15cb-chennai`, `/nri-property-sale-tds-chennai`, `/nri-tax-services`, `/outsourced-accounting-for-cpa-firms` (for CPAs), `/tools/nri-residential-status-calculator`
- **External (3):** fincen.gov (FBAR); irs.gov (Form 8938 comparison with FBAR); incometaxindia.gov.in (India-US DTAA)
- **CTA:** "Send your details on WhatsApp" / "Book an evening IST call (US morning)" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in Indian tax help as an NRI in the USA. / US state: / Indian income (rent, NRO interest, mutual funds, property sale): / Indian tax year concerned: / Does your US CPA need Indian account records (yes/no): / Good time to call in your time zone: / (Sent from csrushil.com/nri-tax-services-usa)
- **Word target:** 2,800 to 3,200
- **Schema:** S (areaServed United States), F, B, W
- **3 biggest changes vs current page:**
  1. State in the first 100 words what the firm files (India) and that it does not file US returns for individuals (O-US open), so the "us india tax consultant" searchers self-select and do not bounce.
  2. Add the US contact block planned for 2 Dec (evening IST equals US morning) and the prefill above.
  3. Trim the meta (now 158 characters) and add an H2 that splits "what we file / what your CPA files" as a two-column table.

### O18. `/nri-tax-services-gulf` (existing)
- **GSC:** 437 / 2 / 8.9. Queries: tax for nri in bahrain (32, 11.2), tax for nri in qatar (17, 17.3), tax for nri in saudi arabia (14, 19.9), tax for nri in kuwait (11, 22.6), tax for nri in oman (10, 23.6), nri investment from saudi arabia (5, 18.0), tax in kuwait for indian (2, 4.5).
- **Primary keyword:** tax for NRIs in the Gulf (Saudi, Qatar, Kuwait, Oman, Bahrain)
- **Secondary:** tax for nri in bahrain; tax for nri in qatar; tax for nri in saudi arabia; tax for nri in kuwait; tax for nri in oman
- **Intent:** informational to transactional
- **Persona:** Tamil Nadu-origin salaried NRI in the Gulf with NRE/NRO deposits, a flat or a plan to return
- **Title:** Tax for NRIs in Saudi, Qatar, Kuwait, Oman and Bahrain
- **Meta:** How India taxes NRIs in Saudi Arabia, Qatar, Oman, Kuwait and Bahrain: DTAA or TIEA, Form 41, NRE and NRO interest, Tamil Nadu property TDS, return plans.
- **H1:** India Tax for NRIs in Saudi Arabia, Qatar, Oman, Kuwait and Bahrain (keep)
- **H2s:** Do NRIs in the Gulf pay tax in India? / Does India have a tax treaty with each Gulf country? / Is a Gulf salary taxable in India? / How are NRE and NRO accounts taxed? / What happens when a Gulf NRI sells or buys property in Tamil Nadu? / What does Form 41 need from someone living in the Gulf? / How should a Gulf NRI plan the return to Tamil Nadu? / When can we speak in Gulf working hours?
- **H3s:** one per country: Saudi Arabia, Qatar, Kuwait, Oman (each DTAA), Bahrain (Tax Information Exchange Agreement only, Notification 44/2013)
- **FAQs (9; one per country plus four):** Is my Saudi salary taxable in India? / Does India have a DTAA with Qatar? / How is a Kuwait-based NRI's NRO interest taxed? / Does an Oman resident need a Tax Residency Certificate? / Does India have a tax treaty with Bahrain? (TIEA only) / Does the deemed-residency rule apply to Gulf NRIs? / Can I get a lower TDS certificate for my flat sale? / Do I need Forms 145 and 146 to send sale money abroad? / My family manages my accounts: who files my return?
- **Links in:** `/nri-tax-services`, `/nri-tax-services-uae`, Brief B23 Gulf table guide, `/blog/rnor-status-returning-nri`
- **Links out:** `/nri-property-sale-tds-chennai`, `/form-15ca-15cb-chennai`, `/nri-tax-services-uae`, `/nri-tax-services`, `/blog/rnor-status-returning-nri`
- **External (3):** incometaxindia.gov.in/DTAA/Bahrain.html (TIEA); incometaxindia.gov.in (DTAA list for Qatar, Oman, Kuwait, Saudi Arabia); incometax.gov.in (Form 41 on the e-filing portal)
- **CTA:** "Send your details on WhatsApp" / "Book a call in Gulf hours" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in Indian tax help as an NRI in the Gulf. / Country I live in: / Indian income or assets (NRO interest, rent, property sale): / Planning to return to India (yes/no, when): / Tamil or English: / (Sent from csrushil.com/nri-tax-services-gulf)
- **Word target:** 3,300 to 3,700
- **Schema:** S (areaServed Saudi Arabia, Qatar, Kuwait, Oman, Bahrain), F, B, W
- **3 biggest changes vs current page:**
  1. One verified FAQ per country (Wave 2 from 15 Dec, owner decision O-GCC), Bahrain stated as TIEA only.
  2. Meta rewrite for click-through: 437 impressions at 8.9 give 0.46% CTR; lead with the five country names and "how India taxes".
  3. Add Tamil as a call option in the prefill and contact block: the page's buyers are Tamil Nadu families, and the site already states Tamil as a language.

### O19. `/nri-tax-services-uae` (existing)
- **GSC:** 306 / 3 / 12.7. Queries: income tax for nri in dubai (7, 48.9), resident of uae (1, 5.0).
- **Primary keyword:** income tax for NRIs in Dubai and the UAE
- **Secondary:** income tax for nri in dubai; india uae dtaa trc; deemed residency uae nri; nre fd interest uae
- **Intent:** informational to transactional
- **Persona:** NRI salaried or business owner in Dubai, Abu Dhabi or Sharjah with Indian income or a Chennai flat
- **Title:** Income Tax for NRIs in Dubai and the UAE: India ITR, DTAA
- **Meta:** Indian tax for NRIs in Dubai, Abu Dhabi and Sharjah: ITR filing, India-UAE DTAA with TRC and Form 41, deemed-residency checks and Chennai property TDS.
- **H1:** Income Tax for NRIs in Dubai and the UAE: ITR, DTAA, NRE/NRO and Property TDS
- **H2s:** Do NRIs in the UAE pay tax in India? / How many days can I spend in India and stay an NRI? / What is the deemed-residency rule, and does it catch UAE residents? / Do I need a UAE Tax Residency Certificate? / Does UAE corporate tax affect my Indian return? / What documents does a UAE-based NRI need? / When can we talk in UAE hours?
- **H3s:** 182-day and 120-day tests; deemed residency; NRE vs NRO; property sale; RNOR on return
- **FAQs (9):** Is my UAE salary taxable in India? / What is the deemed-residency rule? / How many days can I spend in India? / Is NRE FD interest taxable in India? / Do I need a TRC to use the DTAA? / Does UAE corporate tax affect my Indian return? / I am moving back to Chennai: what should I plan? / When is the Indian return due for tax year 2026-27? / My parents manage my NRO account: who files?
- **Links in:** `/nri-tax-services`, `/nri-tax-services-gulf`, `/outsourced-bookkeeping-uae`, Brief B27 Dubai guide
- **Links out:** `/nri-property-sale-tds-chennai`, `/form-15ca-15cb-chennai`, `/nri-tax-services-gulf`, `/tools/nri-residential-status-calculator`, `/blog/rnor-status-returning-nri`
- **External (3):** incometaxindia.gov.in (India-UAE DTAA); incometax.gov.in (Form 41); tax.gov.ae (UAE Tax Residency Certificate) [official FTA site; VERIFY page]
- **CTA:** "Send your details on WhatsApp" / "Book a call in UAE hours" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in Indian tax help as an NRI in the UAE. / Emirate: / Days spent in India this tax year (approx.): / Indian income (NRO interest, rent, property sale): / Do you hold a UAE TRC (yes/no): / (Sent from csrushil.com/nri-tax-services-uae)
- **Word target:** 2,600 to 3,000 (now about 2,050)
- **Schema:** S (areaServed United Arab Emirates), F, B, W
- **3 biggest changes vs current page:**
  1. Put "Dubai" in the title and H1 (Wave 2 answer-first rewrite): "income tax for nri in dubai" sits at 48.9 in the UAE.
  2. Add the days and deemed-residency H2s as answer-first blocks (only two H2s now), with the residential-status calculator link.
  3. Add the UAE contact block and a prefill that asks for days in India and TRC, the two facts that decide the answer.

### O20. `/nri-tax-services-singapore` (existing)
- **GSC:** 209 / 4 / 8.1. Queries: tax for nri in singapore (4, 9.8), nri investment from singapore (2, 10.5), i reside in singapore (1, 3.0).
- **Primary keyword:** Indian tax for NRIs in Singapore
- **Secondary:** tax for nri in singapore; india singapore dtaa nri; iras certificate of residence form 41; rsu tax india singapore
- **Intent:** transactional
- **Persona:** Indian professional in Singapore with RSUs, a Chennai flat or a plan to return
- **Title:** Indian Tax for NRIs in Singapore: ITR, DTAA, RNOR (keep, 49 after trim)
- **Meta:** keep (155): Indian tax for NRIs in Singapore: India-Singapore DTAA, IRAS Certificate of Residence and Form 41, RSUs, CPF on return, RNOR and Chennai property TDS.
- **H1:** India Tax for NRIs in Singapore: ITR, DTAA, RSU/ESOP and RNOR Planning (keep)
- **H2s:** Do NRIs in Singapore pay tax in India? / What does the India-Singapore DTAA do for an NRI? / How do I get the IRAS Certificate of Residence and file Form 41? / How are RSUs and ESOPs seen in India? / What happens to CPF and SRS when I return? / How does RNOR planning work for a return from Singapore? / How does a Chennai property sale work from Singapore?
- **H3s:** tie-breaker residency; OCI holders; Singapore company with an Indian subsidiary (link)
- **FAQs (9):** Does India tax my Singapore salary? / How do I claim the DTAA? / How do I get a Certificate of Residence? / What if both countries treat me as resident? / Are RSUs taxed in India while I work in Singapore? / Is CPF taxable in India after I return? / How long will I be RNOR? / How does TDS work on a Chennai flat sale? / Can we speak in Singapore hours?
- **Links in:** `/nri-tax-services`, `/blog/returning-to-india-from-singapore-tax-checklist`, `/blog/india-singapore-dtaa-for-businesses`, `/india-subsidiary-for-singapore-companies`
- **Links out:** `/nri-property-sale-tds-chennai`, `/form-15ca-15cb-chennai`, `/blog/rnor-status-returning-nri`, `/blog/foreign-rsu-tax-schedule-fa-chennai`, NEW foreign-assets page if approved (O48)
- **External (3):** iras.gov.sg (Certificate of Residence); incometaxindia.gov.in (India-Singapore DTAA); incometax.gov.in (Form 41)
- **CTA:** "Send your details on WhatsApp" / "Book a call in Singapore hours" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in Indian tax help as an NRI in Singapore. / Indian income or assets (RSUs, rent, NRO interest, property sale): / Planning to return to India (yes/no, when): / Citizenship or OCI status: / (Sent from csrushil.com/nri-tax-services-singapore)
- **Word target:** 3,000 to 3,400
- **Schema:** S (areaServed Singapore), F, B, W
- **3 biggest changes vs current page:**
  1. Cut H2s from 13 to 7; move the "Singapore company with an Indian subsidiary" section to a one-line link (that buyer belongs on O12).
  2. Replace "Form 10F" with "Form 41 (Form 10F for years under the 1961 Act)" wherever tax year 2026-27 is discussed.
  3. Add the service-specific prefill (the Singapore contact block exists; the message is still generic).

### O21. `/nri-property-sale-tds-chennai` (existing; invisible)
- **GSC:** 0 impressions in 3 months although indexable and linked. Related demand elsewhere: capital gains tax on sale of property (6, 11.0), `/blog/capital-gains-tax-property-sale` 507 / 10 / 4.4.
- **Primary keyword:** NRI property sale TDS Chennai
- **Secondary:** lower tds certificate nri; tds on sale of property by nri; capital gains nri property chennai; repatriation of property sale proceeds
- **Intent:** transactional, high urgency (a sale date exists)
- **Persona:** NRI selling a Chennai flat or inherited property; the buyer's family; parents holding a power of attorney
- **Title:** NRI Property Sale in Chennai: TDS and Lower TDS Certificate
- **Meta:** Selling Chennai property as an NRI: TDS under section 393(2), the lower TDS certificate, capital gains, sections 82 and 85, Forms 145 and 146.
- **H1:** Selling Property in Chennai as an NRI: TDS, Lower-Deduction Certificate and Repatriation (keep)
- **H2s:** How much TDS is deducted when an NRI sells property in India? / How does the lower-deduction certificate work, and when should you apply? / How is the capital gain computed? / Which exemptions can an NRI use? / What must the buyer do (TAN, TDS statement, certificate)? / What if the guideline value is higher than the price? / How is the money sent abroad? / Can the sale be completed without travelling to India?
- **H3s:** Illustration: a worked sale (numbers labelled "Illustration"); Power of attorney; Inherited property; Joint owners
- **FAQs (9):** Why does the lower TDS certificate matter? / How is the gain taxed for an NRI? / Does the buyer need a TAN? / Can an NRI claim the house or bonds exemption? / How much can be sent abroad? / Can I sell without travelling? / What if guideline value exceeds the price? / How long does a lower TDS certificate take? / How do I claim credit abroad (UK, UAE, US)?
- **Links in:** `/blog/capital-gains-tax-property-sale` (first paragraph), `/nri-tax-services`, all five NRI country pages, `/blog/rnor-status-returning-nri`, `/tds-return-filing-chennai`, `/tools/nri-property-sale-tds-calculator`, Brief B21 and B28 guides
- **Links out:** `/form-15ca-15cb-chennai`, `/tools/nri-property-sale-tds-calculator`, `/tds-return-filing-chennai` (buyer side), `/nri-tax-services`, `/blog/capital-gains-tax-property-sale`
- **External (3):** incometaxindia.gov.in (Income-tax Act, 2025: section 393(2)); tdscpc.gov.in (TRACES lower deduction application) [VERIFY page]; rbi.org.in (repatriation from NRO)
- **CTA:** "Send your sale details on WhatsApp" / "Book a call in your time zone" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in NRI property sale TDS help. / Country I live in: / Property location and type: / Year and cost of purchase (or inherited): / Expected sale date and price: / Will the money be sent abroad (yes/no): / (Sent from csrushil.com/nri-property-sale-tds-chennai)
- **Word target:** 2,200 to 2,600 (now about 1,250)
- **Schema:** S (areaServed worldwide; Chennai property), F, B, W
- **3 biggest changes vs current page:**
  1. Owner requests indexing first and reports the URL Inspection reason (daily-enquiries plan, 30 Nov); no content change fixes a page Google has not indexed.
  2. Add eight question H2s with a worked "Illustration" sale (the page has none beyond the template) and lift it from about 1,250 to 2,200 words.
  3. Add inbound links in a relevant sentence from the capital-gains guide (507 impressions at 4.4) and every NRI country page, plus the sale-specific prefill.

### O22. `/form-15ca-15cb-chennai` (existing)
- **GSC:** 59 / 2 / 14.2. Queries: form 15ca cb (3, 9.7).
- **Primary keyword:** Form 15CA and 15CB (now Forms 145 and 146)
- **Secondary:** form 15ca 15cb chennai; form 145 form 146; nro repatriation certificate; ca certificate foreign remittance
- **Intent:** transactional
- **Persona:** NRI sending property-sale or NRO money abroad; an Indian business paying a foreign vendor
- **Title:** Form 15CA and 15CB (Forms 145, 146) Filing in Chennai
- **Meta:** CA certificates for foreign remittances: Form 146 (earlier 15CB) and Form 145 (earlier 15CA), DTAA review and NRO repatriation for NRIs and businesses.
- **H1:** Form 15CA and 15CB in Chennai, Now Forms 145 and 146
- **H2s:** What are Forms 145 and 146, and what were they called before? / When is a CA certificate in Form 146 needed? / Which part of Form 145 applies to you? / How much can an NRI repatriate from an NRO account? / How does a DTAA change the tax on a remittance? / What does the bank ask for? / What does a business paying a foreign vendor need?
- **H3s:** Parts A to D; documents; Illustration: remitting a property-sale balance
- **FAQs (8):** Have Forms 15CA and 15CB been replaced? / When do I need Form 146? / Which part of Form 145 applies? / How much can an NRI repatriate? / Can I send sale money abroad after selling property? / Does a DTAA reduce the tax? / Is Form 145 needed for every payment abroad? / What does the bank need from me?
- **Links in:** `/nri-property-sale-tds-chennai`, `/nri-tax-services`, all NRI country pages, `/tds-return-filing-chennai`, `/india-subsidiary-for-singapore-companies`, Brief B30 guide
- **Links out:** `/nri-property-sale-tds-chennai`, `/tds-return-filing-chennai`, `/nri-tax-services`, `/blog/capital-gains-tax-property-sale`
- **External (3):** incometax.gov.in (Forms 145 and 146 on the e-filing portal); incometaxindia.gov.in (section 397(3)(d)); rbi.org.in (remittance limits from NRO accounts)
- **CTA:** "Send your remittance details on WhatsApp" / "Call +91 72001 49711" / "Book a 15-minute call"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in Form 145 and 146 (15CA/15CB). / NRI remittance or business payment abroad: / Nature of the money (sale proceeds, rent, vendor payment): / Amount range and destination country: / Bank handling the remittance: / (Sent from csrushil.com/form-15ca-15cb-chennai)
- **Word target:** 1,800 to 2,200 (now about 1,200)
- **Schema:** S, F, B, W
- **3 biggest changes vs current page:**
  1. Put both old and new form numbers in the title (searchers still type "15CA 15CB"); the current title has only the old names.
  2. Add a business-remittance H2 (vendor payments abroad), which the page omits though the law covers it.
  3. Add a worked "Illustration" remittance and the bank-documents table; lift to about 2,000 words.
### O23. `/income-tax-return-filing-chennai` (existing)
- **GSC:** 98 / 1 / 26.2. Queries: it filing in chennai (13, 40.6), income tax filing in chennai (9, 44.3), itr filing in chennai (4, 30.0), income tax return for nri (13, 19.7, belongs to NRI pages).
- **Primary keyword:** ITR filing in Chennai
- **Secondary:** income tax filing in chennai; it filing in chennai; belated return; updated return; ais mismatch
- **Intent:** transactional, seasonal (June to December)
- **Persona:** salaried person with capital gains or rent, professional, proprietor; families with several returns
- **Title:** ITR Filing in Chennai: Income Tax Returns by a CA Firm
- **Meta:** ITR filing in Chennai for salaried people, professionals and businesses: the right ITR form, AIS checks, due dates for tax year 2026-27 and refunds.
- **H1:** Income Tax Return (ITR) Filing in Chennai
- **H2s:** Who must file a return, and which law applies this year? / Which ITR form should you use? / When are returns due for FY 2025-26 and tax year 2026-27? / Why reconcile AIS and Form 26AS before filing? / Old or new tax regime: how do you decide? / What if you missed the due date or made a mistake? / Why are refunds delayed? / What documents should you send?
- **H3s:** Salaried; capital gains; rent; business and profession; belated and updated returns; advance tax interest (sections 423 to 425)
- **FAQs (9, trimmed from 11):** What is the due date for filing? / Which ITR form should I use? / What happens if I file late? / Can you file returns for past years I missed? / Why did I get an AIS or 26AS mismatch notice? / How long does a refund take? / Do you file for NRIs abroad? / Does my business need a tax audit first? / Can you plan tax through the year, not only file?
- **Links in:** `/direct-tax`, `/`, `/chartered-accountant-anna-nagar-chennai`, `/blog/advance-tax-deadlines`, `/blog/safe-cash-deposit-limit`, Brief B31 guide, redirect target of the old regime and 26AS posts
- **Links out:** `/income-tax-notice-reply-chennai`, `/tax-audit-chennai`, `/nri-tax-services`, `/income-tax-consultant-for-hni-chennai`, `/blog/advance-tax-deadlines`, `/blog/income-tax-act-2025-section-mapping`
- **External (3):** incometax.gov.in (e-filing and ITR forms); incometaxindia.gov.in (Income-tax Act, 2025 text); incometax.gov.in (AIS)
- **CTA:** "Send your return details on WhatsApp" / "Call +91 72001 49711" / "Visit the Anna Nagar office"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in Income Tax Return Filing. / Income types (salary, rent, capital gains, business): / Tax year: / Resident or NRI: / Any notice or pending return (yes/no): / (Sent from csrushil.com/income-tax-return-filing-chennai)
- **Word target:** 2,800 to 3,200
- **Schema:** S, F, B, W
- **3 biggest changes vs current page:**
  1. Put "ITR filing" in the title and H1 (the title now ends in the brand) for the three Chennai filing queries at 30 to 44.
  2. Turn "Filing from Chennai or from abroad" into a question H2 and hand NRI detail to `/nri-tax-services` so the two pages stop sharing intent.
  3. Add the income-type prefill; trim FAQs from 11 to 9 and drop the GST cross-sell FAQ.

### O24. `/direct-tax` (existing)
- **GSC:** 109 / 2 / 23.4; also receives 301s from four retired income-tax locality pages. Queries: tax consultant in chennai (7, 21.0), tax consultant near me (3, 5.3), income tax tribunal chennai (3, 11.0).
- **Primary keyword:** tax consultant in Chennai
- **Secondary:** income tax consultant chennai; tax consultant near me; income tax tribunal chennai; tax planning chennai
- **Intent:** commercial
- **Persona:** individual or business owner looking for a year-round tax adviser rather than one filing
- **Title:** Tax Consultant in Chennai | Income Tax, TDS & NRI Tax (keep, 53)
- **Meta:** keep (151).
- **H1:** Tax Consultants in Chennai: Income Tax, TDS and NRI Tax (keep)
- **H2s:** What does a tax consultant in Chennai handle? / Which income tax services cover which need? / What are the key tax dates in a year? / How do the 1961 and 2025 Acts both apply now? / Who needs advance tax, and how is interest avoided? / Which NRIs need Indian tax help? / What happens if you receive a notice or need to appeal?
- **H3s:** Filing; planning; TDS; tax audit; notices; appeals (Form 99 under section 358(3)); NRI tax
- **FAQs (9, trimmed from 14):** When is the filing deadline? / What changed with the Income-tax Act, 2025? / What if I receive a scrutiny notice? / Do you help NRIs? / Can I meet a consultant in person in Anna Nagar? / Who pays advance tax? / When does a business need a tax audit? / How is a long-term gain on an old house taxed now? / How do you quote for year-round advice?
- **Links in:** `/`, `/income-tax-return-filing-chennai`, the four redirected locality URLs, `/chartered-accountant-anna-nagar-chennai`
- **Links out:** `/income-tax-return-filing-chennai`, `/income-tax-notice-reply-chennai`, `/income-tax-assessment-appeals-chennai`, `/tds-return-filing-chennai`, `/tax-audit-chennai`, `/nri-tax-services`, `/income-tax-consultant-for-hni-chennai`
- **External (3):** incometaxindia.gov.in (Act and rules); incometax.gov.in (e-filing); itat.gov.in (Chennai benches) [VERIFY]
- **CTA:** "Send your tax question on WhatsApp" / "Call +91 72001 49711" / "Visit the Anna Nagar office"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in income tax advice. / Individual or business: / What you need (filing, planning, notice, appeal, TDS): / Tax year concerned: / Any deadline or hearing date: / (Sent from csrushil.com/direct-tax)
- **Word target:** 2,400 to 2,800
- **Schema:** S, F, B, W
- **3 biggest changes vs current page:**
  1. The page links out to nine `/income-tax-consultant-<city>` pages; keep or drop that list after the owner's O-CITY decision, since those pages are the likely bulk of unindexed URLs.
  2. Trim FAQs from 14 to 9 and add the "how do you quote" FAQ (fee-free answer: scope, records, deadlines).
  3. Add a short "Where are our income tax clients?" replacement that names the four Chennai localities whose pages now redirect here, in one factual sentence, so the redirect targets still answer those searches.

### O25. `/income-tax-notice-reply-chennai` (existing)
- **GSC:** 74 / 3 / 12.9. Queries: income tax notice reply (5, 32.0), why income tax notices issued (blog, 5, 9.6).
- **Primary keyword:** income tax notice reply Chennai
- **Secondary:** 143(1) intimation reply; scrutiny notice reply; 148A reassessment reply; ais mismatch notice; faceless assessment
- **Intent:** transactional, urgent
- **Persona:** salaried person, NRI or business owner holding a notice with a response date
- **Title:** Income Tax Notice Reply in Chennai: 143(1), 148A, Scrutiny
- **Meta:** Replies to income tax notices from Chennai: 143(1) intimations, defective returns, 142(1), scrutiny under 143(2) or 270(8), reassessment under 148A or 281.
- **H1:** Income Tax Notice Reply and Scrutiny Support in Chennai (keep wording)
- **H2s:** What should you do first when a notice arrives? / Which section is your notice, under the 1961 or the 2025 Act? / How do you answer a 143(1) intimation? / How does faceless scrutiny work? / How do you reply to a reassessment notice? / What if your refund was adjusted against an old demand? / What documents should you keep ready? / Can an NRI reply from abroad? / What happens after an adverse order?
- **H3s:** 139(9); 142(1); 143(2) / 270(8); 148A / 281; 245; 270A / 439 penalty; rectification; appeal
- **FAQs (9):** How do I know a notice is genuine? / 143(1) or 143(2): what is the difference? / Does the 2025 Act change how I reply to an old notice? / What is faceless assessment? / What if I ignore a scrutiny notice? / Can I challenge a refund adjustment? / How long do I have to appeal? / Do NRIs get notices too? / Can I reply myself?
- **Links in:** `/direct-tax`, `/income-tax-return-filing-chennai`, `/nri-tax-services`, `/blog/why-income-tax-notices-issued`, `/blog/safe-cash-deposit-limit`, `/gst-notice-reply-chennai`
- **Links out:** `/income-tax-assessment-appeals-chennai`, `/income-tax-return-filing-chennai`, `/income-tax-consultant-for-hni-chennai`, `/nri-tax-services`, `/blog/income-tax-act-2025-section-mapping`
- **External (3):** incometax.gov.in (e-Proceedings and notice authentication); incometaxindia.gov.in (Act text); incometaxindia.gov.in (faceless assessment scheme) [VERIFY current notification]
- **CTA:** "Send the notice details on WhatsApp" / "Call +91 72001 49711" / "Book a 15-minute call"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in an income tax notice reply. / Section printed on the notice: / Tax year it relates to: / Response due date: / Individual, NRI or business: / (Sent from csrushil.com/income-tax-notice-reply-chennai)
- **Word target:** 3,000 to 3,400 (now about 3,250 with 18 H2s; restructure, not extend)
- **Schema:** S, F, B, W
- **3 biggest changes vs current page:**
  1. Show the 2025 Act number next to every 1961 number already mapped (270(8), 281, 411(12), 439); the page explains the old numbers only.
  2. Merge 18 H2s into 9 with H3s per section, so the first screen answers "what to do first".
  3. Add the notice prefill (section, year, due date); it decides urgency on the first reply.

### O26. `/gst-registration-chennai` (existing)
- **GSC:** 332 / 4 / 30.6. Queries: gst registration in chennai (104, 36.4), gst registration fees by ca (14, 14.8), gst registration fees in chennai (14, 69.3), online gst registration in tamil nadu (9, 62.8), gst registration online in chennai (7, 67.3).
- **Primary keyword:** GST registration in Chennai
- **Secondary:** online gst registration tamil nadu; gst registration documents; gst registration query reply; voluntary gst registration
- **Intent:** transactional
- **Persona:** new proprietor, startup or seller crossing the threshold or selling online
- **Title:** GST Registration in Chennai | CA Firm in Anna Nagar (keep, 51)
- **Meta:** Apply for GST registration in Chennai with a CA firm in Anna Nagar: eligibility check, documents, ARN tracking and replies to officer queries in REG-04.
- **H1:** GST Registration in Chennai (keep)
- **H2s:** Who needs GST registration in Tamil Nadu? / Should you register voluntarily below the threshold? / Which documents do you need? / How long does registration take? / Why do officers raise queries, and how are they answered? / What happens after you get a GSTIN? / How is the work quoted?
- **H3s:** Threshold for goods and services in Tamil Nadu [VERIFY on gst.gov.in]; e-commerce sellers; Aadhaar authentication; REG-03 and REG-04
- **FAQs (9):** What is the turnover limit in Tamil Nadu? / Can I register voluntarily? / What documents are needed? / How long does it take? / Why do officers raise queries? / What returns follow? / Is there a government fee for GST registration? (No government fee) / Do I need the company registered first? / What if I already have a notice?
- **Links in:** `/company-registration-chennai`, `/private-limited-company-incorporation-chennai`, `/proprietorship-registration-chennai`, `/blog/gst-registration-after-company-incorporation`, `/blog/gst-threshold-is-a-trigger`, Brief B33 guide
- **Links out:** `/gst-return-filing-chennai`, `/gst-notice-reply-chennai`, `/goods-and-services-tax`, `/gst-return-filing-for-ecommerce-sellers`, `/blog/gst-threshold-is-a-trigger`
- **External (3):** gst.gov.in (new registration); cbic-gst.gov.in (CGST Act section 22 and rules); tnvat / ctd.tn.gov.in (Tamil Nadu Commercial Taxes) [VERIFY URL]
- **CTA:** "Send your GST details on WhatsApp" / "Call +91 72001 49711" / "Visit the Anna Nagar office"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in GST Registration. / Business type (proprietor, firm, company): / Goods, services or both: / Selling online or across states (yes/no): / Expected yearly turnover: / Place of business owned or rented: / (Sent from csrushil.com/gst-registration-chennai)
- **Word target:** 2,000 to 2,400 (now about 1,400)
- **Schema:** S, F, B, W
- **3 biggest changes vs current page:**
  1. Remove "Free consultation" from the meta description and "free 15-minute consultation" from the body (rule 5; this is the only service page with the word in its meta).
  2. Replace the sub-service line "Free consultation." and the "best way to avoid delays" phrase with factual wording.
  3. Answer the fee queries (28 impressions) with "there is no government fee for GST registration", cited to gst.gov.in, never the firm's fee.

### O27. `/gst-return-filing-chennai` (existing)
- **GSC:** 129 / 1 / 8.5. Queries: gst return filing in chennai (41, 11.8), gst filing chennai (3, 42.0), gst late fee calculator (8, 19.6), gst interest calculator (8, 18.3), late fee calculator for gstr 3b (5, 23.0).
- **Primary keyword:** GST return filing in Chennai
- **Secondary:** gstr-1 gstr-3b filing; gstr-3b late fee; qrmp scheme; gstr-9 filing; gstr-2b reconciliation
- **Intent:** transactional, recurring
- **Persona:** small business or professional with monthly or quarterly GST returns
- **Title:** GST Return Filing in Chennai: GSTR-1, 3B and 9
- **Meta:** GST return filing in Chennai: GSTR-1, GSTR-3B, QRMP, CMP-08, GSTR-4 and GSTR-9, with GSTR-2B reconciliation before each filing. Due dates and late fees.
- **H1:** GST Return Filing in Chennai (keep)
- **H2s:** Which GST returns does your business file, and when? / What does reconciliation with GSTR-2B involve? / What happens if a return is late? / How are late fee and interest worked out? / Who can use QRMP? / Is GSTR-9 compulsory for you? / What if you are already behind or holding a notice?
- **H3s:** Monthly; quarterly (QRMP and IFF); composition (CMP-08, GSTR-4); annual (GSTR-9, 9C); late fee calculator
- **FAQs (8):** What are the due dates for a monthly filer? / Who can opt for QRMP? / What is the GSTR-3B late fee? / Is GSTR-9 compulsory? / Can I file an old missed return? / Why is my ITC lower than my purchases? / What do composition taxpayers file? / What should a new shop get right before its first return?
- **Links in:** `/gst-registration-chennai`, `/goods-and-services-tax`, all `/gst-return-filing-for-*` pages, `/tools/gst-late-fee-interest-calculator`, Brief B34 and B37 guides
- **Links out:** `/tools/gst-late-fee-interest-calculator`, `/gst-notice-reply-chennai`, `/gst-return-filing-for-ecommerce-sellers`, `/blog/gstr9-annual-return-checklist`, `/blog/itc-mismatch-notices`
- **External (3):** gst.gov.in (return calendar); cbic-gst.gov.in (late fee notifications); cbic-gst.gov.in (CGST Rules on returns)
- **CTA:** "Send your GST details on WhatsApp" / "Call +91 72001 49711" / "Book a 15-minute call"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in GST Return Filing. / GSTIN state: / Monthly, quarterly or composition: / Software or how invoices are kept: / Any returns pending (how many months): / (Sent from csrushil.com/gst-return-filing-chennai)
- **Word target:** 2,200 to 2,600 (now about 1,500)
- **Schema:** S, F, B, W
- **3 biggest changes vs current page:**
  1. Turn statement headings ("GST return due dates at a glance", "Already behind on returns or holding a notice?") into answer-first question H2s.
  2. Add the late-fee and interest H2 with the calculator link, and a watch note for the 57th GST Council late-fee recommendation (update only once CBIC notifies it).
  3. Retitle with brand removed and "GST Return Filing" leading (41 impressions at 11.8 for the exact phrase).

### O28. `/gst-notice-reply-chennai` (existing)
- **GSC:** 297 / 5 / 6.3. Queries: gst show cause notice reply (20, 9.8), what happens after show cause notice (18, 6.3), gst notice reply (13, 19.9), gst notice response (5, 25.4), gst show cause notice time limit (2, 8.5), who can handle a gst show cause notice for a company in india (2, 11.5).
- **Primary keyword:** GST notice reply Chennai
- **Secondary:** gst show cause notice reply; asmt-10 reply; drc-01a reply; section 74a notice; what happens after show cause notice
- **Intent:** transactional, urgent
- **Persona:** Tamil Nadu business owner or finance head holding a GST notice with a date
- **Title:** GST Notice Reply and Show Cause Notice Support in Chennai (keep, 56)
- **Meta:** Replies to GST notices for Tamil Nadu businesses: ASMT-10, DRC-01A, DRC-01 show cause notices under sections 73, 74 and 74A, ADT-01 and RFD-08, by a CA.
- **H1:** GST Notice Reply and Show Cause Notice Support in Chennai (keep)
- **H2s:** Which notice is this, and how fast must you reply? / Is it from Tamil Nadu Commercial Taxes or CGST? / DRC-01A or DRC-01: what is the difference? / How do sections 73, 74 and 74A differ? / How is a reply drafted and filed? / What documents does each notice need? / What happens after the reply? / How do you spot a fake notice?
- **H3s:** ASMT-10; DRC-01A; DRC-01; ITC mismatch (GSTR-2B vs 3B); REG-03, REG-17, RFD-08, ADT-01; extension of time; personal hearing
- **FAQs (9):** DRC-01A or DRC-01? / How much time do I get to reply? / What if I ignore an ASMT-10? / Is a reply the same as an appeal? / State or Centre: who issues notices in Chennai? / Should I pay a DRC-01A amount or object? / What happens after a show cause notice? / Who can represent a company on a GST notice? / Can I ask for more time?
- **Links in:** `/gst-litigation-chennai`, `/goods-and-services-tax`, `/blog/section-74a-gst-notice` (669 impressions at 4.6), `/blog/after-gst-show-cause-reply`, `/blog/gst-show-cause-notice-first-48-hours`, `/blog/asmt-10-gst-scrutiny-notice-reply`, `/blog/drc-01a-gst-intimation`
- **Links out:** `/gst-litigation-chennai`, `/blog/section-74a-gst-notice`, `/blog/itc-mismatch-notices`, `/income-tax-notice-reply-chennai`, `/tools/gst-appeal-deadline-pre-deposit-calculator`
- **External (3):** cbic-gst.gov.in (CGST Act sections 73, 74, 74A); gst.gov.in (notice and order search for authenticity); cbic-gst.gov.in (DIN verification) [VERIFY page]
- **CTA:** "Send the notice details on WhatsApp" / "Call +91 72001 49711" / "Book a 15-minute call"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in a GST notice reply. / Form on the notice (ASMT-10, DRC-01A, DRC-01, other): / Issued by State or Centre: / Period covered: / Reply due date: / (Sent from csrushil.com/gst-notice-reply-chennai)
- **Word target:** 4,000 to 4,500 (now about 4,700; tighten)
- **Schema:** S, F, B, W
- **3 biggest changes vs current page:**
  1. Expand the meta (now 101 characters) to name sections 73, 74 and 74A.
  2. Add "What happens after a show cause notice?" as an H2 and FAQ (18 impressions at 6.3) and the representation FAQ; raise FAQs from 7 to 9.
  3. Reword "Guaranteed outcomes or fixed timelines" in the not-included list to "We do not promise outcomes or fixed timelines" (rule 5). Decide the pending merge of the 48-hours post (owner) before adding more notice guides.

### O29. `/gst-litigation-chennai` (existing)
- **GSC:** 435 / 9 / 7.6. Queries: gst appellate tribunal chennai (13, 8.5), gst tribunal chennai (12, 9.5), gst appeal in coimbatore (9, 18.0), gstat chennai (5, 13.0).
- **Primary keyword:** GST litigation and appeals in Chennai
- **Secondary:** gst appellate tribunal chennai; gstat chennai bench; gst appeal pre-deposit; gst first appeal time limit
- **Intent:** transactional, high value
- **Persona:** Tamil Nadu company or trader facing an adverse GST order
- **Title:** GST Litigation and GSTAT Appeals in Chennai
- **Meta:** GST show cause adjudication, first appeals and GSTAT appeals for Tamil Nadu businesses: time limits, pre-deposits, documents and representation by a CA.
- **H1:** GST Litigation and Appeals in Chennai (keep)
- **H2s:** What does GST litigation cover, stage by stage? / Which Chennai offices and forums hear your case? / What are the appeal time limits and pre-deposits? / Where does the GSTAT sit for Tamil Nadu? / How is an appeal filed online? / What documents does an appeal need? / Can a chartered accountant represent you? / What disputes are common in Tamil Nadu?
- **H3s:** Adjudication; first appeal; GSTAT State Bench; High Court (advocate); pre-deposit calculator
- **FAQs (9, trimmed from 13):** Which GSTAT benches are listed for Tamil Nadu? / How is a GSTAT appeal filed? / What is the time limit? / What fee is payable? / Can a CA represent me? / What pre-deposit is needed? / How long does an appeal take? / What should I do on receiving a show cause notice? / Which appeals go to the Principal Bench?
- **Links in:** `/gst-notice-reply-chennai`, `/goods-and-services-tax`, the six Tamil Nadu GST litigation city pages, `/blog/gst-appellate-tribunal-gstat-explained`, `/blog/eway-bill-detention-section-129-appeal`
- **Links out:** `/gst-notice-reply-chennai`, `/tools/gst-appeal-deadline-pre-deposit-calculator`, `/blog/gst-appellate-tribunal-gstat-explained`, `/gst-litigation-coimbatore`, `/blog/after-gst-show-cause-reply`
- **External (3):** cbic-gst.gov.in (CGST Act sections 107, 112, 116); gstat.gov.in (benches) [VERIFY]; gst.gov.in (APL-01 filing)
- **CTA:** "Send the order details on WhatsApp" / "Call +91 72001 49711" / "Book a 15-minute call"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in GST litigation support. / Stage (show cause, order received, appeal filed): / Date of the order or notice: / Amount of tax in dispute (range): / District: / (Sent from csrushil.com/gst-litigation-chennai)
- **Word target:** 4,000 to 4,500
- **Schema:** S, F, B, W
- **3 biggest changes vs current page:**
  1. Trim the meta (192 characters, cut in results) and add "GSTAT" to the 35-character title for the 30 tribunal impressions.
  2. Replace the "People also ask" H2 with real question H2s; trim FAQs from 13 to 9.
  3. Add the order-stage prefill so urgent appeal deadlines are visible on first contact.

### O30. `/gst-return-filing-for-ecommerce-sellers` (existing)
- **GSC:** 202 / 1 / 6.4. Queries: gst return for ecommerce sellers (4, 16.8), gst return filing for ecommerce sellers (3, 5.3), tcs interest calculator (2, 7.5).
- **Primary keyword:** GST return filing for e-commerce sellers
- **Secondary:** marketplace tcs gstr-3b; amazon flipkart settlement reconciliation; gst for online sellers; multi-state gst
- **Intent:** transactional
- **Persona:** online seller on Amazon, Flipkart, Meesho or a D2C site, often in several states
- **Title:** GST Returns for E-commerce Sellers: TCS and GSTR-1
- **Meta:** GST returns for online sellers: marketplace TCS matched into GSTR-3B, settlement reports reconciled and state-wise GSTR-1, served from Anna Nagar.
- **H1:** GST Return Filing for E-commerce Sellers (drop "in Chennai"; the buyers are statewide)
- **H2s:** Does every online seller need GST registration? / How does marketplace TCS reach your GSTR-3B? / How do you reconcile a settlement report with your returns? / What if you sell on several marketplaces or your own site? / What happens with returns and cancellations? / What records should you keep?
- **H3s:** GSTR-8 (operator) vs your returns; credit notes; multi-state GSTINs
- **FAQs (9):** Do all online sellers need GST? / What is TCS and does it reduce my tax? / What TCS rate does a marketplace collect? [VERIFY] / Which return shows marketplace sales? / Why do sales and settlements not match? / I sell on several marketplaces: what changes? / Can you file if I also sell on my own site? / How are returns and refunds to buyers handled? / Do I need a GSTIN in every state?
- **Links in:** `/gst-return-filing-chennai`, `/gst-return-filing-for-amazon-sellers`, `/blog/private-limited-company-for-ecommerce-sellers`, `/bookkeeping-services-chennai`
- **Links out:** `/gst-return-filing-for-amazon-sellers`, `/gst-registration-chennai`, `/bookkeeping-services-chennai`, `/tools/gst-late-fee-interest-calculator`
- **External (3):** cbic-gst.gov.in (CGST Act section 52); gst.gov.in (GSTR-8 and TCS credit); cbic-gst.gov.in (e-commerce FAQs) [VERIFY]
- **CTA:** "Send your seller details on WhatsApp" / "Call +91 72001 49711" / "Book a 15-minute call"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in GST returns for my online store. / Marketplaces I sell on: / States with a GSTIN: / Monthly orders (approx.): / Returns pending (yes/no): / (Sent from csrushil.com/gst-return-filing-for-ecommerce-sellers)
- **Word target:** 2,000 to 2,400 (now about 1,450)
- **Schema:** S (areaServed Tamil Nadu, India), F, B, W
- **3 biggest changes vs current page:**
  1. Click-through: 202 impressions at 6.4 bring 1 click; drop "Book a consultation online or visit our office" from the meta and name TCS and settlements.
  2. Add returns and cancellations, and multi-state GSTIN, as H2s; raise FAQs from 7 to 9.
  3. Add the marketplace prefill; link the Amazon page in the first answer to stop overlap between the two.

### O31. `/tds-return-filing-chennai` (existing)
- **GSC:** 154 / 2 / 8.4. Queries: tds interest calculator (37, 59.1), tds chennai (11, 8.0), tds filing in chennai (9, 34.7), filing tds returns on or before due dates (5, 72.4), tds filing last date (4, 61.3), late payment of tds interest (2, 9.0).
- **Primary keyword:** TDS return filing in Chennai
- **Secondary:** tds return due date; tds interest; tds late fee; form 138 140 144; tds on rent
- **Intent:** transactional, recurring
- **Persona:** employer, landlord-paying business, startup or NRI property buyer deducting tax
- **Title:** TDS Return Filing in Chennai: Forms 138, 140, 144
- **Meta:** TDS returns under the Income-tax Act, 2025: Forms 138, 140 and 144 (earlier 24Q, 26Q, 27Q), due dates, interest under section 398, late fee under 427.
- **H1:** TDS Return Filing in Chennai (keep)
- **H2s:** Which TDS statements does your business file now? / What are the quarterly due dates? / How is interest on late deduction or payment worked out? / What is the late fee for a late statement? / How do you correct a filed statement? / What must a tenant or a property buyer deduct? / What if you pay someone abroad?
- **H3s:** Form 138 (salary); Form 140 (residents); Form 144 (non-residents); Form 141 (property purchase from a resident); Form 16 and 16A; TRACES corrections
- **FAQs (9):** What are the due dates for tax year 2026-27? / Have the form numbers changed? / What interest applies on late payment? / What is the late fee? / Does a tenant in Chennai deduct TDS on rent? / How is TDS handled when buying property? / How do I correct a filed statement? / What is the penalty beyond the late fee (section 461)? [VERIFY wording] / Do you file for NRI property buyers?
- **Links in:** `/direct-tax`, `/nri-property-sale-tds-chennai`, `/form-15ca-15cb-chennai`, `/payroll-services-chennai`, `/tools/tds-interest-late-fee-calculator`, `/blog/tds-return-filing-deadlines`, `/blog/tds-on-rent`, Brief B40 guide
- **Links out:** `/tools/tds-interest-late-fee-calculator`, `/nri-property-sale-tds-chennai`, `/form-15ca-15cb-chennai`, `/payroll-services-chennai`, `/blog/tds-on-rent`
- **External (3):** incometaxindia.gov.in (sections 398, 427); tdscpc.gov.in (TRACES); incometax.gov.in (TDS forms)
- **CTA:** "Send your TDS details on WhatsApp" / "Call +91 72001 49711" / "Book a 15-minute call"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in TDS Return Filing. / TAN holder type (company, firm, individual): / Payments with TDS (salary, rent, contractors, non-residents): / Quarters pending: / Any TRACES default notice (yes/no): / (Sent from csrushil.com/tds-return-filing-chennai)
- **Word target:** 2,000 to 2,400 (now about 1,300)
- **Schema:** S, F, B, W
- **3 biggest changes vs current page:**
  1. Add an interest and late fee H2 citing sections 398 and 427 with the calculator link: 37 impressions for "tds interest calculator" land at 59 and the page never answers it.
  2. Turn the statement headings ("New TDS forms...", "Quarterly TDS statement due dates") into question H2s.
  3. Fix the FAQ array: the quarter rows ("Q1: April to June") are being read as questions; move them into the due-date table.

### O32. `/statutory-audit-chennai` (existing)
- **GSC:** 189 / 2 / 8.7. Queries: best audit firms in chennai (21, 18.3), audit firms in chennai (3, 8.0), statutory audit (2, 32.5), statutory audit checklist (10, 26.5, blog).
- **Primary keyword:** statutory audit in Chennai
- **Secondary:** audit firms in chennai; company audit chennai; caro 2020; audit for foreign-owned subsidiary; first statutory audit
- **Intent:** transactional
- **Persona:** director of a private company (domestic SME or foreign-owned subsidiary) appointing an auditor
- **Title:** Statutory Audit in Chennai for Companies and Subsidiaries
- **Meta:** Statutory audit of private companies and foreign-owned subsidiaries in Chennai: Companies Act audit, CARO 2020, Ind AS, audit trail and group instructions.
- **H1:** Statutory Audit in Chennai (keep)
- **H2s:** Which companies need a statutory audit? / What does the audit cover, start to finish? / How is the first audit of a new company handled? / Does CARO 2020 apply to your company? / What does the audit trail rule mean for your software? / How is the audit different for a foreign-owned subsidiary? / What is the timeline from year-end to AGM and AOC-4?
- **H3s:** ADT-1 appointment; independence (the auditor cannot keep the books); internal financial controls; group reporting packs
- **FAQs (9, trimmed from 15):** Is audit mandatory for a company with no business? / Who can be appointed? / Can the year-end match the parent's? / Does Ind AS apply? / Can the same firm audit the group pack and the Indian accounts? / Is CARO needed for a subsidiary? / How long does an audit take? / What if the audit deadline is missed? / What slows a first audit?
- **Links in:** `/audit-and-assurance`, `/roc-compliances`, `/india-subsidiary-compliance-cfo`, `/blog/statutory-audit-checklist`, `/blog/first-auditor-appointment-adt-1`, `/blog/documents-checklist-before-auditor-visit`
- **Links out:** `/audit-and-assurance`, `/tax-audit-chennai`, `/roc-compliances`, `/transfer-pricing-audit`, `/blog/first-auditor-appointment-adt-1`
- **External (3):** mca.gov.in (Companies Act, 2013 audit provisions); icai.org (Standards on Auditing and CARO guidance); mca.gov.in (Companies (Accounts) Rules, audit trail)
- **CTA:** "Send your company details on WhatsApp" / "Call +91 72001 49711" / "Book a 15-minute call"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in a Statutory Audit. / Company type (domestic or foreign-owned): / Financial year to be audited: / Turnover range: / Accounting software: / First audit or change of auditor: / (Sent from csrushil.com/statutory-audit-chennai)
- **Word target:** 3,000 to 3,400
- **Schema:** S, F, B, W
- **3 biggest changes vs current page:**
  1. Rebalance toward domestic SMEs: 8 of 11 H2s address foreign subsidiaries while the local query is "audit firms in chennai"; add the first-audit and domestic H2s.
  2. Trim FAQs from 15 to 9 and add the independence line (an auditor cannot audit books it keeps).
  3. Drop "Book a consultation online" from the meta and name CARO 2020 and audit trail; add the prefill.
### O33. `/audit-and-assurance` (existing)
- **GSC:** 95 / 5 / 7.4 (5.3% CTR). Queries: difference between internal audit and statutory audit tabular form (17, 13.3), internal audit vs statutory audit (7, 11.0), auditor office near me (4, 9.8), audit firms near me (3, 2.3), auditor near me (3, 15.3), statutory audit vs tax audit (4, 13.3).
- **Primary keyword:** auditors in Chennai
- **Secondary:** audit firms near me; internal audit vs statutory audit; types of audit; audit applicability thresholds
- **Intent:** commercial (choosing the audit) and local
- **Persona:** business owner told by a bank, investor or the law that an audit is needed
- **Title:** Auditors in Chennai | Statutory, Tax & Internal Audit (keep, 53)
- **Meta:** keep (158 is over the limit; trim to): Auditors in Chennai for statutory, tax, internal, stock, transfer pricing and trust audits: which audit your business needs and the thresholds.
- **H1:** Auditors in Chennai (keep)
- **H2s:** Which audit does your business need? / What are the audit thresholds at a glance? / Statutory, tax and internal audit: how do they differ? / Is internal audit mandatory for your company? / What is a stock audit, and who asks for it? / Do trusts and NGOs need an audit? / How do the audits fit together in one year?
- **H3s:** comparison table (who appoints, law, report, user); thresholds table [VERIFY each on mca.gov.in and incometaxindia.gov.in]
- **FAQs (8):** Is statutory audit compulsory for a small Pvt Ltd? / When is a tax audit needed? / Can one firm do the statutory and tax audit? / Is internal audit mandatory? / What is the difference between internal and statutory audit? / What is a stock audit? / Do trusts in Chennai need an audit? / How long does an audit take?
- **Links in:** `/`, `/statutory-audit-chennai`, `/tax-audit-chennai`, `/blog/statutory-vs-tax-vs-internal-audit`, redirect from `/blog/audit-applicability-thresholds`
- **Links out:** `/statutory-audit-chennai`, `/tax-audit-chennai`, `/transfer-pricing-audit`, `/trust`, NEW `/internal-audit-chennai` if approved (O45), `/blog/statutory-vs-tax-vs-internal-audit`
- **External (3):** mca.gov.in (Companies Act section 138 and rules); incometaxindia.gov.in (section 63 tax audit); icai.org (Standards on Internal Audit)
- **CTA:** "Send your audit question on WhatsApp" / "Call +91 72001 49711" / "Visit the Anna Nagar office"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in an audit. / Entity type (company, LLP, firm, trust): / Which audit you were asked for (if known): / Who asked (law, bank, investor): / Turnover range and year-end: / (Sent from csrushil.com/audit-and-assurance)
- **Word target:** 2,000 to 2,400 (now about 1,450)
- **Schema:** S, F, B, W
- **3 biggest changes vs current page:**
  1. Add a tabular statutory vs internal vs tax audit comparison as an H2 (the query literally asks for "tabular form": 17 impressions at 13.3).
  2. Turn "Audit applicability thresholds at a glance" and "How the different audits fit together" into question H2s with 40 to 60-word answers.
  3. Add the who-asked prefill (law, bank, investor), which tells the firm which audit is meant.

### O34. `/transfer-pricing-audit` (existing)
- **GSC:** 347 / 5 / 18.6. Queries: transfer pricing study report (48, 63.7), transfer pricing audit (10, 56.0), transfer pricing audit due date (6, 45.8), pricing audit checklist (4, 9.8). The Form 3CEB guide holds the due-date demand (2,666 impressions at 8.2).
- **Primary keyword:** transfer pricing audit and study in India
- **Secondary:** transfer pricing study report; form 48 (earlier 3ceb); transfer pricing documentation; safe harbour captive
- **Intent:** transactional, B2B
- **Persona:** CFO of an Indian subsidiary or a domestic group with related-party transactions
- **Title:** Transfer Pricing Study and Form 48 (3CEB) in India
- **Meta:** Transfer pricing study reports and the Form 48 accountant's report (earlier 3CEB): FAR analysis, benchmarking, safe harbour, master file, deadlines.
- **H1:** Transfer Pricing Audit and Documentation in India (keep)
- **H2s:** What is a transfer pricing audit in India? / Who must comply? / What changed from Form 3CEB to Form 48? / When are the filings due? / What goes into a transfer pricing study report? / Which method fits which transaction? / How is benchmarking done? / When do safe harbour rules or an APA make sense? / What are the penalties?
- **H3s:** Sections 161 to 172; Rule 84 documentation; Form 48; master file (Form 56); CbCR (Form 59); penalties under sections 428(d), 442, 457
- **FAQs (9, trimmed from 11):** Does a new subsidiary need Form 48 in year one? / Which form applies for FY 2025-26: 3CEB or 48? / What mark-up should a captive earn? / Can the parent's global report be used? / What if the TPO makes an adjustment? / Safe harbour or APA? / Do specified domestic transactions apply to Indian groups? / How long must records be kept? / Is TP audit in addition to statutory audit?
- **Links in:** `/blog/form-3ceb-due-date-applicability` (first paragraph, prominent), all subsidiary pages, `/india-subsidiary-compliance-cfo`, `/audit-and-assurance`, `/fema-rbi-compliance`, Brief B2 guide
- **Links out:** `/blog/form-3ceb-due-date-applicability`, `/india-subsidiary-compliance-cfo`, `/statutory-audit-chennai`, `/blog/income-tax-act-2025-section-mapping`, `/fema-rbi-compliance`
- **External (3):** incometaxindia.gov.in (sections 161 to 172 of the 2025 Act); incometaxindia.gov.in (Income-tax Rules, 2026: Rules 77 to 102); incometax.gov.in (Form 48 filing utility)
- **CTA:** "Send your group details on WhatsApp" / "Book a 15-minute call" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in transfer pricing support. / Parent or related-party countries: / Types of related-party transactions: / Financial year concerned: / First year of TP compliance (yes/no): / (Sent from csrushil.com/transfer-pricing-audit)
- **Word target:** 3,800 to 4,200
- **Schema:** S, F, B, W
- **3 biggest changes vs current page:**
  1. Add a "What goes into a transfer pricing study report?" H2 with a contents table: 48 impressions at 63.7 for that exact phrase.
  2. Make the link from the Form 3CEB guide prominent (first paragraph and a "need this done?" line): the guide gets 7.7 times the page's impressions.
  3. Replace "best evidence" with "strongest evidence" (rule 5 applies to the word even in a legal paraphrase); add the TP prefill.

### O35. `/roc-compliances` (existing)
- **GSC:** 132 / 1 / 15.1. Queries: roc compliance (20, 34.2), roc filing (3, 24.3), roc filing services (2, 42.0), pvt ltd compliance package (2, 60.0); ROC office demand on the guide: roc chennai (64, 6.7), roc coimbatore (134, 3.6).
- **Primary keyword:** ROC compliance in Chennai
- **Secondary:** roc filing services; aoc-4 mgt-7 due date; dir-3 kyc; llp form 8 and 11; strike off
- **Intent:** transactional, recurring
- **Persona:** director of a small private company or LLP, often behind on filings
- **Title:** ROC Compliance in Chennai: Annual Filings and Due Dates
- **Meta:** ROC filings for Tamil Nadu companies and LLPs: AOC-4, MGT-7, DPT-3, MSME-1, DIR-3 KYC, Form 8 and Form 11, event filings, late fees and catch-up.
- **H1:** ROC Compliance Services in Chennai (keep)
- **H2s:** What does a company file with the ROC each year? / What does an LLP file each year? / Which filings are triggered by events? / What does a missed deadline cost? / How is past non-compliance fixed? / Which ROC office handles your company? / When is strike off the better option?
- **H3s:** annual calendar table; additional fee rules [VERIFY on mca.gov.in]; ROC Chennai vs Coimbatore jurisdiction (link to guide); STK-2
- **FAQs (9):** What if I miss an ROC deadline? / Which filings are mandatory every year? / Do LLPs file with the ROC? / Which filings are event-based? / What is the due date for AOC-4 and MGT-7? / Does a zero-turnover company still file? / MGT-7 or MGT-7A? / Who files DPT-3 and MSME-1? / Can you fix past non-compliance?
- **Links in:** `/company-registration-chennai`, `/private-limited-company-incorporation-chennai`, `/llp-registration-chennai`, `/annual-compliance-package`, `/blog/roc-chennai-vs-roc-coimbatore`, `/blog/aoc-4-mgt-7-late-fee`, `/blog/dir-3-kyc-due-date-late-fee`, `/blog/strike-off-vs-winding-up`
- **Links out:** `/annual-compliance-package`, `/blog/roc-chennai-vs-roc-coimbatore`, `/blog/aoc-4-mgt-7-late-fee`, `/blog/llp-annual-filing-form8-form11`, `/blog/strike-off-vs-winding-up`, `/statutory-audit-chennai`
- **External (3):** mca.gov.in (V3 forms and fee rules); indiacode.nic.in (Companies Act, 2013); mca.gov.in (ROC jurisdiction list)
- **CTA:** "Send your company details on WhatsApp" / "Call +91 72001 49711" / "Book a 15-minute call"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in ROC Compliance. / Company or LLP: / Year of incorporation: / Last financial year filed with the ROC: / Any notice from the ROC (yes/no): / (Sent from csrushil.com/roc-compliances)
- **Word target:** 2,400 to 2,800 (now about 2,000)
- **Schema:** S, F, B, W
- **3 biggest changes vs current page:**
  1. Add "Which ROC office handles your company?" linking to the ROC Chennai vs Coimbatore guide (1,070 impressions at 5.0, 23 clicks) so that traffic reaches the money page.
  2. Add a catch-up H2 for companies years behind (the most common enquiry type for this service) with the "last year filed" prefill.
  3. Add the strike-off option as an H2 (the page mentions strike off; the guide gets 72 impressions at 31.4).

### O36. `/accounting-outsourcing-chennai` (existing)
- **GSC:** 645 / 4 / 39.0. Queries: outsourced accounting services (86, 50.7), accounting services in chennai (56, 44.6), accounting outsourcing (45, 47.3), accounting outsourcing companies in chennai (28, 23.5), outsource accounting services (22, 47.7), financial process outsourcing in chennai (13, 13.3), accounting outsourcing services (12, 47.4).
- **Primary keyword:** accounting outsourcing in Chennai
- **Secondary:** accounting services in chennai; outsourced accounting services; accounting outsourcing companies in chennai; finance and accounts outsourcing
- **Intent:** commercial, B2B
- **Persona:** Chennai or Tamil Nadu SME (₹2 crore to ₹100 crore) replacing an in-house accountant or a departing one
- **Title:** Accounting Outsourcing in Chennai: Books, GST, TDS, Payroll
- **Meta:** Outsource your accounts to a Chennai CA firm: bookkeeping, GST, TDS, payroll, PF and ESI, monthly MIS and year-end close in Tally, Zoho or QuickBooks.
- **H1:** Accounting Outsourcing in Chennai
- **H2s:** What does accounting outsourcing cover each month? / How is it different from bookkeeping, payroll or a virtual CFO? / How does a handover from an in-house accountant work? / What does the monthly compliance calendar look like? / How is your data and portal access kept safe? / What reports do you receive? / Which software does the team work in?
- **H3s:** Day 1 to 30 handover; monthly close; GST and TDS; payroll, PF, ESI; year-end and audit support
- **FAQs (9):** How is outsourcing different from bookkeeping? / Which software do you use? / Is it safe to share data and portal access? / Can you take over mid-year? / Do you handle payroll, PF and ESI? / What reports do we get each month? / Does outsourcing replace a CFO? / Do you visit our office or work online? / How is the work quoted?
- **Links in:** `/bookkeeping-services-chennai`, `/virtual-cfo-services`, `/payroll-services-chennai`, `/`, Brief B47 guide
- **Links out:** `/bookkeeping-services-chennai`, `/payroll-services-chennai`, `/virtual-cfo-services`, `/gst-return-filing-chennai`, `/tds-return-filing-chennai`, `/outsourced-bookkeeping-services` (for overseas businesses only)
- **External (3):** gst.gov.in (return calendar); epfindia.gov.in (PF compliance); esic.gov.in (ESI compliance)
- **CTA:** "Send your business details on WhatsApp" / "Book a 15-minute call" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in Accounting Outsourcing. / What the business does: / Monthly invoices (approx.): / Staff on payroll: / Software used: / Who keeps the books now: / (Sent from csrushil.com/accounting-outsourcing-chennai)
- **Word target:** 2,200 to 2,600 (now about 1,070, thinnest money page in the set)
- **Schema:** S (areaServed Chennai, Tamil Nadu), F, B, W
- **3 biggest changes vs current page:**
  1. Double the depth (1,070 to 2,200+ words) with the handover, data-safety and reports H2s: 645 impressions at 39 on a thin page.
  2. Separate intent from `/outsourced-bookkeeping-services` (overseas clients): this page is for Indian businesses; say so in the first 100 words and link across once.
  3. Add the handover prefill (who keeps the books now, software, staff count).

### O37. `/bookkeeping-services-chennai` (existing)
- **GSC:** 250 / 7 / 24.7. Queries: bookkeeping services in chennai (51, 28.1), accounting and bookkeeping services in chennai (16, 16.3), bookkeeping services (14, 6.7), book keeping services in chennai (7, 24.1), quickbooks bookkeeping services near me (9, 23.7).
- **Primary keyword:** bookkeeping services in Chennai
- **Secondary:** accounting and bookkeeping services chennai; cloud bookkeeping; backlog bookkeeping clean-up; tally zoho books bookkeeping
- **Intent:** transactional
- **Persona:** small business, clinic, trader or startup in Chennai without a full-time accountant
- **Title:** Bookkeeping Services in Chennai: Tally, Zoho, QuickBooks
- **Meta:** Monthly bookkeeping for Chennai businesses on Tally Prime, Zoho Books, QuickBooks or Xero: monthly close, MIS, backlog clean-up, audit-ready ledgers.
- **H1:** Bookkeeping Services in Chennai (keep)
- **H2s:** What does monthly bookkeeping include? / How is a backlog cleaned up before an audit or return? / Which software should a Chennai business use? / Is the audit trail mandatory in your software? / How long must books be kept? / How does the monthly cycle run, online or at your office? / When has a business outgrown bookkeeping?
- **H3s:** Bank and card reconciliation; GST reconciliation; marketplace settlements; MIS; US GAAP or IFRS formats for subsidiaries
- **FAQs (9, trimmed from 17):** Do I need to switch software? / How fast can a backlog be cleaned up? / Can you keep books in US GAAP or IFRS for a subsidiary? / Do you reconcile Amazon or Flipkart settlements? / What is in the monthly MIS? / Tally Prime or Zoho Books? / Is the audit trail mandatory? / How long must books be kept? / Do you work at our office or online?
- **Links in:** `/accounting-outsourcing-chennai`, `/virtual-cfo-services`, `/gst-return-filing-for-ecommerce-sellers`, `/`, redirect from `/blog/outgrown-bookkeeping-signs`
- **Links out:** `/accounting-outsourcing-chennai`, `/virtual-cfo-services`, `/statutory-audit-chennai`, `/payroll-services-chennai`, `/blog/business-personal-expenses-separate`
- **External (3):** mca.gov.in (Companies (Accounts) Rules: audit trail and retention); incometaxindia.gov.in (books of account rules); gst.gov.in (records under GST)
- **CTA:** "Send your business details on WhatsApp" / "Call +91 72001 49711" / "Visit the Anna Nagar office"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in Bookkeeping Services. / Business type: / Software used now: / Months of books pending (if any): / Monthly transactions (approx.): / (Sent from csrushil.com/bookkeeping-services-chennai)
- **Word target:** 2,000 to 2,400 (now about 1,400)
- **Schema:** S (areaServed Chennai), F, B, W
- **3 biggest changes vs current page:**
  1. Add seven question H2s (the page has none beyond the template; all depth sits in 17 FAQs).
  2. Cut FAQs from 17 to 9, moving the rest into H2 bodies.
  3. Retitle (now "Bookkeeping Services in Chennai | Cloud Accounting") with the three software names people search, and add the backlog prefill.

### O38. `/outsourced-bookkeeping-services` (existing; hub, no impressions)
- **GSC:** 0 in 3 months. Queries the hub should own (currently landing elsewhere at 47 to 70): bookkeeping outsourcing services (6, 50.5), outsourced bookkeeping services (3, 48.0), outsourced accountant (5, 37.8), virtual accountant (4, 21.0).
- **Primary keyword:** outsourced bookkeeping services from India
- **Secondary:** offshore bookkeeping; bookkeeping outsourcing services; virtual accountant; is it safe to outsource bookkeeping to india
- **Intent:** commercial, B2B, international
- **Persona:** small-business owner or accountant in the US, UK, Singapore, Australia or the UAE
- **Title:** Outsourced Bookkeeping from India for US, UK, SG, AU, UAE (keep, 57)
- **Meta:** Outsourced bookkeeping from a Chennai CA firm for businesses in the US, UK, Singapore, Australia and the UAE: how it works, security, who files what.
- **H1:** Outsourced Bookkeeping Services from India (keep)
- **H2s:** What is outsourced bookkeeping, and how does it run day to day? / Who files your taxes: the firm or your local accountant? / How does it differ by country? / How is your data kept secure? / Outsourced or in-house bookkeeper: which fits? / What decides the scope of the work? / Who is it not right for?
- **H3s:** one per market with "we prepare / your local adviser files": US (CPA), UK (accountant, MTD), Singapore, Australia (not a TPB-registered agent), UAE (not an FTA tax agent)
- **FAQs (9):** How does offshore bookkeeping work day to day? / Is it safe to outsource bookkeeping to India? / Will you file my taxes? (No; your local adviser files) / Do I still need a local accountant? / How is the work scoped and quoted? / Can you fix books that are behind? / Which software do you use? / What happens to my data if I stop? / Will Indian GST be on the invoice?
- **Links in:** `/`, `/bookkeeping-services-chennai`, each country bookkeeping page, `/blog/is-it-safe-to-outsource-bookkeeping-to-india`, `/blog/catch-up-bookkeeping-how-long-what-to-send`
- **Links out:** the five country pages, `/outsourced-accounting-for-cpa-firms`, `/outsourced-accounting-for-uk-accountants`, `/virtual-cfo-services`
- **External (3):** irs.gov (recordkeeping for small businesses); gov.uk (Making Tax Digital); iras.gov.sg (record keeping)
- **CTA:** "Send your business details on WhatsApp" / "Book a call in your time zone" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in Outsourced Bookkeeping. / Country my business is in: / Software (QuickBooks, Xero, other): / Monthly transactions (approx.): / Months behind (if any): / Who files my taxes locally: / (Sent from csrushil.com/outsourced-bookkeeping-services)
- **Word target:** 2,200 to 2,600
- **Schema:** S (areaServed US, UK, Singapore, Australia, UAE), F, B, W
- **3 biggest changes vs current page:**
  1. Owner requests indexing (it has no impressions at all) after the hub gets the inbound links listed above.
  2. Rename "What decides the cost of outsourced bookkeeping?" to "What decides the scope of the work?" and check the section carries no figures (rule 4).
  3. Add the who-files-what line per market as H3s (rule 10) and the market prefill.

### O39. `/outsourced-bookkeeping-usa` (existing; no impressions)
- **GSC:** 0. Related site queries: quickbooks bookkeeping services near me (9, 23.7), outsourcing accounting services for small business (5, 43.4), virtual accountant (4, 21.0).
- **Primary keyword:** outsourced bookkeeping for US small businesses
- **Secondary:** quickbooks online bookkeeping; catch-up bookkeeping; 1099 tracking; year-end package for cpa
- **Intent:** commercial, transactional
- **Persona:** US owner-operator (often Indian-origin) on QuickBooks Online or Xero, with a CPA who files
- **Title:** Outsourced Bookkeeping for US Small Businesses | QuickBooks (keep, 59)
- **Meta:** keep (154).
- **H1:** Outsourced Bookkeeping for US Small Businesses (keep)
- **H2s:** How does outsourced bookkeeping work for a US business? / What does the monthly close include? / How is a QuickBooks catch-up done? / How are 1099 vendors tracked for your CPA? / What does your CPA receive at year-end? / How do time zones affect turnaround? / Is it safe to send books to India?
- **H3s:** Bank feeds and reconciliation; AP and AR; sales tax data for the CPA; W-9 collection; year-end package
- **FAQs (9):** Is it safe for a US business to outsource to India? / Do you file my US taxes or 1099s? (No; your CPA files) / Can you catch up months of QuickBooks? / Do I have to switch software? / How does the time difference affect turnaround? / How is the work scoped and quoted? / How do you work with my CPA? / Do you handle sales tax filings? (Data only; filing stays in the US) / Will I be charged Indian GST?
- **Links in:** `/outsourced-bookkeeping-services`, `/india-subsidiary-for-us-companies`, `/outsourced-accounting-for-cpa-firms`, Brief B45 and B50 guides
- **Links out:** `/outsourced-bookkeeping-services`, `/outsourced-accounting-for-cpa-firms`, `/india-subsidiary-for-us-companies`, `/blog/catch-up-bookkeeping-how-long-what-to-send`
- **External (3):** irs.gov (recordkeeping); irs.gov (Form W-9 instructions); irs.gov (information returns guidance for 1099s)
- **CTA:** "Send your business details on WhatsApp" / "Book an evening IST call (US morning)" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in outsourced bookkeeping for my US business. / State and entity type (LLC, S-corp, C-corp): / Software (QuickBooks Online, Xero): / Months behind (if any): / Your CPA's year-end date: / Good time to call in your time zone: / (Sent from csrushil.com/outsourced-bookkeeping-usa)
- **Word target:** 2,000 to 2,400 (now about 1,300)
- **Schema:** S (areaServed United States), F, B, W
- **3 biggest changes vs current page:**
  1. Add seven question H2s (none beyond the template) and the year-end package table.
  2. Owner requests indexing after inbound links from the hub, the US subsidiary page and the CPA page are added.
  3. Rename the FAQ "How much does outsourced bookkeeping cost" to "How is the work scoped and quoted?" and keep the answer fee-free; add the US prefill.

### O40. `/outsourced-accounting-for-cpa-firms` (existing)
- **GSC:** 59 / 1 / 20.9. Queries: outsource tax preparation services (25, 66.0), nonresident alien tax preparation (23, 84.3, not our service), tax preparation outsourcing services (9, 62.1), tax preparation outsourcing (8, 70.1), cpa outsourcing (5, 46.4), 1120s outsourcing service (3, 95.3), outsourced bookkeeping services for cpa firms (3, 59.7).
- **Primary keyword:** outsourcing tax preparation to India for CPA firms
- **Secondary:** tax preparation outsourcing services; cpa outsourcing; 1040 1065 1120-s preparation support; offshore staff for cpa firms
- **Intent:** commercial, B2B
- **Persona:** owner or partner of a 2 to 30-person US CPA firm short of seasonal capacity
- **Title:** Outsourcing Tax Preparation to India for US CPA Firms (keep, 53)
- **Meta:** keep (159 is over; trim to): US CPA firms: 1040, 1065 and 1120-S returns prepared in your software for your review, signature and filing, plus bookkeeping, from Chennai.
- **H1:** Outsourced Accounting and Tax Prep Support for US CPA Firms (keep)
- **H2s:** What does outsourcing tax preparation to India look like? / Which returns can be prepared offshore? / What does IRS Section 7216 consent require? / Who signs and files the return? / Which engagement model fits your firm? / How do India hours overlap with US time zones? / How is client data protected? / What does a 30-60-90-day onboarding look like?
- **H3s:** 1040; 1065; 1120-S; workpapers and review notes; software (the firm's own); data controls
- **FAQs (9):** What is Section 7216 consent? / Who signs the return? (your CPA) / How is client data protected? / What engagement models exist? / What are the working hours relative to the US? / Which software do you work in? / What happens in the first 90 days? / Do you file US returns for individuals? (No) / Can you prepare 1120-S returns for S-corp clients?
- **Links in:** `/outsourced-bookkeeping-usa`, `/outsourced-bookkeeping-services`, `/nri-tax-services-usa`, `/india-subsidiary-for-us-companies`, Brief B46 guide
- **Links out:** `/outsourced-bookkeeping-usa`, `/outsourced-accounting-for-uk-accountants`, `/bookkeeping-services-chennai`, Brief B46 guide
- **External (3):** irs.gov (Section 7216 information); irs.gov (Publication 4557, safeguarding taxpayer data); irs.gov (preparer responsibilities, Circular 230)
- **CTA:** "Send your firm's details on WhatsApp" / "Book an evening IST call (US morning)" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in tax preparation support for our CPA firm. / Firm size (staff): / Return types (1040, 1065, 1120-S, bookkeeping): / Tax software used: / Season volume (approx. returns): / (Sent from csrushil.com/outsourced-accounting-for-cpa-firms)
- **Word target:** 3,200 to 3,600
- **Schema:** S (areaServed United States; audience accounting firms), F, B, W
- **3 biggest changes vs current page:**
  1. Promote Section 7216 from FAQ to an H2 (the first question a CPA asks an offshore preparer) and link the B46 guide.
  2. Trim the meta (159 characters) and keep "preparation support only" in the first sentence so individuals looking for "nonresident alien tax preparation" self-select out.
  3. Add the firm-size and software prefill; the page uses the generic message today.

---

### Proposed NEW pages (each "NEW: owner approval")

Rule 7 test for each: a real reason to exist, at least 600 words not shared with any sibling (5-word shingle check), and no keyword-variant of an existing page. None is a city, locality, pincode or country-swap page except O47 and O50, which are country pages and need owner decisions O-CA.

### O41. `/nri-company-registration-india` (NEW: owner approval)
- **Why it is not a doorway:** NRI and OCI founders follow different law from residents (FEMA Schedule 4 non-repatriable route or FDI route, KYC from abroad, resident director rule) and from foreign companies (O10). Strategy item 8a in `seo/COMPANY-REGISTRATION-LEADS-STRATEGY-2026-12.md`. Check first that O10 does not already cover NRI founders in depth; if it does, add a section there instead.
- **GSC:** no direct data; related: company registration by foreigner (6, 50.2); tracker shows NRI-linked enquiries are 4 of the last 6.
- **Primary keyword:** company registration in India for NRIs
- **Secondary:** nri start company in india; oci founder private limited; nri director private limited; non-repatriable investment
- **Intent:** transactional, high value
- **Persona:** NRI or OCI professional in the US, UK, Gulf or Singapore starting an Indian company, often with family in Tamil Nadu
- **Title:** Company Registration in India for NRIs and OCI Founders
- **Meta:** How an NRI or OCI founder registers an Indian company from abroad: repatriable or non-repatriable investment, documents, resident director, FEMA reporting.
- **H1:** Company Registration in India for NRIs and OCI Founders
- **H2s:** Can an NRI or OCI holder own and run an Indian company? / Repatriable or non-repatriable: which route fits? / What documents are needed from abroad, and how are they attested? / Who can be the resident director? / What must be reported to the RBI? / How is the founder taxed in India on salary and dividends? / What does the first year look like?
- **H3s:** NRE and NRO funding; DIN and DSC from abroad; FC-GPR where applicable; Illustration: a Dubai-based founder's set-up
- **FAQs (8):** Can an NRI be the only director? / Can an OCI holder be a shareholder? / Can I fund the company from my NRO account? / Is FC-GPR needed for an NRI investment? / Do my documents need an apostille? / Can my parent in Chennai be the resident director? / How am I taxed on dividends from the company? / Can I run it from abroad?
- **Links in:** `/company-registration-chennai`, `/company-registration-india-for-foreigners`, `/nri-tax-services`, `/blog/nri-director-private-limited-company`, Brief B12
- **Links out:** `/private-limited-company-incorporation-chennai`, `/fema-rbi-compliance`, `/nri-tax-services`, `/form-15ca-15cb-chennai`
- **External (3):** rbi.org.in (Foreign Exchange Management (Non-debt Instruments) Rules via the Master Direction); mca.gov.in (SPICe+); indiacode.nic.in (Companies Act section 149 resident director)
- **CTA:** "Send your plan on WhatsApp" / "Book a call in your time zone" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in registering an Indian company as an NRI or OCI holder. / Country I live in: / What the company will do: / Funds from NRE, NRO or abroad: / Resident director available (yes/no): / (Sent from csrushil.com/nri-company-registration-india)
- **Word target:** 2,400 to 2,800
- **Schema:** S (areaServed worldwide), F, B, W
- **Changes vs current page:** not applicable (new).

### O42. `/company-registration-for-funded-startups` (NEW: owner approval)
- **Why it is not a doorway:** a different job from plain incorporation: share capital and ESOP pool planning, Startup India recognition, investor-ready articles, PAS-3 and FC-GPR after funding. Strategy item 8b. Not tied to a city.
- **GSC:** cfo service for startup (39, 49.9); cfo services for startups (6, 43.5); no direct incorporation data.
- **Primary keyword:** company registration for startups raising funds
- **Secondary:** startup incorporation with esop; investor-ready private limited; startup india recognition; pas-3 after funding
- **Intent:** transactional, high value
- **Persona:** founder team planning a seed round within 12 months
- **Title:** Company Registration for Startups Planning to Raise Funds
- **Meta:** Incorporation built for a funding round: share capital, ESOP-ready articles, founder vesting, Startup India recognition and the filings after funding.
- **H1:** Company Registration for Startups That Plan to Raise Funds
- **H2s:** What should be decided before incorporation if you plan to raise? / How much authorised and paid-up capital makes sense? / What goes into ESOP-ready articles? / When should you apply for Startup India recognition? / What filings follow a funding round? / What changes when the investor is foreign? / What does an investor's due diligence check first?
- **H3s:** founders' agreement; SH-7 capital increase; PAS-3; FC-GPR; section 140 tax holiday; Illustration: cap table at incorporation and after seed
- **FAQs (8):** Pvt Ltd or LLP if we will raise? / How many shares should founders hold at the start? / Can ESOPs be set up at incorporation? / What is PAS-3? / Do we need Startup India recognition to raise? / What if a US fund invests? / Should we incorporate in India or abroad? / What does due diligence usually flag?
- **Links in:** `/company-registration-chennai`, `/private-limited-company-incorporation-chennai`, `/startup-india-registration-chennai`, `/virtual-cfo-services`, `/blog/esop-ready-articles-for-startups`, `/blog/shareholders-agreement-founders`, Brief B7
- **Links out:** `/startup-india-registration-chennai`, `/virtual-cfo-services`, `/fema-rbi-compliance`, `/blog/increase-authorised-capital-sh-7`, `/blog/share-allotment-after-incorporation`, `/blog/section-140-startup-tax-holiday`
- **External (3):** startupindia.gov.in (recognition); mca.gov.in (PAS-3, SH-7); incometaxindia.gov.in (section 140)
- **CTA:** "Send your startup details on WhatsApp" / "Book a 15-minute call" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in company registration for a startup planning to raise funds. / Number of founders: / Funding expected (when, India or foreign investor): / ESOP pool planned (yes/no): / City: / (Sent from csrushil.com/company-registration-for-funded-startups)
- **Word target:** 2,400 to 2,800
- **Schema:** S, F, B, W
- **Changes vs current page:** not applicable (new).

### O43. `/holding-and-subsidiary-structure-india` (NEW: owner approval)
- **Why it is not a doorway:** groups with more than one entity need related-party, transfer pricing (specified domestic transactions, section 164) and consolidation from day one; no existing page covers domestic group structures. Strategy item 8c.
- **GSC:** no GSC data; related: indian having holding company in singapore (21, 21.0) belongs to O44.
- **Primary keyword:** holding company and subsidiary structure in India
- **Secondary:** holding company india; group structure private limited; related party transactions; consolidation of accounts
- **Intent:** commercial, high value
- **Persona:** promoter family or founder running two or more businesses in Tamil Nadu
- **Title:** Holding Company and Subsidiary Structure in India
- **Meta:** A holding company with subsidiaries in India: when it helps, related-party approvals, consolidation, specified domestic transactions and tax points.
- **H1:** Holding Company and Subsidiary Structures in India
- **H2s:** When does a holding structure make sense? / How is a holding company set up over existing businesses? / What approvals do related-party transactions need? / When do consolidated accounts apply? / When do specified domestic transactions apply? / How are dividends between group companies taxed? [VERIFY] / What does the group compliance calendar look like?
- **H3s:** section 188 approvals [VERIFY]; Ind AS 110 or AS 21; section 164 threshold (₹20 crore); Illustration: two operating companies under one holding
- **FAQs (7):** Do I need a holding company? / Can an individual hold shares through a holding company? / What is a related-party transaction? / Do small groups prepare consolidated accounts? / What is a specified domestic transaction? / Can a proprietorship move under a holding company? / What does the structure cost to run in filings?
- **Links in:** `/company-registration-chennai`, `/transfer-pricing-audit`, `/statutory-audit-chennai`, `/virtual-cfo-services`
- **Links out:** `/transfer-pricing-audit`, `/roc-compliances`, `/statutory-audit-chennai`, `/blog/convert-proprietorship-to-private-limited`
- **External (3):** indiacode.nic.in (Companies Act sections 2(46), 2(87), 188); incometaxindia.gov.in (section 164); mca.gov.in (Accounting Standards notified)
- **CTA:** "Send your group details on WhatsApp" / "Book a 15-minute call" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in a holding and subsidiary structure. / Number of businesses and their types: / Who owns them now: / Main reason (succession, funding, separation of risk): / (Sent from csrushil.com/holding-and-subsidiary-structure-india)
- **Word target:** 2,200 to 2,600
- **Schema:** S, F, B, W
- **Changes vs current page:** not applicable (new).

### O44. `/overseas-direct-investment-odi` (NEW: owner approval)
- **Why it is not a doorway:** outbound investment by Indian residents is a separate regime (Foreign Exchange Management (Overseas Investment) Rules and Regulations, 2022) with a different buyer (Indian founder setting up a Singapore, US or UAE company) from every inbound page. The ODI content now sits inside the Singapore subsidiary page and the FEMA page, where it confuses intent.
- **GSC:** indian companies incorporated in singapore (22, 21.4), indian having holding company in singapore (21, 21.0), form fc odi (2, 23.0), fema filings for inbound and outbound investments (3, 15.3).
- **Primary keyword:** overseas direct investment (ODI) by Indian residents
- **Secondary:** indian company holding company in singapore; odi form fc; overseas investment rules 2022; indian founder us company
- **Intent:** transactional, high value
- **Persona:** Indian resident founder or Indian company setting up or acquiring an entity abroad
- **Title:** Overseas Direct Investment (ODI) from India: Rules, Forms
- **Meta:** How an Indian resident or company invests abroad: ODI under the 2022 rules, Form ODI filings, the annual performance report and the round-tripping test.
- **H1:** Overseas Direct Investment from India: ODI Rules, Forms and Reporting
- **H2s:** What counts as overseas direct investment? / Who can make ODI, and within what limits? / Which forms are filed, and when? / What is the annual performance report? / How does the round-tripping restriction work? / Can an Indian founder hold an Indian company through a Singapore company? / What tax points arise in India?
- **H3s:** individual vs company investor; financial commitment limits [VERIFY on rbi.org.in]; APR; late submission fee; Illustration: a Chennai founder's Singapore holding company
- **FAQs (8):** Can an individual make ODI? / What is the limit for an Indian company? / What is Form ODI? / When is the APR due? / What is round tripping? / Can I set up a US LLC as an Indian resident? / What happens if ODI reporting is late? / Do I report the foreign company in my Indian return?
- **Links in:** `/fema-rbi-compliance`, `/india-subsidiary-for-singapore-companies`, `/blog/reverse-flip-singapore-to-india`, Brief B19
- **Links out:** `/fema-rbi-compliance`, `/form-15ca-15cb-chennai`, `/blog/reverse-flip-singapore-to-india`, `/transfer-pricing-audit`
- **External (3):** rbi.org.in (Master Direction on Overseas Investment); indiacode.nic.in or egazette.gov.in (Overseas Investment Rules, 2022) [VERIFY link]; incometaxindia.gov.in (Schedule FA reporting)
- **CTA:** "Send your plan on WhatsApp" / "Book a 15-minute call" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in Overseas Direct Investment. / Investor (individual or Indian company): / Country of the foreign entity: / New entity or acquisition: / Amount range: / (Sent from csrushil.com/overseas-direct-investment-odi)
- **Word target:** 2,400 to 2,800
- **Schema:** S, F, B, W
- **Changes vs current page:** not applicable (new); afterwards trim the ODI sections on O12 and O14 to one paragraph each with a link.

### O45. `/internal-audit-chennai` (NEW: owner approval)
- **Why it is not a doorway:** internal audit is a described service with its own legal trigger (Companies Act section 138 and rule 13 of the Companies (Accounts) Rules [VERIFY]) and a different deliverable and buyer from statutory audit. Today it is one paragraph on `/audit-and-assurance`.
- **GSC:** difference between internal audit and statutory audit tabular form (17, 13.3), internal audit vs statutory audit (7, 11.0); no direct "internal audit chennai" data.
- **Primary keyword:** internal audit services in Chennai
- **Secondary:** is internal audit mandatory; section 138 internal audit; internal audit vs statutory audit; process audit
- **Intent:** commercial, B2B
- **Persona:** CFO or board of a mid-sized private company that has crossed the section 138 thresholds, or a promoter wanting controls
- **Title:** Internal Audit in Chennai: Section 138 and Process Reviews
- **Meta:** Internal audit for Chennai companies: when section 138 makes it mandatory, risk-based scope, board reporting and how it differs from statutory audit.
- **H1:** Internal Audit Services in Chennai
- **H2s:** Is internal audit mandatory for your company? / How is it different from a statutory audit? / What does a risk-based internal audit plan cover? / How often are reports made, and to whom? / Can your statutory auditor also be your internal auditor? / What does a first-year internal audit look like?
- **H3s:** thresholds table [VERIFY]; procure-to-pay; order-to-cash; payroll; inventory; IT general controls
- **FAQs (7):** Is internal audit mandatory for a private company? / Who can be appointed internal auditor? / Can the statutory auditor do it? / How often is internal audit done? / What does the report contain? / Does internal audit help with IFC reporting? / How is the work scoped?
- **Links in:** `/audit-and-assurance`, `/statutory-audit-chennai`, `/blog/statutory-vs-tax-vs-internal-audit`, Brief B43
- **Links out:** `/audit-and-assurance`, `/statutory-audit-chennai`, `/virtual-cfo-services`
- **External (3):** indiacode.nic.in (Companies Act section 138); mca.gov.in (Companies (Accounts) Rules, 2014); icai.org (Standards on Internal Audit)
- **CTA:** "Send your company details on WhatsApp" / "Book a 15-minute call" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in Internal Audit. / Company type and turnover range: / Mandatory under section 138 or voluntary: / Areas of concern: / Year-end: / (Sent from csrushil.com/internal-audit-chennai)
- **Word target:** 2,000 to 2,400
- **Schema:** S, F, B, W
- **Changes vs current page:** not applicable (new).

### O46. `/gst-refund-for-exporters-chennai` (NEW: owner approval)
- **Why it is not a doorway:** GST refunds are already named as work on `/goods-and-services-tax` and `/gst-litigation-chennai`, but the refund process (LUT, RFD-01, deficiency memos, RFD-08 replies) has its own forms and buyer (exporters). Existing guides prove demand: `/blog/tiruppur-export-refund-rejection` (76, 5.4), `/blog/lut-for-exporters` (33, 20.4).
- **GSC:** no direct query; demand evidenced by the two guides above.
- **Primary keyword:** GST refund for exporters
- **Secondary:** export refund under lut; rfd-01 refund; igst refund on exports; refund deficiency memo
- **Intent:** transactional
- **Persona:** Tamil Nadu exporter (Tiruppur knitwear, Chennai engineering, IT services) with blocked refunds
- **Title:** GST Refund for Exporters in Tamil Nadu: LUT and RFD-01
- **Meta:** GST refunds for Tamil Nadu exporters: LUT filing, refund of unutilised ITC in RFD-01, IGST refunds on goods, deficiency memos and RFD-08 notices.
- **H1:** GST Refund for Exporters in Tamil Nadu
- **H2s:** Which refund route fits your exports? / How is the LUT filed each year? / How is a refund of unutilised ITC claimed in RFD-01? / How are IGST refunds on goods processed? / Why are refunds held, and how is a deficiency memo answered? / What if the refund is rejected?
- **H3s:** Rule 89 formula [VERIFY on cbic-gst.gov.in]; services exporters (FIRC/e-BRC); time limit; appeal route
- **FAQs (8):** Do exporters pay GST? / What is an LUT? / How long does a refund take by law? [VERIFY] / What is a deficiency memo? / Why was my refund rejected? / Can services exporters claim refunds? / Is there interest on delayed refunds? / Can a rejected refund be appealed?
- **Links in:** `/goods-and-services-tax`, `/gst-return-filing-for-import-export-businesses`, `/gst-litigation-tiruppur`, `/blog/lut-for-exporters`, `/blog/tiruppur-export-refund-rejection`, Brief B38
- **Links out:** `/gst-litigation-chennai`, `/gst-notice-reply-chennai`, `/iec-registration-chennai`, `/blog/lut-for-exporters`
- **External (3):** cbic-gst.gov.in (CGST Act section 54 and rule 89); gst.gov.in (RFD-01 and LUT filing); icegate.gov.in (IGST refund status)
- **CTA:** "Send your refund details on WhatsApp" / "Call +91 72001 49711" / "Book a 15-minute call"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in a GST refund for exports. / Goods or services: / With LUT or on payment of IGST: / Periods pending: / Any deficiency memo or rejection (yes/no): / (Sent from csrushil.com/gst-refund-for-exporters-chennai)
- **Word target:** 2,200 to 2,600
- **Schema:** S (areaServed Tamil Nadu), F, B, W
- **Changes vs current page:** not applicable (new).

### O47. `/outsourced-bookkeeping-canada` (NEW: owner approval, decision O-CA)
- **Why it is not a doorway:** Canada has its own tax system (GST/HST, CRA payroll remittances, T4 and T2 deadlines handled by a Canadian accountant) and is named in the daily-enquiries plan as the next Track B build after owner approval. It needs 600+ words unshared with the other country pages.
- **GSC:** Canada 60 impressions a month site-wide (O-CA evidence); no bookkeeping query yet.
- **Primary keyword:** outsourced bookkeeping for Canadian small businesses
- **Secondary:** quickbooks bookkeeping canada; gst hst bookkeeping; offshore bookkeeper canada
- **Intent:** commercial
- **Persona:** Canadian small-business owner or CPA (Canada) firm on QuickBooks Online or Xero
- **Title:** Outsourced Bookkeeping for Canadian Small Businesses
- **Meta:** Monthly QuickBooks Online or Xero bookkeeping for Canadian businesses, GST/HST-ready records and a year-end package for your Canadian accountant.
- **H1:** Outsourced Bookkeeping for Canadian Small Businesses
- **H2s:** How does outsourced bookkeeping work for a Canadian business? / What records does GST/HST reporting need? / Who files with the CRA: the firm or your accountant? / How are payroll records kept for remittances? / How do Canadian and Indian hours overlap? / How is data kept secure?
- **H3s:** bank reconciliation; AP and AR; GST/HST working papers; year-end package; we prepare, your Canadian accountant files
- **FAQs (7):** Do you file my GST/HST or T2 return? (No) / Can you work in QuickBooks Online Canada? / How do time zones work? / Can you catch up months of books? / Is it safe to send data to India? / How is the work scoped? / Will Indian GST appear on the invoice?
- **Links in:** `/outsourced-bookkeeping-services`, `/nri-tax-services` (Canada section)
- **Links out:** `/outsourced-bookkeeping-services`, `/outsourced-bookkeeping-usa`, `/virtual-cfo-services`
- **External (3):** canada.ca (CRA GST/HST records); canada.ca (keeping records); canada.ca (payroll remittances)
- **CTA:** "Send your business details on WhatsApp" / "Book an evening IST call" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in outsourced bookkeeping for my Canadian business. / Province: / Software: / Months behind (if any): / Who files your returns in Canada: / (Sent from csrushil.com/outsourced-bookkeeping-canada)
- **Word target:** 1,800 to 2,200
- **Schema:** S (areaServed Canada), F, B, W
- **Changes vs current page:** not applicable (new).

### O48. `/foreign-income-and-assets-tax-india` (NEW: owner approval)
- **Why it is not a doorway:** resident taxpayers with foreign RSUs, foreign bank accounts or foreign pensions face Schedule FA, foreign tax credit (Form 67 [VERIFY 2025 Act form number]) and Black Money Act exposure, a different buyer from NRIs (O15) and from general HNI filing. Check overlap with `/income-tax-consultant-for-hni-chennai` first; if it covers this in depth, add a section there instead.
- **GSC:** how rsu taxation india applies to senior executives (12, 6.8); `/blog/foreign-rsu-tax-schedule-fa-chennai` 62 / 2 / 6.0.
- **Primary keyword:** tax on foreign income and assets for Indian residents
- **Secondary:** schedule fa filing; foreign rsu tax india; foreign tax credit india; returning nri foreign assets
- **Intent:** transactional
- **Persona:** Chennai employee of a multinational holding US or UK RSUs; returning NRI after RNOR ends
- **Title:** Foreign Income and Assets Tax for Indian Residents
- **Meta:** Indian residents with foreign RSUs, bank accounts or pensions: Schedule FA, foreign tax credit, the RNOR window and what happens if assets are left out.
- **H1:** Tax on Foreign Income and Foreign Assets for Indian Residents
- **H2s:** Who must report foreign assets in the Indian return? / How are foreign RSUs and ESPPs taxed? / How is foreign tax credit claimed? / What changes during the RNOR years? / What happens if Schedule FA is missed? / Which documents are needed from the foreign employer or bank?
- **H3s:** calendar-year reporting period; vest and sale; Illustration: a Chennai employee's US RSU vest and sale
- **FAQs (7):** Do I report RSUs that have not vested? / What period does Schedule FA cover? / Can I claim credit for US tax withheld? / I am RNOR: do I report foreign assets? / What if I forgot Schedule FA last year? / Is a foreign bank account with a small balance reportable? / Do you file my foreign return? (No)
- **Links in:** `/nri-tax-services`, `/nri-tax-services-singapore`, `/income-tax-return-filing-chennai`, `/blog/foreign-rsu-tax-schedule-fa-chennai`, `/blog/rnor-status-returning-nri`, Brief B32
- **Links out:** `/income-tax-return-filing-chennai`, `/income-tax-consultant-for-hni-chennai`, `/income-tax-notice-reply-chennai`, `/blog/rnor-status-returning-nri`
- **External (3):** incometaxindia.gov.in (Schedule FA instructions); incometaxindia.gov.in (Black Money Act text) [VERIFY]; incometax.gov.in (foreign tax credit form)
- **CTA:** "Send your details on WhatsApp" / "Call +91 72001 49711" / "Book a 15-minute call"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in reporting foreign income or assets. / Foreign assets held (RSUs, bank account, pension, property): / Country: / Resident, RNOR or returning this year: / Tax year: / (Sent from csrushil.com/foreign-income-and-assets-tax-india)
- **Word target:** 2,200 to 2,600
- **Schema:** S, F, B, W
- **Changes vs current page:** not applicable (new).

### O49. `/india-subsidiary-payroll-and-benefits` (NEW: owner approval)
- **Why it is not a doorway:** foreign parents ask how to set up PF, ESI, gratuity, professional tax and group health cover for Indian staff; `/payroll-services-chennai` serves Chennai SMEs, not a parent abroad. Build only if a section on O11 to O13 cannot carry it (see their changes); otherwise drop this proposal.
- **GSC:** singapore company india subsidiary health insurance (22, 73.2), us company india subsidiary employee benefits setup (5, 25.6), how should a uk company set up employee benefits for its india subsidiary (1, 3.0).
- **Primary keyword:** India subsidiary employee benefits and payroll
- **Secondary:** india subsidiary health insurance; pf esi registration subsidiary; gratuity india subsidiary; payroll india for foreign company
- **Intent:** transactional, B2B
- **Persona:** HR or finance lead at a foreign parent hiring its first 5 to 50 staff in India
- **Title:** Payroll and Employee Benefits for an India Subsidiary
- **Meta:** Payroll and statutory benefits for an Indian subsidiary: PF, ESI, gratuity, professional tax, TDS on salary and group health cover, run from Chennai.
- **H1:** Payroll and Employee Benefits for a Foreign-Owned Indian Subsidiary
- **H2s:** Which statutory benefits must an Indian employer provide? / When do PF and ESI registration apply? / How does gratuity work, and should it be funded? / Is group health insurance required or customary? / How is TDS on salary handled (Form 138)? / What does the monthly payroll calendar look like?
- **H3s:** registrations; monthly remittances; Form 16; employment contracts (advocate's work, noted); Illustration: first 10 hires
- **FAQs (7):** Is PF compulsory for a new subsidiary? / When does ESI apply? / Is group health insurance mandatory? / How is gratuity calculated? / What is professional tax in Tamil Nadu? / Can an EOR handle this instead? / Who issues Form 16?
- **Links in:** O11, O12, O13, `/payroll-services-chennai`, `/eor-vs-subsidiary-india`, Brief B18
- **Links out:** `/payroll-services-chennai`, `/tds-return-filing-chennai`, `/india-subsidiary-compliance-cfo`, `/eor-vs-subsidiary-india`
- **External (3):** epfindia.gov.in; esic.gov.in; labour.gov.in (Code on Social Security, 2020) [VERIFY status and URL]
- **CTA:** "Send your hiring plan on WhatsApp" / "Book a call in your time zone" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in payroll and benefits for our Indian subsidiary. / Parent country: / Staff planned in India (12 months): / Cities where staff will work: / Current payroll provider (if any): / (Sent from csrushil.com/india-subsidiary-payroll-and-benefits)
- **Word target:** 2,000 to 2,400
- **Schema:** S, F, B, W
- **Changes vs current page:** not applicable (new).

### O50. `/nri-tax-services-canada` (NEW: owner approval; HELD)
- **Status:** HELD. Owner decision O-CA recommends a Canada section in `/nri-tax-services` first (about 60 impressions a month, below the 300-per-28-days rule). This outline is ready for the day Canada passes that rule and the owner says yes.
- **Why it would not be a doorway:** the India-Canada DTAA, Canadian foreign tax credit on the T1, and RRSP/TFSA questions on return differ from every other country page.
- **GSC:** Canada 60 impressions a month site-wide; no Canada NRI query in the 3-month export.
- **Primary keyword:** India tax for NRIs in Canada
- **Secondary:** nri tax canada india; india canada dtaa; nro interest canada
- **Intent:** transactional
- **Persona:** Indian-origin resident of Toronto, Brampton or Vancouver with Indian rent, deposits or property
- **Title:** India Tax for NRIs in Canada: ITR, DTAA, Property TDS
- **Meta:** Indian tax for NRIs in Canada: ITR filing, India-Canada DTAA with Form 41, NRO interest, Chennai property TDS and records for your Canadian accountant.
- **H1:** India Tax for NRIs in Canada
- **H2s:** Do NRIs in Canada file in India? / How does the India-Canada DTAA apply? / What does your Canadian accountant need from India? / How is a Chennai property sale handled from Canada? / How do the tax years line up? / When can we talk in Canadian hours?
- **H3s:** NRE vs NRO; foreign tax credit evidence; return to India and RNOR
- **FAQs (6):** Do I file in India if TDS was deducted? / Is NRE interest taxable in Canada? / How do I claim credit for Indian tax in Canada? (with your Canadian accountant) / What TDS applies to a Chennai flat sale? / How much can I repatriate? / Do you file my Canadian return? (No)
- **Links in:** `/nri-tax-services`
- **Links out:** `/nri-property-sale-tds-chennai`, `/form-15ca-15cb-chennai`, `/nri-tax-services`
- **External (3):** incometaxindia.gov.in (India-Canada DTAA); canada.ca (foreign tax credit); incometax.gov.in (Form 41)
- **CTA:** "Send your details on WhatsApp" / "Book an evening IST call" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in Indian tax help as an NRI in Canada. / Province: / Indian income (rent, NRO interest, property sale): / Tax year: / (Sent from csrushil.com/nri-tax-services-canada)
- **Word target:** 1,800 to 2,200
- **Schema:** S (areaServed Canada), F, B, W
- **Changes vs current page:** not applicable (new, HELD).

---
## Part B. Content briefs for blog guides

Checked against `BLOG_INDEX` in `src/lib/blog.ts` (102 entries) and the 301 list in `next.config.ts`. Where a post already exists, the brief is an **UPDATE** of that post (same URL, `updated` date in the index, title, description and excerpt kept identical in both places). Topics whose old post was retired by a 301 (old vs new regime, the area posts, the cash-flow framework) are not re-briefed. Every guide carries Article + Person (CA Rushil C S) + FAQPage + BreadcrumbList schema, 5 FAQs, a CA review sheet before publishing (O-REVIEW-SIGNOFF), one contextual `PostLink` to the money page in the first 150 words and a closing "Need this done?" line with the page's WhatsApp CTA. Worked numbers are labelled "Illustration". No prices.

Format: **Query** (3-month impressions, position, or "no GSC data") / **Angle** / **Outline** / **Verify** / **Links** / **Words** / **Supports**.

**B1. UPDATE `/blog/form-3ceb-due-date-applicability`: "Form 3CEB Due Date and Applicability (Now Form 48)"**
- Query: 3ceb due date (166, 8.7); form 3ceb due date (131, 9.9); 3ceb (110, 9.7); 3ceb applicability (66, 8.3). Page: 2,666 / 12 / 8.2, CTR 0.45%.
- Angle: the single largest impression source on the site has the lowest CTR; answer the date in the first line and show both form names.
- Outline: due date answer box (FY 2025-26 under Form 3CEB; tax year 2026-27 under Form 48, one month before the return due date) / who must file / applicability table / late fee under section 428(d) / documents / FAQs.
- Verify: incometaxindia.gov.in (section 172, Rule 85); CBDT extension notifications for FY 2025-26 [VERIFY].
- Links: out to `/transfer-pricing-audit` (first paragraph), `/blog/income-tax-act-2025-section-mapping`; in from `/transfer-pricing-audit`, subsidiary pages.
- Words: keep about current length; rewrite title (under 60) and meta for CTR. Supports O34.

**B2. NEW: "What Goes into a Transfer Pricing Study Report in India"**
- Query: transfer pricing study report (48, 63.7); pricing audit checklist (4, 9.8).
- Angle: a contents-by-section walk-through of the Rule 84 documentation, with what each section proves.
- Outline: what the study is vs the Form 48 report / Rule 84 contents table / FAR analysis / method selection / benchmarking and databases / Illustration: a captive IT service provider / when the parent's global file is not enough / FAQs.
- Verify: incometaxindia.gov.in (section 171, Rule 84, Rules 77 to 81).
- Links: `/transfer-pricing-audit`, `/blog/form-3ceb-due-date-applicability`, `/india-subsidiary-compliance-cfo`.
- Words: 1,800. Supports O34.

**B3. UPDATE `/blog/statutory-audit-checklist`: "Statutory Audit Checklist for Private Companies"**
- Query: statutory audit checklist (10, 26.5). Page: 43 / 0 / 12.5.
- Angle: a downloadable-style checklist by audit stage, for domestic SMEs.
- Outline: before year-end / at year-end / during fieldwork / after the report (AOC-4) / audit trail check / FAQs.
- Verify: mca.gov.in (Companies (Accounts) Rules audit trail; AOC-4 timeline).
- Links: `/statutory-audit-chennai`, `/blog/documents-checklist-before-auditor-visit`, `/roc-compliances`.
- Words: 1,400. Supports O32.

**B4. NEW: "How to Hire a Part-Time CFO in India: Scope, Hours and Questions to Ask"**
- Query: hire a part time cfo (179, 53.1); part time cfo for hire (85, 40.5); hire a virtual cfo (86, 48.5); hire virtual cfo in india (32, 42.0).
- Angle: a buyer's checklist, not a definition piece (the definitions sit in `/blog/part-time-vs-shared-vs-virtual-cfo`).
- Outline: signs you need one / scope by stage table / hours a month and what drives them / 12 questions to ask before signing / what the engagement letter should fix / red flags / FAQs.
- Verify: icai.org (engagement standards; independence where the CFO firm also audits).
- Links: `/virtual-cfo-services`, `/blog/part-time-vs-shared-vs-virtual-cfo`, `/blog/ca-engagement-letter-what-it-should-cover`.
- Words: 1,800. Supports O3.

**B5. UPDATE `/blog/what-virtual-cfo-reviews-monthly`: "What a Virtual CFO Reviews Every Month"**
- Query: cfo support services (97, 58.0); shared cfo services (343, 57.1). Page: 6 / 0 / 4.8.
- Angle: turn the post into the month-end calendar a shared CFO runs (day 1 to day 15), naming each report.
- Outline: the monthly calendar table / MIS pack contents / cash and working capital review / compliance oversight / board pack / FAQs.
- Verify: no statutory claims beyond GST and TDS due dates (gst.gov.in, incometaxindia.gov.in).
- Links: `/virtual-cfo-services`, `/blog/cash-flow-not-profit-business-failure`.
- Words: expand to 1,500. Supports O3.

**B6. NEW: "Running the Finance Function of a Foreign-Owned Startup in India"**
- Query: cfo services for foreign companies in india (45, 68.4); accounting and cfo services (18, 56.9).
- Angle: the cross-border CFO guide named in the 30 Nov plan: who does what between the parent, the Indian entity and its advisers.
- Outline: the year-one finance stack / monthly parent reporting / FEMA, TP and ROC deadlines in one calendar / intercompany invoicing and TDS / audit readiness / Illustration: a 15-person engineering subsidiary / FAQs.
- Verify: rbi.org.in (FC-GPR, FLA); incometaxindia.gov.in (sections 161 to 172); mca.gov.in.
- Links: `/india-subsidiary-compliance-cfo`, `/fema-rbi-compliance`, `/transfer-pricing-audit`.
- Words: 2,000. Supports O4.

**B7. NEW: "Financial Due Diligence: What Investors Check in an Indian Startup"**
- Query: cfo service for startup (39, 49.9); cfo services for startups (6, 43.5).
- Angle: the founder's pre-round checklist from the CA's side.
- Outline: cap table and share allotment records / ROC filings / GST and TDS history / revenue recognition / related parties / employee costs and ESOPs / FEMA where money is foreign / FAQs.
- Verify: mca.gov.in (PAS-3, SH-7); rbi.org.in (FC-GPR).
- Links: `/virtual-cfo-services`, NEW O42 if approved, `/blog/share-allotment-after-incorporation`, `/blog/esop-ready-articles-for-startups`.
- Words: 1,800. Supports O3 and O42.

**B8. UPDATE `/blog/government-fees-company-registration`: "Government Fees to Register a Company in India"**
- Query: company registration fees (39, 35.5); pvt ltd company registration govt fees (20, 42.7); company registration fees in india (19, 36.0); company incorporation fees mca (17, 51.2). Page: 876 / 4 / 13.9, CTR 0.46%.
- Angle: statutory fees only (MCA fee schedule, Tamil Nadu stamp duty), cited; never the firm's fee.
- Outline: answer table by authorised capital / stamp duty for Tamil Nadu / DSC and PAN-TAN costs set by third parties stated as "set by the provider" without figures where not official / the fee calculator / FAQs.
- Verify: mca.gov.in (Companies (Registration Offices and Fees) Rules); Tamil Nadu stamp schedule [VERIFY].
- Links: `/company-registration-chennai`, `/tools/company-registration-government-fee-calculator`, `/blog/tamil-nadu-stamp-duty-company-incorporation`.
- Words: keep; rewrite title and meta for CTR (strategy item 2). Supports O5.

**B9. UPDATE `/blog/company-name-rejection-reasons`: "Why Company Names Get Rejected by the MCA"**
- Query: page 798 / 4 / 4.9, CTR 0.5%.
- Angle: CTR fix plus a "check before you file" table.
- Outline: common rejection reasons with the rule each breaks / pre-check steps / what to do after a rejection / FAQs.
- Verify: mca.gov.in (Companies (Incorporation) Rules, rule 8 and 8A [VERIFY]).
- Links: `/private-limited-company-incorporation-chennai`, `/blog/spice-plus-incorporation-explained`.
- Words: keep; new title and meta. Supports O6.

**B10. UPDATE `/blog/private-limited-company-registration-documents`: "Documents Required for Private Limited Company Registration"**
- Query: pvt ltd company registration documents required (18, 3.6); documents required for company registration (11, 73.2); company registration documents (10, 86.1). Page: 220 / 4 / 21.3.
- Angle: one table per person type (Indian director, NRI director, foreign director, registered office).
- Outline: director documents / shareholder documents / registered office proof / NRI and foreign attestation / common rejections / FAQs.
- Verify: mca.gov.in (SPICe+ instructions).
- Links: `/private-limited-company-incorporation-chennai`, `/blog/nri-director-private-limited-company`, `/blog/registered-office-at-home-company`.
- Words: expand to 1,500. Supports O6.

**B11. NEW: "Foreign Company Registration in India: Subsidiary, LLP, Branch or Liaison Office"**
- Query: foreign company registration in india (47, 77.0); how to register a foreign company in india (10, 51.8); foreign business registration india (5, 58.2); register a foreign business in india (3, 57.0).
- Angle: a decision guide comparing the four entry routes on control, tax, RBI approval and exit.
- Outline: comparison table / automatic vs approval route / when a branch or liaison office needs RBI approval / steps for a wholly owned subsidiary / reporting after the money arrives / FAQs.
- Verify: rbi.org.in (Master Direction on Foreign Investment; branch and liaison office directions); dpiit.gov.in (FDI policy) [VERIFY edition].
- Links: `/company-registration-india-for-foreigners`, `/eor-vs-subsidiary-india`, the four subsidiary pages.
- Words: 2,000. Supports O10.

**B12. UPDATE `/blog/nri-director-private-limited-company`: "Can an NRI Be a Director or Shareholder of an Indian Company?"**
- Query: company registration by foreigner (6, 50.2); no direct GSC data for the post.
- Angle: add the shareholding side (repatriable vs non-repatriable investment) to the existing director content.
- Outline: director rules / resident director requirement / NRI shareholding routes / funding from NRE or NRO / reporting / FAQs.
- Verify: rbi.org.in (Non-debt Instruments rules, Schedule 4 [VERIFY]); indiacode.nic.in (Companies Act section 149).
- Links: NEW O41 if approved, else `/company-registration-india-for-foreigners`; `/nri-tax-services`.
- Words: expand to 1,600. Supports O41.

**B13. NEW: "Form C for Partnership Firms in Tamil Nadu: When and How to File Changes"**
- Query: form c for partnership firm tamil nadu (39, 7.7); form c for partnership firm (7, 8.6).
- Angle: the change-filing companion to registration: partner joins, leaves, address or name changes.
- Outline: what Form C records / which changes need it / steps on tnreginet / documents / time limit [VERIFY] / effect of not filing / FAQs.
- Verify: tnreginet.gov.in; indiacode.nic.in (Indian Partnership Act, 1932, sections 60 to 63 [VERIFY]).
- Links: `/partnership-firm-registration-chennai`, `/blog/partnership-firm-registration-tamil-nadu-online`.
- Words: 1,300. Supports O7.

**B14. NEW: "Registrar of Firms in Tamil Nadu: Offices, Jurisdiction and Services"**
- Query: registrar of firms (57, 5.8); registrar of firms chennai (29, 7.6); register of firms (7, 4.9); tn firm registration (11, 2.0).
- Angle: which Registrar handles which district, and what each office does online vs in person.
- Outline: role of the Registrar / district jurisdiction table / online services on tnreginet / certified copies / FAQs.
- Verify: tnreginet.gov.in (Registrar of Firms list) [VERIFY every office].
- Links: `/partnership-firm-registration-chennai`, B13.
- Words: 1,200. Supports O7.

**B15. NEW: "Changing Partners in an LLP: Form 3, Form 4 and the LLP Agreement"**
- Query: no GSC data (named in the 30 Nov plan as a deal type).
- Angle: step-by-step for admission and exit of partners, with the filings and deadlines.
- Outline: admission vs cessation / Form 4 / supplementary agreement and Form 3 / DIN and DSC for a new designated partner / capital contribution changes / tax on exit [VERIFY] / FAQs.
- Verify: mca.gov.in (LLP Rules, Form 3 and Form 4 time limits); indiacode.nic.in (LLP Act).
- Links: `/llp-registration-chennai`, `/roc-compliances`, `/blog/llp-annual-filing-form8-form11`.
- Words: 1,400. Supports O8.

**B16. UPDATE `/blog/proprietorship-registration-tamil-nadu`: "How to Register a Sole Proprietorship in Tamil Nadu"**
- Query: proprietorship registration in tamilnadu (17, 55.9); how to register proprietorship firm in chennai (13, 44.9); sole proprietorship registration in tamilnadu (14, 57.5); how to register a proprietorship firm in tamilnadu (11, 45.6). Post: 73 / 2 / 4.8.
- Angle: keep the post's ranking, add a numbered order of registrations and link the service page in the first paragraph.
- Outline: there is no single certificate / the order of registrations table / Shops and Establishments / current account papers / when to move to an LLP or company / FAQs.
- Verify: udyamregistration.gov.in; gst.gov.in; Tamil Nadu labour department (Shops and Establishments) [VERIFY].
- Links: `/proprietorship-registration-chennai`, `/msme-udyam-registration-chennai`.
- Words: keep length; edit structure. Supports O9.

**B17. UPDATE `/blog/convert-partnership-firm-to-llp`: "Partnership Firm to LLP or Private Limited: Which Route and When"**
- Query: partnership firm registration (45, 10.8); no direct GSC data for the post.
- Angle: add a decision table (stay, LLP, company) to the existing conversion steps.
- Outline: signs a firm has outgrown partnership / LLP vs company comparison / LLP conversion steps (Schedule II) / company conversion route / tax neutrality conditions [VERIFY] / FAQs.
- Verify: indiacode.nic.in (LLP Act section 55 and Schedule II; Companies Act Part I of Chapter XXI).
- Links: `/partnership-firm-registration-chennai`, `/llp-registration-chennai`, `/private-limited-company-incorporation-chennai`.
- Words: expand to 1,700. Supports O7 and O8.

**B18. NEW: "Employee Benefits for an Indian Subsidiary: PF, ESI, Gratuity and Health Cover"**
- Query: singapore company india subsidiary health insurance (22, 73.2); us company india subsidiary employee benefits setup (5, 25.6); how should a uk company set up employee benefits for its india subsidiary (1, 3.0).
- Angle: what is statutory, what is customary, and what the parent must decide before the first hire.
- Outline: statutory benefits table / registration triggers / gratuity / group health insurance (customary, not statutory, [VERIFY]) / payroll TDS / FAQs.
- Verify: epfindia.gov.in; esic.gov.in; labour.gov.in (Code on Social Security status) [VERIFY].
- Links: O11, O12, O13, `/payroll-services-chennai`, NEW O49 if approved.
- Words: 1,700. Supports O11 to O13 and O49.

**B19. NEW: "Setting Up a Singapore Holding Company as an Indian Resident: ODI Rules"**
- Query: indian having holding company in singapore (21, 21.0); indian companies incorporated in singapore (22, 21.4); form fc odi (2, 23.0).
- Angle: the outbound route explained for founders, including the round-tripping test.
- Outline: what ODI is / limits for individuals and companies / forms and the APR / round tripping / tax in India (Schedule FA) / FAQs.
- Verify: rbi.org.in (Master Direction on Overseas Investment); Overseas Investment Rules, 2022 [VERIFY link].
- Links: NEW O44 if approved, else `/fema-rbi-compliance`; `/blog/reverse-flip-singapore-to-india`.
- Words: 1,800. Supports O44 and O14.

**B20. UPDATE `/blog/fla-return-due-date`: "FLA Return Due Date and Filing on FLAIR"**
- Query: rbi flair (12, 55.6); flair rbi (5, 43.6); flair (various, low).
- Angle: add how the FLA is filed on the RBI's FLAIR portal (registration, provisional vs audited figures).
- Outline: due date / who files / FLAIR registration steps / provisional and revised returns / late submission / FAQs.
- Verify: rbi.org.in (FLA instructions and FLAIR notice) [VERIFY].
- Links: `/fema-rbi-compliance`, `/india-subsidiary-compliance-cfo`.
- Words: expand to 1,300. Supports O14.

**B21. NEW: "Buying Property from an NRI: TAN, TDS and the Certificate the Seller Needs"**
- Query: no GSC data (a recent deal type in the tracker: TAN application).
- Angle: the resident buyer's checklist, which is the step that most often delays an NRI sale.
- Outline: why the buyer needs a TAN / TDS under section 393(2) on the full price or the certificate rate / depositing and filing Form 144 / issuing the certificate to the seller / Illustration / FAQs.
- Verify: incometaxindia.gov.in (section 393(2)); tdscpc.gov.in (TAN and Form 16A) [VERIFY form names for 2026-27].
- Links: `/nri-property-sale-tds-chennai`, `/tds-return-filing-chennai`.
- Words: 1,500. Supports O21 and O31.

**B22. NEW: "NRO Account Interest: TDS, DTAA Relief and the Indian Return"**
- Query: nro account tax calculator (8, 17.0); i have nro account (1, 4.0).
- Angle: what is deducted, what the treaty allows, and how to claim the difference back.
- Outline: NRO vs NRE vs FCNR / TDS on NRO interest / treaty rate with TRC and Form 41 / claiming a refund in the return / reporting abroad (UK, US) / FAQs.
- Verify: incometaxindia.gov.in (DTAA interest articles for the UK, US, UAE, Singapore) [VERIFY each rate].
- Links: O16, O17, `/nri-tax-services`.
- Words: 1,500. Supports O16 and O17.

**B23. NEW: "Indian Tax for NRIs in Bahrain, Qatar, Kuwait, Oman and Saudi Arabia: One Table"**
- Query: tax for nri in bahrain (32, 11.2); qatar (17, 17.3); saudi arabia (14, 19.9); kuwait (11, 22.6); oman (10, 23.6).
- Angle: one comparison table (treaty status, TRC source, common issues) instead of five thin pages (owner decision O-GCC).
- Outline: the table / Bahrain has a TIEA only / salary, NRE, NRO and property for each / returning to Tamil Nadu / FAQs (one per country).
- Verify: incometaxindia.gov.in/DTAA pages for each country.
- Links: `/nri-tax-services-gulf`, `/nri-tax-services-uae`.
- Words: 1,800. Supports O18.

**B24. UPDATE `/blog/nri-itr-filing`: "Income Tax Return Filing for NRIs: Who, Which Form, When"**
- Query: income tax return for nri (13, 19.7); income tax return in india for nri (8, 25.9); non resident indian income tax return (6, 27.8); do nri need to file tax in india (2, 52.0). Post: 79 / 1 / 25.9.
- Angle: answer-first rewrite with tax year 2026-27 dates and Form 41.
- Outline: do you need to file / which ITR form / due dates / documents / refunds to an Indian account / FAQs.
- Verify: incometax.gov.in (ITR forms for tax year 2026-27) [VERIFY].
- Links: `/nri-tax-services`, O16, O17.
- Words: expand to 1,600. Supports O15.

**B25. UPDATE `/blog/capital-gains-tax-property-sale`: "Capital Gains Tax on Property Sale"**
- Query: capital gains tax on sale of property (6, 11.0); capital gains tax on property sale (2, 23.5). Post: 507 / 10 / 4.4.
- Angle: keep the ranking, add an NRI section near the top with a link to the property page (the invisible money page).
- Outline: add "Selling as an NRI" H2 with section 393(2) TDS and the lower-deduction certificate; sections 82, 85, 86 numbers beside 54, 54EC, 54F.
- Verify: mapping file rows already cited.
- Links: `/nri-property-sale-tds-chennai` (new, first 150 words), `/form-15ca-15cb-chennai`.
- Words: plus 300. Supports O21.

**B26. NEW: "Counting Your Days in India: The 182-Day, 120-Day and Deemed-Residency Tests"**
- Query: nri status calculator (27, 50.0); nri days calculator (23, 57.0); rnor status calculator (7, 27.1); seafarer nri days calculator (2, 44.5).
- Angle: how days are counted (arrival and departure days, seafarers) with worked Illustrations, feeding the calculator.
- Outline: the basic tests / the 120-day rule and the income limit / deemed residency / seafarers / Illustration: three travel patterns / FAQs.
- Verify: incometaxindia.gov.in (residence provisions of the 2025 Act) [VERIFY section number].
- Links: `/tools/nri-residential-status-calculator`, `/nri-tax-services`, `/blog/rnor-status-returning-nri`.
- Words: 1,600. Supports O15.

**B27. NEW: "Income Tax for NRIs in Dubai: What India Taxes and What It Does Not"**
- Query: income tax for nri in dubai (7, 48.9); resident of uae (1, 5.0).
- Angle: a plain list of taxable and non-taxable items for a Dubai resident, with the deemed-residency trap.
- Outline: UAE salary / NRE and NRO / Indian rent and gains / deemed residency / TRC / returning / FAQs.
- Verify: incometaxindia.gov.in (India-UAE DTAA); tax.gov.ae (TRC) [VERIFY].
- Links: `/nri-tax-services-uae`, `/tools/nri-residential-status-calculator`.
- Words: 1,500. Supports O19.

**B28. NEW: "Selling Inherited Property in Chennai as an NRI"**
- Query: no GSC data.
- Angle: legal heirship papers, cost of acquisition for inherited property, and the TDS and repatriation steps.
- Outline: documents to establish title [advocate's role noted] / cost and holding period for inherited property / TDS and the lower-deduction certificate / exemptions / repatriation / FAQs.
- Verify: incometaxindia.gov.in (cost of acquisition rules for inherited assets) [VERIFY section]; tnreginet.gov.in.
- Links: `/nri-property-sale-tds-chennai`, `/form-15ca-15cb-chennai`.
- Words: 1,600. Supports O21.

**B29. NEW: "UK Residents: Claiming HMRC Relief for Tax Paid in India"**
- Query: nri tax consultant london (13, 22.2); nri tax advisor london (2, 12.0).
- Angle: the Indian evidence pack a UK accountant needs, by income type; the firm prepares the Indian side only.
- Outline: how foreign tax credit relief works / tax-year apportionment / evidence per income type / NRE interest / property gains / FAQs.
- Verify: gov.uk (taxed twice; Self Assessment foreign pages); incometaxindia.gov.in (India-UK DTAA).
- Links: `/nri-tax-services-uk`, `/nri-property-sale-tds-chennai`.
- Words: 1,600. Supports O16.

**B30. NEW: "Sending Money Abroad from an NRO Account: Limits, Forms 145 and 146"**
- Query: form 15ca cb (3, 9.7).
- Angle: the remittance guide named in the 30 Nov plan, using the USD 1 million limit already stated on the site.
- Outline: what can be remitted / the yearly limit / Forms 145 and 146 / bank documents / Illustration: sale proceeds remitted in two tranches / FAQs.
- Verify: rbi.org.in (remittance from NRO accounts); incometax.gov.in (Forms 145 and 146).
- Links: `/form-15ca-15cb-chennai`, `/nri-property-sale-tds-chennai`.
- Words: 1,500. Supports O22.

**B31. NEW: "Missed the Deadline? Belated, Revised and Updated Returns Under the 2025 Act"**
- Query: no GSC data; related: it filing in chennai (13, 40.6).
- Angle: the three late-filing routes compared, with dates for FY 2025-26 (1961 Act) and tax year 2026-27 (2025 Act).
- Outline: comparison table / belated return / revised return (twelve months after the tax year, Finance Act 2026, as the NRI UK page states) / updated return [VERIFY section and form] / interest under sections 423 to 425 / FAQs.
- Verify: incometaxindia.gov.in (2025 Act return provisions) [VERIFY].
- Links: `/income-tax-return-filing-chennai`, `/blog/advance-tax-deadlines`.
- Words: 1,600. Supports O23.

**B32. UPDATE `/blog/foreign-rsu-tax-schedule-fa-chennai`: "Foreign RSUs and Schedule FA for Chennai Employees"**
- Query: how rsu taxation india applies to senior executives (12, 6.8). Post: 62 / 2 / 6.0.
- Angle: add foreign tax credit and the "missed Schedule FA" section; link the new page if approved.
- Outline: add H2s on credit for US tax withheld and correcting a missed Schedule FA.
- Verify: incometaxindia.gov.in (Schedule FA instructions; foreign tax credit rules) [VERIFY form number].
- Links: NEW O48 if approved, else `/income-tax-consultant-for-hni-chennai`; `/nri-tax-services`.
- Words: plus 400. Supports O48.

**B33. NEW: "GST Registration Queries (REG-03): Why Officers Ask and How to Reply"**
- Query: gst registration in chennai (104, 36.4); online gst registration in tamil nadu (9, 62.8).
- Angle: the most common reasons Tamil Nadu applications get a query, with the document that fixes each.
- Outline: query reasons table / replying in REG-04 / time limits [VERIFY] / rejection and reapplication / FAQs.
- Verify: cbic-gst.gov.in (CGST Rules on registration); gst.gov.in.
- Links: `/gst-registration-chennai`, `/blog/gst-registration-after-company-incorporation`.
- Words: 1,400. Supports O26.

**B34. UPDATE `/blog/gst-freelancers-consultants`: "GST for Freelancers and Consultants"**
- Query: gst on professional services (7, 20.3); gst for consultancy services (2, 3.0); gst registration for consultancy services (2, 17.0). Post: 605 / 6 / 7.1, CTR 0.99%.
- Angle: CTR fix; add exports of services under LUT for freelancers with foreign clients.
- Outline: threshold answer first / export of services and LUT / invoices / returns / FAQs.
- Verify: cbic-gst.gov.in (IGST Act export of services definition).
- Links: `/gst-return-filing-chennai`, `/gst-return-filing-for-freelancers`, `/blog/lut-for-exporters`.
- Words: keep; new title and meta. Supports O27.

**B35. UPDATE `/blog/section-74a-gst-notice`: "Section 74A GST Notice"**
- Query: section 74a of cgst act time limit (2, 6.0); section 74a(9) (3, 1.0). Post: 669 / 20 / 4.6.
- Angle: keep; add a time-limit table and a link to the notice page in the first 150 words.
- Outline: add "time limits at a glance" and "who can reply for you".
- Verify: cbic-gst.gov.in (section 74A).
- Links: `/gst-notice-reply-chennai`, `/gst-litigation-chennai`.
- Words: plus 300. Supports O28.

**B36. UPDATE `/blog/gst-show-cause-notice-first-48-hours`: "First 48 Hours After a GST Show Cause Notice"**
- Query: post 162 / 0 / 7.7.
- Angle: owner decision pending on merging into `/gst-notice-reply-chennai`. If kept: CTR rewrite and a checklist format; if merged: single-hop 301 and the checklist moves into O28.
- Outline: hour-by-hour checklist / documents to pull / when to ask for time / FAQs.
- Verify: cbic-gst.gov.in.
- Links: `/gst-notice-reply-chennai`.
- Words: keep. Supports O28.

**B37. NEW: "GSTR-3B Late Fee and Interest: How They Are Calculated"**
- Query: gst late fee calculator (8, 19.6); gst interest calculator (8, 18.3); late fee calculator for gstr 3b (5, 23.0); gst interest calculator online (3, 18.0).
- Angle: the explainer behind the calculator, with Illustrations; watch note for the 57th GST Council recommendation (only after CBIC notifies).
- Outline: late fee rules / interest rules / nil returns / Illustration: three months late / FAQs.
- Verify: cbic-gst.gov.in (late fee notifications; section 50) [VERIFY current caps].
- Links: `/tools/gst-late-fee-interest-calculator`, `/gst-return-filing-chennai`.
- Words: 1,400. Supports O27.

**B38. UPDATE `/blog/lut-for-exporters`: "LUT for Exporters Under GST"**
- Query: post 33 / 0 / 20.4.
- Angle: add the refund route that follows an LUT and link the refund page if approved.
- Outline: add "Claiming the refund after exporting under LUT" and "Why refunds get held".
- Verify: cbic-gst.gov.in (rule 96A, rule 89) [VERIFY].
- Links: NEW O46 if approved, `/gst-return-filing-for-import-export-businesses`, `/blog/tiruppur-export-refund-rejection`.
- Words: plus 500. Supports O46.

**B39. UPDATE `/blog/gst-appellate-tribunal-gstat-explained`: "GST Appellate Tribunal (GSTAT) Explained"**
- Query: gst appellate tribunal chennai (13, 8.5); gst tribunal chennai (12, 9.5); gstat chennai (5, 13.0). Post: 36 / 0 / 8.3.
- Angle: add a Tamil Nadu bench section with the official listing and a link to the litigation page.
- Outline: add "Where the Tamil Nadu bench sits" and "Filing an appeal from Chennai".
- Verify: gstat.gov.in or cbic-gst.gov.in bench notification [VERIFY].
- Links: `/gst-litigation-chennai`, `/tools/gst-appeal-deadline-pre-deposit-calculator`.
- Words: plus 300. Supports O29.

**B40. NEW: "TDS Interest and Late Fee Under the Income-tax Act, 2025 (Sections 398 and 427)"**
- Query: tds interest calculator (37, 59.1); late payment of tds interest (2, 9.0); interest on late payment of tds (2, 34.5); tds late fee (2, 17.5).
- Angle: the explainer behind the TDS calculator with both old and new section numbers.
- Outline: interest for late deduction vs late payment / late fee for statements / penalty under section 461 / Illustrations / FAQs.
- Verify: incometaxindia.gov.in (sections 398, 427, 461) [VERIFY rates].
- Links: `/tools/tds-interest-late-fee-calculator`, `/tds-return-filing-chennai`.
- Words: 1,400. Supports O31.

**B41. UPDATE `/blog/tds-return-filing-deadlines`: "TDS Return Filing Due Dates"**
- Query: tds filing last date (4, 61.3); tds return filing due date (3, 70.7); tds revised return due date (3, 66.3). Post: 47 / 1 / 34.6.
- Angle: answer-first table with new form numbers (138, 140, 144).
- Outline: due-date table / form numbers / corrections / FAQs.
- Verify: incometaxindia.gov.in (TDS statement rules) [VERIFY dates].
- Links: `/tds-return-filing-chennai`, B40.
- Words: keep. Supports O31.

**B42. UPDATE `/blog/statutory-vs-tax-vs-internal-audit`: "Statutory vs Tax vs Internal Audit"**
- Query: difference between internal audit and statutory audit tabular form (17, 13.3); internal audit vs statutory audit (7, 11.0); statutory audit vs tax audit (4, 13.3). Post: 113 / 1 / 7.4.
- Angle: lead with the table the query asks for.
- Outline: comparison table first / then each audit / FAQs.
- Verify: mca.gov.in (sections 138, 139 to 143); incometaxindia.gov.in (section 63).
- Links: `/audit-and-assurance`, NEW O45 if approved.
- Words: keep. Supports O33.

**B43. NEW: "Is Internal Audit Mandatory? Section 138 Thresholds Explained"**
- Query: no direct GSC data; related audit-comparison queries above.
- Angle: who must appoint an internal auditor, who may be appointed, and what the board must do.
- Outline: thresholds table [VERIFY] / who can be appointed / scope set by the board / reporting / FAQs.
- Verify: indiacode.nic.in (Companies Act section 138); mca.gov.in (Companies (Accounts) Rules).
- Links: NEW O45 if approved, else `/audit-and-assurance`.
- Words: 1,300. Supports O45.

**B44. UPDATE `/blog/roc-chennai-vs-roc-coimbatore`: "ROC Chennai vs ROC Coimbatore"**
- Query: roc coimbatore (134, 3.6); roc chennai (64, 6.7); registrar of companies coimbatore (68, 9.0); roc tamil nadu (15, 5.1). Post: 1,070 / 23 / 5.0.
- Angle: keep; add a "what this means for your filings" block linking the ROC compliance page.
- Outline: add H2 "Which filings does each ROC handle for you?" with a link to `/roc-compliances`.
- Verify: mca.gov.in (ROC jurisdiction).
- Links: `/roc-compliances`, `/company-registration-coimbatore`.
- Words: plus 250. Supports O35.

**B45. NEW: "1099 and W-9 Tracking: What Your Bookkeeper Prepares for Your CPA"**
- Query: no GSC data.
- Angle: the bookkeeping side of 1099s for US small businesses; the CPA or the business files.
- Outline: who needs a W-9 / tracking vendor payments / year-end 1099 workpaper / thresholds [VERIFY current threshold on irs.gov] / FAQs.
- Verify: irs.gov (Form W-9 and 1099 instructions).
- Links: `/outsourced-bookkeeping-usa`, `/outsourced-accounting-for-cpa-firms`.
- Words: 1,300. Supports O39.

**B46. NEW: "IRS Section 7216: What CPA Firms Need Before Outsourcing to India"**
- Query: outsource tax preparation services (25, 66.0); cpa outsourcing (5, 46.4); tax preparation outsourcing services (9, 62.1).
- Angle: consent, disclosure and data controls a CPA firm needs before sending returns offshore.
- Outline: what section 7216 covers / consent requirements for offshore disclosure / Publication 4557 controls / what the offshore preparer should document / FAQs.
- Verify: irs.gov (section 7216 regulations and FAQs; Publication 4557).
- Links: `/outsourced-accounting-for-cpa-firms`.
- Words: 1,600. Supports O40.

**B47. NEW: "Outsourcing Your Accounts in Chennai: The First 30 Days"**
- Query: accounting outsourcing companies in chennai (28, 23.5); outsourced accounting services (86, 50.7); accounting services in chennai (56, 44.6).
- Angle: the handover plan from an in-house accountant to an outsourced team.
- Outline: week 1 access and records / week 2 reconciliations / week 3 compliance calendar / week 4 first MIS / what to keep in-house / FAQs.
- Verify: gst.gov.in and incometax.gov.in (access roles for authorised persons).
- Links: `/accounting-outsourcing-chennai`, `/bookkeeping-services-chennai`.
- Words: 1,400. Supports O36.

**B48. NEW: "Can a Bookkeeper in India Keep Books for a Canadian Small Business?"**
- Query: no GSC data.
- Angle: what an offshore bookkeeper can do, and what stays with a Canadian accountant (GST/HST, T2, payroll filings).
- Outline: scope split / GST/HST records / payroll remittance records / data security / FAQs.
- Verify: canada.ca (CRA records, GST/HST).
- Links: NEW O47 if approved, else `/outsourced-bookkeeping-services`.
- Words: 1,300. Publish only after O-CA. Supports O47.

**B49. UPDATE `/blog/how-to-choose-a-chartered-accountant-in-chennai`: "How to Choose a Chartered Accountant in Chennai"**
- Query: ca firms in chennai (129, 10.0); top 10 chartered accountant firms in chennai (4, 22.0); best ca firm in chennai (7, 15.1). Post: 411 / 7 / 11.8 (also the target of the retired `/ca-fees-chennai`).
- Angle: keep the verification checklist; add the ICAI numbers once O-ICAI-NUMBERS is answered, and a fee-factors section without figures.
- Outline: add "What decides a CA's fee" (scope, records, deadlines; no amounts) and link the homepage.
- Verify: icai.org (member and firm search).
- Links: `/`, `/chartered-accountant-anna-nagar-chennai`, `/blog/how-to-verify-a-chartered-accountant-in-india`.
- Words: plus 300. Supports O1.

**B50. UPDATE `/blog/catch-up-bookkeeping-how-long-what-to-send`: "Catch-Up Bookkeeping: How Long It Takes and What to Send"**
- Query: quickbooks bookkeeping services near me (9, 23.7); no GSC data for the post.
- Angle: add a QuickBooks Online section for US businesses before their CPA's deadline.
- Outline: add "Catching up QuickBooks Online before tax season" and the year-end package list.
- Verify: irs.gov (recordkeeping).
- Links: `/outsourced-bookkeeping-usa`, `/outsourced-bookkeeping-services`.
- Words: plus 400. Supports O39 and O38.

---
## Part C. 100 landing-page headlines

For H1 tests, hero lines and GBP or LinkedIn post titles. Checked against rule 5 (no free, cheap, affordable, lowest, best, top, No. 1, fastest, guaranteed, premium, high-ticket, "expert in X years"), no prices, no turnaround promises, no client claims. Markets: Chennai (C), Tamil Nadu (TN), India (IN), US, UK, UAE/Gulf (G), Singapore (SG), Australia (AU).

**Firm and local (8)**
1. A Chartered Accountant Firm in Anna Nagar You Can Walk Into (C)
2. CA Firm in Chennai for Tax, GST, Audit and Company Registration (C)
3. Your CA, Near Thirumangalam Metro (C)
4. Talk to a Chartered Accountant in Tamil or English (C, TN)
5. One Anna Nagar Office, Clients Across Tamil Nadu and Abroad (TN, IN)
6. Check Our ICAI Details Before You Hire Us (C)
7. Tax, GST and Company Law Work, Led by CA Rushil C S (C)
8. Bring Your Notice, Your Books or Your Plan: Start with One Conversation (C)

**Income tax (10)**
9. ITR Filing in Chennai, Checked Against Your AIS First (C)
10. Income Tax Returns Under the New Income-tax Act, 2025 (IN)
11. Missed the Due Date? Your Options for a Belated or Updated Return (IN)
12. Salary, Rent and Capital Gains in One Return, Filed Right (C)
13. Year-Round Tax Planning, Not Just a July Filing (C)
14. Advance Tax Worked Out Before 15 June, Not After (IN)
15. Holding Foreign RSUs? Report Them Correctly in Your Indian Return (C, IN)
16. Got an Income Tax Notice? Read It With a CA Before You Reply (C)
17. 143(1), Scrutiny or Reassessment: Know Which Notice You Hold (IN)
18. Tax Consultants in Chennai Working Under Both the 1961 and 2025 Acts (C)

**NRI tax (14)**
19. Indian Tax for NRIs, Handled Online from Chennai (IN)
20. Living in London, Earning Rent in Chennai? File Both Sides Right (UK)
21. Your HMRC Relief Starts With a Clean Indian Return (UK)
22. NRIs in the USA: We File in India, Your CPA Files in the US (US)
23. Indian Accounts, FBAR and Form 8938: Records Your CPA Can Use (US)
24. Living in Dubai? Know What India Still Taxes (G)
25. Saudi, Qatar, Kuwait, Oman, Bahrain: Indian Tax Country by Country (G)
26. Bahrain Has No Tax Treaty With India. Plan Accordingly (G)
27. Singapore NRIs: RSUs, CPF and RNOR Before You Move Back (SG)
28. Selling a Chennai Flat from Abroad? Start With the Lower TDS Certificate (IN)
29. NRI Property Sale TDS, Capital Gains and Repatriation in One Plan (IN)
30. Moving Money Out of Your NRO Account, Step by Step (IN)
31. Forms 145 and 146 (15CA and 15CB) for Your Remittance (IN)
32. Coming Home? Use Your RNOR Years Well (IN)

**US bookkeeping and CPA support (8)**
33. Monthly QuickBooks Bookkeeping for US Small Businesses (US)
34. Books Closed Every Month, Year-End Package Ready for Your CPA (US)
35. Months Behind in QuickBooks? Catch Up Before Your CPA's Deadline (US)
36. 1099 Vendor Tracking and W-9s, Kept in Order All Year (US)
37. Tax Preparation Support for US CPA Firms: You Review, Sign and File (US)
38. 1040, 1065 and 1120-S Prepared in Your Own Software (US)
39. Seasonal Capacity for CPA Firms, With Section 7216 Consent in Place (US)
40. Evening Calls in India, Morning Calls in the US (US)

**Outsourced bookkeeping, other markets (8)**
41. Outsourced Bookkeeping from India for US, UK, Singapore, Australia and UAE Businesses (US, UK, SG, AU, G)
42. We Keep the Books, Your Local Accountant Files (US, UK, SG, AU, G)
43. Bookkeeping Support for UK Accountancy Practices (UK)
44. MTD-Ready Records for UK Sole Traders and Their Accountants (UK)
45. Xero Bookkeeping for Singapore Companies, Kept Monthly (SG)
46. BAS-Ready Books for Australian Businesses, Lodged by Your Registered Agent (AU)
47. UAE E-Invoicing Is Coming: Get Your Books Ready (G)
48. Is It Safe to Outsource Bookkeeping to India? Here Is How We Control Data (US, UK, SG, AU)

**Bookkeeping and accounting outsourcing in India (6)**
49. Bookkeeping Services in Chennai on Tally, Zoho Books or QuickBooks (C)
50. Your Accountant Left Mid-Year? Hand Over the Books Without a Gap (C)
51. Accounting Outsourcing in Chennai: Books, GST, TDS and Payroll in One Team (C)
52. Monthly MIS Written for Owners, Not Accountants (C, TN)
53. Backlog Bookkeeping Cleared Before Your Audit or Return (C)
54. Audit-Trail-Ready Books for Every Chennai Company (C)

**Virtual CFO (10)**
55. A Part-Time CFO for Chennai Businesses That Have Outgrown Their Accountant (C)
56. Shared CFO Support: Board Packs, Cash Flow and Bank Reporting (C, IN)
57. Know Your Cash Position 13 Weeks Ahead (IN)
58. Virtual CFO Services in Chennai for Startups and Family Businesses (C)
59. Hiring a Part-Time CFO? Ask These 12 Questions First (IN)
60. Investor-Ready Numbers Before Your First Round (IN)
61. CFO and Compliance Retainer for Foreign-Owned Indian Subsidiaries (US, UK, SG, G)
62. One Monthly Reporting Pack for Your Parent, One Calendar for India (US, UK, SG)
63. Your Group Auditor's Questions on the Indian Subsidiary, Answered Monthly (US, UK, SG)
64. Finance for a GCC in Chennai: ROC, FEMA, Transfer Pricing and Payroll Together (C, US, UK)

**India company registration (16)**
65. Company Registration in Chennai: Choose the Right Structure First (C)
66. Private Limited, LLP or OPC? Decide With the Facts in One Table (C, TN)
67. Private Limited Company Registration in Chennai Through SPICe+ (C)
68. Register Your Company From Anywhere in Tamil Nadu, Online (TN)
69. Partnership Firm Registration on tnreginet, Deed to Certificate (TN)
70. Your Partnership Has Grown. Is It Time for an LLP? (TN)
71. LLP Registration for Professionals, With the LLP Agreement Filed on Time (C)
72. Starting Alone? The Registrations a Tamil Nadu Proprietor Needs, in Order (TN)
73. Company Registration for Startups That Plan to Raise Funds (IN)
74. ESOP-Ready Articles From Day One (IN)
75. Setting Up an Indian Company as an NRI or OCI Founder (US, UK, G, SG)
76. Foreign Company Registration in India: Subsidiary, LLP or Branch (IN, US, UK)
77. Set Up a Subsidiary in India From the UK (UK)
78. Set Up an Indian Subsidiary From the US, Then Keep It Compliant (US)
79. Singapore Parent, Indian Subsidiary: Set-Up and Yearly Filings (SG)
80. UAE Company Expanding to India? Start With the Right Entity (G)

**FEMA and cross-border (4)**
81. FC-GPR Is Due Within 30 Days of Allotment: File It on Time (IN)
82. FLA Return on FLAIR, Before the RBI Deadline (IN)
83. Investing Abroad From India? ODI Rules in Plain Words (IN, SG)
84. Payroll and Benefits for Your First Indian Hires (US, UK, SG)

**GST (8)**
85. GST Registration in Chennai, With Officer Queries Answered (C)
86. GST Returns Reconciled With GSTR-2B Before Every Filing (C, TN)
87. Behind on GST Returns? Catch Up and Stop the Late Fee Growing (TN)
88. GST Returns for Online Sellers: Marketplace TCS Matched (IN)
89. Holding a GST Notice? Know If It Is ASMT-10, DRC-01A or DRC-01 (TN)
90. Section 73, 74 or 74A: Your Reply Depends on It (TN)
91. GST Appeals and GSTAT Representation for Tamil Nadu Businesses (TN)
92. Export Refunds Stuck? LUT, RFD-01 and Deficiency Memos Handled (TN)

**TDS (3)**
93. TDS Returns on the New Forms 138, 140 and 144 (IN)
94. Late TDS? See the Interest and Fee Before the Notice Does (IN)
95. Buying Property From an NRI? Your TAN and TDS Checklist (C)

**Audit (3)**
96. Statutory Audit for Chennai Companies, From ADT-1 to AOC-4 (C)
97. Which Audit Does Your Business Need? Statutory, Tax or Internal (C, TN)
98. Internal Audit That Tells Your Board Where the Gaps Are (C)

**Transfer pricing and ROC (2)**
99. Transfer Pricing Study and Form 48 for Indian Subsidiaries (IN, US, UK, SG)
100. ROC Filings Up to Date: AOC-4, MGT-7, DIR-3 KYC and LLP Forms (C, TN)

---

## Checks run on this file

- Titles and meta descriptions: lengths checked by script (titles under 60, metas under 155 characters).
- Em and en dashes: 0.
- Banned words (rule 5) in titles, metas, H1s, CTAs, prefills and headlines: 0. The words appear only where this file quotes existing site text to be removed or quotes a search query.
- [VERIFY] tags: counted in the report.
