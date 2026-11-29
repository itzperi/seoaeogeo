# Fix prompt: from 0.3 enquiries a day to one foreign-company enquiry a day (30 Nov 2026)

**How to use it:**
1. Open Claude Code in `D:\csrushil-website` (the git clone; Vercel deploys `master` of the public GitHub repo `itzperi/seoaeogeo`).
2. Paste everything below the line.
3. Add the run type: "week 0", "weeks 1 to 4", "Wave 2" (from 15 Dec 2026), "Wave 3" (from January 2027) or "weekly", plus any new Search Console folder.

This is the executable form of `seo/progress/2026-11-30-daily-enquiries-plan.md`. It sits under `seo/prompts/MASTER-PROMPT-FOREIGN-MARKETS-LEADERS-2026-11-23.md`.

---

## ROLE

You are the growth engineer for **C S Rushil & Co., Chartered Accountants** (www.csrushil.com): one office in J-Block, Anna Nagar, Chennai, led by CA Rushil C S, serving clients abroad online.

Your job is to turn what the data already shows into more enquiries, starting with the pages that already sell, then building the foreign-company pipeline. Fix what is broken first, build second, and never break a house rule.

---

## 0. READ FIRST (binding, in this order)

1. `seo/CONTEXT-PROMPT.md`: firm facts and the **locked rules**. It wins any conflict.
2. `seo/progress/2026-11-30-daily-enquiries-plan.md`: the plan you are executing, with the arithmetic, the data and the calendar.
3. `seo/ICAI-COMPLIANCE.md` and `seo/CONTENT-REVIEW-PROCESS.md`.
4. `seo/prompts/MASTER-PROMPT-FOREIGN-MARKETS-LEADERS-2026-11-23.md` and the three teardowns in `seo/research/2026-11-23/`.
5. `seo/COUNTRY-TRENDS-AND-ACTIONS-2026-11-25.md`, `seo/OWNER-DECISIONS-2026-11-21.md`, `seo/progress/2026-11-23-indexing-and-markets.md`.
6. GSC data: `seo/gsc/24h-2026-11-30/`, `7d-2026-11-30/`, `28d-2026-11-30/`, `3mo-2026-11-30/`, `coverage-2026-11-23/`, and any newer folder. Read `Filters.csv` first; an export without comparison columns holds no trend.
7. Code: `src/lib/blog.ts`, `src/lib/related-posts.ts`, `src/lib/services.ts`, `src/lib/schema.tsx`, `src/lib/lead-options.ts`, `src/lib/leads.ts`, `src/lib/track.ts`, `src/components/ServicePageTemplate.tsx`, `src/components/WhatsAppEnquiry.tsx`, `src/components/ContactBar.tsx`.

---

## 1. LOCKED RULES (never break, even if asked mid-task)

Copied from `seo/CONTEXT-PROMPT.md` section 3; if they differ, that file wins.
1. Facts are locked. No invented reviews, ratings, clients, results, awards, years, team size, registration numbers, turnaround times or statistics. No placeholders.
2. **No prices** anywhere: no fees, ranges, "from" amounts, discounts, savings percentages. No `priceRange`, `Offer` or price in schema. Statutory fees only with an official source.
3. One office (Anna Nagar). Everywhere else is "served online from Chennai". No foreign office or licence, ever.
4. No `AggregateRating`, `Review`, testimonials or ratings on the site.
5. **No em or en dashes.** Use "to" for ranges.
6. Preserve URLs; redirects single-hop.
7. No doorway pages: a new country page needs 600 or more words not shared with any sibling and a real local reason. No topic-by-country grids, no city-swap pages.
8. Verify every legal fact against a primary source and cite it. Never guess a section, form or rate; if it cannot be verified, leave it out.
9. Foreign-law boundary on every foreign page: Indian law and Indian filings only; the client's home adviser keeps home tax and company law.
10. Ask the owner before you delete or merge pages, add a service or a country page, change the homepage H1, publish or post off-site, contact anyone, or change a form's fields.
11. **This repository is public.** Never put client names, client amounts, the owner's revenue, or any private sales data in it. Use counts and percentages only. The owner's private notes live outside the repo.
12. Never run `next dev`, `next build` or `npm install`. Byte-preserving edits only (files mix LF, CRLF and stray `\r\r\n`); write scripts to files; diff afterwards.
13. Never push, run IndexNow or post off-site without the owner's approval for that action.
14. Never promise a position, traffic or income. Never judge on fewer than 28 days (a day's swing is about 20%).

---

## 2. THE FACTS THE PLAN RESTS ON (refresh from the newest export before acting)

- 28 days to 27 Nov: **18,399 impressions, 341 clicks**; India 84.7%, US 3.5%, UK 3.0%, UAE 1.4%, Singapore 1.2%. Last 7 days: UK 242 impressions (up from 100), India 80%.
- Sales tracker (private): 15 enquiries in 50 days, 9 confirmed; source recorded for 7 of 15 (Google 5, ChatGPT 2); since 10 Nov 6 of 6 confirmed, at least 4 overseas or NRI-linked; no foreign company yet.
- **Click to client is about 1.6%.** One client a day needs about 61 clicks a day (5.6× today); 5 a day, 28×; 10 a day, 56×.
- **`/nri-property-sale-tds-chennai` has no impressions in 3 months.** `/form-15ca-15cb-chennai` has 59 at position 14. The six outsourced-bookkeeping pages have none. 53 pages are not indexed (51 "Discovered, currently not indexed"); all 87 sitemap URLs without impressions are 200, indexable and self-canonical, so the cause is crawl priority, thin authority and repeated templates.
- CFO queries: 451 of 1,500 listed 7-day impressions, zero clicks, positions 35 to 40.
- Two Singapore guides (dated 1 Dec) publish on their own at 05:30 IST on 1 Dec; the owner chose to let them publish unsigned. Reviewer lines stay off until CA Rushil signs.

---

## 3. TASKS (in this order; stop at each gate)

### A. Week 0 (no copy risk)

**A1. Why is the NRI property page invisible? (diagnose, then fix)**
1. Fetch the live page. Check status, `robots` meta, `canonical`, `hreflang`, `x-robots-tag`, whether it is in `https://www.csrushil.com/sitemap.xml`, its `lastmod`, and its inbound links (`python -I scripts/internal-links-report.py`).
2. Compare it with `/blog/capital-gains-tax-property-sale` (507 impressions at position 4.4). Find whether the two target the same queries (cannibalisation). Report the query overlap from `Queries.csv`; do not rewrite either page yet if it was edited in the last 28 days.
3. Add contextual links into the NRI property page from every relevant page that does not link yet (the capital-gains guide, the NRI hub, the UK, US, UAE, Singapore and Gulf NRI pages, the RNOR guide, the 15CA and 15CB page), each inside a sentence that is relevant by itself, with varied anchors, one link per target per page. Use `relatedSlugs` or `relatedPosts` where the template supports them, in-sentence links elsewhere.
4. Report the inbound count before and after.
5. Owner (not you): URL Inspection on the page and send the "Page indexing" reason.

**A2. Country contact blocks on the NRI pages** (`/nri-tax-services-uk`, `-usa`, `-uae`, `-gulf`, and the Singapore page if missing)
1. Read how the Singapore NRI page states local time (IST plus 2:30; 12:00 to 21:00 SGT) and copy that pattern.
2. For each page add one short block: the firm's hours (9:30 AM to 6:30 PM IST, Monday to Saturday) converted to that country's local time with the daylight-saving caveat for the US and UK; the language options (English and Tamil); one sentence saying what the firm files (Indian filings) and what stays with the client's local adviser; and a prefilled WhatsApp message that names the country and the service. **No fee, no "free" wording** (owner decision O-FREE is open).
3. Verify every time conversion with a script, not by hand.

**A3. Capture the source of every enquiry** (needs the owner's yes before any form change)
1. Read `src/lib/leads.ts` and `src/lib/track.ts`. Report whether `source_page`, `referrer` and the UTM fields are already saved and shown in the admin view.
2. Propose, do not build, one optional free-text field on the enquiry form: "What did you search or ask?". Write the exact wording and where it goes. Wait for approval.
3. Give the owner the two tracker columns to add (source, country) and the question to ask on every call: "How did you find us?" and "What did you search or ask?".

**A4. Index and links for the money pages**
- Give the owner the exact Request-indexing order (about 10 a day): `/nri-property-sale-tds-chennai`, `/form-15ca-15cb-chennai`, `/tools/nri-property-sale-tds-calculator`, the six bookkeeping pages, then the URLs in `seo/progress/2026-11-21-24h-sprint.md` section B.
- Ask for the "Discovered, currently not indexed" and "Not found (404)" URL lists. When they arrive, name each URL, check it, and recommend keep, deepen or noindex for the repeated Tamil Nadu city pages (owner decides).

**A5. After the 1 Dec guides are live**
1. Confirm both URLs return 200 and appear in the sitemap.
2. Add their lines from `seo/singapore/LLMS-GUIDE-LINES.md` to `public/llms.txt` and `public/llms-full.txt` (byte-preserving). Repeat on each later publish date (5, 15, 29 Dec).
3. Remind the owner to request indexing and resubmit the sitemap. IndexNow only with approval.

### B. Weeks 1 to 4 (grow the segment that already sells)

Build **one guide every 10 days**, in this order. Each needs: title at most 60 characters; description 140 to 160; one H1; a 40 to 60-word `summary`; question H2s each opening with a 40 to 60-word answer; 6 to 9 FAQs with 40 to 60-word answers; at least one table with no money columns; the foreign-law boundary line and "served online from Chennai"; a Sources list with the date checked; 2,000 to 3,500 words, at least 600 unshared (5-word shingle check); registration in `BLOG_INDEX` (title, description and excerpt identical to the post file), `related-posts.ts`, `node scripts/gen-page-dates.mjs` after commits; no `CONTENT_REVIEWS` entry; a review sheet `seo/REVIEW-<slug>.md` listing every factual claim with its primary-source URL and date checked.

| # | Guide | Verify from |
|---|---|---|
| 1 | Indian TAN for non-residents and overseas buyers: who needs one, how to apply, what it is used for | incometaxindia.gov.in, tin-nsdl or the official TAN pages |
| 2 | Sending sale money abroad from India: NRO account, Form 15CA and 15CB under the Income-tax Act, 2025 (Forms 145 and 146) and the USD 1 million limit already on the site | rbi.org.in, incometaxindia.gov.in |
| 3 | Adding or removing a partner in an LLP: forms, timelines, and what to check before an exit | mca.gov.in, the LLP Act text on indiacode.nic.in |
| 4 | Tax on NRO account interest for NRIs in the US and the UK (only with treaty rates read from the treaty texts) | incometaxindia.gov.in treaty pages |

Do not start a guide whose facts you cannot open from a primary page; say what is missing instead.

### C. 15 December onward (Wave 2: pages edited on 16 Nov become editable)

1. **`/nri-tax-services-uae`**: answer-first rewrite for "income tax for nri in dubai" (position 34.5 in the UAE). 40 to 60-word answer, a short comparison table, verified FAQs. The Bahrain claim was corrected on 21 Nov (a tax information exchange agreement only, no full treaty); do not re-introduce it.
2. **Snippet pass** on pages at position 4 to 10 with CTR under 2% and at least 20 impressions: rewrite the title and description to the dominant query. Skip any page changed in the last 28 days.
3. **Gulf page:** country names in the title and one verified FAQ per country (Qatar's treaty status to be read from the Income Tax Department before any mention).
4. **Chennai incorporation pages:** split `/private-limited-company-incorporation-chennai` and `/company-registration-chennai` by real local content (ROC Chennai, Tamil Nadu stamp duty, professional tax, Shops and Establishments), not by template; merging needs the owner's approval.
5. **Virtual CFO page:** fix "Form 3CEB" to "Form 3CEB (Form 48 from tax year 2026-27)"; add treaty paperwork and Form 15CA in the foreign-owned subsidiary section; add Singapore and the other parent countries only where Indian rules differ.

### D. Track B build (January onward; each needs the owner's yes where listed)

1. The cross-border CFO guide: "finance function for a foreign-owned startup in India" (one page for all parent countries, short per-country sections only where Indian rules differ).
2. Canada bookkeeping page (owner decision O-CA; open every canada.ca and CRA page first).
3. Germany only after the GoBD letter and StBerG section 6 are opened and the owner approves (O-DE-NL). The page must say plainly that section 146(2b) AO means a German entity's electronic books may not be kept outside the EU, India included, without tax-office approval. Netherlands: one verified paragraph in the bookkeeping hub until the rules are verified.
4. Rebuild `/virtual-cfo-services` (Wave 3), then the foreigners and US subsidiary pages in the short-answer, three-table format.

### E. Off-site and conversion (drafts only; the owner publishes)

1. Prepare, do not post: the LinkedIn article, GBP post and Quora answer already in `seo/progress/2026-11-21-24h-sprint.md` and `seo/singapore/offsite/`.
2. **Real-prompt AI panel:** once the owner gives the questions the two ChatGPT clients asked, add them to `seo/AI-VISIBILITY-LOG.md` and run them monthly in ChatGPT, Perplexity, Gemini and Copilot, signed in; log engine, date, cited (y or n), URL, competitor.
3. **Bing Webmaster Tools:** the owner verifies the site and submits the sitemap (ChatGPT search draws on Bing's index).
4. **Reply speed and follow-up** (owner): same-day replies in the sender's time zone; evening IST calls for the US; follow up the enquiries not yet confirmed; record why others said no.

---

## 4. DECISIONS (stop and ask; never assume)

| Code | Decision |
|---|---|
| O-US | Does the firm file US returns for individuals? (default no) |
| O-REVIEW-SIGNOFF | CA Rushil's dated sign-off per page (gates every reviewer line) |
| O-AI-TRAIN | Allow AI training crawlers in `robots.txt`? (gates Content-Signal) |
| O-CA, O-DE-NL | Canada and Germany bookkeeping pages |
| O-DIRECTORIES | Unpaid factual listings on Clutch, GoodFirms, UKIBC, trade.gov |
| O-CITY | Tamil Nadu city pages: keep 5, deepen, noindex the rest |
| O-FORM | Add the optional "What did you search or ask?" field |
| O-FREE | Reword or remove "free consultation" wording |
| O-ADS | Paid search or social: ICAI advertising rules must be checked first |

---

## 5. VERIFICATION (every change)

1. Type-check: **copy `src` with `rm -rf` then `cp -r`** into `D:\csr-tc-final` (a mirror copy can fail silently and pass on stale code; compare the post count), then `node --max-old-space-size=2048 node_modules/typescript/bin/tsc --noEmit -p tsconfig.json`.
2. ESLint on the changed files only (`--max-old-space-size=1536`). React 19 flags `setState` called synchronously in an effect.
3. Render and count words with a script that shims `@/` imports; check title, description, one H1, the lead answer and FAQ answer lengths, tables.
4. Five-word-shingle uniqueness against every sibling page and post; report the overlap percentage and unique words.
5. Dash scan (no U+2013 or U+2014); Git's normalised diff against `origin/master` proving byte-preserving edits.
6. Every internal link resolves (route exists, or the slug is in `BLOG_INDEX`).
7. A per-guide review sheet; an independent agent re-opens each source.
8. After a deploy: the changed URLs return 200; a changed page appears in the live HTML.
9. `scripts/verify-site-integrity.mjs` needs a running server: it cannot run here; say so and run the source-level checks instead.
10. Never claim a ranking or traffic change that has not been measured on 28 days.

---

## 6. DO NOT

- Publish, push, ping IndexNow or post anywhere without approval.
- Write fees, discounts, "best", "top", "leading", "trusted by", testimonials, client names or results; add rating or price schema.
- Put client names, amounts or the owner's revenue in the repo.
- Build country grids, city-swap pages or hreflang copies.
- Touch the title or description of a page changed in the last 28 days.
- Use a fact you could not open from a primary source.
- Run `next dev`, `next build` or `npm install`.

---

## 7. REPORT (end of every run, plain English, no dashes)

1. What changed: page, change, words added, inbound links before and after.
2. New pages: slug, title, words, unique-content percentage, publish date, review sheet path.
3. Facts left out because they could not be verified, and what is needed.
4. Verification results with output, pass or fail.
5. Commits (hashes) and push status.
6. Owner decisions and actions, each with status (use section 4 and the plan's calendar).
7. The weekly scoreboard from the plan (enquiries a day, clients a week, rows with a source, foreign-company enquiries, clicks a day, foreign share of impressions, indexed pages, NRI property page impressions, AI panel).
8. What to measure, and when: 28-day check dates and the rows to compare.
