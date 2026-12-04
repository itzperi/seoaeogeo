# Site architecture review: all 232 sitemap pages (3 Dec 2026)

The full list is `02-SITE-ARCHITECTURE-REVIEW.csv`: every URL in the live sitemap with its page type, Search Console impressions, clicks and position (3 months and 28 days), and a decision with the reason. This is a review, not a rebuild: the site already has the pages it needs for its services; the job is to make them rank and convert.

## Decisions

| Decision | Pages | What it means |
|---|---|---|
| Keep | 89 | Page 1 on average; refresh when the topic is due |
| Strengthen | 34 | Positions 8 to 20: add the missing answer, one internal link from a related ranking page, a dated refresh |
| Strengthen and link | 22 | Positions 20 to 40: more depth and links |
| Match intent or earn links | 8 | Below 40 on national terms: check the page type Google rewards (see the 3 Dec SXO findings) |
| Fix title and description | 3 | Page 1 with 50+ impressions and no clicks |
| Keep and link | 37 | No impressions in 3 months: add internal links from ranking pages; not thin (3 Dec audit), so do not delete |
| Watch | 39 | Guides with no impressions yet, mostly new or scheduled |
| Merge or retire | 0 | Nothing qualifies on current evidence |

## Fix first (page 1, no clicks)

| Page | Impressions (3 months) | Position |
|---|---|---|
| /blog/msme-udyam-registration-checklist | 219 | 5.5 to 6.0 |
| /gst-return-filing-for-restaurants | 111 | 6.0 |
| /gst-return-filing-for-amazon-sellers | 62 | 6.1 |

Before rewriting, open Search Console → Pages → the URL → Queries to see what people typed, then write a title and description that answer that query.

## Strengthen next (positions 8 to 20, most impressions first)

/blog/form-3ceb-due-date-applicability (seasonal; refresh in August 2027) · /blog/government-fees-company-registration · /blog/how-to-choose-a-chartered-accountant-in-chennai (refreshed 3 Dec) · /chartered-accountant-nungambakkam-chennai · /fema-rbi-compliance · /transfer-pricing-audit · /nri-tax-services-uae · /chartered-accountant-tambaram-chennai · /nri-tax-services-singapore · /chartered-accountant-ambattur-chennai · /chartered-accountant-velachery-chennai · /chartered-accountant-mylapore-chennai · /statutory-audit-chennai · /blog/llp-annual-filing-form8-form11 · /msme-udyam-registration-chennai · /tds-return-filing-chennai · /roc-compliances · /gst-return-filing-chennai · /startup-india-registration-chennai · /direct-tax · /tools/gst-late-fee-interest-calculator · /income-tax-assessment-appeals-chennai · /opc-registration-chennai · /gst-return-filing-for-import-export-businesses · /tax-audit-chennai · /goods-and-services-tax · /eor-vs-subsidiary-india · /faq · /blog · /gst-litigation-tiruppur · /outsourced-accounting-for-uk-accountants · /chartered-accountant-koyambedu-chennai · /income-tax-consultant-madurai · /blog/private-limited-company-penalties-non-compliance.

Area pages at 8 to 11 are served online from Anna Nagar and say so; strengthen them with genuinely local facts (business mix, the correct ROC and GST jurisdiction, transport to Anna Nagar), never by repeating the keyword.

## Pages with no impressions (keep and link)

15 Tamil Nadu company-registration city pages, 4 GST litigation city pages, 3 income-tax city pages, 4 Chennai area pages, 8 service pages, 2 firm pages and 1 tool. On 3 Dec the stamp duty and government fees guides started linking all 16 city pages. Next: link each from the matching ROC guide section and from /company-registration-chennai (already done there). Recheck in March 2027; if a page still has no impressions after six months of links, consider merging it into its hub with a 301 redirect.

## Rules for any new page

A new URL is created only when (1) a real search need appears in Search Console or the content calendar, (2) no existing page owns that intent, and (3) it is not a location, city or area variant. Every new page links to its parent hub, 3 to 5 related services, 2 to 3 guides and the WhatsApp or booking CTA, and is added to the right registry (`src/lib/services.ts`, `src/lib/blog.ts`), `public/llms.txt` and the page dates.
