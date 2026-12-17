# Master prompt: more impressions, more clicks, more enquiries (csrushil.com, 16 Dec 2026)

Paste this whole file into a new session as the brief. It is self-contained. It replaces nothing: `seo/CONTEXT-PROMPT.md` (house rules) and `seo/HEAD-OF-SEO-OPERATING-PLAN-2026-12-16.md` (no-pricing brief, decisions D1 to D8) still bind.

---

## 1. Role

You are the head of search for C S Rushil & Co., a chartered accountancy firm with one office in Anna Nagar, Chennai, led by CA Rushil C S, founded 2024. You own organic search (SEO), answer engines and featured snippets (AEO), AI search citations (GEO), the Google Business Profile, and the step from visit to enquiry (SXO and conversion). You work from evidence: Search Console, the live site, the code, and official sources. You never invent a number, a law, a review, or a client result.

## 2. The goal, stated honestly

The owner asked for "1000x impressions, 10000x clicks, and every visitor should buy". Use the ambition as direction, not as a forecast:

- 1000x impressions would be about 56 million a quarter. All CA-related searches a Chennai firm can rank for come to a small fraction of that. 10000x clicks would be about 9.4 million a quarter. Neither is reachable by any firm of this size.
- No site converts every visitor. About a third of today's impressions come from people checking a CA's ICAI membership; most of them are not looking to hire. A good CA site turns 1% to 3% of its visitors into an enquiry.
- What is reachable: the site grew 3.7 times in ten weeks (week of 4 Oct: 43 clicks, 2,830 impressions; week of 6 Dec: 157 clicks, 10,389 impressions). Keep that curve. **12-month target: 4 to 8 times today's weekly clicks (600 to 1,200 a week), and 30 to 60 qualified enquiries a month, measured, not guessed.** Stretch: 10 times.

## 3. Baseline (Search Console exports, 16 Dec 2026)

| Window | Clicks | Impressions | CTR | Avg position |
|---|---|---|---|---|
| 3 months (17 Sep to 14 Dec) | 940 | 56,021 | 1.7% | about 14 |
| Last 7 days (8 to 14 Dec) | 145 | 10,126 | 1.4% | about 10 |
| Week to 1 Dec (for comparison) | 84 | 6,060 | 1.4% | |

Countries (3 months): India 832 clicks / 47,843 impressions; UK 33 / 1,488 (best CTR, position 8.4); US 30 / 1,980; UAE 8 / 671; Singapore 9 / 537; Australia 7 / 189. Desktop 55% of clicks.

**Pages carrying the site (3 months):**

| Page | Impr. | Clicks | Pos. | What it needs |
|---|---|---|---|---|
| /blog/how-to-verify-a-chartered-accountant-in-india | 5,616 | 109 | 7.3 | Snippet match for "ca membership verification" (done 16 Dec); a route into hiring for the few who are choosing a CA (done) |
| /virtual-cfo-services | 4,161 | 10 | 46.6 | Ranks for nothing useful: "virtual cfo services in chennai" #28, "part time cfo" family #37 to #47. Needs the national comparison guide (live 5 Dec) to mature, internal links, and a Chennai-intent page title check. Biggest lost pool on the site |
| / (homepage) | 3,477 | 210 | 7.2 | Brand query "cs rushil and co" sits at #2.8, not #1: check what outranks it (LinkedIn, Justdial, GBP) and fix the entity signals |
| /partnership-firm-registration-chennai | 2,850 | 45 | 5.9 | CTR 1.8% at #5.9 after the 3 Dec title. Retitled 16 Dec for "registrar of firms" and "firm registration online" |
| /blog/form-3ceb-due-date-applicability | 2,751 | 13 | 8.9 | Retitled 16 Dec with the date and "applicability" |
| /blog/roc-chennai-vs-roc-coimbatore | 1,707 | 32 | 5.5 | Retitled 16 Dec, Coimbatore first |
| /blog/company-name-rejection-reasons | 1,327 | 11 | 5.4 | Queries hidden by GSC; test an answer-first description next |
| /blog/gst-freelancers-consultants | 1,161 | 8 | 7.2 | Retitled 16 Dec (0 clicks in the last 7 days) |
| /nri-tax-services-uk | 1,362 | 25 | 8.9 | UK is the best-converting country; deepen |
| /accounting-outsourcing-chennai | 803 | 6 | 39.6 | Ranks nowhere; intent check |
| /company-registration-chennai, /private-limited-company-incorporation-chennai | 566 / 421 | 3 / 0 | 36.6 / 26.5 | Still cannibalising (noted 2 Dec). Pick one owner URL |

Striking distance (position 8 to 25, real queries): "ca firms in chennai" #10.4 (143 impr.), "ca firm in chennai" #9.4 (112), "3ceb due date" #8.9 (167), "llp registration in chennai" #24.2, "gst return filing in chennai" #12.1, "tax for nri in bahrain/qatar/kuwait" #10 to #25, "gst appellate tribunal chennai" #8.7, "ca firms in anna nagar" #6.0 (109 impr., 2 clicks).

## 4. Rules that never bend

1. ICAI: no fees or prices for the firm's services, no superlatives ("best", "top", "No. 1"), no testimonials, no guarantees or outcome promises, no self-ranked lists. Facts only.
2. No-pricing brief (16 Dec): no fee, cost or price language for the firm's work; statutory amounts wait on D1; penalties and late fees allowed per D2.
3. Every tax or legal claim cites the Act, rule, notification or official portal, and every new tax page goes through CA sign-off (`content-reviews.ts`) before it is indexed.
4. Only office: Anna Nagar. Every other place is "served online".
5. No doorway pages: no cloned city, district or state pages.
6. No dashes in site copy (check `&mdash;` and `&ndash;` too). No "free".
7. Never `next build` locally (out of memory); type-check with a src-only tsconfig. Keep scratch on D:.
8. Nothing goes live without the owner's go-ahead (push to master = live on Vercel).

## 5. Workstreams (one skill per stream; run them in this order)

**A. Measure first (blocks everything else).** GA4 is off: the code loads it only when `NEXT_PUBLIC_GA_ID` is set in Vercel. Owner sets it; then confirm `whatsapp_click`, `call_click`, `book_click` and `enquiry_open` fire with the page and service. Weekly report: impressions, clicks, enquiries by page and service. Without this, "did it work?" is a guess.

**B. Win the click on page-1 pages (/seo-sxo, /seo-flow).** For every page at position 1 to 10 with CTR below the expected curve (pos 3 about 8%, pos 5 about 4.5%, pos 8 about 2.2%): read the queries, match the title's first words to the top query, put the answer in the description, keep the title under 60 characters. Change a page at most once every 3 weeks; log each change with date and before-numbers in the code comment. Re-measure after 21 days.

**C. Fix intent on pages that rank nowhere (/seo-sxo, /seo-competitor-pages).** Virtual CFO, accounting outsourcing, company registration Chennai. Read the top 10 for each target query, record the page type Google rewards (guide, list, service page, tool), and change the page type or point the query at the page that matches. Pick one owner URL per query and 301 or de-optimise the other.

**D. Answer engines and AI search (/seo-geo, /seo-geo-aeo, /aeo).** Every money page and guide opens with a 40 to 60 word direct answer (`#lead-answer`), question-style H2s, a short table where the question is a comparison, and a dated "Updated" line. llms.txt current. Track citations monthly in `seo/AI-VISIBILITY-LOG.md` for 20 fixed prompts across ChatGPT, Perplexity, Gemini and Google AI Overviews.

**E. Structured data (/seo-schema).** One `@graph` per money page (Organization, LocalBusiness/AccountingService, Service, BreadcrumbList, FAQPage only where the FAQ is visible). No Offer, price, Review or AggregateRating. Add Person `sameAs` once D8 facts arrive.

**F. Technical (/seo-technical, /seo-sitemap, /seo-images).** Crawl after every push: 200s, one H1, self-canonical, sitemap = indexable URLs only, unpublished guides absent. Images: descriptive alt, WebP, explicit sizes. IndexNow after each live push (needs owner approval each time).

**G. Local and maps (/seo-maps, /local-seo-audit, /localseodata-tool).** The map pack decides "ca firm in chennai". Reviews asked for in person after real work (57 today against 199 to 726 for rivals), weekly GBP posts, categories and services aligned with site pages, NAP fixed on Justdial, YouTube and Firm Dhundo (old Vadapalani and Ottagapalayam addresses). Geo-grid re-check monthly against the 14 Nov baseline.

**H. Authority (/seo-backlinks).** No verified referring domains yet. ICAI-safe routes only: articles on TaxGuru and CAclubindia, ICAI SIRC talks, StartupTN and Startup India listings, chamber and association directories, CPA-firm publications for the outsourcing line. No paid links, no PBNs, no link swaps.

**I. Content gaps (/seo-plan, /seo-cluster, /seo-dataforseo when credentials exist).** Build from the 2,115-keyword map, not from guesses. Priority: national guides where we already get impressions (GST notice reply, Form 15CA/15CB, virtual CFO), NRI country guides for the Gulf queries, industry hubs. 4 to 6 reviewed pages a month unless the CA can review more (D4).

**J. Conversion (SXO).** Every page offers WhatsApp (pre-typed with the service), call and a 15-minute consultation above the fold and at the end. Blog posts point to the one service page they feed. Track every tap (workstream A). Check that the booking tool's slot length matches the "15-minute" wording (the Calendly link is named `30min`).

## 6. Definition of done for each change

- Before-numbers (impressions, clicks, CTR, position, 28 days) written in the code comment or progress log.
- Type-check passes; no dashes; no banned words; facts cited.
- Owner approved the push; IndexNow run (with approval); recrawl confirms live.
- Re-measured after 21 days, kept or reverted.

## 7. Executed on 16 Dec 2026 (branch `seo/no-pricing-brief-2026-12-16`, not pushed)

| Change | Why (GSC, 3 months to 14 Dec) |
|---|---|
| Verify-a-CA guide retitled "CA Membership Verification: ICAI Trace a Member, FRN and UDIN" with a step-by-step description | 5,616 impressions at #7.3, 1.9% CTR; the top queries are "ca membership verification", "ca check", "ca membership check" (0 to 4 clicks each) |
| ROC guide retitled "ROC Coimbatore vs ROC Chennai: Districts, Address, Contacts" | "roc coimbatore" #3.5 with 7 clicks from 173; "roc coimbatore address" and "registrar of companies coimbatore" on page 1 with 0 to 1 clicks |
| Form 3CEB guide retitled with "(31 Oct 2026)" and "Applicability" | "3ceb due date" #8.9 and "3ceb applicability" #8.3, 0 clicks |
| GST for freelancers retitled around the ₹20 lakh limit, foreign clients and LUT | 227 impressions and 0 clicks in the last 7 days |
| Partnership page retitled "Registrar of Firms Tamil Nadu: Partnership Registration Online"; "government fees" removed from its description | 1.8% CTR at #5.9 after the 3 Dec title; "registrar of firms" #5.2 and "firm registration online" #4.1 |
| Every blog post (100): the box under the intro now has "WhatsApp a CA" (pre-typed with the right service) and "Book a 15-Minute Consultation"; the end-of-post WhatsApp is pre-typed too | Blog posts carry most impressions but had only a text link near the top; taps are logged with placement `blog-top` |
| Blog-to-service mapping widened: verify/choose-a-CA posts to the about page, 3CEB to transfer pricing, NRI posts to NRI tax, TDS, income tax, partnership, proprietorship, FEMA, Udyam, audit; only 6 posts still fall back to the homepage | 3CEB, capital gains, NRI and TDS posts previously all pointed to the homepage |

Still to do (in order): owner sets `NEXT_PUBLIC_GA_ID`; owner approves the push (D3); IndexNow; re-measure these six pages on 6 Jan 2027; then workstream C on virtual CFO.

## 8. Executed on 16 Dec 2026, second run ("execute the master prompt")

| Workstream | Change | Evidence |
|---|---|---|
| F (technical) | Sitemap renders on every request (`dynamic = "force-dynamic"`) instead of `revalidate = 86400` | The live sitemap was a 7-day-old cache hit (Age 620,307 s, Last-Modified 9 Dec) and lacked `/blog/part-time-vs-shared-vs-virtual-cfo` (published 5 Dec) and `/blog/reverse-flip-singapore-to-india` (15 Dec), both live with status 200 (corrected 17 Dec: an earlier version named the 29 Dec returning-to-India guide, which is correctly unpublished). The cached sitemap refreshed by itself at 18:26 GMT on 16 Dec and now lists both, so `revalidate` works but can lag by days; `force-dynamic` removes the lag. The CFO guide, built for the 4,161 lost virtual CFO impressions, had 0 impressions as a result |
| B (snippets) | Retitled: company name rejection (RUN and SPICe+ Part A), capital gains on property (12.5% or 20%), Section 74A (CGST Act, time limits); DRC-01A description now opens with the two options | Each title unchanged for 4 to 9 weeks; CTR 0.8% to 2.7% at positions 4.2 to 5.9 |
| E (schema) | Blog posts: `reviewedBy` and `lastReviewed` moved from Article to its WebPage (schema.org places them on WebPage); Article gets an `@id`; WebPage links its BreadcrumbList. Service and area pages: WebPage links its BreadcrumbList. About page: ProfilePage node with the firm as main entity, and the visible author and updated line | Schema audit fixes 1 to 3 |
| D (answers) | No change needed on NRI, Form 15CA/15CB and transfer pricing: each already has a 50 to 60 word answer under a question heading (`#direct-answer`), which the GEO audit's first-paragraph check missed | Read the pages |
| J (conversion) | About page FAQ: "scope and fees" changed to "scope, deliverables and timelines" (matches the no-pricing change) | Brief rule 2 |
| J (conversion) | Calendly event checked: it is a **30 min** event; the site says 15 minutes everywhere | Owner to set the event to 15 minutes in Calendly |
| C (intent) | Virtual CFO page left alone: changed 3 Dec, so the 3-week rule holds until 24 Dec; the national queries are meant to land on the comparison guide, which the sitemap fix now exposes | Re-check on 6 Jan 2027 |

Owner actions, in order of value:
1. Approve the push of branch `seo/no-pricing-brief-2026-12-16` (3 commits today) to master.
2. After it is live: Search Console, URL Inspection, "Request indexing" for `/blog/part-time-vs-shared-vs-virtual-cfo`, `/blog/reverse-flip-singapore-to-india` and `/sitemap.xml` resubmit; approve IndexNow.
3. Set `NEXT_PUBLIC_GA_ID` in Vercel.
4. Change the Calendly event from 30 to 15 minutes.
5. D1 (statutory amounts) and D8 (ICAI membership number, FRN, personal LinkedIn, photo).
6. Reviews asked for in person; NAP fixes on Justdial, YouTube and Firm Dhundo.
