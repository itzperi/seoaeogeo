# Master prompt: grow csrushil.com's Google impressions and clicks (written 3 Dec 2026)

Paste `seo/CONTEXT-PROMPT.md` first (its locked rules are binding), then this file. It is a brief for an AI agent or an SEO person. The owner asked for **100,000 impressions and 10,000 clicks in one week**. Section 1 explains why that cannot happen in one week, what one week can do, and the honest path towards those numbers over the next year. Do not change the targets in section 1 to please anyone, and never report a number you did not measure.

---

## 1. The honest maths (read before doing anything)

| | Impressions per week | Clicks per week | Click rate |
|---|---|---|---|
| Last 7 days (to 1 Dec 2026, Search Console) | 6,063 | 84 | 1.4% |
| Last 28 days, per week | 4,770 | 83 | 1.7% |
| Owner's ask | 100,000 | 10,000 | 10% |
| Multiple needed | 16.5 times | 119 times | 7 times |

Why one week cannot get there:
1. **The click rate.** 10,000 clicks from 100,000 impressions needs a 10% click rate. This site gets 7.1% at positions 1 to 3 and 1.7% overall. Even if every impression were at the top, 10,000 clicks would need about 140,000 impressions.
2. **Google's speed.** A changed page is recrawled in days, re-ranked over weeks, and Search Console reports with a two to three day delay. Work done this week shows mostly next week and after.
3. **Demand.** For a single-office CA firm, the searches it can rank for locally (Chennai, Tamil Nadu) total a few thousand a week. Six-figure weekly impressions need national India searches (tax deadlines, calculators, guides), which take months to rank for.
4. **Paid clicks do not count.** Ad clicks never appear in Search Console. Ads are also held until ICAI rules are confirmed (O-ADS in `seo/OWNER-DECISIONS-2026-11-21.md`).

**Targets to work to (not promises):**

| By | Impressions per week | Clicks per week |
|---|---|---|
| Week of 8 to 14 Dec 2026 | 7,500 to 9,000 | 100 to 140 |
| End of January 2027 | 10,000 to 12,000 | 180 to 250 |
| End of March 2027 | 15,000 to 20,000 | 300 to 450 |
| December 2027 | 40,000 to 100,000 | 1,000 to 3,000 |

The December 2027 range follows the last three months' growth (311 impressions a day in late September, 832 in late November, about 2.7 times) only if it continues, and only with the national guides and tools in section 6. 10,000 clicks a week is the scale of national tax publishers (ClearTax, TaxGuru); it is not a realistic goal for this site inside a year, and pages that chase it with thin, mass-produced content would be demoted.

## 2. Ground truth and rules

- Firm: **C S Rushil & Co.**, chartered accountants, one office at J-Block, Anna Nagar, Chennai; led by CA Rushil C S; founded 2024. Every other place is "served online".
- Repo `D:\csrushil-website`, Next.js, deploys from GitHub `itzperi/seoaeogeo` master to Vercel. Vercel deploys have stalled for hours at a time: confirm a change is live (the `Last-Modified` of `/llms.txt`, or the page title) before reporting it as live.
- Rules that cannot be broken: ICAI (no professional fees, no "best/top/leading", no testimonials or client names, no guarantees, no comparisons with other firms, no solicitation); no em or en dashes anywhere (check for `&mdash;` and `&ndash;` entities too); Income-tax Act 2025 framing, with the transition stated correctly (see 5.3); no new city or area doorway pages; no self-ranked "top CA firms" lists; no paid links; no `next build` on this machine (type-check with a temporary tsconfig on `D:\csr-tc-final`).
- Every statute, form number, due date and fee must be checked on a primary source (incometax.gov.in, cbic-gst.gov.in, gst.gov.in, indiacode.gov.in, mca.gov.in, icai.org) on the day of writing, and dated on the page. If it cannot be checked, it goes to the CA for sign-off and stays off the live site.

## 3. Where impressions come from today (Search Console, last 28 days)

| Service family | Pages | Impressions per week | Clicks (28 days) | Avg position |
|---|---|---|---|---|
| Company, LLP and firm registration | 40 | 1,574 | 83 | 12.4 |
| Income tax, TDS, NRI | 37 | 904 | 55 | 17.4 |
| Virtual CFO, bookkeeping, accounting | 12 | 636 | 9 | 40.3 |
| Homepage and firm pages | 5 | 586 | 96 | 7.3 |
| GST | 25 | 499 | 26 | 10.1 |
| Chennai area pages | 15 | 426 | 21 | 9.3 |
| Audit and transfer pricing | 8 | 185 (seasonal: 2,693 in the Form 3CEB season) | 13 | 11.4 |
| Foreign entry, FEMA, Singapore | 3 | 63 | 6 | 12.6 |

Full detail: `seo/FULL-ANALYSIS-GSC-AND-SPECIALISTS-2026-12-03.md`.

## 4. Who buys each service, and what they search

Use this map for every page you touch. "Owner page" is the one URL that should rank; never create a second page for the same intent.

| Service | Who buys | What makes them search now | What they type (from Search Console where available) | Owner page | Where it stands |
|---|---|---|---|---|---|
| Private limited company registration | First-time founders, tech and D2C startups, family businesses that need a company for a bank or a large customer, NRIs starting in Chennai | Funding, a customer contract, GST threshold, ESOPs | private limited company registration in chennai, pvt ltd company registration documents required, spice plus | /private-limited-company-incorporation-chennai | Position 27 to 40; the documents guide ranks 3.6 |
| Partnership firm registration | Traders, family businesses, small service firms in Tamil Nadu | A bank account, a tender, a licence asking for a registered firm | registrar of firms, tamil nadu firm registration online, form c for partnership firm, partnership registration certificate | /partnership-firm-registration-chennai | Positions 4 to 10, rising; title fixed 3 Dec |
| ROC and annual filings | Directors of existing companies and LLPs, especially in western Tamil Nadu | AOC-4, MGT-7, LLP Form 8 and 11 deadlines, notices, finding the right ROC | roc chennai, roc coimbatore, registrar of companies coimbatore | /blog/roc-chennai-vs-roc-coimbatore, /roc-compliances | Positions 2 to 9, the fastest riser |
| GST registration, returns, notices, litigation | Traders, manufacturers, e-commerce sellers, freelancers and consultants, restaurants | A notice (ASMT-10, DRC-01A, show cause), an appeal deadline, the annual return, crossing the threshold | gst notice reply chennai, gst litigation chennai, gst tribunal chennai, what happens after show cause notice, gst late fee calculator | /gst-notice-reply-chennai, /gst-litigation-chennai, /tools/gst-late-fee-interest-calculator | Notice and litigation on page 1 (position 8); calculators at 15 to 19 |
| Income tax for individuals | Salaried high earners, professionals, people with capital gains or RSUs | The return deadline, advance tax dates, a notice, selling property or shares | capital gains tax property sale, rsu taxation india, advance tax | /direct-tax, /blog/capital-gains-tax-property-sale, /blog/advance-tax-deadlines | Capital gains guide position 3.4; advance tax guide 10.6 |
| NRI tax | NRIs in the UK, US, Gulf and Singapore with Indian property, rent, deposits or plans to return | Selling a Chennai flat, sending money abroad, filing an Indian return, returning to India | nri tax consultant chennai, tax for nri in bahrain, tax for nri in qatar, nro account tax calculator, nri status calculator | /nri-tax-services and the country pages, /form-15ca-15cb-chennai, the NRI tools | Country pages 7.6 to 10.1 and rising; 15CA/15CB at 11 |
| Virtual CFO | Funded startups, SMEs with 5 to 50 crore turnover, foreign-owned subsidiaries | A raise, investor or board reporting, cash stress, a bank facility | virtual cfo services in chennai (local); part time cfo firm, hire a part time cfo, shared cfo services (national, guide intent) | /virtual-cfo-services (Chennai), /blog/part-time-vs-shared-vs-virtual-cfo (national, publishes 5 Dec) | Local 22 to 28; national 35 to 70 |
| Outsourced bookkeeping | Small businesses in the US, UK, Singapore, Australia and UAE; Chennai SMEs | Growth, a lost bookkeeper, year-end | outsourced accounting services, accounting outsourcing, bookkeeping services chennai | /outsourced-bookkeeping-services and country pages, /accounting-outsourcing-chennai | Positions 40 to 60 |
| Audit and transfer pricing | Companies crossing audit limits, foreign subsidiaries needing Form 3CEB (Form 48) | Statutory audit season, the transfer pricing due date | 3ceb due date, form 3ceb applicability, statutory vs tax vs internal audit | /audit-and-assurance, /transfer-pricing-audit, /blog/form-3ceb-due-date-applicability | Seasonal: 2,693 impressions at position 8 in its season |
| India entry for foreign companies | UK, US, Singapore and UAE parents setting up an Indian subsidiary; Indian founders with a Singapore holding company | Hiring in India, a customer in India, a holding structure | uk company india subsidiary benefits, indian having holding company in singapore, eor vs subsidiary | /company-registration-india-for-foreigners, /india-subsidiary-for-uk-companies, /eor-vs-subsidiary-india | Positions 12 to 56; high value per enquiry |
| CA firm in Chennai (general) | Local business owners switching CA or starting out, mostly near Anna Nagar | A bad experience with the current CA, a notice, a new business | ca firm in chennai (9.1), ca firms in chennai (9.2), ca firm in anna nagar (6.3), chartered accountancy firm | Homepage; /blog/how-to-choose-a-chartered-accountant-in-chennai for the plural | Page 1 for nearby searchers; zero clicks at positions 6 to 7 |
| CA articleship | CA students in Chennai | Starting articleship | ca firms in chennai for articleship (6.1) | /career | Page 1, zero clicks |

## 5. Week 1 (4 to 10 December 2026): the moves that can show inside a week

Day numbers are working days. Each item names the skill to use.

### 5.1 Day 1: make sure the work is live and seen
- Confirm today's pushes are live (titles of /virtual-cfo-services and /partnership-firm-registration-chennai, the homepage credentials strip). If not, the owner checks Vercel → Deployments.
- Ask the owner for approval, then run `npm run indexnow` for the changed URLs (it needs explicit approval each time).
- Owner: in Search Console, URL Inspection → Request indexing for the homepage, /virtual-cfo-services, /partnership-firm-registration-chennai, /blog/how-to-choose-a-chartered-accountant-in-chennai, /blog/advance-tax-deadlines, /blog/gstr9-annual-return-checklist.

### 5.2 Days 1 to 2: win the click on page-1 rankings (skills: seo-page, seo-sxo)
These already sit at positions 3 to 8 with no clicks. A better title and description can change clicks inside days of a recrawl. For each, read the live Google result, then rewrite the title (under 60 characters) and description (under 155) to answer the searcher's question; keep ICAI rules:
- ca firm in anna nagar (6.3), ca firm chennai (6.4), chartered accountancy firm (6.0): homepage (Google currently shows the founder line as the snippet).
- pvt ltd company registration documents required (3.6): /blog/private-limited-company-registration-documents.
- what happens after show cause notice (6.3): the GST show cause guide.
- ca firms in chennai for articleship (6.1), ca firms in t nagar (7.0): /career, /chartered-accountant-t-nagar-chennai.
- roc tamil nadu (5.1), partnership registration certificate (3.7): the ROC guide and the partnership page.

### 5.3 Days 2 to 4: December deadline guides (skills: seo-content-brief, seo-geo, seo-schema)
December holds the largest tax-deadline demand of the quarter, and a deadline guide at position 8 earned 2,693 impressions in one season here. Refresh, with every date checked on the official portal the same day:
- **Advance tax, December instalment** (/blog/advance-tax-deadlines, now 10.6): the due date, who must pay, how interest is charged for shortfalls, and how to pay. State clearly which Act governs which year: the Income-tax Act 2025 applies from 1 April 2026, so instalments for the 2026-27 tax year fall under it, while returns for 2025-26 are filed under the 1961 Act. Check the exact section names on incometax.gov.in before publishing.
- **Belated and revised returns** for 2025-26 (check the last date on incometax.gov.in): if no guide exists, add a section to the strongest existing income tax guide rather than a new thin post.
- **GSTR-9 and GSTR-9C** (/blog/gstr9-annual-return-checklist, now 14.7): the due date for 2025-26 as notified on the GST portal, who must file, the checklist.
- **The calculators** (/tools/gst-late-fee-interest-calculator at 15.6, /tools/tds-interest-late-fee-calculator at 24.7): make sure each answers "how is it calculated" in 50 words at the top, links to the official rule, and is linked from the deadline guides.
- Each refreshed guide: a 40 to 60 word answer at the top, a dated table of deadlines, a "last checked on" line, links to the official source, and a link to the matching service page.

### 5.4 Days 3 to 5: striking-distance pages (positions 8 to 20)
Strengthen the page Google already picks; do not create new pages. Add the missing answer the query asks, one more internal link from a related ranking page, and a dated refresh:
- tax for nri in bahrain (10.4), tax for nri in qatar (17.5): /nri-tax-services-gulf (Bahrain has only a TIEA with India, not a DTAA; keep that correct).
- gst tribunal chennai (9.7), gst appellate tribunal chennai (8.1), gstat chennai (14.0): /gst-litigation-chennai and the GSTAT guide.
- registrar of companies coimbatore (8.8): the ROC guide.
- partnership firm registration (9.9), tamil nadu partnership firm registration online (9.5): the partnership page (done 3 Dec; watch it).
- indian having holding company in singapore (16.7): the Singapore pages.
- nro account tax calculator (17.0), gst interest calculator (17.1): the tools.
- accounting and bookkeeping services in chennai (17.6): /accounting-outsourcing-chennai.

### 5.5 Every day: the Google profile (owner; skills: seo-local, seo-maps, gbp-posts)
Profile views are not counted in Search Console, but they drive calls and branded searches, which are. Daily review asks (target 4 to 5 a week), one post this week about the 15 December advance tax date, and the profile settings in `seo/MAPS-TOP-11-AND-KEYWORDS-2026-12-03.md` section 4.

### 5.6 Days 6 to 7: measure and report
Search Console → Performance, last 7 days compared with the previous 7 days; queries and pages. Report real numbers only (section 9). Expect most of the week's work to show in the following one to three weeks.

## 6. Weeks 2 to 52: how impressions actually scale

Impressions grow when the site ranks for **more searches**, especially national ones, and when existing rankings move up. In order of expected impact:

1. **National deadline and how-to guides** (skills: seo-cluster, seo-content-brief, seo-content). One substantial guide a week, each answering a real national search with an official source, a table and a dated check: TDS return due dates, ITR forms for each type of taxpayer, capital gains on property sale, the Income-tax Act 2025 section map (already a link asset), GST notices by form number, ROC annual filing for small companies, LLP annual filing. Build a calendar from the statutory year so each guide is refreshed two to four weeks before its deadline, as the Form 3CEB guide showed.
2. **Free tools** (skills: seo-programmatic for structure only, seo-schema). The six existing calculators already draw national impressions. Add one tool a month where demand is clear (for example a capital gains on property calculator, an advance tax interest calculator), each with a short explanation and the official rule.
3. **NRI by country** (skills: seo-geo, seo-hreflang only if the site adds languages). The UK, Gulf and Singapore pages are rising; strengthen them with each country's treaty position, verified, before adding any new country.
4. **Links** (skills: seo-backlinks, local-link-building). The site has almost no referring domains, which caps every ranking. One outreach a week to chambers, incubators, ICAI SIRC, college departments and business press, offering the section map and the deadline guides. Export the Search Console Links report monthly to track it.
5. **Click rate** (skills: seo-sxo, seo-page). Monthly: list queries at positions 1 to 10 with a click rate under 2%, rewrite those titles and descriptions, and check the result four weeks later.
6. **AI search** (skills: seo-geo, aeo, seo-agentic). Keep llms.txt current, a 40 to 60 word answer at the top of every money page and guide, and fix the off-site listings AI engines read (Justdial, Firm Dhundo, LinkedIn).
7. **Technical hygiene** (skills: seo-technical, seo-sitemap, seo-images, technical-seo-audit). Monthly crawl of the sitemap: all 200, self-canonical, single H1, no dashes or dash entities, images under 200 KB.

What not to do: mass-produce thin city, area or keyword pages; publish "top CA firms" lists; buy links or traffic; change a page that is rising without evidence; chase "best virtual cfo" style searches that only reward listicles.

## 7. Skills and tools, and when to use them

| Need | Skill or agent |
|---|---|
| Plan and calendar | seo-plan, seo-cluster |
| Briefs and writing | seo-content-brief, seo-content, content-research-writer |
| Search intent and click rate | seo-sxo, seo-page |
| AI search | seo-geo, anthropic-skills:seo-geo-aeo, anthropic-skills:aeo, seo-agentic |
| Structured data | seo-schema |
| Technical, sitemap, images | seo-technical, technical-seo-audit, seo-sitemap, seo-images |
| Local and Maps | seo-local, anthropic-skills:local-seo-audit, seo-maps (geo-grid needs a paid data account) |
| Competitors | seo-competitor-pages (comparison pages are ruled out by ICAI; use it for analysis only) |
| Links | seo-backlinks (needs the Search Console Links export or a configured backlink API) |
| Measurement | Search Console exports (owner), seo-google if API access is configured |

Not available on this machine without paid accounts or keys: DataForSEO, LocalSEOData, Maps geo-grid data, Moz and Bing backlink APIs. The third-party "seo-geo-aeo" plugin on GitHub (SNLabat) is not installed; a skill of the same name is already available, and installing unreviewed code needs the owner's explicit approval.

## 8. Owner decisions and facts this plan needs

1. ICAI membership number and firm registration number (homepage trust strip and schema).
2. Languages the team serves clients in (the Tamil FAQ says Hindi; the site lists English and Tamil).
3. Whether evening hours are real (Maps leaders close at 7 to 9:30 PM).
4. Approval to run IndexNow after each batch of changes.
5. O-ADS: whether ICAI rules allow search ads for this firm. Ads would add enquiries, not Search Console clicks.
6. A monthly Search Console export (queries, pages, countries, Links).

## 9. Reporting (every week)

Plain language, no dashes:
1. Search Console, last 7 days against the previous 7: impressions, clicks, click rate, average position; the 10 biggest movers among queries and pages.
2. What changed on the site (commit hashes), and whether it is live (with the check you ran).
3. Progress against the section 1 targets, stated honestly, including misses.
4. What the owner must do next, with exact steps.
5. Anything you could not verify.
