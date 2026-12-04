# AEO template: how every money page and guide should answer

Use this for every service page and guide that is written or refreshed. It follows Google's guidance for AI features: helpful, original, accurate, clearly structured content, with important facts in text and structured data that matches what is visible. Nothing here is a trick; it is a way of making the page the clearest answer.

## 1. The page brief (fill in before writing)

| Field | What to write |
|---|---|
| The exact question | The one question the page answers, in the searcher's words (from `01-KEYWORD-INTENT-MAP.csv`) |
| Who asks it | Persona from the map |
| Owner page | The existing URL; a new URL only under the rules in `02-SITE-ARCHITECTURE-REVIEW.md` |
| Official sources | The primary sources for every fact (incometax.gov.in, gst.gov.in, cbic-gst.gov.in, mca.gov.in, indiacode.gov.in, rbi.org.in, icai.org) |
| Facts needing CA sign-off | Anything not checkable on a primary source today |

## 2. The page structure

1. **H1**: the service or topic plus place or audience (for example "GST Notice Reply in Chennai").
2. **Direct answer, 40 to 60 words, right under the H1** (the `#lead-answer` element; speakable markup already points at it). It answers the question in the first sentence, names the firm and place once, and states the main condition or variable. Pattern:
   > "[Answer in one sentence]. [The key condition, deadline or document]. C S Rushil & Co., a chartered accountancy firm in J-Block, Anna Nagar, Chennai, [what the firm does for this], in person or online."
3. **Who it is for** (short list).
4. **Steps** (numbered; the actual sequence on the portal).
5. **Table** where it helps: deadlines, forms, documents, comparisons of structures or options.
6. **Documents required** (checklist).
7. **Timelines** (what is typical once documents are ready, never a guarantee).
8. **Government fees** with the source and the date checked. **Never professional fees.**
9. **Common mistakes** (the errors that cause rejections, notices or penalties).
10. **Legal caveats**: what the page does not cover, and that facts are general information.
11. **FAQs** (4 to 8), visible on the page, each a real question with a complete answer of 40 to 80 words.
12. **Official sources** section with links and the date each was checked.
13. **Reviewed by** line (CA Rushil C S, via `src/lib/content-reviews.ts`) and the last-updated date (page dates).
14. **CTA**: WhatsApp prefilled enquiry and the booking link.
15. **Related**: parent hub, 3 to 5 related services, 2 to 3 guides.

## 3. Structured data

| Use | Do not use |
|---|---|
| The firm entity (sitewide), WebPage, Service (money pages), BreadcrumbList, FAQPage only for questions visible on the page, Article for guides, WebApplication for tools | HowTo (removed sitewide 3 Dec 2026), review or rating markup for the firm's own reviews, any property whose value is not visible on the page |

## 4. Writing rules

- First sentence answers the question. Short paragraphs. Simple English.
- Question-shaped H2s ("What documents are needed for...?").
- Every number, date, form and section from a primary source, dated.
- The Income-tax Act 2025 applies from 1 April 2026 (tax year 2026-27 onward); returns for FY 2025-26 and earlier fall under the 1961 Act. Give both section numbers where a reader may meet either.
- No em or en dashes and no `&mdash;` or `&ndash;` entities.
- ICAI: no professional fees, no "best/top/leading", no testimonials or client names, no guarantees, no comparisons with other firms.
- Useful even if the reader never enquires.

## 5. Refresh schedule

| Page type | Refresh |
|---|---|
| Deadline guides | 2 to 4 weeks before each due date, and the day after any notified extension |
| Money pages | Every 6 months, or when a rule changes |
| NRI and India-entry pages | Every 6 months, and after each Union Budget (February) and Finance Act |
| Tools | When the underlying rate or rule changes; check after each Budget |
| Any page whose position drops by 5 or more for a month | Within two weeks |

## 6. Example direct answers (ready to use)

- **GST notice reply (Chennai):** "A GST notice must be answered by the date printed on it, through the GST portal, with a reply that addresses each point and attaches the supporting records. C S Rushil & Co., a chartered accountancy firm in J-Block, Anna Nagar, Chennai, drafts and files replies to ASMT-10, DRC-01A and show cause notices, in person or online."
- **NRI property sale TDS:** "When an NRI sells property in India, the buyer must deduct tax at source at the rate the law sets for non-residents, unless the seller obtains a lower or nil deduction certificate from the income tax department based on the actual capital gain. C S Rushil & Co. in Anna Nagar, Chennai prepares the capital gains workings and the certificate application for NRIs, online." (The NRI property TDS pages are due for CA re-verification against the 2025 Act forms; confirm before use.)
- **Partnership firm registration (Tamil Nadu):** "A partnership firm in Tamil Nadu is registered by filing Form No. I with the Registrar of Firms on tnreginet, with the stamped partnership deed signed by all partners and their ID proofs; the government fee for the statement is Rs. 200 as listed on tnreginet. C S Rushil & Co. drafts the deed and files the application from Anna Nagar, Chennai."

Check each against the page's own facts before use; the government fee was last checked on 13 November 2026.
