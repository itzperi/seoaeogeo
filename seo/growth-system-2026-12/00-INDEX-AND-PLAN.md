# Growth system for C S Rushil & Co.: index, executive summary, plans and KPIs (2 Dec 2026)

This folder answers the owner's brief for an all-services, execution-ready growth system covering India income tax, NRI tax, US and global finance, other countries, and company registration. Each section of the brief lives in one file below. Every file follows `_RULES-FOR-AGENTS.md`, which records where the brief was adapted to the Chartered Accountants Act, the ICAI Code of Ethics and the firm's locked house rules (`seo/CONTEXT-PROMPT.md`).

## Files

| File | Brief sections | Who acts | Gate |
|---|---|---|---|
| `00-INDEX-AND-PLAN.md` (this file) | 1 Executive summary, 15 30-day plan, 16 90-day plan, 17 KPI dashboard, 18 weekly checklist, monthly report, 20 deliverables checklist | Owner and agent | None |
| `01-SEGMENTS-ICP-OFFERS.md` | 2 Market segmentation, 3 ICPs, 4 Offer architecture | Owner | Package names and inclusions only; no prices on the site |
| `02-WHATSAPP-CRM-SALES.md` | 11 WhatsApp funnel, 12 CRM and scoring, 13 Sales workflow, scripts, follow-ups, proposal templates | Owner | Enquirers only; nothing sent to anyone who did not write first |
| `03-SEO-ARCHITECTURE-KEYWORDS.md` and `03-KEYWORD-MAP.csv` | 5 SEO architecture, 6 Keyword map (300+) | Agent | New city, country or service pages: owner approval |
| `04-LANDING-PAGES.md` | 7 Landing-page plan: 50 outlines, 50 briefs, 100 headlines | Agent | New pages: owner approval; guides: CA review |
| `05-AEO-ANSWERS-SCHEMA.md` | 8 AEO plan, answer drafts, schema plan | Agent, then CA review | [VERIFY] rows need CA sign-off |
| `06-GEO-CONTENT.md` | 9 GEO plan, live audit, 150 GEO topics, 300 content topics, 19 content calendar | Agent and owner | Off-site items: owner |
| `07-PAID-ADS-BLUEPRINT.md` | 10 Paid acquisition: Google, Meta, LinkedIn, retargeting, click-to-WhatsApp | Nobody yet | **HELD until O-ADS** |
| `08-REFERRAL-PARTNERS.md` | 14 Referral partnership plan | Owner | No referral fees or fee sharing |
| `_RULES-FOR-AGENTS.md` | The adaptations | All | Binding |

The company-registration track that is already running sits alongside this folder: `seo/COMPANY-REGISTRATION-LEADS-STRATEGY-2026-12.md`, `seo/prompts/MASTER-PROMPT-COMPANY-REGISTRATION-LEADS-2026-12.md` and `seo/company-registration/`.

## 1. Executive summary

**Where the firm stands (Search Console, 27 Sep to 27 Nov 2026, and the owner's tracker):** 36,557 impressions and 626 clicks in 62 days, about 10 clicks a day. The tracker shows 0.30 enquiries a day for all services and 1.3 new clients a week. Click to enquiry runs at about 1.6%. India is 80% of clicks; the US, UK, Singapore, UAE and Australia together bring about 1 click a day. ChatGPT brought 2 of the 7 deals whose source was recorded.

| Engine (page families) | Clicks a day | Impressions in 62 days | Enquiries a day implied at 1.6% |
|---|---|---|---|
| Chennai local and homepage | 3.84 | 6,875 | 0.06 |
| Company registration and India entry | 1.29 | 6,822 | 0.02 |
| India income tax and TDS | 1.11 | 5,399 | 0.02 |
| NRI tax | 0.90 | 3,117 | 0.01 |
| Audit, transfer pricing, ROC, FEMA | 0.71 | 2,546 | 0.01 |
| GST | 0.53 | 2,404 | 0.01 |
| US and global bookkeeping | 0.34 | 981 | 0.005 |
| Virtual CFO | 0.13 | 3,091 | 0.002 |

**What the brief asks for:** 45 to 85 qualified leads a day across three engines (India income tax 20 to 35, NRI 10 to 20, US and global 15 to 30). That is 150 to 280 times today's enquiries for all services combined. Organic search, AI citations and referrals cannot reach that in 2027 for a one-office firm. The plan therefore works to a target ladder (section 17) and shows what each rung needs, and it keeps the paid blueprint ready for the day O-ADS is answered.

**The strategy in five lines:**
1. Win where the site already has impressions at positions 5 to 40: Virtual CFO (3,091 impressions, 8 clicks), company registration (6,822 impressions), income tax and NRI pages. Snippet and answer-first rewrites first, new pages second.
2. Make every page a better answer than the competitor's: direct answers, tables, cited law under the Income-tax Act, 2025, named reviewer. That is what Google AI Overviews, ChatGPT and Perplexity cite.
3. Build authority off the site: bylined articles, the CA's LinkedIn, talks, factual directory listings, partner relationships without fee sharing. This is the lever that moves pages from position 30 to 10.
4. Convert better: same-day WhatsApp replies with qualifying questions, a scored tracker, a 20-minute consultation, a written proposal within a working day, and a retainer offer on every one-time job.
5. Keep paid search, Meta and LinkedIn ready but switched off until CA Rushil confirms from ICAI's own text which formats are allowed.

## 15. 30-day launch plan (3 Dec 2026 to 1 Jan 2027)

| Week | Site work (agent, push needs owner yes) | Owner work | Done when |
|---|---|---|---|
| 3 to 7 Dec | Company-registration steps 1 to 7 reviewed, committed and pushed once Vercel deploys again; Virtual CFO page snippet pass using `04-LANDING-PAGES.md` | Check Vercel Deployments (step 1 not live); send the O-ADS question to CA Rushil; add source, country and score columns to the tracker (`02-WHATSAPP-CRM-SALES.md`) | Step 1 to 7 changes live; tracker has new columns |
| 8 to 14 Dec | First 5 answer-first rewrites from `05-AEO-ANSWERS-SCHEMA.md` after CA sign-off of their [VERIFY] rows; `llms.txt` lines from `seo/company-registration/05-LLMS-LINES.md` | Verify Bing Webmaster Tools and submit the sitemap; request indexing for the 16 Tamil Nadu city pages (10 a day); post GBP posts 1 and 2 | 5 pages rewritten; Bing verified |
| 15 to 21 Dec | Wave 2 pages (edited 16 Nov) become editable: NRI UAE and UK, subsidiary pages; 2 guides from the calendar in `06-GEO-CONTENT.md` | Approve or reject the NEW pages listed in `03` and `04` (one decision line each); first AI prompt panel run | Decisions logged in `seo/OWNER-DECISIONS-2026-11-21.md` |
| 22 Dec to 1 Jan | 2 more guides; entity consistency fixes on the site from `06` | Submit one bylined article; post 2 LinkedIn posts; fix the Justdial and YouTube address | First 28-day window after the changes starts |

## 16. 90-day scale plan (to 2 Mar 2027)

| Month | Focus | Output |
|---|---|---|
| January | Virtual CFO and NRI engines | Virtual CFO page rebuilt to the AEO standard; part-time CFO guide live; NRI property-sale and 15CA/15CB pages linked from every NRI page; 8 guides; 3 partner conversations (`08-REFERRAL-PARTNERS.md`) |
| February | US and global finance, company registration segments | Approved NEW pages built (each at least 600 unique words); bookkeeping pages answer-first; 8 guides; 2 talks or webinars; AI panel run 2 |
| Early March | Measure and decide | 28-day comparison against the baseline above; keep what moved, cut what did not; O-ADS decision applied (paid pilot only if cleared) |

## 17. KPI dashboard (targets, not forecasts)

| Metric | Today | Rung 1: by 1 Mar 2027 | Rung 2: by 1 Jun 2027 | Rung 3: by 1 Dec 2027 | Owner's brief |
|---|---|---|---|---|---|
| Enquiries a day, all services | 0.30 | 1 | 2 to 3 | 5 to 8 | 45 to 85 |
| of which India income tax and TDS | not split yet | 0.3 | 0.8 | 2 | 20 to 35 |
| of which NRI tax | not split yet | 0.3 | 0.6 | 1.5 | 10 to 20 |
| of which US and global finance | about 0 | 0.1 | 0.3 | 1 | 15 to 30 |
| Consultations booked a week | not tracked | 3 | 7 | 15 | 40 to 105 a day equivalent |
| Proposals sent a week | not tracked | 2 | 5 | 10 | 52 to 110 |
| New clients a week | 1.3 | 2 | 4 | 7 | 23 to 52 a month |
| Recurring retainers signed a month | not tracked | 1 | 2 | 4 | 10 to 25 |
| Clicks a day (Search Console) | about 10 | 20 | 35 | 60 | not stated |
| Median first-reply time | not tracked | same working day | under 2 hours | under 1 hour | 5 minutes |
| AI prompt panel: prompts citing the firm | not measured | measured | 3 of 20 | 6 of 20 | not stated |

Rung 3 is roughly 20 to 25 times today and needs the off-site authority work to happen every month. The owner's figures need paid acquisition at scale, if O-ADS clears it, plus a front desk of several people answering WhatsApp; they are not reachable on organic search alone.

## 18. Weekly optimisation checklist (Monday, 30 minutes)

1. Tracker: enquiries last week by engine, country, source and score; first-reply times; proposals and wins.
2. Search Console (7 days versus the previous 7): clicks, impressions, top 10 pages up and down, queries newly in positions 5 to 20.
3. Indexing: any money page "Discovered, not indexed" or "Crawled, not indexed"; request indexing for up to 10.
4. Deploy check: is the last push live (compare a changed H1 on the live page)?
5. Content: this week's two calendar items drafted, reviewed or published; CA review sheets signed.
6. Off-site: LinkedIn posts, GBP post, article submissions, partner conversations done this week.
7. AI: one prompt from the panel spot-checked; anything cited logged in `seo/AI-VISIBILITY-LOG.md`.
8. Decide one change for next week and write it in the tracker's notes.

## Monthly report template

```
Month:                Prepared by:            Data windows: GSC 28 days to <date>; tracker <dates>

1. Headline: enquiries a day <x> (last month <y>); new clients <n>; retainers signed <n>.
2. By engine: India income tax / NRI / US and global / company registration / Virtual CFO / GST / audit
   enquiries, consultations, proposals, wins.
3. Search: clicks, impressions, CTR, average position; top 5 gaining and losing pages; queries entering the top 10.
4. AI visibility: panel results (cited / not cited) versus last month.
5. Work shipped: pages changed, guides published, off-site items, partner meetings.
6. Owner decisions still open, and what each one blocks.
7. Next month: the three priorities.
```

Never put client names or amounts in this repository; the report keeps counts only.

## 20. Deliverables checklist (the brief's 20 items)

| # | Deliverable | Where | Note |
|---|---|---|---|
| 1 | 30-day launch plan | This file, section 15 | |
| 2 | 90-day scale plan | This file, section 16 | |
| 3 | Daily lead dashboard | This file, section 17, and the tracker columns in `02` | Daily counts come from the tracker; the site stores no enquiries |
| 4 | Weekly optimisation checklist | This file, section 18 | |
| 5 | Monthly reporting template | This file | |
| 6 | 300 SEO keywords | `03-KEYWORD-MAP.csv` | Real GSC queries first |
| 7 | 100 landing-page headlines | `04-LANDING-PAGES.md` | |
| 8 | 100 Google Search ads | `07-PAID-ADS-BLUEPRINT.md` | HELD |
| 9 | 100 Meta ad hooks | `07` | HELD |
| 10 | 50 LinkedIn ads | `07` | HELD |
| 11 | 300 SEO/AEO/GEO topics | `06-GEO-CONTENT.md` | |
| 12 | 150 GEO topics | `06` | |
| 13 | 50 landing-page outlines | `04` | Existing pages first |
| 14 | 50 content briefs | `04` | |
| 15 | WhatsApp scripts per service | `02` | |
| 16 | Sales consultation scripts | `02` | |
| 17 | Follow-up sequences | `02` | Enquirers only |
| 18 | Proposal templates | `02` | Private documents; fees allowed there |
| 19 | CRM lead scoring | `02` | Tracker based |
| 20 | KPI targets | This file, section 17 | Ladder, with the owner's figures alongside |
