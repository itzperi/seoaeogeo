# GEO audit, csrushil.com, 16 Dec 2026 (read-only; delta vs 3 Dec audit)

## 1. robots.txt and llms.txt
- robots.txt: all search and AI bots allowed (GPTBot, OAI-SearchBot, ChatGPT-User, PerplexityBot, ClaudeBot, Claude-SearchBot, anthropic-ai, Google-Extended, CCBot, Applebot-Extended). Sitemap declared. No issue.
- llms.txt (39 KB, ~173 links): NAP matches homepage and /contact exactly (Old Door No. AP-890, New No. 18, J-Block, 1st Street, 13th Main Rd, Anna Nagar, Chennai 600040; +91 72001 49711; Mon-Sat 9:30-6:30 IST; English and Tamil; one office; founded 2024). All 9 service pages listed. NOT listed: /blog/income-tax-act-2025-section-mapping.
- Fee/penalty rupee amounts (conflict with the new brief):
  - llms.txt l.102: ROC late fees "Rs 100 a day per form"
  - llms.txt l.208: TDS "Rs 200 a day late filing fee"
  - llms-full.txt l.44: "Tamil Nadu stamp duty Rs 200 on the MoA plus Rs 500 per Rs 10 lakh of authorised capital"; l.95 "Late fee Rs 100 per day per form"
  - llms.txt l.20, 190, 191, 205, 207 describe government-fee, stamp-duty and fee-calculator pages (no amounts, but they point to pages that must change).
- No professional-fee prices. Stale/contradictory: none found.

## 2. Page citability (answer under H1 / question H2s / tables / dated / CA reviewer / official links)
- / : 68-word answer (too long, trim to 40-60); 11 of 12 H2 question-style; 1 table; "updated 3 Dec 2026"; no reviewer line; 6 gov links.
- /gst-notice-reply-chennai: 50 words, good; 26/28 H2 questions; 6 tables; updated 14 Nov; no reviewer; 22 gov links; contains Rs 10,000 penalty figure (penalty, check vs brief).
- /company-registration-chennai: 65 words (trim); 19/23; 2 tables; updated 2 Dec; no reviewer; 8 gov links; only thresholds (Rs 15 lakh capital).
- /nri-tax-services: first paragraph 30 words and is a list of topics, not an answer; 33/35 H2; 4 tables; updated 14 Nov; no reviewer; only 2 gov links (weak).
- /form-15ca-15cb-chennai: 21 words, not an answer; 16/19; 2 tables; updated 4 Nov (a second stamp says 2026-10-24: inconsistent); no reviewer; 6 gov links.
- /virtual-cfo-services: 53 words, definition-style (good); 24/27; 2 tables; updated 3 Dec; no reviewer; 0 gov links (fine, but no named source for benchmarks).
- /outsourced-bookkeeping-services: 38 words, near; 18/20; 2 tables; updated 14 Nov; no reviewer; 0 external citations (IRS, HMRC, IRAS, ATO not linked despite "who files what").
- /india-subsidiary-compliance-cfo: 39 words, near; 19/21; 1 table; updated 23 Nov; no reviewer; 4 gov links.
- /transfer-pricing-audit: 29 words, topic list; 28/30; 12 tables (best asset); updated 19 Nov; no reviewer; 4 gov links; many Rs penalty/fee amounts (Rs 50,000, Rs 1,00,000, Rs 5,00,000, Rs 5,000 a day): conflict with brief.
- /blog/income-tax-act-2025-section-mapping: first text is a byline, answer block missing/short (15 words); 10/11; 6 tables; "Updated 13 Nov 2026"; byline "By CA Rushil C S" (only page with named author); 4 gov links.
Across the 10: none has a visible "reviewed by" line; 0 of 10 have 40-60 word answer in all cases (3 close: gst, vcfo, +/- bookkeeping/subs).

## 3. Entity signals
- JSON-LD on / and /contact: ProfessionalService+AccountingService (name "C S Rushil & Co.", telephone +91-72001-49711, full PostalAddress, geo, hours, foundingDate 2024), Person with hasCredential (CA ICAI, FAFD), FAQPage, SpeakableSpecification. Rich and consistent.
- Open from 3 Dec: founder Person sameAs still points at the COMPANY LinkedIn (in.linkedin.com/company/csrushil-co); no ICAI membership no./FRN `identifier`. Firm sameAs = company LinkedIn, Instagram, Google Maps cid only (no ICAI CA Connect, Bing Places, Justdial etc.). Homepage HTML contains a personal LinkedIn slug (linkedin.com/in/rushil-cs) that is not in the schema (owner to confirm it is correct, then use it).
- Visible NAP identical on homepage, contact page, JSON-LD, llms.txt. Hindi not claimed.

## 4. 20-prompt monthly test (ChatGPT, Perplexity, Gemini, Copilot, Google AI Overviews / AI Mode)
Local: 1 Which CA firms in Anna Nagar, Chennai handle GST and company registration? 2 Chartered accountant near J-Block Anna Nagar for a small business. 3 CA firm in Chennai that works in Tamil and English. 4 How do I check a CA firm in Chennai is genuine before hiring?
Service: 5 Who can reply to a GST show cause notice in Chennai? 6 What documents are needed to register a private limited company in Tamil Nadu? 7 Which Chennai CA firms offer virtual CFO services for startups? 8 Who does Form 3CEB transfer pricing certification in Chennai? 9 How do I register a partnership firm in Tamil Nadu online?
NRI: 10 Do I need Form 15CA and 15CB to send money abroad from India? 11 How is an NRI in Qatar/UAE/UK taxed in India? 12 CA in Chennai who files returns for NRIs remotely. 13 How is TDS on NRI property sale computed under Section 195?
International bookkeeping: 14 Outsourced bookkeeping from India for a US small business: who files the taxes? 15 Indian bookkeeping firm for UK or Singapore companies. 16 Compliance partner for a foreign-owned Indian subsidiary or GCC.
Questions: 17 What is the old-to-new section mapping for the Income-tax Act 2025? 18 What does a virtual CFO do monthly? 19 How do I respond to a DRC-01 or DRC-01A notice? 20 Is C S Rushil & Co. a genuine chartered accountancy firm in Chennai?
A "cited" result = (a) firm named in the answer text, or (b) csrushil.com URL appears in the sources/footnotes, or (c) a passage clearly paraphrased from a csrushil page. Record per prompt per engine: named Y/N, linked Y/N, which URL, competitors/directories named, and whether NAP stated is correct. Prompt 20 should return correct name, address and founder; any wrong fact is a bug to trace to an off-site listing.

## 5. Original-data ideas (no invented data)
1. Anonymised GST notice mix: counts by notice type (DRC-01, ASMT-10, REG-03...) from the firm's own case log, with small-n caveat. Source: firm records, client consent/aggregation.
2. Chennai/Tamil Nadu incorporation trends: monthly company and LLP registrations in the Chennai ROC. Source: MCA public master data and monthly MCA bulletin.
3. Income-tax Act 2025 transition tracker: dated table of CBDT notifications and form changes. Source: incometax.gov.in, CBDT notifications.
4. NRI enquiry questions: top 10 topics from the firm's own intake form, by country. Source: own anonymised enquiry log.
5. Queries from the firm's own Search Console (what Chennai business owners ask). Source: GSC export, published as an aggregated trend note with no client data.

## Priorities
1. Remove all rupee fee/penalty/stamp-duty amounts from llms.txt, llms-full.txt, and the GST, TP, company-registration (tools) pages; regenerate llms files.
2. Rewrite first paragraph of nri, 15ca, transfer-pricing, blog mapping, home, company-registration as 40-60 word direct answers.
3. Add visible "Reviewed by CA Rushil C S, date" to key pages (see ICAI: no superlatives); harmonise 15ca dual dates.
4. Fix Person sameAs, add ICAI identifier/FRN and more firm sameAs.
5. Add the section-mapping post to llms.txt; link IRS/HMRC/IRAS/ATO on bookkeeping.
