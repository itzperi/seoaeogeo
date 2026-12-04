# 09. Measurement and KPIs: the chain from impressions to recurring revenue (4 Dec 2026)

Part of `seo/portfolio-plan-2026-12/`. Answers Part B, section 10 of `seo/prompts/MASTER-PROMPT-PORTFOLIO-SEO-RECONCILED-2026-12.md`, and the measurement half of section 8. The locked rules in `seo/CONTEXT-PROMPT.md` win over anything here. Companion: `07-CONVERSION-SYSTEM.md` (CTAs, scoring, CRM stages).

**This file is in a public repository.** The weekly report lives in the owner's private sheet. The repository only ever gets counts and percentages: no client names, phone numbers, message text or amounts.

**It builds on, and does not repeat:** `seo/ANALYTICS-SETUP.md` (Search Console and GA4 set-up steps), `seo/KPI-DASHBOARD.md` (GBP and review rows), `seo/growth-system-2026-12/00-INDEX-AND-PLAN.md` sections 17 and 18 (enquiry targets by rung, Monday checklist), `seo/AI-VISIBILITY-LOG.md` (AI question panel), `seo/MAPS-TOP-11-AND-KEYWORDS-2026-12-03.md` and `seo/GBP-FIRST-POSITION-SPRINT-2026-12.md` (Maps baselines). Where this file and `KPI-DASHBOARD.md` differ, use this file for the chain report; the GBP and review rows there still apply.

Status words: **exists** means I saw it in the code or on the live site on 4 Dec 2026. **Planned** means it is not built or not running yet.

---

## 1. What is measured today (checked 4 Dec 2026)

| Data | Status | Evidence |
|---|---|---|
| Search Console | Exists. The owner exports it; the assistant's browser is not signed in | Exports in `seo/gsc/` |
| GA4 | **Not running on the live site.** The code is ready, but the live homepage HTML has no `gtag` or `googletagmanager` script, so `NEXT_PUBLIC_GA_ID` is not set in Vercel. Every GA4 event in section 3 is being thrown away today | `src/app/layout.tsx` loads GA4 only when the variable is set; fetched the live homepage on 4 Dec 2026 |
| Server-side click log | Not collected. `/api/track` checks the event and returns 204 without storing it | `src/app/api/track/route.ts` |
| Supabase (`leads`, `cta_clicks`) | Old rows only. `/admin` still reads both tables, but nothing has written to them since the form was retired (commit 4151623). The 30-day click counts at `/admin` therefore show only old data or nothing | `src/lib/leads.ts`, `src/app/admin/page.tsx` |
| Booking source | Exists. Booking links carry `utm_source=website&utm_medium=cta&utm_campaign=<page slug>`; the contact-page embed carries `utm_campaign=contact`. Calendly keeps these on the booking | `src/lib/site.ts` (`withBookingUtm`), seen live on the homepage |
| WhatsApp chats | Exists, by hand. Each modal message ends "(Sent from csrushil.com/<page>)"; the homepage hero button and the cross-border block do not add it (file 07, gap G4) | `src/components/WhatsAppEnquiry.tsx` |
| Calls | By hand: the phone's call log and GBP call counts. No call tracking number (and none is planned; a second number would break NAP consistency) | |
| Sales tracker | Exists, private. 15 rows from 6 Oct to 24 Nov 2026; source recorded for 7 | `seo/progress/2026-11-30-daily-enquiries-plan.md` |

**The first fix is not a new event; it is switching GA4 on** (section 3.3). Until then, "WhatsApp clicks" and "calls" in the chain report are counted from WhatsApp and the phone, not from the site.

---

## 2. The weekly chain report

Every Monday, for the previous Monday to Sunday, in the private sheet. Search Console data lags about two days, so use the latest complete 7 days it offers and write the dates.

### 2.1 Rows and where each number comes from

| # | Row | Definition | Source today | Source once GA4 is on | Baseline |
|---|---|---|---|---|---|
| 1 | Impressions | Google Search, Web, all countries | Search Console, Performance, last 7 days, compare with previous 7 | Same | 6,063 (7 days to 1 Dec 2026) |
| 2 | Clicks | As above | Search Console | Same | 84 (1.4% click rate) |
| 3 | WhatsApp clicks | Taps that opened WhatsApp from the site | Not available | GA4 `whatsapp_click` plus `calculator_lead_click` | Not measured |
| 3a | WhatsApp enquiries | New chats that are enquiries (not existing clients, not spam) | WhatsApp Business chat list and the "New" label | Same (compare with row 3: the gap is people who opened WhatsApp and did not send) | About 2 a week across all channels (0.30 a day, Oct to Nov) |
| 4 | Calls | New callers who are enquiries | Phone call log (new numbers), plus GBP calls (monthly) | Add GA4 `call_click` for taps on the site | Not measured |
| 5 | Bookings | Calendly meetings scheduled | Calendly scheduled events; split by `utm_campaign` (page) | Same; optional `booking_scheduled` for the contact-page embed (section 3.2) | Not measured |
| 6 | Qualified leads | Score 40 or more, service offered, decision-maker reachable (file 07, section 4) | Tracker | Same | Not recorded yet |
| 7 | Consultations | Calls held (not booked) | Tracker stage "Consult done" | Same | Not recorded yet |
| 8 | Proposals | Written proposals sent | Tracker stage "Proposal" | Same | Not recorded yet |
| 9 | Clients | Proposals accepted | Tracker stage "Won" | Same | 9 in 50 days to 24 Nov 2026 (about 1.3 a week) |
| 10 | Recurring revenue | Retainers active, retainers won this week, monthly retainer value | Private sheet. The repository records only counts and the percentage change | Same | Not recorded yet |

Also record, from the tracker: enquiries by source (Google, Maps, AI tool, referral, other), by market (Chennai, rest of Tamil Nadu, rest of India, each country) and by service; median first-reply time.

### 2.2 Rates to compute each week

| Rate | Formula | Why |
|---|---|---|
| Click rate | 2 ÷ 1 | Titles, snippets, position |
| Contact rate | (3a + 4 + 5) ÷ 2 | Whether the pages turn visits into contact (a proxy: some contacts come from GBP or referrals, not search) |
| WhatsApp send rate | 3a ÷ 3 | Once GA4 is on; low means the prefilled message puts people off |
| Qualified share | 6 ÷ (3a + 4 + 5) | Whether the right people enquire |
| Consult rate | 7 ÷ 6 | Reply speed and scripts |
| Proposal rate | 8 ÷ 7 | Scoping on the call |
| Win rate | 9 ÷ 8 | Proposal quality and fit |
| Retainer share | retainers won ÷ 9 | Recurring revenue engine |

### 2.3 Template (copy into the sheet)

```
Week: <Mon date> to <Sun date>        GSC window: <dates>        Prepared by: <name>

                         This week   Last week   Change
1  Impressions
2  Clicks
   Click rate
3  WhatsApp clicks       (GA4, once on)
3a WhatsApp enquiries
4  Calls (new enquirers)
5  Bookings
6  Qualified leads
7  Consultations
8  Proposals
9  Clients
10 Retainers active / won (value in the private column only)

Source split: Google __  Maps __  AI tool __  Referral __  Other __  Not asked __
Median first reply (business hours): __ minutes
One thing that changed, and why we think so:
One action for next week:
```

---

## 3. GA4 events: what exists and what to add

### 3.1 Events that exist in code (sent only once GA4 is switched on)

From `src/lib/track.ts`. Every event carries `placement`, `page_path`, `service_cluster` (tools, nri, cross-border, gst, income-tax, registration, accounting-audit-cfo, local-area, home, other) and `buyer_country_or_city` (read from the slug, else "unknown"). None carries a name, number or message text.

| GA4 event | Fired by | Extra parameters | Mark as key event |
|---|---|---|---|
| `whatsapp_click` | "Send on WhatsApp" in the enquiry modal (placement `enquiry-<where>`); the homepage hero button (`home-hero`); the cross-border block (`cross-border-steps`) | `service` when known | Yes |
| `calculator_lead_click` | The WhatsApp button under the result on all 7 tools | `service` (the tool); on the 5 tools that use `CalcWhatsApp`, also `calculator_summary` (first 100 characters of the scenario) | Yes |
| `call_click` | Every `tel:` link (hero, CTA section, card, bars, modal) | `service` from the modal | Yes |
| `consultation_booking_click` | Every booking link (hero, CTA section, card, bars, cross-border block) | | Yes |
| `enquiry_open` | Opening the WhatsApp enquiry modal | `service` | No (a step, used for the send rate) |
| `email_click` | Email links in the footer and on the contact page | | Optional |
| `form_start`, `form_submit` | Mapped in code but never fired (the form is retired) | | No; remove in a later clean-up |

**Mismatch to fix:** `seo/ANALYTICS-SETUP.md`, step 4, names the events `click_whatsapp`, `click_call` and `click_calendly`. The code sends `whatsapp_click`, `call_click` and `consultation_booking_click`. Mark the names the code sends. (That file is not edited here; correct it when it is next touched.)

### 3.2 Events to add (planned; code changes need the owner's go-ahead)

| Event | Trigger | Why | Note |
|---|---|---|---|
| `directions_click` | Google Maps or directions link (footer link today is untracked; the area-page button proposed in file 07, P7) | Local intent from area pages and the homepage | Placement tells which page |
| `booking_scheduled` | The Calendly inline embed on `/contact` posts a `calendly.event_scheduled` message to the page; listen for it | A completed booking, not just a click | Works for the embed only; bookings made on calendly.com are counted in Calendly (row 5) |
| `calculator_result` | A calculator shows a result | Tool use, the early signal for tools (file 07) | Send the tool name and result type only, no amounts |
| `guide_cta_click` | Not a new event: use `whatsapp_click` with placement `guide-box` once the in-article box (file 07, P6) exists | Guides' contribution | Avoid a new name when a placement does the job |

**Trim one parameter:** `calculator_summary` sends the amounts and dates the visitor typed (for example a sale price or TDS amount) to Google. It names no one, but under the "collect only what is needed" rule (file 07, section 10) send the tool name and result type instead and keep the full scenario only in the WhatsApp message the visitor chooses to send.

**Ads tracking: later, if approved.** No Google Ads link, no conversion import, no remarketing audiences and no enhanced conversions until the owner confirms in writing that ICAI rules permit search ads for the firm (decision O-ADS). Keep Google signals and ads personalisation off in GA4 until then.

### 3.3 Switching GA4 on (owner, about 20 minutes)

1. Follow `seo/ANALYTICS-SETUP.md`, section 2: create the property, copy the Measurement ID, add `NEXT_PUBLIC_GA_ID` in Vercel, redeploy.
2. Publish the privacy notice first (file 07, P8 and O-PRIVACY), because the notice must say analytics is used.
3. Data retention: 2 months is enough for this report (the weekly sheet keeps the history). Google signals: off.
4. Register custom dimensions (event scope): `placement`, `service_cluster`, `buyer_country_or_city`, `service`, `page_path`.
5. Mark the key events in 3.1.
6. Turn off form interaction tracking in enhanced measurement (no forms). Outbound-click tracking will also log `wa.me` and Calendly taps; ignore those in favour of the named events.
7. Test: one WhatsApp tap on a service page should show one `whatsapp_click` in DebugView, with no personal data.
8. Add a saved exploration "AI and referral sources": sessions where the source matches `chatgpt|openai|perplexity|gemini|copilot|bing`, by landing page.

---

## 4. Search Console routine

### 4.1 Weekly (Monday, 15 minutes)

1. Performance, Web, **last 7 days compared with the previous 7**. Record impressions, clicks, click rate and average position in the chain report.
2. Queries tab, sorted by change in clicks: note the five that gained most and the five that lost most.
3. Pages tab: the watch list of pages at positions 4 to 20 (from the monthly export). Note any that moved by 3 or more places.
4. Brand versus non-brand: query filter, custom regex `rushil|csrushil|c s rushil`, then "doesn't match" for non-brand. Growth must come from non-brand.
5. Pages (indexing) report: any money page "Discovered, currently not indexed" or "Crawled, currently not indexed"; request indexing for up to 10, in the order in `seo/GSC-INDEXING-FIXES-2026-11-14.md`.
6. Write one line on what changed and the likely cause (a deploy, a new guide, a seasonal date, an update from Google). Do not judge a change during a Google core update.

### 4.2 Monthly (first Monday, 45 minutes)

Export to `seo/gsc/<window>-<date>/` (the folder pattern already used, for example `seo/gsc/7d-2026-11-30/`):

| Export | Window | What to do with it |
|---|---|---|
| Queries | 28 days and 3 months | Refresh the keyword map; list queries at positions 4 to 20 with 50+ impressions (the strengthen list); list queries with impressions and 0 clicks at positions 1 to 8 (the title test list, section 9) |
| Pages | 28 days and 3 months | Decay check (section 8); watch list; pages with no impressions in 3 months (an indexing check first, then content) |
| Countries | 28 days | India, United States, United Kingdom, UAE, Singapore, Australia, Canada: impressions, clicks, position. The NRI and India-entry plans read this |
| Devices | 28 days | Mobile versus desktop click rate (the bar and modal are mobile-first) |
| Links | Current | Top linking sites, top linked pages, top linking text. This is the only free backlink count the firm has; the target is 10 to 15 genuine referring domains in six months (Part B, section 9) |

Compare 28 days with the previous 28. From September 2027, also compare with the same 28 days a year earlier, because tax dates make the year seasonal.

Note the limits: the web export stops at 1,000 rows; rare queries are hidden for privacy; position is an average across all searchers and places.

---

## 5. Maps checks

| Check | How | When | Baseline |
|---|---|---|---|
| Maps position at the office | Signed-out browser, location at the office (Plus code 35PX+9V), zoom 15, the same method as `seo/GBP-FIRST-POSITION-SPRINT-2026-12.md` | Every two weeks | #10 and #15 on 2 Dec 2026 for the sprint searches |
| Maps position at 1 km and 2 km | Same method, from four points about 1 km north, south, east and west of the office, then 2 km | Monthly | Not measured yet; first run planned in December |
| The 16 tracked searches | The list in `seo/MAPS-TOP-11-AND-KEYWORDS-2026-12-03.md`, section 3 | Monthly | 3 of 16 on page 1 (3 Dec 2026) |
| GBP Performance | Calls, website clicks, direction requests, bookings, searches by query | Monthly (owner, signed in) | Owner to record the first month |
| Reviews | Count and new reviews this week | Weekly | About 57 (3 Dec 2026); targets in the Maps file are targets, not promises |

Record the date, the point, the search and the position. If the position cannot be read reliably, write "not read", never an estimate.

---

## 6. AI-answer checks

| Check | How | When |
|---|---|---|
| Question panel | The 10 Chennai questions and the Singapore panel in `seo/AI-VISIBILITY-LOG.md`, on ChatGPT, Perplexity, Gemini, Google AI Mode and Copilot; record "named" and "cited" exactly | Monthly |
| Panel extension (planned) | Add 10 questions so the panel reaches the 20 that `00-INDEX-AND-PLAN.md` section 17 counts: NRI property sale TDS from the UK, NRI return for a UAE resident, Forms 145 and 146, India subsidiary from the UK, from the US, FC-GPR timing, outsourced bookkeeping for UK practices, CPA preparation support, virtual CFO in Chennai, GST notice reply under section 74A | Add in the January run |
| Client source | Every new enquiry: "How did you find us?" AI answers go in the tracker and the log | Every enquiry |
| AI referrals | GA4 exploration in 3.3, step 8 | Monthly, once GA4 is on |
| Bing index | Bing Webmaster Tools (if set up): indexed pages and inbound links; Bing feeds ChatGPT and Copilot. Run `npm run indexnow` after each live deploy | Monthly |

Baseline: on 3 Dec 2026 the site appeared #2 and #3 in Bing-backed answers for GST litigation in Chennai and #3 and #4 for "CA firm in Anna Nagar Chennai", and was absent for virtual CFO in Chennai (`seo/FULL-ANALYSIS-GSC-AND-SPECIALISTS-2026-12-03.md`). AI tools brought 2 of the 7 deals whose source was recorded.

---

## 7. Forecast model

### 7.1 Today's real numbers (Search Console)

| Measure | Value |
|---|---|
| 7 days to 1 Dec 2026 | 6,063 impressions, 84 clicks, 1.4% click rate, average position 15.9 |
| Impressions per day | 311 in late September, 832 in late November (about 2.7 times in two months) |
| Click rate by position (28 days) | 7.1% at positions 1 to 3; 0.5% to 1.7% at 3 to 11; almost nothing beyond 20 |
| Why the click rate falls | New impressions are mostly national searches at positions 35 to 70 that nobody clicks |
| Enquiries and clients (all sources, 6 Oct to 24 Nov) | 15 enquiries and 9 clients against 551 Google clicks |

### 7.2 Targets (to work to, not promises)

- **March 2027:** 15,000 to 20,000 impressions and 300 to 450 clicks a week (click rate 2.0% to 2.25%).
- **December 2027:** 40,000 to 100,000 impressions and 1,000 to 3,000 clicks a week (click rate 2.5% to 3.0%), **if national guides, tools and links land.**

What the targets need: impressions growing 25% to 35% a month until March (5.5% to 7.3% a week), then 11.5% to 19.6% a month to December. The site grew about 64% a month from September to November, but young sites slow down, so the targets assume growth roughly halves. The click rate must rise from 1.4% to 2% or more, which only happens if pages now at positions 4 to 20 move up and titles win clicks (sections 8 and 9).

### 7.3 Glide path (weekly figures at the end of each month)

Low path reaches the bottom of each target, high path the top. Impressions grow at a steady monthly rate between checkpoints; the click rate rises in a straight line. Late December and mid-January holidays may dip below the line; judge the trend over four weeks.

| Month end | Low: impressions | Low: click rate | Low: clicks | High: impressions | High: click rate | High: clicks |
|---|---|---|---|---|---|---|
| Dec 2026 | 7,600 | 1.5% | 120 | 8,200 | 1.6% | 130 |
| Jan 2027 | 9,500 | 1.7% | 160 | 11,000 | 1.8% | 200 |
| Feb 2027 | 12,000 | 1.8% | 220 | 14,800 | 2.0% | 300 |
| Mar 2027 | 15,000 | 2.0% | 300 | 20,000 | 2.25% | 450 |
| Apr 2027 | 16,700 | 2.1% | 340 | 23,900 | 2.3% | 560 |
| May 2027 | 18,700 | 2.1% | 390 | 28,600 | 2.4% | 690 |
| Jun 2027 | 20,800 | 2.2% | 450 | 34,200 | 2.5% | 850 |
| Jul 2027 | 23,200 | 2.2% | 520 | 40,900 | 2.6% | 1,060 |
| Aug 2027 | 25,900 | 2.3% | 590 | 48,900 | 2.7% | 1,300 |
| Sep 2027 | 28,800 | 2.3% | 670 | 58,500 | 2.8% | 1,610 |
| Oct 2027 | 32,200 | 2.4% | 770 | 69,900 | 2.8% | 1,980 |
| Nov 2027 | 35,900 | 2.4% | 880 | 83,600 | 2.9% | 2,440 |
| Dec 2027 | 40,000 | 2.5% | 1,000 | 100,000 | 3.0% | 3,000 |

**Off track:** two month-ends in a row below the low path. Then check, in order: is the last push live; are new pages indexed; did a core update land; are guides and tools shipping at 4 to 6 a month; are links arriving (Links export).

### 7.4 From clicks to clients (scenarios)

The October and November rates come from 15 enquiries, a small sample, and the enquiries include people who did not come from Google. Expect the rates to fall as national guides bring readers who are learning, not buying. Replace these with the measured rates every month.

| Scenario | Enquiries per 100 clicks | Clients per enquiry | March 2027 (300 to 450 clicks a week) | December 2027 (1,000 to 3,000 clicks a week) |
|---|---|---|---|---|
| Measured Oct to Nov 2026 (ceiling) | 2.7 | 60% | 8 to 12 enquiries, 5 to 7 clients a week | 27 to 81 enquiries, 16 to 49 clients a week (unlikely to hold at that scale) |
| Planning case | 1.5 | 45% | 4 to 7 enquiries, 2 to 3 clients a week | 15 to 45 enquiries, 7 to 20 clients a week |
| Cautious | 1.0 | 30% | 3 to 4 enquiries, about 1 client a week | 10 to 30 enquiries, 3 to 9 clients a week |

The planning case sits just under `00-INDEX-AND-PLAN.md` rung 1 (one enquiry a day by 1 March 2027); GBP calls, referrals and AI answers make up the rest. Above about 30 enquiries a week, reply capacity becomes the limit: decide O-DESK before then, because a slow first reply loses enquiries that search has already paid for.

**Recurring revenue** has no baseline yet. Record retainers won and active from this week; forecast only after three months of data.

### 7.5 Early signals (move before clicks do)

| Signal | Source | Direction wanted |
|---|---|---|
| Queries at positions 1 to 10 (count) | Monthly Queries export | Up every month |
| Pages with impressions (count) | Monthly Pages export | Up as guides and tools are indexed |
| Referring domains | Links export | 10 to 15 genuine ones in six months |
| Reviews | GBP | Steady weekly flow from requests after completed work |
| AI panel: firm named or cited | `seo/AI-VISIBILITY-LOG.md` | Up; 3 of 20 by June 2027 is the rung 2 target in `00-INDEX-AND-PLAN.md` |

---

## 8. Content decay and refresh routine

**Monthly decay check** (from the Pages export, 28 days against the previous 28):

| Flag | Rule | First question |
|---|---|---|
| Click drop | Clicks down 30% or more, with at least 20 clicks in the earlier period | Seasonal? (For example the Form 3CEB guide falls after its due date and returns next autumn: leave it) |
| Position drop | Average position worse by 3 or more on a page with 200+ impressions | Did a competitor page, a government page or an AI answer take the result? |
| Zero impressions | No impressions in 3 months for an indexable page | Indexing first (URL Inspection), then internal links, then content. On 30 Nov this applied to `/nri-property-sale-tds-chennai` and the six outsourced-bookkeeping pages |
| Overlap | Two pages share the same top queries | Cannibalisation: propose one owner page; merging needs the owner's approval |

**Then decide:** leave (seasonal or a core update in progress), refresh (law or facts changed, or the page answers less than the result above it), retitle (position fine, click rate poor: section 9), or consolidate (owner decides).

**Fixed refresh calendar:**

| When | Refresh |
|---|---|
| 4 to 6 weeks before each statutory date | That date's guide and the matching tool (ITR in June and July, tax audit in August and September, Form 48 and transfer pricing in October and November, advance tax before each instalment) |
| After the Union Budget (1 February) and again when the Finance Act is passed | Income tax and TDS pages, the Income-tax Act 2025 section map, the TDS calculator |
| After each GST Council meeting and CBIC notification | GST pages and the GST late fee calculator (the GSTR-3B late fee change recommended by the 57th Council is still a watch item) |
| Every 6 months | Each money page: re-verify facts against the official source, update the "last checked" date |
| Every 12 months | Every guide |

**Each refresh:** check every statute, form, date and government fee on the primary source; CA sign-off (`seo/CA-SIGNOFF.md`); update `src/lib/page-dates.ts` only when the content really changed; confirm the page is live; run `npm run indexnow`; request indexing in Search Console. Log it in the monthly report so the next decay check can tell refresh effects from other changes.

---

## 9. Simple A/B tests for titles and CTAs

**How to test on a site this size.** Search Console cannot split one page's title between visitors, so title tests run as before and after: change the title, compare 28 days after with 28 days before, and compare with a similar page left unchanged. Only judge a page with at least 500 impressions in each period, and only when its average position moved by less than 1 (otherwise the position, not the title, explains the change). CTA tests need GA4 switched on. With today's traffic, treat results as direction, not proof, and run one test per page at a time.

**Every variant must follow the rules:** no fees, no "free" (until O-FREE), no "best", "top", "leading" or "No. 1", no guarantees, no comparison with other firms, no urgency or scarcity wording, title under 60 characters. The current title is read from the live page at the start of each test.

### 9.1 Title and description tests

| # | Page | Variant idea | Reason (evidence) |
|---|---|---|---|
| T1 | `/partnership-firm-registration-chennai` | Name the official route: "tnreginet, Form No. I, Registrar of Firms" (action A3 in the 3 Dec analysis) | Positions 5 to 8 with 0 clicks on official-form queries |
| T2 | `/` | Lead with "CA firm in Anna Nagar, Chennai" and a reason to click in the description (hours, English and Tamil, J-Block office) | "ca firm in anna nagar": 49 impressions at position 6.3, 0 clicks |
| T3 | `/gst-notice-reply-chennai` | Add the notice forms and sections people search ("DRC-01, ASMT-10, section 73 and 74A") | Page 1 at #8; specific forms match how people search |
| T4 | `/nri-tax-services-uk` | "NRI tax for UK residents: Indian return, property sale TDS" | The foreign page that converts most clicks; test whether naming the property sale lifts clicks |
| T5 | `/form-15ca-15cb-chennai` | Add "Forms 145 and 146 (Income-tax Act 2025)" | Position 11; the new form numbers are what late-2026 searchers see in notices |
| T6 | Each tool | Put "calculator" and the tax year ("2026-27") at the start | Tools are new; tax year signals freshness |
| T7 | Guides with impressions at positions 1 to 8 and 0 clicks | Question form ("What is...?") against statement form | Direct-answer queries |
| T8 | `/virtual-cfo-services` (after the Chennai-only rewrite, A1) | "Virtual CFO in Chennai" in the first words | National queries at position 45 bring no clicks; local is the realistic win |
| T9 | Area pages | "Chartered accountant for [area]: served from Anna Nagar" | Honest framing for nearby searches; avoids implying a branch |
| T10 | Descriptions on Chennai service pages | Add "Talk to us in English or Tamil" | A local differentiator that is a fact, not a claim |

### 9.2 CTA tests (need GA4; most need a small code change the owner approves)

| # | Where | A | B | Measure |
|---|---|---|---|---|
| C1 | WhatsApp button label | "Enquire on WhatsApp" | "Ask a CA on WhatsApp" | `enquiry_open` per 100 page views |
| C2 | Booking label (after O-CONSULT-LENGTH) | "Book a 15-minute consultation" | "Book a call" | `consultation_booking_click`, then bookings in Calendly |
| C3 | India-entry hero | WhatsApp first | Booking first | Contacts per 100 page views, and qualified share |
| C4 | Guides | No in-article box | One box after the direct answer (file 07, P6) | `whatsapp_click` with placement `guide-box`; qualified share in the tracker |
| C5 | Prefilled message | Today's one-line message | Family questions (file 07, section 3.3) | WhatsApp send rate; chats with two or more lines filled; qualified share |
| C6 | Mobile bar third button | "15-min call" | "Book" | `consultation_booking_click` from `mobile-bar` |
| C7 | Calculator button | "Send this result to a CA on WhatsApp" | "Ask a CA to check this result" | `calculator_lead_click` per `calculator_result` |
| C8 | Area pages | No directions button | Directions button (file 07, P7) | `directions_click`; GBP direction requests |
| C9 | Near the CTA on Chennai pages | No language line | "We work in English and Tamil" | Contacts per 100 page views |

Run CTA tests by alternating weeks or by comparable page groups (for example half of the NRI pages against the other half), for at least four weeks or 100 clicks on each side, whichever is later. Record each result in the monthly report, including tests that changed nothing.

---

## 10. Reporting rules

- Report real numbers only, with the date, the window and the source. If a number was not measured, write "not measured".
- Never call a planned event, report or check "live" until it has been seen working (for GA4: an event in DebugView; for a page: a 200 on the live URL).
- Targets are targets, not forecasts or promises; say so wherever they appear.
- The public repository gets counts and percentages only.
- Monthly: use the report template in `00-INDEX-AND-PLAN.md`, adding the chain rows from section 2 and the glide path position from section 7.3.

**Owner actions from this file:** switch GA4 on after the privacy notice (3.3); start the private weekly sheet with the section 2.3 template; ask every enquirer the source question; run the first 1 km and 2 km Maps check; export the Links report; decide O-OLD-LEADS, O-PRIVACY, O-DESK; O-ADS stays closed until confirmed in writing.
