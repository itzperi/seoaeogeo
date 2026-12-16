# Schema audit, csrushil.com (16 Dec 2026)
Raw HTML and extractor scripts: D:\csr-scratch-1216\agents\raw, ex.py, sum2.py

All 10 fetched pages: JSON-LD parses, @context https://schema.org. No priceRange/Offer/AggregateRating/Review/HowTo anywhere. Firm block is byte-identical on every page (md5 match): same @id #firm, address, +91-72001-49711, sameAs. /about is 404; profile page is /about-us.

| Page | Types | Problems |
|---|---|---|
| / | ProfessionalService+AccountingService, Person, WebSite, WebPage, Service, FAQPage, BreadcrumbList | none material |
| /about-us | firm, Person, WebSite, Breadcrumb, WebPage(stub), FAQPage | WebPage has no @id/name/mainEntity (speakable only); Person not tied to page; breadcrumb not linked |
| /gst-notice-reply-chennai | WebPage, Service, FAQPage, Breadcrumb | clean |
| /company-registration-chennai | Service, 3x WebPage, Breadcrumb, FAQPage | 3 WebPage blocks share one @id; no breadcrumb link |
| /chartered-accountant-t-nagar-chennai | Service, 2x WebPage, Breadcrumb, FAQPage | duplicate WebPage @id; no breadcrumb link |
| /company-registration-coimbatore | Service, WebPage, Breadcrumb, FAQPage | no breadcrumb link; areaServed only (OK) |
| /outsourced-bookkeeping-usa | Service, 2x WebPage, Breadcrumb, FAQPage | duplicate WebPage @id; no breadcrumb link |
| /blog/tamil-nadu-stamp-duty-... | Article, Breadcrumb, FAQPage | no reviewedBy; Article has no @id; no standalone WebPage |
| /tools/tds-... | WebPage, WebApplication, FAQPage, Breadcrumb | WebApplication can't earn rich result without offers/rating (forbidden, so Info only) |
| /contact | ContactPage, Breadcrumb, WebPage(stub), FAQPage | stub WebPage without @id |

Required set coverage: all present (Organization via ProfessionalService/AccountingService subtype, Service, Person, FAQPage, BreadcrumbList, Article). Article dateModified present (2026-11-13), datePublished 2026-10-16.
FAQPage: every FAQ is visible on page (all questions matched). Google FAQ rich results are retired, so Info only.
Person: no dedicated Person page; /about-us is the Person url and carries the Person @id (#ca-rushil defined on homepage graph, repeated sitewide) with hasCredential (CA ICAI, FAFD), memberOf ICAI, worksFor #firm. Article author links the same @id. Weak spot: Person sameAs is only the company LinkedIn page; no image; no reviewedBy anywhere.

## Fixes
1. Add reviewedBy on blog WebPage (reviewedBy belongs to WebPage, not Article), give Article an @id.
2. /about-us: replace stub with ProfilePage tied to Person.
3. Merge duplicate WebPage nodes per URL into one; add "breadcrumb":{"@id":"<url>#breadcrumb"} to each.
4. Owner input needed: personal LinkedIn URL for Person.sameAs (do not reuse company page); Person image.
