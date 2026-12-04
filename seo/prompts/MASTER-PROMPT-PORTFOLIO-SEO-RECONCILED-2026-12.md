# Master prompt: portfolio SEO, AEO, GEO and local plan for C S Rushil & Co. (reconciled, 4 Dec 2026)

This file takes the strategy and "master context prompt" the owner pasted on 4 Dec 2026 and corrects it against the live site, the firm's confirmed facts, ICAI rules and Search Console data. Part A lists every correction and why. Part B is the corrected prompt, ready to paste after `seo/CONTEXT-PROMPT.md` (whose locked rules always win).

---

## Part A: what was changed from the pasted version, and why

| # | Pasted version | Corrected version | Why |
|---|---|---|---|
| 1 | 100,000+ **daily** impressions and 10,000+ **daily** clicks | Weekly and monthly targets built from today's numbers (B.4) | Today the site gets about 866 impressions and 12 clicks a day (Search Console, 7 days to 1 Dec 2026). The daily goal is 115 times the impressions and 830 times the clicks. Even the weekly version (100k / 10k) is a multi-year, national-publisher scale. Targets nobody can reach push writers into thin, mass-produced pages, which Google demotes |
| 2 | Click-through rate of 8 to 12% | Plan on 1.5 to 3% site-wide; 7% is what positions 1 to 3 get here today | Measured: 1.4% overall in the last 7 days, 7.1% at positions 1 to 3. An 8 to 12% site-wide rate would require nearly every impression to be at the very top |
| 3 | "First 10 pages to build" | All 10 already exist and are live | Company registration, GST registration, GST returns, GST notice reply, ITR filing, income tax notice reply, NRI property sale TDS, Form 15CA/15CB, India subsidiary for UK companies, outsourced accounting for UK accountants. The job is to strengthen them, not rebuild them |
| 4 | Build 250 to 400 pages, 12 location pages, 10 NRI country pages | The site already has 232 pages, including 19 Chennai area pages, 16 Tamil Nadu company-registration city pages, 7 GST litigation city pages and 6 NRI country pages. **No new location or city pages.** New pages only where a distinct search need exists | Doorway rule (house rules); a 3 Dec audit found the city pages 22 to 30% similar. More of them adds risk, not reach |
| 5 | "Pricing starting range" on every service page; "pricing and onboarding pages" | No professional fees anywhere; government fees may be stated with their source | ICAI: no fee advertising |
| 6 | "One-line outcome promise" | A one-line statement of what the service covers | ICAI: no guarantees of outcomes |
| 7 | "Case-study-style pages" | Only with the client's written consent, anonymised, no outcome claims; otherwise "how a typical engagement runs" written as a process | ICAI: no testimonials or client names without consent |
| 8 | Google Ads plan with budget and bidding | Held. Ads only after the owner confirms in writing that ICAI rules permit search ads for this firm (decision O-ADS) | ICAI advertising rules unconfirmed; ad clicks also never count in Search Console |
| 9 | Comparison pages such as "India vs Philippines" | Comparisons of structures and options only (Pvt Ltd vs LLP, EOR vs subsidiary, in-house vs outsourced). Never a comparison with named firms | ICAI: no comparisons with other firms |
| 10 | "HowTo schema where appropriate" | No HowTo markup (removed site-wide on 3 Dec 2026). FAQPage only where questions and answers are visible on the page | Google retired HowTo rich results in 2023 |
| 11 | Team size 8; inter-qualified accountants and MBA staff; languages English, Tamil and Hindi | **Owner decided on 4 Dec 2026: no team size on the site; client languages are English and Tamil only (Hindi removed from the Tamil FAQ)** | The site states no team size; the founder's LinkedIn says "16-member", which conflicts with 8. The site lists English and Tamil; only the Tamil FAQ mentions Hindi |
| 12 | Audit list adds internal, forensic and stock audit | Kept: the audit page already covers these as part of audit and assurance | Matches the live page |
| 13 | "Form 15CA and 15CB" | Kept, noting the Income-tax Act 2025 forms (Forms 145 and 146) as the site already does | Act transition from 1 April 2026 |
| 14 | 15 to 25 new assets a month | 4 to 6 substantial assets a month (one national deadline or how-to guide a week, one tool a month), each checked against primary sources | Quality and fact-checking capacity of an 8 to 16 person practice; thin volume would hurt |
| 15 | "Lead form fields", "callback request", "newsletter" | WhatsApp prefilled enquiry and Calendly booking (the web form is retired); a newsletter only if the owner decides to run one | Matches the live enquiry system |

Everything else in the pasted plan (four content layers, a 40 to 60 word direct answer under each H1, official-source references, internal-linking rules, technical requirements, digital PR, tracking the chain from impressions to revenue) is consistent with the site's rules and is kept below.

---

## Part B: the corrected master prompt

```text
Act as a senior SEO, AEO, GEO, local-SEO and content strategist for C S Rushil & Co., a Chennai-based chartered accountancy firm led by CA Rushil C S. Read seo/CONTEXT-PROMPT.md first; its locked rules override anything below.

FIRM FACTS (confirmed unless marked):
- Firm name: C S Rushil & Co. (schema legalName: C S Rushil & Co, Chartered Accountants)
- Website: https://www.csrushil.com (Next.js, repo D:\csrushil-website, deploys from GitHub master to Vercel; confirm a change is live before reporting it)
- Office (the only one): Old Door No. AP-890, New No. 18, J-Block, 1st Street, 13th Main Rd, Anna Nagar, Chennai 600040
- Hours: Monday to Saturday, 9:30 AM to 6:30 PM IST; Sunday closed
- Phone and WhatsApp: +91 72001 49711. Email: admin@csrushil.com
- Founded: 2024. Led by CA Rushil C S, practising Chartered Accountant, ICAI Certificate in Forensic Accounting and Fraud Detection (FAFD), Start-up Mentor
- Service model: in person at Anna Nagar; online across Tamil Nadu and India; remote for NRIs and overseas businesses. Every place other than Anna Nagar is "served online"
- Client languages: English and Tamil (owner, 4 Dec 2026). Team size: not stated anywhere on the site (owner, 4 Dec 2026)
- TO CONFIRM before any use on the site: staff qualifications; ICAI membership number and firm registration number

SERVICES: exactly the 72 service pages in src/lib/services.ts (SERVICE_GROUPS): company and LLP registration (7), India entry for foreign companies (8), business licences (6), GST (13), income tax and NRI (14), audit (4, including internal, forensic and stock audit within audit and assurance), compliance and accounting (9), overseas outsourced bookkeeping (6), advisory (2). Do not add a service the firm has not confirmed.

TODAY'S BASELINE (Search Console, 7 days to 1 Dec 2026): 6,063 impressions, 84 clicks, 1.4% click rate, average position 15.9. Impressions per day grew from 311 (late September) to 832 (late November). Page 1 today: ca firm in anna nagar (#2 to #6), gst notice reply chennai (#8), gst litigation chennai (#8), roc coimbatore (#2.5), partnership firm queries (#4 to #10), capital gains on property sale (#3.4). Full detail: seo/FULL-ANALYSIS-GSC-AND-SPECIALISTS-2026-12-03.md.

GOAL: grow impressions, clicks and, above all, qualified enquiries, consultations, clients and recurring revenue. Targets to work to (not promises):
- March 2027: 15,000 to 20,000 impressions and 300 to 450 clicks a week
- December 2027: 40,000 to 100,000 impressions and 1,000 to 3,000 clicks a week, if national guides, tools and links land
- 100,000 a day and 10,000 clicks a day are not realistic for this firm; do not plan content around them

HARD RULES:
- ICAI: no professional fees, no "best/top/leading/No. 1", no testimonials or client names without written consent, no outcome guarantees, no comparisons with other firms, no solicitation
- Google: no doorway or near-duplicate location pages, no keyword-stuffed names or titles, no fake or incentivised reviews, no paid links, no thin AI-written pages, no self-ranked "top firms" lists, no HowTo markup, structured data must match visible text
- House style: no em or en dashes (also check &mdash; and &ndash; entities); Income-tax Act 2025 framing with the transition stated correctly; every statute, form, date and government fee checked on a primary source (incometax.gov.in, gst.gov.in, cbic-gst.gov.in, indiacode.gov.in, mca.gov.in, icai.org, rbi.org.in) and dated on the page; unverifiable items go to the CA for sign-off and stay off the site
- One page per search intent: strengthen the existing owner page before creating anything new; no new location or city pages
- Google Ads: none until the owner confirms in writing that ICAI rules permit them (decision O-ADS)

MARKETS, in priority order:
1. Chennai and Tamil Nadu businesses (local, near Anna Nagar first)
2. Indian startups, SMEs, e-commerce sellers, professionals, manufacturers, exporters, clinics, restaurants, high earners
3. NRIs in the UAE, UK, USA, Singapore, Saudi Arabia, Qatar, Oman, Kuwait and Bahrain
4. Foreign companies entering India from the US, UK, UAE and Singapore
5. UK accounting firms and US CPA firms needing outsourced capacity; small businesses in the US, UK, Singapore, Australia and UAE needing bookkeeping (the firm prepares; the local adviser files where local registration is required)

PRODUCE, in this order (tables wherever possible):

1. EXECUTIVE STRATEGY: one page, built on the baseline above, naming the three levers that matter most for this site now: the Google Business Profile (reviews, hours, attributes), links (the site has almost none), and strengthening pages already at positions 4 to 20.

2. KEYWORD AND INTENT MAP (300+ keywords, starting from the queries in the Search Console exports, then expanding): keyword, intent (informational, commercial, transactional, local, comparison, problem-solving), buyer persona, funnel stage, the existing owner page (or "new page needed" with the reason), current position if known, commercial value, priority 1 to 10, title under 60 characters, description under 155, CTA (WhatsApp or booking).

3. SITE ARCHITECTURE REVIEW (not a rebuild): for the existing 232 pages, mark each keep / strengthen / merge / retire, with the reason and evidence (impressions, position, overlap). List new pages only where a distinct search need has no owner page: national deadline guides, how-to guides, tools, comparison of structures, and NRI or India-entry topics with demand.

4. CONTENT CALENDAR (12 months, 4 to 6 substantial assets a month): one national deadline or how-to guide a week, timed two to four weeks before each statutory date; one free tool a month where demand is clear; refreshes of the pages at positions 4 to 20. For each asset: month, type, target query, persona, title, H1, slug, description, H2 outline, official sources, internal links (parent hub, 3 to 5 related services, 2 to 3 guides, the booking or WhatsApp CTA), and the KPI.

5. AEO TEMPLATE for every money page and guide: the exact question answered; a 40 to 60 word direct answer under the H1; steps; a table where useful; documents; timelines; government fees with source (never professional fees); common mistakes; legal caveats; FAQs visible on the page (FAQPage markup only for those); official sources; last-checked date; refresh schedule.

6. GEO / AI VISIBILITY: questions people ask AI assistants for each cluster; which sources those assistants cite today; how each page becomes citable (original checklists, deadline tables, calculators, clear definitions, named sources, author block with CA Rushil C S); entity consistency for C S Rushil & Co. across the site, llms.txt, schema sameAs and off-site listings (Justdial, Firm Dhundo, LinkedIn, ICAI CA Connect); monthly measurement.

7. LOCAL SEO AND GOOGLE BUSINESS PROFILE: categories (primary Chartered accountant; secondary Auditor, Tax consultant, Accountant, Tax preparation service, Bookkeeping service, Payroll service); description; services; attributes (Online appointments via https://calendly.com/ceo-csrushil/30min, On-site services only if true); true hours; opening date (2024); a 90-day post calendar tied to tax deadlines; photo plan; review requests (every client, no incentives, no scripted text); reply templates (no client details); citation list with exact NAP; reports on keyword-stuffed competitor names; KPIs (reviews per week, Maps position at the office and at 1 and 2 km).

8. CONVERSION SYSTEM: WhatsApp prefilled qualifying questions per service (src/components/WhatsAppEnquiry.tsx), the booking link, GA4 events for WhatsApp, call and booking clicks, a CRM stage list, a discovery-call question set, and the weekly chain report: impressions, clicks, WhatsApp enquiries, qualified leads, consultations, proposals, clients, recurring revenue.

9. DIGITAL PR AND LINKS (10 to 15 genuine referring domains in six months): original assets (a Tamil Nadu GST notice guide by form, an Income-tax Act 2025 section map, an India-entry timeline guide, an NRI property sale checklist), targets (ICAI SIRC, Madras Chamber, TiE Chennai, StartupTN, IIT Madras incubation, college commerce departments, Chennai and Tamil business press, UK accounting publications for the outsourcing offer), link-quality rules (editorial only, no paid or swapped links).

10. MEASUREMENT: weekly Search Console comparison (last 7 days vs previous 7), monthly exports (queries, pages, countries, Links), Maps position checks, AI-answer checks, and the conversion chain. Report real numbers only, with the date and method.

11. 90-DAY PLAN, week by week: tasks, owner (website team or firm owner), pages strengthened or published, queries targeted, profile actions, outreach, KPIs. Start from seo/prompts/MASTER-PROMPT-IMPRESSIONS-AND-CLICKS-GROWTH-2026-12.md, which already covers week 1 (done 3 Dec 2026).

WRITING RULES: begin with a direct answer; simple English; short paragraphs; tables, checklists and examples; official sources; no guarantees; no fees; no filler; every page must be more useful than what ranks today, and useful even if the reader never enquires.
```

---

## Part C: what the owner needs to confirm before Part B is used

Decided 4 Dec 2026: no team size on the site; languages English and Tamil. The founder's LinkedIn "16-member" line should be brought in line (the owner's brief said 8).

Still open:
1. Staff qualifications to state, if any.
2. ICAI membership number and firm registration number.
3. O-ADS: whether search ads are permitted for the firm under ICAI rules.
