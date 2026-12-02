# 04: Landing pages, content briefs and headlines (2 Dec 2026)

Part of the all-services growth system for C S Rushil & Co., Chartered Accountants (one office: J-Block, Anna Nagar, Chennai 600040; led by CA Rushil C S). Follows `seo/growth-system-2026-12/_RULES-FOR-AGENTS.md` and the locked rules in `seo/CONTEXT-PROMPT.md`.

**What this file contains**

| Part | Count |
|---|---|
| A. Landing-page outlines | 50 (40 existing money pages, 10 proposed NEW pages marked "NEW: owner approval", one of them HELD) |
| B. Blog content briefs | 50 (29 new guides, 21 updates of existing posts) |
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
- **Meta:** Part-time and shared CFO support from a Chennai CA firm: monthly MIS, cash-flow forecasts, budgets, board packs and investor reporting for growing companies.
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
- **Title:** Partnership Firm Registration in Chennai & Tamil Nadu Online (keep, 60)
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
- **Meta:** How to set up a sole proprietorship in Tamil Nadu: GST, Udyam, Shops and Establishments, trade licence and the papers a bank asks for to open a current account.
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
- **Meta:** How a foreign company sets up in India: subsidiary, LLP, branch or liaison office, the FDI route, SPICe+ and FC-GPR within 30 days. Served online from Chennai.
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
- **Meta:** Set up and run an Indian subsidiary from Singapore: apostille, resident director, FC-GPR, staff benefits, transfer pricing and yearly filings, online from Chennai.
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
- **Meta:** CA-led help for US companies opening an Indian subsidiary: apostille, resident director, FC-GPR, staff benefits, transfer pricing and the first year of filings.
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
- **Meta:** Indian tax for NRIs, handled online by a Chennai CA firm: residential status, ITR filing, DTAA claims, property-sale TDS, NRO repatriation and RNOR planning.
- **H1:** NRI Tax Services in India (keep)
- **H2s:** Do NRIs need to file an income tax return in India? / What is my residential status this year? / What is taxable in India for an NRI, an RNOR and a resident? / How does DTAA relief work with a TRC and Form 41? / How is tax deducted when an NRI sells a flat in Chennai? / How do I move money from an NRO account abroad? / Which country page fits me? / What if I live in Canada, Australia or elsewhere? / How do calls and filing work across time zones?
- **H3s:** 182-day, 120-day and deemed-residency tests; NRE, NRO, FCNR; Form 145 and 146; lower deduction certificate; RSUs on return
- **FAQs (9, trimmed from 17):** Who counts as an NRI for Indian tax? / Is NRE interest taxable in India? / Do I need a return if TDS was deducted? / How do I claim DTAA relief? / How is TDS deducted when I sell property? / How much can I send abroad from an NRO account? / What is RNOR status? / Can everything be done without travelling to India? / Do you file my foreign country's tax return? (No; the local adviser files)
- **Links in:** `/`, `/direct-tax`, every NRI country page, `/blog/nri-itr-filing`, `/blog/rnor-status-returning-nri`, `/blog/capital-gains-tax-property-sale`, `/tools/nri-residential-status-calculator`
- **Links out:** the five country pages, `/nri-property-sale-tds-chennai`, `/form-15ca-15cb-chennai`, `/income-tax-notice-reply-chennai`, `/tools/nri-residential-status-calculator`, `/income-tax-consultant-for-hni-chennai`
- **External (3):** incometaxindia.gov.in (DTAA texts); incometax.gov.in (e-filing for NRIs); rbi.org.in (Master Direction on remittance from NRO accounts) [VERIFY URL]
- **CTA:** "Send your details on WhatsApp" / "Book a call in your time zone" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in NRI Tax Services. / Country I live in: / Indian income or assets (rent, interest, shares, property sale): / Tax year concerned: / Any notice received (yes/no): / Best time to call in my time zone: / (Sent from csrushil.com/nri-tax-services)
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
- **FAQs (9):** Which Indian filings do you handle for a US-based NRI? / Do you file my US return? (No; your US CPA files) / Do I need FBAR for Indian accounts? / FBAR or Form 8938: what is the difference? / Are Indian mutual funds a problem? / Can I claim US credit for Indian tax? / Is NRE interest tax-free for a US resident? / How do the tax years line up? / When are the deadlines for 2026-27?
- **Links in:** `/nri-tax-services`, `/outsourced-accounting-for-cpa-firms`, `/blog/nri-itr-filing`, Brief B22 NRO guide
- **Links out:** `/form-15ca-15cb-chennai`, `/nri-property-sale-tds-chennai`, `/nri-tax-services`, `/outsourced-accounting-for-cpa-firms` (for CPAs), `/tools/nri-residential-status-calculator`
- **External (3):** fincen.gov (FBAR); irs.gov (Form 8938 comparison with FBAR); incometaxindia.gov.in (India-US DTAA)
- **CTA:** "Send your details on WhatsApp" / "Book an evening IST call (US morning)" / "Call +91 72001 49711"
- **WhatsApp prefill:** Hi C S Rushil & Co., I'm interested in Indian tax help as an NRI in the USA. / US state: / Indian income (rent, NRO interest, mutual funds, property sale): / Indian tax year concerned: / Does your US CPA need Indian account records (yes/no): / Best call time in your time zone: / (Sent from csrushil.com/nri-tax-services-usa)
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
- **Title:** Tax for NRIs in Saudi, Qatar, Kuwait, Oman & Bahrain (India) (keep, 60)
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
- **Title:** NRI Property Sale in Chennai: TDS and Lower TDS Certificate (59)
- **Meta:** Selling Chennai property as an NRI: TDS under section 393(2), the lower TDS certificate, capital gains, sections 82 and 85, Forms 145 and 146, repatriation.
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
- **Meta:** Income tax return filing in Chennai for salaried people, professionals and businesses: the right ITR form, AIS checks, due dates for tax year 2026-27, refunds.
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
- **Meta:** GST returns for online sellers: marketplace TCS matched into GSTR-3B, settlement reports reconciled, state-wise GSTR-1. Served online from Anna Nagar, Chennai.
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
<!-- CONTINUE -->
