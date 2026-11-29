# Plan: from 0.3 enquiries a day to one foreign-company enquiry a day (30 Nov 2026)

Reads: the four Search Console exports of 30 Nov (`seo/gsc/24h-2026-11-30/`, `7d-2026-11-30/`, `28d-2026-11-30/`, `3mo-2026-11-30/`) and the owner's sales tracker (15 rows, 6 Oct to 24 Nov). **This file is in a public repository, so it carries counts and percentages only. Client names and amounts stay in the owner's private notes.** Builds on, and does not repeat, `seo/prompts/MASTER-PROMPT-FOREIGN-MARKETS-LEADERS-2026-11-23.md`, `seo/COUNTRY-TRENDS-AND-ACTIONS-2026-11-25.md`, `seo/ALL-COUNTRIES-COMPETITOR-PLAN-2026-11-21.md` and `seo/OWNER-DECISIONS-2026-11-21.md`.

## 0. Check this first (it happens in about four hours)

`isPublished()` in `src/lib/blog.ts` compares each post's date with today's UTC date. **At 05:30 IST on 1 Dec the two Singapore guides dated 1 Dec (the DTAA guide and the compliance calendar) go live on their own**, because the site renders posts on demand. `CONTENT_REVIEWS` is empty and the review sheets still list open rows, so CA Rushil has not signed them. The earlier plans said these guides wait for sign-off. Either get the sign-off or move the dates (one line each in `src/lib/blog.ts`, then push). I have not changed anything. The reverse-flip guide (15 Dec), the return checklist (29 Dec) and the CFO guide (5 Dec) have the same gate.

## 1. The honest arithmetic

- **1,000,000 times is not possible.** The last 28 days had 18,399 impressions and 341 clicks. A million times is 18 billion impressions a month.
- **The real distance is much shorter, and it comes from your own numbers.** In the 50 days from 6 Oct to 24 Nov there were 15 enquiries and 9 confirmed clients, against 551 Google clicks. That is 0.30 enquiries and 0.18 clients a day (1.3 clients a week). If search keeps converting clicks at the same rate (1.6%), the clicks you need are:

| Goal | Clicks a day | Times today (11 a day) | Impressions in 28 days at 1.85% CTR |
|---|---|---|---|
| 1 client a day | 61 | 5.6× | about 93,000 (5× today's 18,399) |
| 5 clients a day | 306 | 28× | about 463,000 |
| 10 clients a day | 612 | 56× | about 927,000 |

- **So the true target is 28 to 56 times, not a million.** That is a 12 to 24 month goal, and it only happens with outside links and mentions plus a faster reply. 5 to 10 clients a day from search alone is not realistic in 2026. One a day (5.6×) is a stretch for about 6 months.
- **One enquiry a day from a US, UK, UAE or Singapore company has no baseline:** the tracker has no foreign-company row. At an assumed 1% of B2B clicks becoming an enquiry, it needs about 100 clicks a day from those markets, against 1 or 2 today (UK 4, US 1, Singapore 1, UAE 1 clicks in the last 7 days). Plan for the first one within 60 days and a weekly rhythm by about June 2027. Replace the 1% with the real figure when the owner has it.

## 2. What the 30 Nov exports show

| Window | Impressions | Clicks | CTR | India share | UK / US / Singapore / UAE share |
|---|---|---|---|---|---|
| Last 24 hours (28 to 29 Nov, a weekend) | 365 | 1 | 0.27% | 74.8% | 6.6 / 5.5 / 1.9 / 1.4% |
| Last 7 days (21 to 27 Nov) | 5,604 | 98 | 1.75% | 80.0% | 4.3 / 3.0 / 1.3 / 1.2% |
| Last 28 days (31 Oct to 27 Nov) | 18,399 | 341 | 1.85% | 84.7% | 3.0 / 3.5 / 1.2 / 1.4% |
| Last 3 months (27 Sep to 27 Nov) | 33,841 | 620 | 1.83% | 86.3% | 2.5 / 3.7 / 0.9 / 1.3% |

**What is moving:**
- **Impressions are rising again after the core update.** Daily impressions went from about 650 (mid November) to 842, 821, 851, 969 and **1,008 on 27 Nov, the highest day in the data**. Clicks are flat at 10 to 22 a day, so CTR is falling: more people see the site and fewer click.
- **India's share is falling** (86% over 3 months, 80% in the last 7 days) because foreign impressions are growing: UK impressions in the last 7 days were 242, up from 100 in the 7 days to 19 Nov.
- **Page positions that moved:** `/virtual-cfo-services` 46 (28-day average) to 34.8 in the last 7 days (it was 55.7 over the first 52 days); `/india-subsidiary-for-singapore-companies` 36 to 8.5; the UK subsidiary page 7.0 with 5 clicks in 28 days; the UAE subsidiary page 5.3.
- **The CFO theme is the largest demand:** 451 of the 1,500 listed 7-day impressions, 0 clicks, at positions 35 to 40 ("part time cfo firm", "hire a part time cfo", "part time cfo for hire", "shared cfo services"). Page 4 gets no clicks; the aim is positions 10 or better.
- **The best-converting foreign pages are the NRI pages:** `/nri-tax-services-uk` 15 clicks from 705 impressions in 3 months at position 7.3; `/nri-tax-services-usa` 10 clicks from 424 at position 45.7; `/blog/capital-gains-tax-property-sale` 10 clicks from 507 at 4.4; `/nri-tax-services-singapore` 4 clicks from 209.
- **A money page is invisible.** **`/nri-property-sale-tds-chennai` has no impressions at all in the 3-month export,** although "NRI property sale" and "Singapore property sale" are in the sales tracker and the page returns 200, is indexable and links to itself. `/form-15ca-15cb-chennai` has 59 impressions at position 14. The six outsourced-bookkeeping pages also have none.

## 3. What the sales tracker shows (counts only)

- **15 enquiries, 9 confirmed (60%), 3 not yet confirmed, 3 not interested.** Money received is 74% of the confirmed value.
- **Source is recorded for only 7 of 15.** Google 5, ChatGPT 2. **ChatGPT brought 2 of the 7 attributed deals and about 16% of the money received.** That is the only proof in the data that AI search already pays. Google brought about 57% and unrecorded sources about 27%.
- **Since 10 Nov all 6 enquiries were confirmed, and at least 4 were overseas or NRI-linked** (US TAN application, Singapore property sale, money remittance, NRI property sale).
- **No US, UK, UAE or Singapore company is in the tracker.** The foreign business that exists today is individuals and families, not companies. The company pipeline (virtual CFO, bookkeeping, audit, subsidiary compliance) has to be built, and it will pay slower and bigger.

## 4. The strategy: two tracks that feed each other

| Track | Who | Pay-off | Speed | Evidence |
|---|---|---|---|---|
| **A. NRI and overseas individuals** (US, UK, UAE, Singapore, Canada, Australia) | Property sale, remittance (15CA and 15CB), TAN, ITR, capital gains | Many small, repeat | Fastest: days to weeks | The tracker and the NRI pages |
| **B. Foreign-owned companies and accounting practices** | Virtual CFO, subsidiary compliance, audit, outsourced bookkeeping, set-up | Fewer, large, recurring | Slowest: 2 to 6 months | The CFO theme, the subsidiary pages on page 1 |

Track A earns the money and the proof that fund Track B. Do both; give Track A the first two weeks.

## 5. Day-by-day plan

### Week 0: 30 Nov to 7 Dec (decisions, tracking, indexing)

| Day | Work | Who |
|---|---|---|
| Mon 30 Nov | Settle the 1 Dec publish gate (section 0) | Owner |
| Mon 30 Nov | **Request indexing for `/nri-property-sale-tds-chennai` first,** then `/form-15ca-15cb-chennai`, `/tools/nri-property-sale-tds-calculator`, the six bookkeeping pages, then the 10 URLs in `seo/progress/2026-11-21-24h-sprint.md`. About 10 a day. In URL Inspection, read "Page indexing" for `/nri-property-sale-tds-chennai` and send the reason | Owner |
| Mon 30 Nov | Export the "Discovered, currently not indexed" and "Not found (404)" URL lists | Owner |
| Tue 1 Dec | Add two columns to the tracker: **source** and **country**, plus "what did you search or ask?". Ask every new enquiry. Fill the 8 blank sources from memory | Owner |
| Tue 1 Dec | Resubmit the sitemap; Bing Webmaster Tools: verify the site and submit the sitemap (ChatGPT search draws on Bing's index, and 2 deals came from ChatGPT) | Owner |
| Wed 2 Dec | **Ask the two ChatGPT clients which question they asked.** Run those prompts in ChatGPT, Perplexity and Gemini and log what is cited in `seo/AI-VISIBILITY-LOG.md`. Build the AI prompt panel from real client questions, not guesses | Owner, then agent |
| Wed 2 Dec | Agent, with push approval: country contact blocks on `/nri-tax-services-uk`, `-usa`, `-uae`: office hours converted to that country's local time (Singapore is already done), a prefilled WhatsApp message naming the country and service, a line stating what the firm files and what stays with the local adviser. No fees, no "free" wording | Agent |
| Thu 3 Dec | Agent: more links into the NRI property page and 15CA and 15CB page from the capital-gains guide (507 impressions at 4.4), the NRI hub, the UK, US, UAE and Singapore NRI pages, and the RNOR guide, each in a relevant sentence | Agent |
| Fri 4 Dec | CA Rushil signs the CFO guide (dated 5 Dec) and the Singapore guides, or moves their dates | Owner |
| Sat 5 Dec | CFO guide goes live. Request indexing; add it to the sitemap check | Owner |
| Mon 7 Dec | First weekly scoreboard (section 8) | Agent |

### Weeks 1 to 4: 7 Dec to 3 Jan (grow Track A, start Track B)

1. **Track A guides from real deal types,** one every 10 days, each with a CA review sheet: a TAN guide for non-residents (verify who needs a TAN, from incometaxindia.gov.in), an NRI remittance guide (15CA and 15CB and the USD 1 million NRO limit already on site), an LLP partner change guide (Form 3 and Form 4 from the MCA), and an "NRO account interest tax" guide for the US and UK (the "nro account tax calculator" query ranks 19 in the US; rates only from treaty texts).
2. **15 Dec, Wave 2 (pages edited 16 Nov become editable):** answer-first rewrite of `/nri-tax-services-uae` (34.5 in the UAE for "income tax for nri in dubai"), snippet pass on `/nri-tax-services-uk` and the page-1 subsidiary pages, one verified FAQ per Gulf country.
3. **Track B build:** the cross-border CFO guide ("finance function for a foreign-owned startup in India"), then the Canada bookkeeping page (owner yes, O-CA), then Germany only if the GoBD letter and StBerG section 6 are opened (the section 146(2b) AO location rule must be stated plainly).
4. **Off-site (the main driver of positions):** post the LinkedIn article, GBP post and Quora answer already drafted; post the RSU explainer to UK Indian professional groups (it ranks 6.8 in the UK); approach 3 to 5 Singapore corporate-secretarial firms (the introduction note is drafted, with the no-fee-sharing line). **One factual unpaid directory listing** (Clutch and GoodFirms are what AI answers cite for virtual CFO in Dubai and Singapore) after the ICAI check (O-DIRECTORIES).
5. **Fix the leak between enquiry and client:** answer every enquiry the same day in the sender's time zone, offer evening IST calls for the US (US morning is IST evening), and follow up the 3 "not yet confirmed" enquiries. Record why the 3 "not interested" said no.

### Months 2 to 3: January to February (prove Track B)

- Rebuild `/virtual-cfo-services` (Wave 3), now with the CFO guide linking in; target positions 10 or better for the five "part time cfo" queries.
- Foreigners and US subsidiary pages in the short-answer, three-table format; UK and UAE subsidiary guides; a CPA-firm hub page (scope: preparation support only).
- Publish the Singapore guides on their dates, with CA review.
- Measure on 28-day windows (about 16 Dec, 13 Jan, 10 Feb).

### Months 4 to 12 (the multiples)
Authority is the only lever that moves a page from position 35 to 10: bylined articles on TaxGuru and CAclubindia, the CA's LinkedIn, alumni and founder talks abroad, adviser referrals (no fee sharing), and the data piece on reverse flips. Never buy links or paid listicles.

## 6. SEO, AEO and GEO, each tied to evidence

| Lever | What to do now | Evidence |
|---|---|---|
| **SEO** | Get the invisible money pages indexed; links into them; Wave 2 snippet pass; authority | 0 impressions on the NRI property page; CFO at positions 35 to 40 |
| **AEO** | 40 to 60-word answer under every question H2; one table; 6 to 9 FAQs; sources and a named reviewer once signed | Leaders show these; our pages already have FAQPage markup |
| **GEO** | Bing Webmaster Tools; `llms.txt` lines added only on publish day; answers on Reddit, Quora, LinkedIn; unpaid directory listing; run real client prompts monthly | 2 of 7 attributed deals came from ChatGPT; Bing feeds ChatGPT search |
| **Local** | GBP posts weekly; the map pack serves Chennai, not foreign cities | "CA firm in Chennai" from abroad: serve it with the NRI hub, not a map profile |
| **Technical** | Content is in the raw HTML (about 5,500 words on the CFO page), real 404s, bots allowed. Content-Signal waits for O-AI-TRAIN | Agent-readiness check, 23 Nov |

**"CA firm in Chennai" from the US, UK and UAE:** the firm has no rank there because the head term is local. The searches that carry NRIs are "chartered accountant in chennai for nri", "nri tax consultant", "income tax for nri in dubai" and the property and remittance queries. Their pages are `/nri-tax-services` (position 25 to 32), the country NRI pages and the property page. That is where the work goes, not into a map listing abroad.

## 7. Owner decisions that block the most money

| Code | Decision | Why now |
|---|---|---|
| O-PUBLISH | Sign or move the 1 Dec guide dates | They go live in about four hours |
| O-US | Does the firm file US individual returns? | US queries are flat until this is answered |
| O-REVIEW-SIGNOFF | CA Rushil's dated sign-off | Gates every reviewer line and the guides |
| O-AI-TRAIN | Allow AI training crawlers? | Content-Signal and AI policy |
| O-CA, O-DE-NL | Canada and Germany bookkeeping pages | Track B build |
| O-DIRECTORIES | Unpaid factual listings | AI answers cite directories |
| O-CITY | Tamil Nadu city pages: keep, deepen, noindex | Likely bulk of the 51 unindexed pages |
| O-ADS | Paid search or social | ICAI advertising rules must be checked first |

## 8. Weekly scoreboard (every Monday, 15 minutes)

| Metric | Today | Source |
|---|---|---|
| Enquiries a day (all) | 0.30 | Tracker |
| Confirmed clients a week | 1.3 | Tracker |
| Enquiries with a source recorded | 7 of 15 | Tracker |
| Foreign-company enquiries a week | 0 | Tracker, by country and type |
| Clicks a day (worldwide) | 11 to 14 | GSC |
| Impressions a day | about 1,000 (peak) | GSC |
| Foreign share of impressions (28 days) | 15.3% (India 84.7%) | GSC Countries |
| UK, US, Singapore, UAE share | 3.0, 3.5, 1.2, 1.4% | GSC Countries |
| Indexed pages | about 130 of 230 (to 16 Nov) | Page indexing |
| `/nri-property-sale-tds-chennai` impressions | 0 | GSC Pages |
| AI prompt panel: cited | not measured | `seo/AI-VISIBILITY-LOG.md` |

Judge by 28-day windows. Never promise a position, a traffic figure or an income to anyone, and never publish a fee, a client name or a result on the firm's site (ICAI).
