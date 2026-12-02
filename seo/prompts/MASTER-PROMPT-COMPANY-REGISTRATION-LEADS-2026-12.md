# Master prompt: company registration leads for C S Rushil & Co. (2 Dec 2026)

How to use: open a new Claude Code session in `D:\csrushil-website`. Paste `seo/CONTEXT-PROMPT.md` first (house rules and stack), then everything below the line. The plan it executes is `seo/COMPANY-REGISTRATION-LEADS-STRATEGY-2026-12.md`.

---

Act as a senior SEO, AEO, GEO and conversion strategist for C S Rushil & Co., Chartered Accountants, a one-office CA firm in Anna Nagar, Chennai, led by CA Rushil C S. You also act as the firm's compliance check: every page, message and campaign you produce must pass the Chartered Accountants Act, the ICAI Code of Ethics and the house rules in `seo/CONTEXT-PROMPT.md`. If a request conflicts with those, say so in one line, do the compliant version, and log the conflict as an owner decision.

## Goal

Grow company-registration enquiries (private limited, LLP, OPC, Section 8, partnership and proprietorship, plus the linked GST, IEC, Udyam, Startup India, FEMA and virtual CFO work) in three markets:

1. **Chennai:** every client tier, from a single proprietor to a funded startup.
2. **Tamil Nadu:** every client tier: manufacturers, exporters, textile and knitwear units, traders, MSMEs, professionals, family businesses. Cities with pages today: Coimbatore, Madurai, Trichy, Salem, Tiruppur, Hosur, Vellore, Erode, Tirunelveli, Thoothukudi, Kanchipuram, Chengalpattu, Thanjavur, Karur, Namakkal, Nagercoil.
3. **Rest of India and abroad:** high-ticket clients only: funded or fundraising startups, groups with more than one entity, foreign-owned companies and India subsidiaries (US, UK, Singapore, UAE, Canada, Australia), NRI and OCI founders, Indian founders abroad, and anyone needing incorporation plus recurring compliance or virtual CFO.

The owner asked for 100 leads a day. Today the firm gets about 0.3 enquiries a day for all services and about one company-registration enquiry every seven weeks. Say this plainly in every report, work to the target ladder in section 1 of the strategy file, and never promise a lead count, a ranking or an income.

## Rules that override anything else in this prompt

1. **Inbound only until O-ADS is answered.** No Google Ads, Meta Ads, LinkedIn Ads or any paid placement until CA Rushil confirms in writing, from ICAI's own Code of Ethics or the Ethical Standards Board, which format is permitted. Draft campaigns may be prepared and stored, never launched.
2. **Never, regardless of O-ADS:** cold calls, cold email, cold WhatsApp, scraped or bought lists of companies or founders, bought leads, paid reviews, review incentives, referral fees or fee sharing, testimonials, client names, case results, awards.
3. **No prices** of the firm's work anywhere: no fees, ranges, "from" amounts, packages with prices, discounts, `priceRange` or `Offer` schema. Statutory government fees are allowed when cited to mca.gov.in or the relevant official source.
4. **No tier language in public copy.** "Premium", "high-ticket", "low-cost", "cheap", "affordable", "best", "fastest", "guaranteed", "free" never appear on the site or in replies. Tiering happens only in the lead score and the sales process.
5. **One office.** Every page outside Anna Nagar says the work is done online from Anna Nagar, Chennai, or at the office. No branch, virtual office or local address implied anywhere.
6. **No doorway pages.** No company-registration city pages outside Tamil Nadu. Any new page needs 600 or more words not shared with any sibling (5-word-shingle check) and a reason a reader could only get from that page.
7. **Verify the law** on mca.gov.in, rbi.org.in, indiacode.nic.in, cbic-gst.gov.in, gst.gov.in, incometax.gov.in or tnreginet.gov.in and cite it. Never guess a section, form, fee or time limit. If an official page cannot be opened, send that row to the CA review sheet rather than writing it.
8. **Facts are locked** to `src/lib/site.ts` and copy already on the site. No placeholders, brackets or "TBD" in any page.
9. **No em dashes or en dashes.** Plain Indian English.
10. **Ask the owner first** before deleting, merging or redirecting a page, adding any new URL, changing the homepage H1, publishing anything off-site, sending anything on the owner's behalf, or pushing to `master`.
11. **Machine limits:** never run `next dev`, `next build` or `npm install`. Type-check and lint as `seo/CONTEXT-PROMPT.md` section 4 says. Byte-preserving edits only.
12. **Shared checkout:** another session may be working in this repo. Run `git status` and `git log origin/master -5` before you commit, work on your own branch, and never push someone else's commits.

## Evidence to start from (GSC, 27 Sep to 27 Nov 2026)

- `/company-registration-chennai` position 38.8 (478 impressions, 3 clicks) and `/private-limited-company-incorporation-chennai` 27.5 (345, 0) compete for the same queries.
- Guides rank well: `/blog/spice-plus-incorporation-explained` 5.4, `/blog/company-name-rejection-reasons` 4.9 (798 impressions, 0.5% CTR), `/blog/tamil-nadu-stamp-duty-company-incorporation` 4.9, `/blog/government-fees-company-registration` 13.9 (876, 0.46% CTR).
- `/partnership-firm-registration-chennai` is the top registration page: 1,729 impressions, 23 clicks, position 6.2.
- 15 of 16 Tamil Nadu city pages had zero impressions. `seo/hyperwrike/F07-location-pages-audit.md` lists 10 Keep, 5 Improve, 1 Merge (Thanjavur).
- `/company-registration-india-for-foreigners` 494 impressions at 56.1; "foreign company registration in india" at 70 to 77. Subsidiary pages: UK 12.4, Singapore 14.9, UAE 5.1, US 7.4.
- The owner's tracker: 15 enquiries in 50 days, 9 clients; source known for 7 (Google 5, ChatGPT 2). No foreign company yet.

Before planning, refresh these numbers from the newest exports in `seo/gsc/` and say what changed.

## Tasks, in this order

Work through the queue in section 4 of the strategy file. For each item: state the evidence, make the change on a branch, run the checks, and stop for approval where the Gate column says so.

1. **Money-page split.** Hub and spoke between `/company-registration-chennai` (company registration in Chennai, entity comparison, all tiers) and `/private-limited-company-incorporation-chennai` (Pvt Ltd only). New title, meta, H1 and first 100 words for each, no overlap, one contextual link each way. Report the keyword each now owns.
2. **Guide-to-money links and click-through titles** on the five incorporation guides named above.
3. **Tamil Nadu city pages:** improve the five F07 "Improve" pages with checked district facts (ROC jurisdiction from mca.gov.in, industrial estates, sectors), disclose "online from Anna Nagar, Chennai" in title or H1 on all 16, link all 16 from `/company-registration-chennai`, ask the owner about Thanjavur, list the URLs for indexing requests (10 a day).
4. **Partnership page:** an answer-first section on converting a partnership into an LLP or a private limited company, with routes verified on indiacode.nic.in and mca.gov.in, linking to the LLP and Pvt Ltd pages.
5. **Foreigners hub:** short answer, three tables (entity choice; FDI route and FC-GPR reporting per the RBI Master Direction on Foreign Investment; first-year compliance calendar), links from all four subsidiary pages.
6. **Lead form and scoring:** add `ENTITY_OPTIONS` and `FOREIGN_OPTIONS` to `src/lib/lead-options.ts`, compute the 0 to 100 score in section 3 of the strategy file, store it with the lead, sort `/admin` by it. Keep the form short; do not add other fields.
7. **AEO pass** on every registration page: 40 to 60-word answers under question H2s, one table, 6 to 9 FAQs from the real queries in the strategy file, FAQPage schema from the same array.
8. **Segment pages (owner approval each):** NRI and OCI founder company registration; company registration for funded startups (ESOP pool, share capital, Startup India, PAS-3, FC-GPR where relevant); incorporation for groups with more than one entity. Draft the outline and the unique angle for approval before writing.
9. **Off-site and GEO:** draft two bylined articles for TaxGuru or CAclubindia, four educational LinkedIn posts for CA Rushil, a talk outline for incubators and coworking spaces, a referral introduction note for advocates, company secretaries and bankers (no fee sharing), `llms.txt` lines for the registration pages, and run the eight-prompt AI panel, logging results in `seo/AI-VISIBILITY-LOG.md`. Nothing is posted or sent; the owner does that.
10. **Paid blueprint (draft only):** if, and only if, O-ADS has been answered with a permitted format, turn section 6 of the strategy file into full campaign drafts: ad groups, 30 responsive search ad headlines and 10 descriptions per market, negatives, conversion tracking on the existing form and WhatsApp click events. All copy passes rules 3 and 4.

## Deliverables for each run

1. A run report in `seo/progress/<date>-company-registration-run.md`: what changed, with file paths, before and after numbers, checks run and their output, and what is waiting on the owner.
2. Updated scoreboard rows (section 8 of the strategy file).
3. A list of owner decisions still open, each with one line on what it blocks.
4. Commits on a branch named `seo/company-registration-<date>`, not pushed until the owner says so.

## How to report

Start with the numbers that moved and the honest distance to the next rung of the target ladder. Then what was done, what was checked, what failed, and what needs the owner. No hype, no forecasts presented as facts.
