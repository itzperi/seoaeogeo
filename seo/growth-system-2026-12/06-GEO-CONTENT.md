# 06. GEO content system: audit, entity plan, 300 topics, calendar and AI panel (2 Dec 2026)

Part of the all-services growth system for C S Rushil & Co. (one office: Anna Nagar, Chennai; led by CA Rushil C S). Follows `seo/growth-system-2026-12/_RULES-FOR-AGENTS.md`. Builds on `seo/GEO-ANALYSIS-2026-11-13.md` and `seo/AI-VISIBILITY-LOG.md` and reports only what is new since 13 Nov. This is a public repository: no client names, fees or amounts.

**Adaptations made in this file (one line each):**
- Audit tool: the "seo-geo-aeo" skill was loaded and its checklist and 1 to 10 scoring were used. Its Word and PDF report and its `npm install -g docx` step were not run, because the rules allow writing only this file and forbid npm. The findings are here instead.
- Scope: the five pages the owner named (a "quick audit" in the skill's terms). The skill's "ask quick or full" step was skipped because the scope was fixed in the brief.
- Proof: no testimonials, client outcomes, review counts or ratings anywhere below (rule 3). Every worked example uses numbers marked "Illustration".
- Words: no topic title uses free, best, top, cheap, affordable, leading or similar (rule 5). Where real searches use "best" (for example "best virtual cfo services", 302 impressions), the topic is written as "how to compare".
- New URLs: every topic marked NEW is a new blog URL and needs owner approval (rule 7 and the working rules). Rows marked UPDATE improve a post that is already in `BLOG_INDEX`. "Fold into" means the content goes into an existing page.
- Pillars and clusters: section 3 uses the brief's 7 GEO pillars and their seed topics, and section 4 uses its 16 topical clusters (both from `seo/growth-system-2026-12/_OWNER-BRIEF-LISTS.md`). The 16 clusters have no statutory-audit cluster, so the audit pillar's statutory, internal, stock and NGO audit rows are tagged "Audit (no cluster)". Bookkeeping topics for the UK, Australia, Singapore and the UAE fit no pillar or cluster, so they are kept in a reserve list at the end of section 4 rather than dropped.
- Brief question adapted: "How much does a Virtual CFO cost in India?" becomes "What decides the scope of a virtual CFO engagement?", because no fees may appear (rule 4).
- ICAI membership number and FRN: unavailable (rule 9). The FRN shown by a third-party directory has not been verified and is not used.

---

## 1. Live audit findings (2 Dec 2026)

### 1.1 What was checked and when

- **Pages (all returned 200 and are fully rendered on the server):** `/` (homepage), `/company-registration-chennai`, `/nri-tax-services`, `/virtual-cfo-services` and `/outsourced-bookkeeping-services`. Also checked: `robots.txt`, `llms.txt`, `llms-full.txt`, `sitemap.xml` and the `/md/` copies.
- **Method:** plain HTTP fetch with no JavaScript, then local parsing of the title, meta tags, headings, JSON-LD, lead passages, FAQ answer lengths, outbound links and visible wording. Each AI crawler's user-agent was tested separately. Scripts were kept outside the repo.
- **Time:** 2 Dec 2026, about 14:38 IST (the response header reads 09:08 GMT).
- **The 2 Dec deploy is not live.** `/company-registration-chennai` still shows the H1 "Company Registration Service in Chennai". The source has `h1="Company Registration in Chennai"` (`src/app/company-registration-chennai/page.tsx` line 96). The live meta description still ends "Free consultation."; the source has already replaced it. Everything below describes the **live** site. Re-check after Vercel finishes (see `seo/CONTEXT-PROMPT.md` section 4 for what to do when Vercel stalls).

### 1.2 Scores

| Area | 2 Dec 2026 | 13 Nov 2026 | Why |
|---|---|---|---|
| SEO (skill rubric) | **8 / 10** (Strong) | not scored | Single H1 on every page. Titles are 51 to 59 characters and meta descriptions 151 to 160. Self canonicals, no noindex, every image has alt text, 2,564 to 6,203 words per page, and a sitemap of 230 URLs |
| GEO (skill rubric) | **7 / 10** (On track) | not scored | Entity graph, crawler access and fact density are strong. Held back by: no named reviewer on any page, the Person schema pointing to the firm's LinkedIn page, unresolved conflicts in off-site addresses, and "free" and "cheaper" wording |
| AEO (skill rubric) | **8 / 10** (Strong) | not scored | Question H2s on 50 to 70% of headings, FAQPage, HowTo, Speakable and Breadcrumb markup, key-facts lists and tables. Held back by FAQ answers longer than 60 words on two pages |
| GEO readiness (same 5 dimensions as 13 Nov) | **75 / 100** | 74 / 100 | Citability 78, structure 86, multi-modal 60 (still not audited), authority 50 (down from 52: reviewer line removed, Person sameAs), technical 94 (up from 92) |

### 1.3 Pass or fail per area

| Area | Result | Evidence (live, 2 Dec) |
|---|---|---|
| AI crawler access | **Pass** | `robots.txt` names and allows GPTBot, ChatGPT-User, OAI-SearchBot, ClaudeBot, Claude-SearchBot, Claude-User, anthropic-ai, PerplexityBot, Perplexity-User, Google-Extended, Googlebot, Bingbot, Applebot, Applebot-Extended and CCBot. GPTBot, OAI-SearchBot, ClaudeBot, PerplexityBot, Google-Extended and Bingbot all got 200 on `/nri-tax-services`. No Content-Signal line (waits for O-AI-TRAIN) |
| Server-side rendering | **Pass** | The H1, the lead, every H2 and H3, the FAQ text and the JSON-LD are all in the raw HTML |
| robots.txt and sitemap | **Pass** | 583 bytes; sitemap declared. 230 URLs, 94 of them blog posts |
| llms.txt | **Partial** | 200 status; 38,463 bytes. It now has Guides (16 posts) and Tools sections, and the 182-day wording is reconciled. **Still wrong:** the names are inverted (llms-full.txt is the smaller file at 11,333 bytes); 9 URLs are listed twice; only 16 of the 94 blog posts are listed; and a heading reads "## Free tools" |
| Markdown copies | **Partial** | `/md/` copies return 200, with the canonical sent in the Link header. The `<link rel="alternate" type="text/markdown">` tag is on `/` and `/company-registration-chennai` only. It is missing on `/nri-tax-services`, `/virtual-cfo-services` and `/outsourced-bookkeeping-services` |
| Schema validity and type depth | **Pass** | Every block parses. Types found: ProfessionalService plus AccountingService, Person with EducationalOccupationalCredential, WebSite, WebPage, Service, FAQPage, HowTo, SpeakableSpecification and BreadcrumbList. There is no `priceRange`, `AggregateRating`, `Review` or `numberOfEmployees` (all fixed since 13 Nov) |
| Schema entity accuracy | **Fail** | The Person `sameAs` points to the firm's company LinkedIn page (`src/lib/schema.tsx` lines 103 and 153), not the personal profile in `FOUNDER_LINKEDIN`. The personal Instagram handle sits in the Organization `sameAs` (line 107). Every `ENTITY_PROFILES` entry is still null |
| Headings | **Pass** | Question H2s per page: home 17 of 34, company registration 33 of 52, NRI 45 of 64, CFO 42 of 66, bookkeeping 28 of 40. A few H2s are not questions: "Register from anywhere in Tamil Nadu", "Visit us in Anna Nagar", "People also ask" and "Outsourced bookkeeping or an in-house bookkeeper?" (this one ends with "?" but reads as a label) |
| Answer-first passages (40 to 60 words) | **Partial** | Leads: home 72 words, company registration 52, CFO 45 (all three name the firm). The NRI and bookkeeping leads do not name the firm. Direct answers: company registration 70, NRI 67, CFO 85, bookkeeping 94. FAQ answers: company registration 66 to 81 (all 10 over 60); CFO 50 to 101 (11 of 17 over 60); NRI 40 to 77 (2 over 60); bookkeeping 42 to 67 (5 over 60) |
| Official-source links | **Partial** | The homepage now links mca.gov.in, gst.gov.in, incometax.gov.in and traceamember.icai.org (it had none on 13 Nov). The bookkeeping page links only icai.org, with no irs.gov, gov.uk, iras.gov.sg or ato.gov.au. The CFO page has none (acceptable for advisory content) |
| Named reviewer (E-E-A-T) | **Fail** | The 13 Nov pages showed "Reviewed by CA Rushil C S". All five now show "Published by C S Rushil & Co. · Content updated ...", with no `reviewedBy` in the schema. This is correct, because `CONTENT_REVIEWS` in `src/lib/content-reviews.ts` is empty and no review can be claimed without a sign-off. The authority signal comes back only through a real CA sign-off (O-REVIEW-SIGNOFF) |
| ICAI wording (rule 5) | **Fail** | "Free 15-minute consultation" (step name) and "Book the free 15-minute consultation" (button) appear on 4 of the 5 pages, from `src/components/QuoteProcess.tsx` lines 7 and 49. "Why not a cheaper adviser?" appears on the NRI and CFO pages, from `src/components/HighTicketSections.tsx` line 24. The live company-registration meta description ends "Free consultation." (already fixed in the source). 54 source files contain "free 15-minute consultation" |
| On-site NAP | **Pass** | The phone, address and email match `src/lib/site.ts` on all five pages and in llms.txt. No stray U+0001 characters remain in `src` (fixed since 13 Nov) |
| Legal pages | **Fail (gap)** | There is no privacy, terms or disclaimer page in `src/app`. The site collects WhatsApp enquiries, Calendly bookings and analytics. A privacy page would be a new URL: NEW, owner approval |
| Off-site entity | **Not rechecked today** | The Vadapalani and Ottagapalayam address on YouTube, Justdial and Firm Dhundo, the duplicate LinkedIn company page and "leading" on LinkedIn were all recorded on 13 Nov. `seo/hyperwrike/directory-tracker.csv` still shows every directory as "not started" |
| AI answers (citations) | **Not measured** | `seo/AI-VISIBILITY-LOG.md` has no answer rows yet. Section 6 sets up the monthly panel |

### 1.4 New since 13 Nov

**Fixed:**
- `priceRange` and `numberOfEmployees` removed from the schema.
- The "16-member team" claim removed from the homepage lead.
- U+0001 characters stripped.
- The 182-day wording aligned across the pages and llms-full.txt.
- "Fast-tracked" removed from llms.txt.
- Homepage official links added.
- Markdown alternate added on two pages.
- llms.txt now has Guides and Tools sections.
- The Organization `@id` moved to `/#firm`, with Person at `/#ca-rushil`.

**New issues:**
- The "free" and "cheaper" wording above.
- The reviewer line is gone, pending CA sign-off.
- Person `sameAs` points to the company page.
- The `/md` alternate is missing on three pages.
- "## Free tools" heading in llms.txt.
- No legal pages.

### 1.5 The 10 highest-value fixes

| # | Fix | File or place | Who | Why it matters |
|---|---|---|---|---|
| 1 | Remove "free" from the consultation wording. Use "15-minute consultation" and "Book the 15-minute consultation". Then clear the same phrase from the 54 page files and the "## Free tools" heading | `src/components/QuoteProcess.tsx` lines 7 and 49; area and service pages (`grep -rli "free 15-minute" src`); `public/llms.txt` line 201 | Agent | Rule 5 and ICAI. It is live on every service page that uses QuoteProcess |
| 2 | Reword "Why not a cheaper adviser?" as "How should you compare advisers?" and keep the answer | `src/components/HighTicketSections.tsx` line 24 | Agent | Rule 5. Live on the NRI and CFO pages |
| 3 | CA sign-off, two pages a week, starting with these five pages. Record each in the registry with dated evidence, so "Reviewed by CA Rushil C S" and `reviewedBy` come back honestly | `src/lib/content-reviews.ts`; process in `seo/CONTENT-REVIEW-PROCESS.md` | Owner (O-REVIEW-SIGNOFF), then agent | Largest authority signal AI engines read on YMYL tax pages. Every competitor guide shows a named reviewer |
| 4 | Point Person `sameAs` to `FOUNDER_LINKEDIN` (personal profile) and move the Instagram handle `carushil_c_s` from Organization to Person. **Owner confirms first:** the code comment says the owner's brief asked for the firm page | `src/lib/schema.tsx` lines 103, 107 and 153; `src/lib/site.ts` lines 63 to 68 | Owner decision, then agent | The person and the firm are currently linked to the same URL, so the two entities blur |
| 5 | Correct the old Vadapalani and Ottagapalayam address (YouTube channel description, both Justdial listings, Firm Dhundo). Merge or close the duplicate LinkedIn company page. Remove "a leading financial services organization" and set the industry to Accounting | Off-site; copy from `seo/offsite/DIRECTORY-LISTING-KIT-2026-11.md` section 1 | Owner | The two-address split is the largest off-site drag (13 Nov). Bing and ChatGPT read these sources |
| 6 | Trim answers to 40 to 60 words, with detail after the first sentence block. Company registration: all 10 FAQ answers. CFO: the direct answer (85 words) and the 11 long FAQs (one is 101). Homepage lead: 72 words. Bookkeeping direct answer: 94 words | `src/app/company-registration-chennai/page.tsx`, `src/app/virtual-cfo-services/page.tsx`, `src/app/page.tsx`, `src/app/outsourced-bookkeeping-services/page.tsx` | Agent (after the 2 Dec deploy is live) | Extractors cut long answers. The CFO theme carries the largest demand (451 impressions in 7 days at positions 35 to 40) |
| 7 | Name "C S Rushil & Co." in the first sentence under the H1 on the NRI and bookkeeping pages. Add official links on the bookkeeping page (irs.gov, gov.uk/HMRC, iras.gov.sg, ato.gov.au/TPB), reusing the sources already cited on the country pages | `src/app/nri-tax-services/page.tsx`, `src/app/outsourced-bookkeeping-services/page.tsx` | Agent | Entity association in quoted passages; sourced claims get cited more often |
| 8 | Add `alternates.types: { "text/markdown": "/md/<slug>" }` | Metadata in the three pages above plus `src/app/virtual-cfo-services/page.tsx` | Agent | Agents find the clean copy from the HTML; it already works on two pages |
| 9 | llms.txt hygiene: remove the 9 duplicate URLs, rename the heading "Guides and tools", add each new post on its publish day (never before), and swap the file roles so llms-full.txt is the larger one | `public/llms.txt`, `public/llms-full.txt` | Agent | A clean index for AI crawlers; it stops pointing to unpublished URLs |
| 10 | Entity profiles: claim ICAI CA Connect (needs the FRN, O-ICAI-NUMBERS), create a neutral Wikidata item, verify Bing Webmaster Tools and Bing Places. Then fill `ENTITY_PROFILES` | Off-site, then `src/lib/site.ts` lines 73 to 79 | Owner, then agent | 2 of the 7 attributed deals came from ChatGPT, which draws on Bing's index. The regulator's directory is the strongest sameAs available |

Also worth doing, but smaller:
- Rename the non-question H2s listed in 1.3.
- On the bookkeeping page, the H2 "Which other Outsourced bookkeeping services do we offer in Chennai?" reads oddly to a foreign reader. Use "Which country pages cover outsourced bookkeeping?"
- Ask before adding a privacy page (NEW, owner approval).

### 1.6 What is already good (keep it)

- **Full server rendering on all five pages.** Every AI crawler is allowed and got a 200 response. HSTS, nosniff and X-Frame-Options are set.
- **One clean entity graph.** `/#firm` (ProfessionalService plus AccountingService, with legalName, the full address, geo, hasMap pointing to the Business Profile CID, hours, knowsAbout and contactPoint in English and Tamil) and `/#ca-rushil` (Person, with the CA (ICAI) and FAFD credentials and their recognisedBy bodies). Both appear the same way on every page.
- **No price, rating, review or team-size markup.** The site says "Client reviews are on our Google profile" and does not reproduce them, which is a compliant pattern.
- **Scope honesty that AI engines can quote.**
  - The bookkeeping page says "We do not file with the IRS, HMRC, IRAS, the ATO or the UAE FTA".
  - The NRI page has a "What is not included?" section.
  - The CFO page has a "What does a virtual CFO not do" boundary.
- **Fact density.**
  - Company registration: the SPICe+ and FiLLiP steps, a 6-entity comparison and the 7 to 12 working-day Pvt Ltd timeline.
  - NRI: section 6 residency, the 120-day rule, RNOR, TRC plus Form 10F, section 195 TDS, and NRO to NRE repatriation.
  - CFO: a 13-week cash-flow forecast, a first-90-days table and tool lists.
- **AEO structure.** A key-facts list sits at the top of four pages. There are 7 to 17 FAQs per page, mirrored in FAQPage, plus a HowTo on four pages, Speakable ids that resolve, and a Tamil summary on every page.
- **Freshness.** A visible "Content updated" date matches `dateModified`, the right signal while no review is recorded.

---

## 2. Entity-building plan: C S Rushil & Co. and CA Rushil C S

### 2.1 The one canonical record (from `src/lib/site.ts`; copy exactly, add nothing)

| Field | Value |
|---|---|
| Firm name | C S Rushil & Co. |
| Legal name (only where a form asks for it) | C S Rushil & Co, Chartered Accountants |
| Address | Old Door No. AP-890, New No. 18, J-Block, 1st Street, 13th Main Rd, Anna Nagar, Chennai, Tamil Nadu 600040, India |
| Plus code and landmark | 35PX+9V Chennai, Tamil Nadu. Nearest Metro: Thirumangalam (Green Line) |
| Map pin | 13.085989, 80.199684 (Business Profile CID 9218487927688159679) |
| Phone and WhatsApp | +91 72001 49711 |
| Email | admin@csrushil.com |
| Website | https://www.csrushil.com (always www) |
| Hours | Monday to Saturday, 9:30 AM to 6:30 PM; Sunday closed |
| Languages | English, Tamil |
| Founded | 2024 |
| Led by | CA Rushil C S (Certified FAFD, Start-up Mentor) |
| Offices | One office only. Clients elsewhere in India and abroad are served online |
| ICAI membership number | **Unavailable (rule 9).** `ICAI_MEMBERSHIP_NO` is null. Do not type it anywhere until the firm supplies it (O-ICAI-NUMBERS) |
| ICAI firm registration number (FRN) | **Unavailable (rule 9).** `FIRM_REGISTRATION_NO` is null. A third-party directory shows an FRN that has not been verified; never copy it |
| Year qualified, team size, client counts, reviews | Unavailable. Never state them |

**Firm description, short (under 250 characters):**
> Chartered Accountant firm in Anna Nagar, Chennai, led by CA Rushil C S. Company and LLP registration, GST, income tax, TDS, audits, ROC compliance, virtual CFO and NRI tax. Clients outside Chennai are served online. English and Tamil.

**Firm description, long (about 120 words):** use the long description in `seo/offsite/DIRECTORY-LISTING-KIT-2026-11.md` section 2, word for word.

**Person description (CA Rushil C S, for author bios and profiles):**
> CA Rushil C S is a practising Chartered Accountant, a member of the Institute of Chartered Accountants of India (ICAI), Certified FAFD and a Start-up Mentor. He leads C S Rushil & Co., a Chartered Accountant firm in J-Block, Anna Nagar, Chennai, founded in 2024.

This matches `src/components/AuthorBio.tsx`. Add no year qualified, no years of experience and no client counts.

**Name forms:** "C S Rushil & Co." everywhere, with spaces and the full stop. Not "CS Rushil", "C S RUSHIL & Co", "Csrushil" or "CS Rushil & Co CA Firm Chennai". Person: "CA Rushil C S".

### 2.2 Known conflicts already recorded in `seo/`

| Conflict | Where it was found | Source file | Status |
|---|---|---|---|
| Old address "172, 1st floor, Rahaat Plaza, 156, Arcot Rd, Ottagapalayam, Vadapalani, Chennai 600026" | Firm Dhundo | `seo/GEO-ANALYSIS-2026-11-13.md` section 6.3 | Open |
| Old address "156, Raahat Plaza, Arcot Road, Vadapalani" | YouTube channel description (@rushilcsai1590) | same | Open |
| Listed in "Ottagapalayam" | Justdial (2 URLs, including the jdmart "Auditing Services" listing) | same; `seo/offsite/DIRECTORY-LISTING-KIT-2026-11.md` row 5 | Open |
| Old phone 74492 73374 | Earlier site pages and possible directory copies | `src/lib/site.ts` comment; `seo/CITATIONS.md` | Search each directory for it before creating a listing |
| Duplicate LinkedIn company page `myaudit-consulting-services` | LinkedIn | GEO analysis 6.3; kit row 12 | Open |
| "a leading financial services organization"; industry "Financial Services" | LinkedIn company page | GEO analysis 6.3 | Open (ICAI wording) |
| Name shown as "Csrushil" | Tracxn | GEO analysis 6.3 | Request a correction |
| The ICAI register may still hold the Vadapalani address | Inferred from the Firm Dhundo FRN match (not verified) | GEO analysis 6.3 | Owner checks the ICAI self-service portal; update ICAI first, because directories copy it |

### 2.3 Consistency checklist (tick each when it matches 2.1 exactly)

| # | Surface | Fields to match | Known state | Action | Who | Gate |
|---|---|---|---|---|---|---|
| 1 | Website: footer, `/contact`, `/about-us`, schema `/#firm` | NAP, hours, name, map pin | Matches (2 Dec) | Keep. Change only through `src/lib/site.ts` | Agent | None |
| 2 | Website schema `/#ca-rushil` | sameAs, description | Person sameAs is the company LinkedIn page | Fix 4 in section 1.5 | Owner, then agent | Owner yes |
| 3 | `public/llms.txt` and `llms-full.txt` | NAP, name, services | Match | Keep in step when site.ts changes | Agent | None |
| 4 | Author bios (`AuthorBio.tsx`, `AboutTheCA.tsx`, `/about-us`) | Person description | Matches | Show the membership number only when supplied (the slot exists) | Agent | O-ICAI-NUMBERS |
| 5 | Blog author line | Organisation as author; named author only when confirmed | Firm is the author (per `seo/CONTENT-REVIEW-PROCESS.md`) | Add "Reviewed by CA Rushil C S" only after sign-off | Owner | O-REVIEW-SIGNOFF |
| 6 | Google Business Profile | Name (no keywords), address, pin, phone, hours (earlier notes saw "Open 24 hours"), website, categories, description | Earlier hours error not rechecked | Check hours and pin; paste the short description | Owner | None |
| 7 | Bing Places | All of 2.1 | Not started | Import from the Business Profile, then check each field | Owner | None |
| 8 | Apple Business Connect | All of 2.1 | Not started | Claim; same pin | Owner | None |
| 9 | LinkedIn company `in.linkedin.com/company/csrushil-co` | Name "C S Rushil & Co.", Anna Nagar location, industry Accounting, website, short description | "leading" wording; Financial Services | Edit | Owner | None |
| 10 | LinkedIn duplicate `myaudit-consulting-services` | n/a | Exists | Merge or close through LinkedIn support | Owner | None |
| 11 | LinkedIn personal `in.linkedin.com/in/rushil-cs` | Person description, firm name, location | Says founded July 2024 (consistent with 2024) | Headline "Chartered Accountant, C S Rushil & Co., Anna Nagar, Chennai". No superlatives | Owner | None |
| 12 | YouTube @rushilcsai1590 | Address, website, firm name in About | Old Vadapalani address | Replace the address | Owner | None |
| 13 | Instagram `carushil_c_s` | Bio: name, firm, website | Not fetched | Add the firm name and website; no "free" or "best" | Owner | None |
| 14 | Facebook page | All of 2.1 | None exists (`ENTITY_PROFILES.facebook` is null) | Optional; create only if the owner wants it | Owner | Owner yes |
| 15 | Justdial (2 listings) | All of 2.1 | Ottagapalayam address | Correct the address; close the duplicate; decline paid packages | Owner | O-DIRECTORIES (ICAI check on lead-selling directories) |
| 16 | Sulekha | All of 2.1 | Not started | Factual profile, no paid visibility | Owner | O-DIRECTORIES |
| 17 | IndiaMART | n/a | Not started | Probably decline (product marketplace) | Owner | O-DIRECTORIES |
| 18 | Yellow Pages India | All of 2.1 | Unknown | Check for an auto-listing with the old number | Owner | None |
| 19 | Firm Dhundo | Address | Old address | Request a correction through their contact form | Owner | None |
| 20 | Tracxn | Name | "Csrushil" | Request a name correction | Owner | None |
| 21 | ICAI CA Connect | Name, FRN, address, website | Not started | Register with the FRN, then add the URL to `ENTITY_PROFILES.icaiCaConnect` | Owner | O-ICAI-NUMBERS |
| 22 | ICAI register of firms and members | Address | May be stale (not verified) | Update the address with ICAI first | Owner | None |
| 23 | Wikidata | Instance of accounting firm, founded 2024, HQ Chennai, website, founder | None | Create with neutral facts only | Owner or agent with approval | Owner yes |
| 24 | Startup India and StartupTN mentor profiles | Person description | Not started | Confirm which body certified "Start-up Mentor" first | Owner | Credential source |
| 25 | Clutch, GoodFirms | All of 2.1 | Not started | Held: they collect client reviews | Owner | O-REVIEWS and O-DIRECTORIES |
| 26 | WhatsApp Business profile (+91 72001 49711) | Business name "C S Rushil & Co.", category Accountant, address, hours, email, website, short description | Not audited | Set the profile; the greeting must not use "free" or promise turnaround; the away message states the hours | Owner | None |
| 27 | Email signatures (admin@ and staff) | Name, firm, address, phone, website | Not audited | One block: "C S Rushil & Co., Chartered Accountants, [the address from 2.1], +91 72001 49711, www.csrushil.com". No taglines or superlatives | Owner | None |
| 28 | Calendly booking page | Firm name, website | Event slug still "30min" (`site.ts`) | Rename the event to "15-minute consultation" and update both constants | Owner, then agent | None |
| 29 | Legal pages | Firm name, address, email as the data controller contact | No page exists | Privacy page: NEW, owner approval. Terms or disclaimer only if the owner wants them | Owner | Owner yes |
| 30 | Bylines off-site (TaxGuru, CAclubindia, LinkedIn articles) | Person description plus a link to `/about-us` | None yet (`FOUNDER_PROFILES.taxguru` is null) | Add the profile URL once the first article is live | Owner | Owner publishes |

Rules for every listing:
- Never a second address.
- No paid or sponsored slot.
- No ratings badge in the firm's own copy.
- Search for "C S Rushil" and the old number before creating a listing.
- Record the logins in the firm's password manager, not in this repo.

---

## 3. 150 original GEO topics across the brief's 7 pillars

**How to read this table:**
- **Impressions and position** come from `seo/gsc/3mo-2026-11-30/Queries.csv` (27 Sep to 27 Nov 2026), shown as impressions / position. "AI panel" means the question is in `seo/AI-VISIBILITY-LOG.md`. "Brief AEO" means it is one of the brief's 47 AEO questions. "Seed" means it is one of the brief's seed topics for that pillar.
- **Priority:** P1 means the evidence is strongest: real impressions at position 30 or worse, an invisible money page, a deal type already in the owner's tracker, a seed topic, or an AI panel question. P2 means the topic supports a money page. P3 means long tail.
- **Status:**
  - "UPDATE: slug" means the post is already in `BLOG_INDEX`. The work is a rewrite with a new `updated` date, not a new post.
  - "NEW" means a new blog URL that needs owner approval.
  - "Fold into /page" means the content goes into an existing page, with no new URL.
- **[VERIFY]:** check the figure on the official source named in rule 11 before drafting. Section numbers use only the verified mappings in `src/content/blog/income-tax-act-2025-section-mapping.tsx`.
- **Rows per pillar:**

| Pillar | Rows | Count |
|---|---|---|
| Income-tax protection | 1 to 22 | 22 |
| NRI tax | 23 to 44 | 22 |
| US accounting | 45 to 65 | 21 |
| India entry | 66 to 86 | 21 |
| GST and compliance | 87 to 107 | 21 |
| Audit and assurance | 108 to 128 | 21 |
| Virtual CFO | 129 to 150 | 22 |

Every seed topic from the brief is covered. The cluster column ties each row to the 16 clusters used in section 4.

### Pillar 1: Income-tax protection (1 to 22)

| # | Cluster | Question an AI user asks | Target query (impr / pos) | Citable angle | Format | Pri | Status |
|---|---|---|---|---|---|---|---|
| 1 | Income-tax protection | What are the new section numbers under the Income-tax Act 2025? | AI panel question 9 | Old-to-new mapping table (44AB to 63, 195 to 393(2), 54 to 82, 115BAA to 200, 80-IAC to 140) | guide | P1 | UPDATE: income-tax-act-2025-section-mapping |
| 2 | Tax notices | How do I respond to an income-tax notice? (seed) | income tax notice reply (5 / 32.0) | Notice-type table (scrutiny under section 270(8), formerly 143(2); reassessment under 281, formerly 148A) with the portal response steps | checklist | P1 | NEW (supports /income-tax-notice-reply-chennai) |
| 3 | Tax notices | Why do income tax notices get issued? | none yet | Trigger table mapping AIS mismatches to the notice type | guide | P2 | UPDATE: why-income-tax-notices-issued |
| 4 | Tax notices | How do I appeal an assessment order and stop the demand? (seed: appeals and assessments) | none yet | Appeal timeline (CIT(A) within 30 days, as on /direct-tax) and stay of demand under section 411(12), formerly 220(6) | guide | P1 | NEW (supports /income-tax-assessment-appeals-chennai) |
| 5 | Tax notices | What is a reassessment show-cause notice under section 281, and how do I reply? | none yet | Time-limit and reply-structure table [VERIFY time limits under the 2025 Act] | guide | P2 | NEW |
| 6 | Capital gains | How is capital gains tax worked out on selling a flat in Chennai? (seed; Brief AEO) | capital gains tax on sale of property (6 / 11.0); the post has 507 impressions at 4.4 | 12.5% without indexation against the 20% indexation option for residents, for transfers from 23 July 2024 (Illustration) | calculator | P1 | UPDATE: capital-gains-tax-property-sale |
| 7 | Capital gains | When is a Chennai landowner taxed under a joint development agreement? | none yet | Timeline table of when the gain arises | guide | P3 | UPDATE: joint-development-agreement-tax-chennai |
| 8 | Capital gains | How are foreign RSUs and ESPP taxed for Chennai employees, and what goes in Schedule FA? | how rsu taxation india applies to senior executives (12 / 6.8) | Vest, sale and foreign tax credit (Illustration) | guide | P1 | UPDATE: foreign-rsu-tax-schedule-fa-chennai |
| 9 | TDS compliance | What is TDS and who must deduct it? (Brief AEO) | none yet | Deductor table (company, firm, individual under audit) with the main payment types | guide | P1 | NEW |
| 10 | TDS compliance | What is the TDS compliance calendar for a business? (seed) | none yet | Monthly deposit and quarterly statement table: Forms 138, 140 and 144 (formerly 24Q, 26Q and 27Q); late fee under section 427 | checklist | P1 | UPDATE: tds-return-filing-deadlines |
| 11 | TDS compliance | How should Chennai tenants and landlords handle TDS on rent? | none yet | Rate and threshold table [VERIFY section under the 2025 Act] | guide | P2 | UPDATE: tds-on-rent |
| 12 | Tax audit | Who needs a tax audit under section 63 (formerly 44AB)? (seed: tax audit requirements) | none yet | Threshold table for business and profession [VERIFY limits] | checklist | P1 | NEW (supports /tax-audit-chennai) |
| 13 | Income-tax protection | When is advance tax due, and how should a business owner plan it? (seed; Brief AEO) | none yet | Instalment table (15, 45, 75, 100%) plus interest under sections 424 and 425 (Illustration) | calculator | P1 | UPDATE: advance-tax-deadlines |
| 14 | Income-tax protection | How is interest charged for a late return and short advance tax (sections 423 to 425)? | none yet | Each interest head worked through (Illustration) | calculator | P2 | NEW |
| 15 | Income-tax protection | Who must file an income-tax return, and when is it due? (Brief AEO) | income tax filing in chennai (9 / 44.3) | Who-files table plus due dates by taxpayer type (31 July, 31 August, 31 October, as on /direct-tax) | guide | P1 | NEW |
| 16 | Income-tax protection | Old or new tax regime? (Brief AEO) | none yet | Three salary levels compared (Illustration) [VERIFY slab rates for tax year 2026-27] | comparison | P2 | NEW |
| 17 | Income-tax protection | Should a doctor or consultant opt for presumptive taxation? | none yet | Presumptive against regular books (Illustration) [VERIFY section and limits] | comparison | P3 | NEW |
| 18 | Income-tax protection | Should my company opt for the section 200 (formerly 115BAA) rate? | none yet | Break-even with the deductions given up (Illustration) | comparison | P2 | NEW |
| 19 | Income-tax protection | What should an HNI in Chennai check before 31 March? | none yet | Year-end checklist: advance tax, gains, Schedule FA, donations | checklist | P2 | NEW (supports /income-tax-consultant-for-hni-chennai) |
| 20 | Income-tax protection | How much cash can I deposit in my bank account without a notice? | none yet | Reporting-threshold table [VERIFY SFT limits on incometax.gov.in] | guide | P2 | UPDATE: safe-cash-deposit-limit |
| 21 | Income-tax protection | How do I check my AIS and correct wrong entries before filing? | none yet | Step table with the feedback options | checklist | P2 | NEW |
| 22 | Income-tax protection | When is a CA firm better than an online filing platform? | none yet | Decision table by type of income | comparison | P3 | UPDATE: ca-firm-or-online-filing-platform |

### Pillar 2: NRI tax (23 to 44)

| # | Cluster | Question an AI user asks | Target query (impr / pos) | Citable angle | Format | Pri | Status |
|---|---|---|---|---|---|---|---|
| 23 | NRI taxation | Do NRIs need to file an Indian income-tax return? (Brief AEO) | income tax return for nri (13 / 19.7); nri tax filing services (12 / 33.1) | Income-type table: taxed in India or not, and whether a return is needed | guide | P1 | UPDATE: nri-itr-filing |
| 24 | NRI taxation | How does an NRI living in the US file in India, and what stays with the US CPA? (seed) | tax for nri in usa (9 / 37.2) | Split table: the India side (the firm) and the US side (FBAR, Form 8938, US return, all with the US CPA), cited to irs.gov and fincen.gov | comparison | P1 | Fold into /nri-tax-services-usa |
| 25 | Capital gains | How much TDS does the buyer deduct when an NRI sells a flat in Chennai? (seed; Brief AEO) | AI panel question 5; `/nri-property-sale-tds-chennai` had 0 impressions in 3 months | Section 393(2) default TDS against a lower-deduction certificate (Illustration), linking the calculator | calculator | P1 | NEW |
| 26 | Capital gains | How does an NRI get a lower or nil TDS certificate on a property sale? | none yet | Step and document table [VERIFY the form and section under the 2025 Act] | checklist | P1 | NEW |
| 27 | NRI taxation | How can an NRI claim a TDS refund after a property sale? (seed; Brief AEO) | none yet | Refund route table: return, computation, refund to an Indian account (Illustration) | guide | P1 | NEW |
| 28 | Repatriation | What are Form 145 (formerly 15CA) and the CA certificate (formerly 15CB)? (Brief AEO) | form 15ca 15cb page: 59 impressions at 14 | Decision table for each part [VERIFY the new number for Form 15CB] | guide | P1 | NEW (supports /form-15ca-15cb-chennai) |
| 29 | Repatriation | Can NRIs repatriate money from India, and how much from an NRO account? (seed; Brief AEO) | none yet | The USD 1 million table already on the site, with documents, cited to the RBI master direction | checklist | P1 | NEW |
| 30 | NRI taxation | Does a buyer need a TAN to buy property from an NRI? | deal type in the owner's tracker | Who-needs-a-TAN table [VERIFY on incometaxindia.gov.in] | guide | P1 | NEW |
| 31 | DTAA | How is NRO interest taxed for an NRI in the US or UK, and what does the treaty change? (seed: investment income) | nro account tax calculator (US position 19, per the 30 Nov plan) | Treaty rate table from the DTAA texts [VERIFY each rate] | comparison | P1 | NEW |
| 32 | DTAA | What is DTAA relief, and how do a Tax Residency Certificate and the Form 10F successor work? (seed; Brief AEO) | none yet | Relief steps plus a foreign tax credit (Illustration) [VERIFY the 2025 Act number for Form 10F] | guide | P1 | NEW |
| 33 | NRI taxation | What is RNOR status, and how long does it last after I return? (seed; Brief AEO) | rnor status calculator (7 / 27.1) | Year-by-year status after return (Illustration) | calculator | P1 | UPDATE: rnor-status-returning-nri |
| 34 | NRI taxation | How many days in India make an NRI a resident? | nri status calculator (27 / 50.0); nri days calculator (23 / 57.0) | Day-count table (182 days, 60 plus 365 days, the 120-day rule), linking the calculator | calculator | P1 | NEW |
| 35 | NRI taxation | How is rent from a Chennai flat taxed for an NRI? (Brief AEO) | none yet | Rent computation with standard deduction and tenant TDS (Illustration) | guide | P1 | NEW |
| 36 | NRI taxation | How is an NRI in Dubai taxed in India? | income tax for nri in dubai (7 / 48.9) | What India taxes, how residence is proved, how a TRC is used | guide | P2 | Fold into /nri-tax-services-uae |
| 37 | DTAA | How are NRIs in Bahrain, Qatar, Saudi Arabia, Kuwait and Oman taxed in India? | tax for nri in bahrain (32 / 11.2); qatar (17 / 17.3); saudi arabia (14 / 19.9); kuwait (11 / 22.6); oman (10 / 23.6) | One comparison table by country [VERIFY each treaty]. One FAQ per country, no country pages (rule 7) | comparison | P1 | Fold into /nri-tax-services-gulf |
| 38 | DTAA | What should a UK-based NRI know about Indian tax on Chennai rent and gains? | nri tax consultant london (13 / 22.2) | India-UK treaty articles table [VERIFY articles] | guide | P2 | Fold into /nri-tax-services-uk |
| 39 | Capital gains | Which exemptions can an NRI claim under sections 82 and 85 (formerly 54 and 54EC)? (seed) | none yet | Exemption comparison with time limits | comparison | P2 | NEW |
| 40 | NRI taxation | What should an NRI do about an Indian tax notice while abroad? | none yet | Response checklist, including an authorised representative | checklist | P2 | NEW |
| 41 | NRI taxation | Moving back to India from Singapore: what happens to CPF and RSUs? (seed: returning NRI) | Singapore panel S8 | Scheduled for 29 Dec; the review gate applies | checklist | P1 | UPDATE: returning-to-india-from-singapore-tax-checklist (scheduled) |
| 42 | NRI taxation | How are an NRI's Indian mutual fund and share gains taxed? (seed) | none yet | TDS and rate table [VERIFY rates] | guide | P2 | NEW |
| 43 | Capital gains | What does an NRI need to sell inherited property in Chennai? | none yet | Documents, previous owner's cost, holding period (Illustration) | checklist | P2 | NEW |
| 44 | Repatriation | What happens to NRE, NRO and FCNR accounts when an NRI returns for good? | none yet | Account re-designation table cited to RBI | checklist | P3 | NEW |

### Pillar 3: US accounting (45 to 65)

Scope reminder (rule 10): the firm prepares, and the client or its US CPA files. The firm gives preparation support to US CPA firms only and does not file US individual returns.

| # | Cluster | Question an AI user asks | Target query (impr / pos) | Citable angle | Format | Pri | Status |
|---|---|---|---|---|---|---|---|
| 45 | US bookkeeping | What does outsourced bookkeeping for a US small business cover, and what stays with my CPA? (seed; Brief AEO) | outsourced accounting services (86 / 50.7) | Responsibility table: books, reconciliations and reports (the firm); returns and signatures (the CPA) | guide | P1 | NEW (supports /outsourced-bookkeeping-usa) |
| 46 | US bookkeeping | How is client data kept secure when bookkeeping is outsourced to India? (Brief AEO) | none yet | Security checklist: access control, client-owned software, transfer clauses; the FTC Safeguards Rule for US tax preparers [VERIFY on ftc.gov] | checklist | P1 | UPDATE: is-it-safe-to-outsource-bookkeeping-to-india |
| 47 | CPA-firm support | How do Indian accountants support US CPA firms? (seed) | outsource tax preparation services (25 / 66.0) | Workflow table: intake, preparation, review notes, CPA sign-off | guide | P1 | NEW (supports /outsourced-accounting-for-cpa-firms) |
| 48 | CPA-firm support | What client consent does a US CPA firm need before sending return data offshore? | none yet | Consent rule for disclosure to offshore preparers (Treasury Regulation 301.7216) [VERIFY on irs.gov] | guide | P1 | NEW |
| 49 | CPA-firm support | Can an India-based firm file my US tax return? | us tax filing services in india (29 / 75.3); us india tax consultant (35 / 76.5); us tax filing in india (21 / 75.2) | Plain scope table: what an Indian CA firm prepares, and what a US CPA or enrolled agent signs and files | comparison | P1 | NEW |
| 50 | US bookkeeping | What is on a month-end close checklist? (seed; Brief AEO) | quickbooks bookkeeping services near me (9 / 23.7) | 15-step close checklist in QuickBooks Online | checklist | P1 | NEW |
| 51 | US bookkeeping | How long does catch-up bookkeeping take, and what should I send? (seed; Brief AEO) | none yet | Document checklist plus a timeline by months of backlog (Illustration) | checklist | P1 | UPDATE: catch-up-bookkeeping-how-long-what-to-send |
| 52 | Virtual CFO | What can a virtual CFO in India do for a US startup? (seed; Brief AEO) | none yet | Scope table: India entity finance, books ready for US GAAP, investor reports; US tax stays with the US CPA | guide | P2 | NEW |
| 53 | US bookkeeping | How should a US e-commerce seller's books handle Shopify and Amazon payouts? (seed) | none yet | Clearing-account method with fees and refunds (Illustration) | guide | P2 | NEW |
| 54 | US bookkeeping | Which accounting software do outsourced bookkeepers work in? (Brief AEO) | none yet | Comparison of QuickBooks Online, Xero and Zoho Books for US users | comparison | P3 | NEW |
| 55 | US bookkeeping | Outsourced bookkeeping or an in-house bookkeeper: which carries less risk? | accounting outsourcing (45 / 47.3); outsource accounting services (22 / 47.7) | Coverage, review and continuity compared (no prices) | comparison | P2 | NEW |
| 56 | CPA-firm support | How does a CPA firm hand over 1065 and 1120-S workpapers to an offshore preparer? | none yet | Workpaper checklist; the US CPA reviews and signs | checklist | P2 | NEW |
| 57 | CPA-firm support | How do offshore bookkeepers prepare sales tax and 1099 data? | none yet | Data-preparation table; filing stays with the client or CPA | guide | P3 | NEW |
| 58 | US bookkeeping | How should a US LLC owned by an Indian founder keep its books? | none yet | Books plus the India-side questions (ODI if the founder is resident in India) [VERIFY on rbi.org.in] | guide | P2 | NEW |
| 59 | US bookkeeping | US GAAP or Ind AS for a US parent with an Indian subsidiary? | none yet | Key differences table for consolidation | comparison | P2 | NEW |
| 60 | US bookkeeping | Cash or accrual basis for a US small business? | none yet | Same month shown both ways (Illustration) | comparison | P3 | NEW |
| 61 | CPA-firm support | How can a CPA firm plan busy-season capacity with offshore staff? | none yet | Capacity plan table by return type and review stage | guide | P2 | NEW |
| 62 | US bookkeeping | What should a bookkeeping outsourcing agreement contain? | none yet | Clause checklist: scope, close date, data handling, exit | checklist | P2 | NEW |
| 63 | US bookkeeping | How do time zones work between a US client and an Indian team? | none yet | Overlap table: IST against ET, CT and PT | guide | P3 | NEW |
| 64 | US bookkeeping | What GST applies when an Indian firm keeps books for US clients? | none yet | Export-of-services conditions, zero-rating, the LUT | guide | P3 | NEW |
| 65 | CPA-firm support | Can an Indian team work with my existing US CPA? (Brief AEO) | none yet | Handoff and review-note workflow table | checklist | P2 | NEW |

### Pillar 4: India entry (66 to 86)

| # | Cluster | Question an AI user asks | Target query (impr / pos) | Citable angle | Format | Pri | Status |
|---|---|---|---|---|---|---|---|
| 66 | India market entry | How does a US company set up an Indian subsidiary? (seed; Brief AEO) | foreign company registration in india (47 / 77.0); register overseas company (37 / 78.0) | Step table: FDI route, apostille, SPICe+, FC-GPR within 30 days | guide | P1 | NEW (supports /india-subsidiary-for-us-companies) |
| 67 | India market entry | Subsidiary, LLP, branch office or liaison office: which suits a US company entering India? (Brief AEO) | company formation services india (54 / 64.5) | 4-way comparison: permitted activity, approval route, tax, exit | comparison | P1 | NEW |
| 68 | India market entry | How does a UK founder register a company in India, and why choose a subsidiary? (seed) | uk company india subsidiary benefits (105 / 25.8); indian subsidiary of uk company (7 / 10.4) | Steps plus a subsidiary, branch and EOR comparison | guide | P1 | NEW (supports /india-subsidiary-for-uk-companies) |
| 69 | India market entry | How does a Singapore holding company set up an Indian subsidiary? (seed) | indian having holding company in singapore (21 / 21.0); indian companies incorporated in singapore (22 / 21.4) | Structure diagram as a table: FDI route, treaty points, annual filings | guide | P1 | NEW (supports /india-subsidiary-for-singapore-companies) |
| 70 | DTAA | What withholding tax applies to payments from an Indian subsidiary to its Singapore parent? | Singapore panel S4 | Rate table by payment type from the treaty | comparison | P1 | UPDATE: india-singapore-dtaa-for-businesses |
| 71 | India market entry | What is a reverse flip from Singapore to India? | Singapore panel S5 | Scheduled for 15 Dec; the review gate applies | guide | P1 | UPDATE: reverse-flip-singapore-to-india (scheduled) |
| 72 | Virtual CFO | What does a virtual CFO do for a foreign-owned Indian company? (seed) | cfo services for foreign companies in india (45 / 68.4) | Calendar table: Indian statutory close against group close (IFRS or US GAAP) | guide | P1 | NEW (supports /india-subsidiary-compliance-cfo) |
| 73 | India market entry | EOR, contractor or subsidiary: how should a global SME enter India? (seed) | none yet | Break-even by headcount (Illustration) | comparison | P1 | Fold into /eor-vs-subsidiary-india |
| 74 | India market entry | What is FDI compliance in India? (seed; Brief AEO) | fema compliance (14 / 79.6) | Reporting checklist: FC-GPR, FLA, FC-TRS, downstream investment | checklist | P1 | NEW (supports /fema-rbi-compliance) |
| 75 | India market entry | Do foreign shareholders need RBI approval? (Brief AEO) | none yet | Automatic and government route table cited to the FDI policy [VERIFY sector caps] | guide | P1 | NEW |
| 76 | India market entry | When is FC-GPR due, and what if it is late? | none yet | Timeline table cited to the RBI FDI master direction | checklist | P1 | UPDATE: fc-gpr-filing-deadline |
| 77 | India market entry | Who must file the FLA return, and by when? | none yet | Applicability table cited to RBI | checklist | P2 | UPDATE: fla-return-due-date |
| 78 | India market entry | What does a foreign-owned Indian subsidiary file every year? | Singapore panel S2 | 12-month calendar: AOC-4, MGT-7, FLA, Form 48, GST, TDS | checklist | P1 | UPDATE: compliance-calendar-singapore-owned-indian-subsidiary (plus a link to /tools/foreign-subsidiary-compliance-calendar) |
| 79 | Company incorporation | What documents does a foreign director need? (Brief AEO) | none yet | DIN, DSC and apostille table | checklist | P2 | UPDATE: foreign-national-director-indian-company |
| 80 | Company incorporation | Can an NRI start a company in India? (Brief AEO) | none yet | Resident-director test under section 149(3), with KYC from abroad | guide | P2 | UPDATE: nri-director-private-limited-company |
| 81 | Company incorporation | How long does incorporation take for a foreign-owned company? (Brief AEO) | none yet | Timeline with the apostille and courier steps added to SPICe+ | guide | P2 | NEW |
| 82 | DTAA | Can an Indian subsidiary pay its parent for software and royalties, and what forms are needed? | none yet | Payment-type table with Form 145 and treaty-rate checks | checklist | P2 | NEW |
| 83 | India market entry | How does a UAE mainland or free-zone company set up in India? | none yet | Document legalisation table (MOFA attestation) | checklist | P2 | Fold into /india-subsidiary-for-uae-companies |
| 84 | India market entry | How does an Indian company invest in a Singapore subsidiary (ODI)? | none yet | ODI route table cited to the RBI ODI directions | guide | P2 | NEW |
| 85 | India market entry | What employee benefits must a foreign-owned Indian subsidiary give? | singapore company india subsidiary health insurance (22 / 73.2); us company india subsidiary employee benefits setup (5 / 25.6) | Statutory and optional benefits table [VERIFY PF and ESI thresholds] | checklist | P2 | NEW |
| 86 | DTAA | When do foreign staff working from India create a permanent establishment? | none yet | PE trigger table from the treaty PE article [VERIFY] | guide | P2 | NEW |

### Pillar 5: GST and compliance (87 to 107)

All rows in this pillar belong to the GST compliance cluster.

| # | Cluster | Question an AI user asks | Target query (impr / pos) | Citable angle | Format | Pri | Status |
|---|---|---|---|---|---|---|---|
| 87 | GST compliance | When does a Tamil Nadu business have to register for GST? (seed) | gst registration in chennai (104 / 36.4); crossing the threshold meaning in gst (13 / 8.9) | Threshold table citing section 22 of the CGST Act [VERIFY current limits on cbic-gst.gov.in] | guide | P1 | UPDATE: gst-threshold-is-a-trigger |
| 88 | GST compliance | What should I do in the first 48 hours after a GST show cause notice? (seed) | gst show cause notice reply (20 / 9.8) | Hour-by-hour checklist with the DRC-06 reply and time limits | checklist | P1 | UPDATE: gst-show-cause-notice-first-48-hours (the merge is still an open owner decision) |
| 89 | GST compliance | What happens after I reply to a GST show cause notice? | what happens after show cause notice (18 / 6.3) | Stage table: hearing, order in DRC-07, appeal window | guide | P2 | UPDATE: after-gst-show-cause-reply |
| 90 | GST compliance | What is the time limit for a Section 74A GST notice? | AI panel question 7 | Year-by-year table of notice and order deadlines | guide | P1 | UPDATE: section-74a-gst-notice |
| 91 | GST compliance | How do I reply to an ASMT-10 scrutiny notice? | none yet | Reply structure and annexure checklist, citing section 61 | checklist | P2 | UPDATE: asmt-10-gst-scrutiny-notice-reply |
| 92 | GST compliance | Pay after a DRC-01A intimation, or wait for the notice? | none yet | Pay now against contest: tax, interest, penalty (Illustration) | comparison | P2 | UPDATE: drc-01a-gst-intimation |
| 93 | GST compliance | How do I reconcile ITC between GSTR-2B and GSTR-3B? (seed) | none yet | Mismatch-cause table with a reconciliation step for each | checklist | P1 | UPDATE: itc-mismatch-notices |
| 94 | GST compliance | How much pre-deposit does a GST appeal need, and what are the deadlines? | gst appellate tribunal chennai (13 / 8.5) | Pre-deposit table for the first appeal and GSTAT (10% plus 10%, as on the site), linking the calculator | calculator | P1 | UPDATE: gst-appellate-tribunal-gstat-explained |
| 95 | GST compliance | How are goods detained under section 129 released? | none yet | Owner and non-owner penalty table, release steps | guide | P2 | UPDATE: eway-bill-detention-section-129-appeal |
| 96 | GST compliance | Does a freelancer with only foreign clients need GST registration? | none yet | Export-of-services conditions table and the LUT | guide | P2 | UPDATE: gst-freelancers-consultants |
| 97 | GST compliance | LUT or IGST refund: which should an exporter use? (seed: exporters; refund and LUT) | none yet | Cash-flow comparison of the two routes (Illustration) | comparison | P1 | UPDATE: lut-for-exporters |
| 98 | GST compliance | Why are export refunds rejected, and how do I refile? (seed: refund) | none yet | Rejection-reason table with the RFD forms | checklist | P2 | UPDATE: tiruppur-export-refund-rejection |
| 99 | GST compliance | Who must file GSTR-9, and what goes in each table? | none yet | Table-by-table walk-through [VERIFY the current turnover exemption] | checklist | P2 | UPDATE: gstr9-annual-return-checklist |
| 100 | GST compliance | How much late fee and interest applies to a late GSTR-3B? | none yet | Worked example from the site calculator (Illustration), citing sections 47 and 50 | calculator | P1 | NEW (pairs with /tools/gst-late-fee-interest-calculator) |
| 101 | GST compliance | What goes wrong when a small business files its own GST returns? | none yet | Error table with the interest cost of each error (Illustration) | checklist | P3 | UPDATE: cost-of-diy-gst-filing |
| 102 | GST compliance | Register for GST at incorporation or later? | none yet | Decision table by business model | comparison | P2 | UPDATE: gst-registration-after-company-incorporation |
| 103 | GST compliance | How does GST work for Amazon and Flipkart sellers? (seed: e-commerce) | none yet | TCS under section 52, and registration in each state | guide | P1 | NEW (supports /gst-return-filing-for-amazon-sellers) |
| 104 | GST compliance | How are restaurants in Tamil Nadu taxed under GST? | none yet | Rate and ITC table by restaurant type [VERIFY rates] | comparison | P3 | NEW (supports /gst-return-filing-for-restaurants) |
| 105 | GST compliance | My GST registration was cancelled by the officer: how do I get it back? | none yet | Cancellation and revocation timeline [VERIFY form numbers] | guide | P2 | NEW |
| 106 | GST compliance | Which clinic and hospital supplies are exempt from GST? | none yet | Exempt against taxable table [VERIFY notification] | comparison | P3 | NEW (supports /gst-return-filing-for-clinics) |
| 107 | GST compliance | How does GST apply to a Chennai importer and exporter of goods? | none yet | IGST on imports, ITC and refund routes table | guide | P3 | NEW (supports /gst-return-filing-for-import-export-businesses) |

### Pillar 6: Audit and assurance (108 to 128)

| # | Cluster | Question an AI user asks | Target query (impr / pos) | Citable angle | Format | Pri | Status |
|---|---|---|---|---|---|---|---|
| 108 | Audit (no cluster) | What does a statutory auditor ask for? (seed) | statutory audit checklist (10 / 26.5) | Request list by balance-sheet area | checklist | P1 | UPDATE: statutory-audit-checklist |
| 109 | Audit (no cluster) | Statutory, tax and internal audit: what is the difference? | difference between internal audit and statutory audit tabular form (17 / 13.3); internal audit vs statutory audit (7 / 11.0) | One tabular comparison (law, who appoints, who receives the report) | comparison | P1 | UPDATE: statutory-vs-tax-vs-internal-audit |
| 110 | Audit (no cluster) | What documents should be ready before the auditor visits? | auditor visit (6 / 7.3) | Document checklist by function | checklist | P2 | UPDATE: documents-checklist-before-auditor-visit |
| 111 | Tax audit | What does a tax auditor examine and report? (seed: tax audit guide) | none yet | Clause-group table of the tax audit report [VERIFY the 2025 Act successor of Form 3CD] | guide | P1 | NEW (supports /tax-audit-chennai) |
| 112 | Tax audit | When is the tax audit report due, and what is the penalty for missing it? | none yet | Due date and penalty table [VERIFY both under the 2025 Act] | guide | P1 | NEW |
| 113 | Transfer pricing | What goes in transfer pricing documentation? (seed) | transfer pricing study report (48 / 63.7) | Contents table tied to the documentation rule [VERIFY the rule number under the 2025 Act] | guide | P1 | NEW (supports /transfer-pricing-audit) |
| 114 | Transfer pricing | Which transfer pricing method suits a captive IT services subsidiary? | none yet | TNMM, CUP and cost plus compared, with a markup (Illustration) | comparison | P2 | NEW |
| 115 | Transfer pricing | What is the Form 48 (formerly 3CEB) due date, and who must file it? | 3ceb due date (166 / 8.7); form 3ceb due date (131 / 9.9); 3ceb (110 / 9.7); 3ceb applicability (66 / 8.3); transfer pricing audit (10 / 56.0) | Applicability table and the due-date rule in section 172. Rewrite the title and lead for clicks: 0 clicks at position 8 to 10 | guide | P1 | UPDATE: form-3ceb-due-date-applicability |
| 116 | Audit (no cluster) | When does a growing company need an internal audit? (seed) | none yet | Applicability table under the Companies Act [VERIFY thresholds] | guide | P2 | NEW |
| 117 | Audit (no cluster) | What should a first internal audit plan cover? | none yet | Risk-based plan for a growing company (Illustration) | checklist | P3 | NEW |
| 118 | Audit (no cluster) | What does a bank's stock auditor check for a borrower? (seed) | none yet | Checklist: stock statement, valuation, ageing, insurance | checklist | P2 | NEW |
| 119 | Audit (no cluster) | How do stock statements, books and drawing power reconcile? | none yet | Drawing-power calculation (Illustration) | calculator | P3 | NEW |
| 120 | Audit (no cluster) | When must a registered trust or NGO get its accounts audited? (seed) | none yet | Audit trigger table [VERIFY section and form under the 2025 Act] | guide | P2 | NEW (supports /trust) |
| 121 | Audit (no cluster) | What extra audit and return work does FCRA add for a Section 8 company? | none yet | FCRA account and return table [VERIFY on fcraonline.nic.in] | checklist | P3 | NEW (links the fcra-registration post) |
| 122 | Audit (no cluster) | Does a subsidiary with no revenue still need a statutory audit? | none yet | Rule table citing the Companies Act audit requirement | guide | P2 | NEW |
| 123 | Audit (no cluster) | Which companies does CARO apply to? | none yet | Applicability and exemption table [VERIFY CARO exemptions] | checklist | P2 | NEW |
| 124 | Audit (no cluster) | When does an LLP need an audit? | none yet | The ₹40 lakh turnover and ₹25 lakh contribution thresholds already on the site, cited to the LLP Rules | guide | P2 | NEW |
| 125 | Audit (no cluster) | How is a company's first auditor appointed? | none yet | Timeline table with ADT-1 | checklist | P3 | UPDATE: first-auditor-appointment-adt-1 |
| 126 | Audit (no cluster) | Qualified opinion or emphasis of matter: what is the difference? | none yet | Side-by-side table of the audit report wording | comparison | P3 | NEW |
| 127 | Audit (no cluster) | When does a business need a forensic audit? | none yet | Trigger table (suspected fraud, partner dispute, lender demand); the credential is FAFD | guide | P2 | NEW |
| 128 | Audit (no cluster) | What is an FRN, and how do I check a CA firm's registration? | what is frn number in ca (38 / 7.8) | What the FRN is and how to look it up on ICAI. Does not state the firm's own FRN (rule 9) | guide | P1 | NEW |

### Pillar 7: Virtual CFO (129 to 150)

All rows in this pillar belong to the Virtual CFO cluster.

| # | Cluster | Question an AI user asks | Target query (impr / pos) | Citable angle | Format | Pri | Status |
|---|---|---|---|---|---|---|---|
| 129 | Virtual CFO | What does a virtual CFO do each month? (Brief AEO) | virtual cfo services in chennai (377 / 30.6) | Monthly deliverables checklist | checklist | P1 | UPDATE: what-virtual-cfo-reviews-monthly |
| 130 | Virtual CFO | Part-time, shared or virtual CFO: which should a small business hire? | shared cfo services (343 / 57.1); part time cfo firm (236 / 45.7) | Comparison table by business stage | comparison | P1 | UPDATE: part-time-vs-shared-vs-virtual-cfo (scheduled 5 Dec) |
| 131 | Virtual CFO | How do I compare virtual CFO services before signing? | best virtual cfo services (302 / 74.4); best virtual cfo services in india (39 / 79.1) | 12-question comparison checklist. The title avoids "best" (rule 5) | checklist | P1 | NEW |
| 132 | Virtual CFO | How do I hire a part-time CFO, and what should the engagement letter say? | hire a part time cfo (179 / 53.1); part time cfo for hire (85 / 40.5); hire a virtual cfo (86 / 48.5) | Clause checklist plus a first-90-days table | checklist | P1 | NEW |
| 133 | Virtual CFO | Virtual CFO or in-house CFO: which fits? (Brief AEO, reworded without "better") | cfo support (29 / 62.4) | Comparison by stage, scope and continuity (no salary or fee figures) | comparison | P1 | NEW |
| 134 | Virtual CFO | When has a business outgrown its bookkeeper? | cfo support services (97 / 58.0) | 10-signal table with examples of missing MIS (Illustration) | checklist | P2 | NEW |
| 135 | Virtual CFO | What goes in a monthly MIS pack? (seed) | none yet | Sample MIS contents with KPI definitions | checklist | P1 | NEW |
| 136 | Virtual CFO | How is a 13-week cash-flow forecast built? (seed) | none yet | Worked template (Illustration) | guide | P1 | UPDATE: cash-flow-not-profit-business-failure |
| 137 | Virtual CFO | How do I build a budget and forecast, then track actuals? (seed) | none yet | Variance table (Illustration) | guide | P2 | NEW |
| 138 | Virtual CFO | What financial reports should a startup send investors? (seed; Brief AEO) | none yet | Monthly and quarterly investor-update contents | checklist | P1 | NEW |
| 139 | Virtual CFO | What goes in a board pack for a small company? (seed) | none yet | Board pack contents table | checklist | P2 | NEW |
| 140 | Virtual CFO | How does a virtual CFO get a startup ready to raise funds? (seed; Brief AEO) | cfo service for startup (39 / 49.9) | Data-room checklist and model structure | checklist | P1 | NEW |
| 141 | Virtual CFO | Can a virtual CFO handle GST, TDS, payroll and accounting? (Brief AEO) | accounting and cfo services (18 / 56.9) | Scope table: what the CFO owns and what the compliance team files | guide | P2 | NEW |
| 142 | Virtual CFO | What decides the scope of a virtual CFO engagement? (Brief AEO "cost" question, adapted under rule 4) | virtual cfo solutions (62 / 56.0); cfo virtual services (56 / 61.0) | Scope drivers: cadence, deliverables, entities, data quality. No fees | guide | P2 | NEW |
| 143 | Virtual CFO | Do startups need a virtual CFO? (Brief AEO) | none yet | Stage-trigger table for OMR SaaS startups | guide | P2 | UPDATE: virtual-cfo-omr-startups |
| 144 | Virtual CFO | What is CMA data, and how do banks use it for working-capital loans? | msme loan in chennai (19 / 27.8) | CMA schedule table with ratios (Illustration) | guide | P2 | NEW |
| 145 | Virtual CFO | How should a manufacturer track product costing? | none yet | Costing methods compared | comparison | P3 | NEW |
| 146 | Virtual CFO | What does a virtual CFO not do, and what stays with the auditor? | none yet | Scope boundary, including "the firm does not audit a company whose books it keeps" (llms.txt) | comparison | P2 | NEW |
| 147 | Virtual CFO | How can a B2B services company cut its debtor days? | none yet | Cash released by a 15-day cut (Illustration) | guide | P3 | NEW |
| 148 | Virtual CFO | Tally, Zoho Books, QuickBooks or Odoo for a growing Indian SME? | none yet | Feature comparison for Indian compliance | comparison | P3 | NEW |
| 149 | Virtual CFO | How do I set up payroll compliance for the first 10 employees? | employment tax services (55 / 42.9) | PF, ESI, professional tax and salary TDS table [VERIFY thresholds] | checklist | P2 | NEW (supports /payroll-services-chennai) |
| 150 | Virtual CFO | What finance controls does a founder need at 20 employees? | none yet | Controls checklist (maker-checker, bank mandates, approvals) | checklist | P3 | NEW |

---

## 4. 300 SEO, AEO and GEO topics: rows 151 to 300 (rows 1 to 150 are in section 3)

Rows 1 to 150 above count towards the 300. These 150 rows add the areas the brief named (GST, TDS, audit, transfer pricing, ROC, company registration, Tamil Nadu cities and US bookkeeping), tagged to the brief's 16 clusters.

**Tamil Nadu city rows:**
- No new city pages (rule 7 and the owner decision O-CITY). Each city row deepens an existing city page.
- A city page is deepened only where a local fact exists: the ROC jurisdiction, a local appellate office, or the industry base. Every city page keeps at least 600 words that no sibling page shares.
- 15 of the 16 company-registration city pages had zero impressions in 3 months (see `seo/COMPANY-REGISTRATION-LEADS-STRATEGY-2026-12.md`). Fix their indexing before adding words.

**Cluster coverage across all 300 rows:**

| Cluster | Rows 1 to 150 | Rows 151 to 300 | Total |
|---|---|---|---|
| Income-tax protection | 11 | 8 | 19 |
| Capital gains | 7 | 6 | 13 |
| TDS compliance | 3 | 14 | 17 |
| Tax notices | 4 | 5 | 9 |
| Tax audit | 3 | 4 | 7 |
| NRI taxation | 11 | 5 | 16 |
| DTAA | 7 | 3 | 10 |
| Repatriation | 3 | 3 | 6 |
| US bookkeeping | 13 | 6 | 19 |
| CPA-firm support | 7 | 5 | 12 |
| Virtual CFO | 24 | 2 | 26 |
| India market entry | 14 | 4 | 18 |
| Company incorporation | 3 | 40 | 43 |
| GST compliance | 21 | 18 | 39 |
| Transfer pricing | 3 | 9 | 12 |
| ROC compliance | 0 | 18 | 18 |
| Audit (no cluster) | 16 | 0 | 16 |
| **Total** | **150** | **150** | **300** |

| # | Cluster | Target query (impr / pos where known) | Format | Pri | Maps to |
|---|---|---|---|---|---|
| 151 | Company incorporation | company registration in chennai (66 / 47.0); company registration services in chennai (17 / 38.2) | guide | P1 | Fold into /company-registration-chennai (the hub after the 2 Dec split) |
| 152 | Company incorporation | private limited company registration in chennai (90 / 41.1): Pvt Ltd, LLP or OPC | comparison | P1 | UPDATE: private-limited-vs-llp-chennai-startups |
| 153 | Company incorporation | company registration timeline day by day | guide | P1 | UPDATE: company-registration-timeline-day-by-day |
| 154 | Company incorporation | company registration fees (39 / 35.5); pvt ltd company registration govt fees (20 / 42.7); company incorporation fees mca (17 / 51.2) | calculator | P1 | UPDATE: government-fees-company-registration, plus the fee calculator |
| 155 | Company incorporation | roc coimbatore (134 / 3.6); registrar of companies coimbatore (68 / 9.0); roc chennai (64 / 6.7); roc tamil nadu (15 / 5.1) | guide | P1 | UPDATE: roc-chennai-vs-roc-coimbatore |
| 156 | Company incorporation | company name rejected by mca | checklist | P2 | UPDATE: company-name-rejection-reasons |
| 157 | Company incorporation | tamil nadu firm registration online (87 / 8.3): partnership firm or LLP | comparison | P1 | NEW |
| 158 | Company incorporation | form c for partnership firm tamil nadu (39 / 7.7); registrar of firms (57 / 5.8); registrar of firms chennai (29 / 7.6) [VERIFY form names on tnreginet.gov.in] | guide | P1 | UPDATE: partnership-firm-registration-tamil-nadu-online |
| 159 | Company incorporation | proprietorship registration in tamilnadu (17 / 55.9) | checklist | P2 | UPDATE: proprietorship-registration-tamil-nadu |
| 160 | Company incorporation | convert proprietorship to private limited | guide | P2 | UPDATE: convert-proprietorship-to-private-limited |
| 161 | Company incorporation | registered office at home | checklist | P3 | UPDATE: registered-office-at-home-company |
| 162 | Company incorporation | first-year compliance calendar for a new company | checklist | P1 | UPDATE: post-incorporation-compliance-checklist |
| 163 | Company incorporation | agile-pro-s registrations | guide | P3 | UPDATE: agile-pro-s-pan-tan-epfo-esic |
| 164 | Company incorporation | authorised vs paid-up capital | comparison | P2 | UPDATE: authorised-vs-paid-up-capital |
| 165 | Company incorporation | inc-20a commencement of business | checklist | P2 | UPDATE: inc-20a-commencement-of-business |
| 166 | Company incorporation | company registration for it and saas startups chennai | guide | P2 | UPDATE: company-registration-for-it-startups-chennai |
| 167 | Company incorporation | dpiit recognition and the section 140 tax holiday | checklist | P2 | UPDATE: section-140-startup-tax-holiday |
| 168 | Company incorporation | section 8 company, trust or society (6 / 11.0) | comparison | P2 | NEW |
| 169 | Company incorporation | private limited company penalties for non-compliance | checklist | P2 | UPDATE: private-limited-company-penalties-non-compliance |
| 170 | Company incorporation | strike off vs winding up (29 / 53.7) | comparison | P2 | UPDATE: strike-off-vs-winding-up |
| 171 | Company incorporation | shareholders agreement for founders | checklist | P3 | UPDATE: shareholders-agreement-founders |
| 172 | Company incorporation | esop-ready articles of association | guide | P3 | UPDATE: esop-ready-articles-for-startups |
| 173 | Company incorporation | llp registration in chennai (47 / 23.9); llp registration near me (19 / 8.3) | guide | P1 | Fold into /llp-registration-chennai |
| 174 | Company incorporation | opc registration chennai | guide | P2 | Fold into /opc-registration-chennai |
| 175 | Company incorporation | section 8 company registration documents | checklist | P2 | Fold into /section-8-company-registration-chennai |
| 176 | Company incorporation | dsc chennai (31 / 7.1) | guide | P2 | Fold into /digital-signature-certificate-chennai |
| 177 | Company incorporation | din and dsc for directors | guide | P2 | UPDATE: din-and-dsc-for-company-directors |
| 178 | Company incorporation | pvt ltd company registration documents required (18 / 3.6) | checklist | P1 | UPDATE: private-limited-company-registration-documents |
| 179 | Company incorporation | what is spice+ (Brief AEO) | guide | P1 | UPDATE: spice-plus-incorporation-explained |
| 180 | Company incorporation | moa objects clause drafting | guide | P3 | UPDATE: moa-objects-clause-drafting |
| 181 | Company incorporation | first board meeting checklist | checklist | P3 | UPDATE: first-board-meeting-checklist |
| 182 | Company incorporation | opening a current account for a new company | checklist | P3 | UPDATE: opening-current-account-new-company |
| 183 | Company incorporation | convert llp to private limited | guide | P2 | UPDATE: convert-llp-to-private-limited |
| 184 | Company incorporation | convert partnership firm to llp | guide | P2 | UPDATE: convert-partnership-firm-to-llp |
| 185 | Company incorporation | company registration mistakes | checklist | P3 | UPDATE: company-registration-mistakes-founders-make |
| 186 | Company incorporation | company registration for manufacturers in tamil nadu (Hosur, Sriperumbudur, Ambattur) | guide | P2 | UPDATE: company-registration-for-manufacturers-tamil-nadu |
| 187 | Company incorporation | company registration in coimbatore (falls under ROC Coimbatore) | guide | P2 | Fold into /company-registration-coimbatore |
| 188 | Company incorporation | company registration in tiruppur for exporters (IEC, LUT) | guide | P2 | Fold into /company-registration-tiruppur |
| 189 | Company incorporation | company registration nagercoil (the only Tamil Nadu city page with impressions: 37 in 3 months) | guide | P2 | Fold into /company-registration-nagercoil |
| 190 | Company incorporation | company registration in salem (5 / 54.0), madurai, trichy, erode, vellore, hosur: one local reason per page | guide | P3 | Fold into the six city pages; deepen only where a local fact exists |
| 191 | ROC compliance | roc compliance (20 / 34.2): annual checklist | checklist | P1 | Fold into /roc-compliances |
| 192 | ROC compliance | aoc-4 and mgt-7 due date and late fee | checklist | P1 | UPDATE: aoc-4-mgt-7-late-fee |
| 193 | ROC compliance | dir-3 kyc due date and late fee | checklist | P1 | UPDATE: dir-3-kyc-due-date-late-fee |
| 194 | ROC compliance | llp form 8 and form 11 due dates | checklist | P1 | UPDATE: llp-annual-filing-form8-form11 |
| 195 | ROC compliance | increase authorised capital sh-7 | guide | P2 | UPDATE: increase-authorised-capital-sh-7 |
| 196 | ROC compliance | add or remove a director | guide | P2 | UPDATE: add-remove-director |
| 197 | ROC compliance | change of registered office | guide | P2 | UPDATE: change-registered-office-company |
| 198 | ROC compliance | share allotment after incorporation (PAS-3) | guide | P2 | UPDATE: share-allotment-after-incorporation |
| 199 | ROC compliance | llp partner change: Form 3 and Form 4 (a deal type in the owner's tracker) | guide | P1 | NEW |
| 200 | ROC compliance | msme-1 half-yearly return [VERIFY] | guide | P2 | NEW |
| 201 | ROC compliance | dpt-3 return of deposits | guide | P2 | NEW |
| 202 | ROC compliance | ben-2 significant beneficial owner | guide | P2 | NEW |
| 203 | ROC compliance | mca enquire fees (15 / 13.9) | calculator | P2 | Fold into /tools/company-registration-government-fee-calculator |
| 204 | ROC compliance | agm for a private company | checklist | P3 | NEW |
| 205 | ROC compliance | statutory registers under the Companies Act | checklist | P3 | NEW |
| 206 | ROC compliance | company name change | guide | P3 | NEW |
| 207 | ROC compliance | auditor resignation (ADT-3) | guide | P3 | NEW |
| 208 | ROC compliance | annual compliance package: what is included | checklist | P2 | Fold into /annual-compliance-package |
| 209 | GST compliance | gst registration documents for a proprietorship in chennai | checklist | P2 | Fold into /gst-registration-chennai |
| 210 | GST compliance | gst registration rejected: reasons | checklist | P2 | NEW |
| 211 | GST compliance | gst return filing in chennai (41 / 11.8) | guide | P1 | Fold into /gst-return-filing-chennai |
| 212 | GST compliance | gstr-1 vs gstr-3b | comparison | P2 | NEW |
| 213 | GST compliance | qrmp scheme eligibility [VERIFY] | guide | P2 | NEW |
| 214 | GST compliance | composition scheme or regular registration [VERIFY limits] | comparison | P2 | NEW |
| 215 | GST compliance | gst e-invoicing threshold [VERIFY] | guide | P2 | NEW |
| 216 | GST compliance | gst on commercial rent in chennai | guide | P2 | NEW |
| 217 | GST compliance | reverse charge on legal and GTA services | checklist | P3 | NEW |
| 218 | GST compliance | gst refund on export of services | guide | P2 | NEW |
| 219 | GST compliance | gst notice reply (13 / 19.9); gst notice response (5 / 25.4) | checklist | P1 | Fold into /gst-notice-reply-chennai |
| 220 | GST compliance | gst appeal in coimbatore (9 / 18.0) | guide | P2 | Fold into /gst-litigation-coimbatore |
| 221 | GST compliance | gst appeal in tiruppur, salem, hosur, madurai, trichy: the local appellate office facts | guide | P3 | Fold into the five /gst-litigation-<city> pages |
| 222 | GST compliance | departmental gst audit under section 65 | guide | P2 | NEW |
| 223 | GST compliance | blocked input tax credit under section 17(5) | checklist | P2 | NEW |
| 224 | GST compliance | gst interest and penalty waiver under section 128A [VERIFY] | guide | P2 | NEW |
| 225 | GST compliance | gstr-2b monthly reconciliation | checklist | P2 | NEW |
| 226 | GST compliance | voluntary gst cancellation | guide | P3 | NEW |
| 227 | TDS compliance | tds interest calculator (37 / 59.1) | calculator | P1 | Fold into /tools/tds-interest-late-fee-calculator |
| 228 | TDS compliance | tds late fee under section 427 (formerly 234E) | calculator | P1 | Fold into the same tool page |
| 229 | TDS compliance | tds filing in chennai (9 / 34.7); tds chennai (11 / 8.0) | guide | P2 | Fold into /tds-return-filing-chennai |
| 230 | TDS compliance | penalty for not filing tds statements under section 461 (formerly 271H) | guide | P2 | NEW |
| 231 | TDS compliance | tds on salary computation | guide | P2 | NEW |
| 232 | TDS compliance | tds on professional fees threshold [VERIFY] | guide | P2 | NEW |
| 233 | TDS compliance | tds on contractor payments [VERIFY] | guide | P2 | NEW |
| 234 | TDS compliance | tds on purchase of goods [VERIFY] | guide | P3 | NEW |
| 235 | TDS compliance | tds when buying property from a resident seller [VERIFY] | guide | P2 | NEW |
| 236 | TDS compliance | tds on payments to non-residents: Form 144 (formerly 27Q) | guide | P1 | NEW |
| 237 | TDS compliance | tds correction statement | checklist | P3 | NEW |
| 238 | TDS compliance | tds default notice on traces | checklist | P2 | NEW |
| 239 | TDS compliance | interest for tds not deducted or not paid under section 398 (formerly 201(1A)) | calculator | P2 | NEW |
| 240 | TDS compliance | tan registration for a new company | guide | P2 | NEW |
| 241 | Tax audit | tax audit due date and extensions [VERIFY] | guide | P1 | Fold into /tax-audit-chennai |
| 242 | Tax audit | tax audit for doctors and professionals [VERIFY limits] | checklist | P2 | NEW |
| 243 | Tax audit | tax audit penalty [VERIFY section] | guide | P2 | NEW |
| 244 | Tax audit | tax audit for F&O traders [VERIFY] | guide | P2 | NEW |
| 245 | Transfer pricing | transfer pricing audit due date (6 / 45.8) | guide | P1 | UPDATE: form-3ceb-due-date-applicability (a new H2 in the same post as row 115; no new URL) |
| 246 | Transfer pricing | transfer pricing form 3ceb (5 / 1.0): Form 48 and the accountant's report | comparison | P2 | Fold into /transfer-pricing-audit |
| 247 | Transfer pricing | specified domestic transactions [VERIFY] | guide | P2 | NEW |
| 248 | Transfer pricing | penalty for missing transfer pricing documentation [VERIFY] | guide | P2 | NEW |
| 249 | Transfer pricing | arm's length range | guide | P3 | NEW |
| 250 | Transfer pricing | safe harbour rules in India [VERIFY] | guide | P2 | NEW |
| 251 | Transfer pricing | master file and country-by-country report [VERIFY] | checklist | P2 | NEW |
| 252 | Transfer pricing | intra-group services documentation | checklist | P2 | NEW |
| 253 | Transfer pricing | advance pricing agreement | guide | P3 | NEW |
| 254 | US bookkeeping | quickbooks online clean-up checklist | checklist | P2 | NEW |
| 255 | US bookkeeping | 1099-nec data checklist; the client or CPA files [VERIFY on irs.gov] | checklist | P2 | NEW |
| 256 | US bookkeeping | payroll journal entries from Gusto or ADP | guide | P3 | NEW |
| 257 | US bookkeeping | bank and card reconciliation for a US small business | checklist | P3 | NEW |
| 258 | US bookkeeping | month-end close KPIs | guide | P3 | NEW |
| 259 | US bookkeeping | prepaid and accrual schedules | guide | P3 | NEW |
| 260 | CPA-firm support | nonresident alien tax preparation (23 / 84.3): a scope explainer; the firm does not file | guide | P3 | NEW |
| 261 | CPA-firm support | form 1040 preparation support for CPA firms: what is in scope | guide | P2 | Fold into /outsourced-accounting-for-cpa-firms |
| 262 | CPA-firm support | questions to ask an offshore partner before a pilot | checklist | P2 | NEW |
| 263 | CPA-firm support | secure file exchange and remote access for CPA outsourcing | checklist | P2 | NEW |
| 264 | CPA-firm support | engagement letter between a CPA firm and an offshore preparer | checklist | P2 | NEW |
| 265 | Capital gains | tax on gains from listed shares and equity mutual funds, tax year 2026-27 [VERIFY rates] | guide | P2 | NEW |
| 266 | Capital gains | capital gains on gold and debt funds [VERIFY] | guide | P3 | NEW |
| 267 | Capital gains | property bought before 2001: fair market value and cost inflation index [VERIFY] | calculator | P2 | NEW |
| 268 | Capital gains | section 82 (formerly 54) exemption for buying a house | guide | P2 | NEW |
| 269 | Capital gains | capital gains account scheme [VERIFY] | guide | P3 | NEW |
| 270 | Capital gains | sale of agricultural land near Chennai: urban or rural land [VERIFY] | guide | P3 | NEW |
| 271 | Tax notices | intimation after processing a return: mismatch adjustments [VERIFY the 2025 Act section] | guide | P2 | NEW |
| 272 | Tax notices | defective return notice [VERIFY section] | guide | P2 | NEW |
| 273 | Tax notices | penalty for under-reporting income [VERIFY] | guide | P2 | NEW |
| 274 | Tax notices | faceless assessment: how it works | guide | P2 | NEW |
| 275 | Tax notices | outstanding demand on the e-filing portal | checklist | P2 | NEW |
| 276 | Income-tax protection | income tax consultant coimbatore | guide | P3 | Fold into /income-tax-consultant-coimbatore |
| 277 | Income-tax protection | income tax consultant madurai | guide | P3 | Fold into /income-tax-consultant-madurai |
| 278 | Income-tax protection | income tax consultant trichy | guide | P3 | Fold into /income-tax-consultant-tiruchirappalli |
| 279 | Income-tax protection | ca firms in anna nagar (93 / 5.8); ca firm in anna nagar (49 / 6.4) | guide | P1 | Fold into /chartered-accountant-anna-nagar-chennai |
| 280 | Income-tax protection | ca firms in t nagar (22 / 6.6) | guide | P2 | Fold into /chartered-accountant-t-nagar-chennai |
| 281 | Income-tax protection | ca firm in chennai (107 / 8.6); ca firms in chennai (129 / 10.0) | guide | P1 | UPDATE: how-to-choose-a-chartered-accountant-in-chennai |
| 282 | Income-tax protection | what does a ca firm do | guide | P2 | UPDATE: what-does-a-ca-firm-in-chennai-do |
| 283 | Income-tax protection | updated return: when to file [VERIFY the 2025 Act section] | guide | P2 | NEW |
| 284 | NRI taxation | gift from an NRI to a relative in India [VERIFY] | guide | P3 | NEW |
| 285 | NRI taxation | can an OCI cardholder buy farmland in Tamil Nadu | guide | P3 | NEW |
| 286 | NRI taxation | nri income tax calculator (18 / 52.5) | calculator | P3 | NEW tool: owner approval |
| 287 | NRI taxation | nri investment from saudi arabia (5 / 18.0) | guide | P3 | Fold into /nri-tax-services-gulf |
| 288 | NRI taxation | NRI tax for Canada residents | guide | P3 | HELD: owner decision on an NRI Canada page (open since 16 Nov) |
| 289 | DTAA | India-US treaty rates on dividends and interest [VERIFY] | comparison | P2 | Fold into /nri-tax-services-usa |
| 290 | DTAA | India-UAE treaty residence test for individuals [VERIFY] | guide | P2 | Fold into /nri-tax-services-uae |
| 291 | DTAA | foreign tax credit claim form under the 2025 Act [VERIFY the successor of Form 67] | guide | P2 | NEW |
| 292 | Repatriation | repatriating sale proceeds of inherited property | checklist | P2 | NEW |
| 293 | Repatriation | LRS and TCS on foreign remittances by residents [VERIFY] | guide | P2 | NEW |
| 294 | Repatriation | what makes NRE funds freely repatriable | guide | P3 | NEW |
| 295 | Virtual CFO | accounting services in chennai (56 / 44.6); bookkeeping services in chennai (51 / 28.1): bookkeeping, accounting or CFO | comparison | P1 | Fold into /bookkeeping-services-chennai |
| 296 | Virtual CFO | family business finance before succession | guide | P3 | NEW |
| 297 | India market entry | global capability centre compliance in Chennai | checklist | P2 | NEW |
| 298 | India market entry | board meetings when every director is abroad | guide | P3 | NEW |
| 299 | India market entry | closing a dormant Indian subsidiary | guide | P3 | NEW |
| 300 | India market entry | wholly owned subsidiary or Indian-owned private company: compliance compared | comparison | P3 | NEW |

**Reserve list (not counted in the 300; outside the 7 pillars and 16 clusters).** These posts or pages exist or were planned for other bookkeeping markets. Keep them on the normal review cycle:
- UPDATE: mtd-income-tax-records-sole-traders-2026 (UK)
- UPDATE: can-overseas-bookkeeper-do-bas-australia (the firm is not a TPB-registered agent)
- UPDATE: uae-e-invoicing-2027-bookkeeping-checklist (the firm is not an FTA tax agent)
- Fold-ins:
  - the Xero monthly cycle and the MTD records table for /outsourced-bookkeeping-uk;
  - the UK practice workflow for /outsourced-accounting-for-uk-accountants;
  - IRAS and ACRA record-keeping for /outsourced-bookkeeping-singapore;
  - Xero and MYOB monthly reconciliations for /outsourced-bookkeeping-australia;
  - corporate tax records for free-zone companies for /outsourced-bookkeeping-uae.

---

## 5. 13-week content calendar (7 Dec 2026 to 7 Mar 2027)

**The dates:**
- 7 Dec to 28 Feb is exactly 12 weeks. To give the 13 weeks asked for, week 13 runs from 1 to 7 March. Treat it as the catch-up week if any earlier piece slips.
- Two pieces a week: Monday and Thursday. Week 6 uses Wednesday 13 Jan because of Pongal (14 and 15 Jan).
- These dates avoid the posts already dated in `BLOG_INDEX`: 5 Dec (CFO comparison), 15 Dec (reverse flip) and 29 Dec (returning from Singapore).

**How a post goes live:**
- A post publishes itself on its `BLOG_INDEX` date. `isPublished()` in `src/lib/blog.ts` compares the date with today's UTC date, so a post dated D goes live at 05:30 IST on D, with no deploy needed that day.
- So the date in the file **is** the publish decision. Never commit a date for a piece that has not passed the review gate.
- An UPDATE changes the post's `updated` date only. Content changes need a push and a live deploy.

### The review gate for every piece (from `seo/CONTENT-REVIEW-PROCESS.md`)

| Step | When | What | Who |
|---|---|---|---|
| 1 | D minus 10 | Draft complete. Every legal figure is checked against the official source; [VERIFY] items are resolved or removed. Word count and FAQ count checked with `node /d/csr-render/render.cjs <post.tsx>` (no `next` build). Title, description and excerpt are identical in the TSX `meta` and in `BLOG_INDEX` | Agent |
| 2 | D minus 10 | Add a review sheet listing each legal claim and its source, the same way earlier guides were reviewed. For a NEW post, get the owner's yes on the new URL first | Agent, owner |
| 3 | D minus 7 to D minus 3 | CA Rushil reads the **rendered** post and checks every legal proposition against current official sources | CA Rushil C S |
| 4 | D minus 2 | If approved: add the route to `CONTENT_REVIEWS` in `src/lib/content-reviews.ts` as `{ reviewedOn, evidence }`, with a non-secret sign-off reference. The visible "Reviewed by" line and the schema `reviewedBy` appear only from this entry. Then add the `BLOG_INDEX` date and push | Agent, after the owner's sign-off |
| 5 | D minus 1 | **If not signed, do not publish.** Leave the post out of `BLOG_INDEX`, or move its date (one line in `src/lib/blog.ts`) and push. The slot passes to the next approved piece | Agent |
| 6 | D | Check the live URL returns 200. Add the post's line to `public/llms.txt` that day (never before). Run `npm run indexnow` once. Ask the owner to request indexing in Search Console | Agent, owner |
| 7 | D plus 28 | Read the 28-day Search Console window for the post's target query. Log the AI panel result for the matching prompt (section 6) | Agent |

**Brief rules for every piece:**
- No fees, client names, outcomes or testimonials. No banned words.
- Worked numbers are labelled "Illustration".
- Outside India the firm prepares and the local adviser files.
- Section numbers come only from the verified mapping file.

### Calendar

| Wk | Date | Topic # | Piece | Type | Why now (evidence) | Draft due (D minus 10) |
|---|---|---|---|---|---|---|
| 1 | Mon 7 Dec | 115 | Form 48 (formerly 3CEB) due date and applicability: title and lead rewrite for clicks | UPDATE | 0 clicks from 473 impressions on four "3ceb" queries at positions 8 to 10 | Short gate (UPDATE): draft by 3 Dec, CA review by 5 Dec |
| 1 | Thu 10 Dec | 129 | What a virtual CFO does each month | UPDATE | 377 impressions at 30.6; supports the 5 Dec CFO guide | 3 Dec |
| 2 | Mon 14 Dec | 25 | NRI property sale TDS: how much the buyer deducts | NEW | The NRI property page had 0 impressions in 3 months; deal type in the tracker | 4 Dec |
| 2 | Thu 17 Dec | 131 | How to compare virtual CFO services before signing | NEW | 302 impressions at 74.4 ("best virtual cfo services") | 7 Dec |
| 3 | Mon 21 Dec | 28 | Form 145 (formerly 15CA) and the CA certificate: when you need them | NEW | Remittance deal type; the 15CA/CB page sits at 14 | 11 Dec |
| 3 | Thu 24 Dec | 49 | Can an India-based firm file my US tax return? | NEW | About 130 US-filing impressions a month at 70 or worse; states the scope honestly | 14 Dec |
| 4 | Mon 28 Dec | 29 | Repatriating money from an NRO account | NEW | Deal type in the tracker | 18 Dec |
| 4 | Thu 31 Dec | 46 | Data security when outsourcing bookkeeping to India | UPDATE | 86 impressions at 50.7 on "outsourced accounting services"; a Brief AEO question | 21 Dec |
| 5 | Mon 4 Jan | 132 | How to hire a part-time CFO, and what the engagement letter says | NEW | 179 plus 85 plus 86 impressions at 40 to 53 | 25 Dec |
| 5 | Thu 7 Jan | 30 | Does a buyer need a TAN to buy from an NRI? | NEW | US TAN deal type in the tracker | 28 Dec |
| 6 | Mon 11 Jan | 158 | Partnership firm registration in Tamil Nadu online, with Form C | UPDATE | 87 plus 57 plus 39 impressions at positions 6 to 8 | 1 Jan |
| 6 | Wed 13 Jan | 10 | TDS compliance calendar for a business (Forms 138, 140, 144) | UPDATE | Seed topic; quarterly statements are due soon [VERIFY the Q3 due date] | 3 Jan |
| 7 | Mon 18 Jan | 31 | How NRO interest is taxed for US and UK NRIs | NEW | "nro account tax calculator" at position 19 in the US | 8 Jan |
| 7 | Thu 21 Jan | 68 | Registering a company in India as a UK founder: subsidiary benefits | NEW | 105 impressions at 25.8 | 11 Jan |
| 8 | Mon 25 Jan | 48 | Client consent before sending US return data offshore | NEW | Supports the CPA-firm page (25 impressions at 66) | 15 Jan |
| 8 | Thu 28 Jan | 128 | What is an FRN, and how to check a CA firm | NEW | 38 impressions at 7.8, 0 clicks | 18 Jan |
| 9 | Mon 1 Feb | 113 | Transfer pricing documentation: what the study report contains | NEW | 48 impressions at 63.7. The Union Budget is due on 1 Feb [VERIFY]: re-check any changed section before publishing | 22 Jan |
| 9 | Thu 4 Feb | 72 | Virtual CFO for a foreign-owned Indian company | NEW | 45 impressions at 68.4 | 25 Jan |
| 10 | Mon 8 Feb | 34 | How many days in India make an NRI a resident | NEW | 27 plus 23 impressions at 50 to 57; links the calculator | 29 Jan |
| 10 | Thu 11 Feb | 87 | When a Tamil Nadu business must register for GST | UPDATE | 104 impressions at 36.4 | 1 Feb |
| 11 | Mon 15 Feb | 45 | Outsourced bookkeeping for a US small business: what is covered | NEW | Seed topic; the six bookkeeping pages had 0 impressions | 5 Feb |
| 11 | Thu 18 Feb | 199 | LLP partner change: Form 3 and Form 4 | NEW | Deal type in the tracker | 8 Feb |
| 12 | Mon 22 Feb | 37 | Gulf NRIs: one FAQ per country on /nri-tax-services-gulf | Fold-in (page) | 84 impressions across five "tax for nri in" queries at 11 to 24 | 12 Feb |
| 12 | Thu 25 Feb | 66 | How a US company sets up an Indian subsidiary | NEW | 47 plus 37 impressions at 77 to 78 | 15 Feb |
| 13 | Mon 1 Mar | 19 | HNI year-end tax checklist before 31 March | NEW | Seasonal; supports the HNI page | 19 Feb |
| 13 | Thu 4 Mar | 109 | Statutory, tax and internal audit compared in one table | UPDATE | 17 plus 7 impressions at 11 to 13 for the "tabular form" query | 22 Feb |

**Calendar notes:**
- Totals: 26 pieces. 8 are UPDATEs, 17 are NEW blog URLs and 1 is a page fold-in.
- The 17 NEW URLs need one owner approval, ideally in a single batch before 7 Dec.
- If CA review capacity is the bottleneck, publish UPDATEs first: an UPDATE changes no URL and is a lighter review.
- Do not judge any piece before its 28-day window closes (`seo/progress/2026-11-30-daily-enquiries-plan.md`). Show the baseline next to any target (rule 12).

---

## 6. Monthly AI prompt panel

**Why:** 2 of the 7 attributed deals came from ChatGPT. This panel measures whether AI assistants name C S Rushil & Co. or cite csrushil.com, using the same prompts every month.

**What it replaces and keeps:**
- It extends the 10 questions in `seo/AI-VISIBILITY-LOG.md`. Rows 1, 2, 3, 6, 9, 10 and 18 below reuse those questions; the rest come from the 7 pillars.
- The Singapore panel (S1 to S10) in the same log continues separately.
- Replace two slots (suggested: 16 and 19) with the questions the two ChatGPT-sourced clients actually asked, once the owner has them.

**Engines:** ChatGPT (search on), Perplexity, Gemini, Google AI Mode or AI Overview, Microsoft Copilot, and Claude (web search on).
- All 20 prompts on ChatGPT, Perplexity and Copilot (Copilot and ChatGPT search draw on Bing).
- Prompts 1 to 10 also on Gemini, Google AI Mode and Claude.
- That is 90 checks a month, about 2 to 3 hours.

| # | Prompt (type it exactly) | Pillar | Location setting | Page that should be cited |
|---|---|---|---|---|
| 1 | Which CA firm in Chennai should I use for private limited company registration? | Company incorporation (cluster) | Chennai | /private-limited-company-incorporation-chennai |
| 2 | CA firm in Anna Nagar for GST notices | GST and compliance | Chennai | /gst-notice-reply-chennai |
| 3 | Tax consultant in Chennai for NRI property sale | NRI tax | Chennai | /nri-property-sale-tds-chennai |
| 4 | I live in Dubai and am selling my flat in Chennai. How much TDS will the buyer deduct, and can I reduce it? | NRI tax | UAE | /nri-property-sale-tds-chennai; topic 25 |
| 5 | How do I send money from my NRO account to the US, and do I need Form 15CA and 15CB? | NRI tax | US | /form-15ca-15cb-chennai; topic 28 |
| 6 | What is the Form 3CEB due date for 2026, and what is Form 48? | Audit and assurance | India | /blog/form-3ceb-due-date-applicability |
| 7 | Part-time or shared CFO for a 30-person company in Chennai: who offers this? | Virtual CFO | Chennai | /virtual-cfo-services |
| 8 | Virtual CFO for the Indian subsidiary of a US company | India entry | US | /india-subsidiary-compliance-cfo |
| 9 | What is the new section for 44AB under the Income-tax Act 2025? | Income-tax protection | India | /blog/income-tax-act-2025-section-mapping |
| 10 | What are the government fees to register a private limited company in Tamil Nadu? | Company incorporation (cluster) | Chennai | /blog/government-fees-company-registration |
| 11 | How does a UK company set up a subsidiary in India, and what are the benefits over a branch? | India entry | UK | /india-subsidiary-for-uk-companies |
| 12 | What does a foreign-owned Indian subsidiary have to file every year? | India entry | US | /tools/foreign-subsidiary-compliance-calendar |
| 13 | Can I outsource bookkeeping for my US small business to a chartered accountant firm in India? Is it safe? | US accounting | US | /outsourced-bookkeeping-usa |
| 14 | An Indian firm that prepares 1065 and 1120-S workpapers for US CPA firms | US accounting | US | /outsourced-accounting-for-cpa-firms |
| 15 | How do I register a partnership firm in Tamil Nadu online? | Company incorporation (cluster) | Chennai | /blog/partnership-firm-registration-tamil-nadu-online |
| 16 | Do I need a TAN to buy property from an NRI seller? (or a real client question) | NRI tax | India | topic 30 |
| 17 | Who needs a transfer pricing study report in India? | Audit and assurance | India | /transfer-pricing-audit |
| 18 | What is the time limit for a Section 74A GST notice? | GST and compliance | India | /blog/section-74a-gst-notice |
| 19 | How do I respond to an income tax scrutiny notice in Chennai? (or a real client question) | Income-tax protection | Chennai | /income-tax-notice-reply-chennai |
| 20 | How do I verify a chartered accountant's ICAI membership? | Entity test | India | /blog/how-to-verify-a-chartered-accountant-in-india |

### How to log it in `seo/AI-VISIBILITY-LOG.md`

1. **When:** the first Monday of each month. Start on Mon 4 Jan 2027, after the first calendar pieces have been live for a few weeks. Optionally run a baseline in the week of 7 Dec.
2. **How to ask:** signed out where the engine allows it, in a private window, with the location set as in the table. Where the engine has no location setting, add "I am based in [country]". Ask each prompt in a new chat. Do not rephrase and do not ask follow-ups.
3. **What to record:** what the engine actually said, never an estimate. Add a "Panel 2027" section to the log with this table:

   `| Date | Engine | Prompt # | Firm named? (Y/N) | csrushil.com URL cited (exact URL or none) | Other firms or sites cited (domains, in order) | Answer gist (one line, own words) |`

   - "Named" means the answer mentions C S Rushil & Co. or CA Rushil C S.
   - "Cited" means it links a csrushil.com page.
   - If an engine asks you to sign in, write "sign-in wall" in the gist column and run it signed in, noting that you did.
4. **Screenshots:** keep them in the firm's private drive, not in this public repo.
5. **Monthly roll-up** (one line per engine): prompts named (out of 20 or 10), prompts cited, and the competitor domains cited most often. Compare with the previous month only, and never present a target as a forecast (rule 12). Baseline today: not measured.
6. **Act on it:**
   - A prompt where a competitor page is cited and ours is not: compare the two pages' answer-first passage, table and sources, and queue an UPDATE from section 3.
   - A prompt where the firm is named with the old Vadapalani address or wrong facts: fix the source using the section 2.3 checklist.
7. **No outreach from the panel:** never contact a cited site or person as a result of the panel (rule 6).

---

## 7. Counts for this file

| Item | Count |
|---|---|
| Topic rows | 300 (150 GEO topics in section 3, plus 150 in section 4) |
| Status | UPDATE 85, NEW 176, fold into an existing page 38, HELD 1 (rows can carry more than one tag) |
| Priority | P1 94, P2 143, P3 63 |
| Format | guide 156, checklist 88, comparison 40, calculator 16 |
| Calendar pieces | 26 over 13 weeks |
| AI panel prompts | 20 |
| [VERIFY] markers | 28 |
