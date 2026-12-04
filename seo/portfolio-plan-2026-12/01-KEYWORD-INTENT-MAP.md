# Keyword and intent map (from Search Console, 27 Sep to 1 Dec 2026)

The full map is `01-KEYWORD-INTENT-MAP.csv`: **548 real queries** that showed csrushil.com in Google over three months (queries with at least 3 impressions or a click; unrelated queries such as "rushil decor limited" removed). Each row has the cluster, intent, buyer persona, funnel stage, the page that should own it, the current position, impressions (3 months and 28 days), clicks, commercial value, a priority score from 1 to 10 and the next action.

The map starts from real demand rather than invented keywords. New keywords are added only when a new guide or tool is planned (see `03-CONTENT-CALENDAR-12M.md`), and each keeps the same columns.

## Clusters (3 months)

| Cluster | Queries | Impressions | Clicks | Weighted position | Owner page |
|---|---|---|---|---|---|
| Virtual CFO | 55 | 3,032 | 0 | 47.4 | /virtual-cfo-services (Chennai); comparison guide for national queries |
| Company registration | 80 | 1,010 | 3 | 47.6 | /private-limited-company-incorporation-chennai |
| CA firm in Chennai | 46 | 798 | 16 | 10.0 | / (homepage) |
| Transfer pricing, Form 3CEB | 30 | 780 | 2 | 33.2 | /blog/form-3ceb-due-date-applicability (seasonal) |
| Bookkeeping and accounting | 54 | 696 | 1 | 41.5 | /accounting-outsourcing-chennai, /bookkeeping-services-chennai |
| Partnership firm (Tamil Nadu) | 44 | 669 | 2 | 12.5 | /partnership-firm-registration-chennai |
| NRI tax | 45 | 471 | 0 | 36.1 | /nri-tax-services and country pages |
| ROC | 16 | 395 | 9 | 7.3 | /blog/roc-chennai-vs-roc-coimbatore, /roc-compliances |
| Brand | 4 | 279 | 56 | 2.4 | / |
| GST compliance | 20 | 266 | 1 | 37.7 | /goods-and-services-tax and child pages |
| Licences | 24 | 258 | 0 | 43.3 | Licence service pages |
| Income tax | 19 | 243 | 0 | 60.3 | /direct-tax |
| India entry, FEMA | 18 | 241 | 0 | 26.4 | /company-registration-india-for-foreigners and country pages |
| LLP, OPC, Section 8, proprietorship | 23 | 220 | 0 | 34.9 | Structure pages via /company-registration-chennai |
| TDS | 15 | 119 | 1 | 42.1 | /tds-return-filing-chennai |
| GST notices and litigation | 11 | 117 | 0 | 12.2 | /gst-litigation-chennai, /gst-notice-reply-chennai |
| Audit | 9 | 58 | 0 | 13.0 | /audit-and-assurance |
| GST tools | 6 | 35 | 0 | 19.1 | /tools/gst-late-fee-interest-calculator |
| Unmapped | 28 | 157 | 0 | 42.6 | Review monthly |

## What the map says to do

| Next action | Queries | Meaning |
|---|---|---|
| Strengthen owner page (striking distance, positions 8 to 20) | 140 | The quickest gains: add the missing answer, an internal link, a dated refresh |
| Fix title and description (page 1, no clicks) | 16 | Rewrite to match the searcher's question |
| Add depth and internal links; earn links (20 to 40) | 116 | Medium term |
| National demand: needs a dedicated guide or tool plus links (40+, informational) | 86 | Feeds the content calendar |
| Long-term: links and authority (40+, commercial) | 124 | Broad commercial terms held by aggregators; links decide these |
| Hold (page 1) | 66 | Refresh when the topic is due |

Intent mix: 235 informational, 161 commercial, 114 local transactional, 18 tool, 11 problem-solving, 5 comparison, 4 navigational.

## Top priorities (score 8 to 10)

ca firms in chennai (9.2) · ca firm in chennai (9.1) · ca firms in anna nagar (6.9) · ca firm in anna nagar (6.3) · ca firm chennai (6.4) · tamil nadu firm registration online (7.5) · registrar of firms (6.9) · form c for partnership firm tamil nadu (6.4) · partnership firm registration (9.9) · firm registration (5.4) · registrar of firms chennai (7.6) · gst return filing in chennai (18.7) · uk company india subsidiary benefits (14.0) · 3ceb (10.2, seasonal) · cfo service for startup (19.0).

## How to keep it current

Each month, export Search Console queries (3 months), re-run `D:\csr-comp-scripts\keyword_map.py` (or the same rules in a spreadsheet) and compare positions with the previous month. Move a query's owner page only if Search Console shows Google consistently ranking a different page for it.
