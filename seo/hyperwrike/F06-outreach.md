# F06 Independent mentions

Prepared 30 Nov 2026. Nothing has been sent, posted or submitted. No paid links, link exchanges or mass-submission directories. ICAI rules on publicity still apply: CA Rushil approves every item before anything leaves the firm (locked rule 10).

## 1. Calculator check (source read, not edited)

Method: text search of each `page.tsx` for dates, links and disclaimers. Engineers should confirm whether `ToolShell` or the hero renders a modified date; no `dateModified` was found in the shared schema.

| Tool | Shows date rules last checked | Links primary rule | How-it-works paragraph | Says it gives no legal conclusion |
|---|---|---|---|---|
| nri-residential-status-calculator | No | No external link | Yes (section 6 tests) | Partly: "An estimate, not a determination" |
| company-registration-government-fee-calculator | No | No external link | Yes | Partly: "An estimate, not a quote" |
| gst-appeal-deadline-pre-deposit-calculator | No (states basis "CGST Act as amended up to the Finance Act, 2025", no check date) | No external link | Yes | Yes: "An estimate, not legal advice" |
| gst-late-fee-interest-calculator | No | Yes (CBIC and GST Council notifications) | Yes | Partly: "An estimate, not a determination" |
| tds-interest-late-fee-calculator | No | Yes (incometaxindia.gov.in sections, rules, e-filing FAQs, TRACES) | Yes | Partly: "An estimate, not a demand" |
| nri-property-sale-tds-calculator | No | No external link | Yes | Partly: "An estimate, not a determination" |
| foreign-subsidiary-compliance-calendar | No | No external link | Yes | Partly: "An estimate, not a determination" |

### Sentences and links to add (insert the real date when the CA completes each check; do not publish a date that was not checked)

Date line, under the EstimateNote on every tool: "Rules last checked against the official sources on <date of CA check>."

Disclaimer, add to each EstimateNote where missing: "This tool gives an estimate and no legal conclusion. It is not legal advice."

Primary links to add, using official domains only. Links I confirmed load are marked; the rest need an engineer to open and pick the current version before publishing.
- gst-appeal-deadline-pre-deposit-calculator: CGST Act section 112 https://taxinformation.cbic.gov.in/content/html/tax_repository/gst/acts/2017_CGST_act/active/chapter18/section112_v1.00.html (confirmed loads). Section 107 on the same site, same pattern, NOT VERIFIED. GSTAT portal address seen only in secondary commentary (NOT VERIFIED). Also check the pre-deposit stated for the GSTAT stage: the page description says 10% for both stages, while secondary sources describe a different percentage at the Tribunal stage. CA to check section 112(8) before the page or pitch is promoted.
- nri-property-sale-tds-calculator: Income Tax Department pages for section 195 and section 197 (search found incometaxindia.gov.in/w/section-195-xx and section-197-xx in several versions; pick the current one, NOT VERIFIED) and the Income-tax Act, 2025 equivalents via `src/content/blog/income-tax-act-2025-section-mapping.tsx`.
- nri-residential-status-calculator: section 6 on incometaxindia.gov.in or indiacode.nic.in, URL NOT VERIFIED.
- company-registration-government-fee-calculator: MCA fee schedule on mca.gov.in and Tamil Nadu stamp duty on tnreginet.gov.in, URLs NOT VERIFIED.
- foreign-subsidiary-compliance-calendar: mca.gov.in for INC-20A, AOC-4 and MGT-7; rbi.org.in for FC-GPR and the FLA return; URLs NOT VERIFIED.
- gst-late-fee-interest-calculator and tds-interest-late-fee-calculator already have source lists; add only the date line.

## 2. Outreach list (20)

Contact route means a public page. "NOT VERIFIED" means the route or the outlet's acceptance of outside contributions could not be confirmed. Assets: A = /tools/nri-property-sale-tds-calculator with /nri-property-sale-tds-chennai; B = /tools/gst-appeal-deadline-pre-deposit-calculator with /gst-litigation-chennai; C = /tools/company-registration-government-fee-calculator; D = /tools/foreign-subsidiary-compliance-calendar; E = /tools/nri-residential-status-calculator.

| # | Name | URL | Topic fit | Contact route | Asset |
|---|---|---|---|---|---|
| 1 | TaxGuru | https://taxguru.in/ | Tax and GST articles | Public "Submit Article" page https://taxguru.in/submit-post/ (login likely) | B |
| 2 | CAclubindia | https://www.caclubindia.com/ | CA community, articles | Post Article page https://www.caclubindia.com/articles/article_list_add.asp (account likely) | B |
| 3 | TaxScan | https://www.taxscan.in/ | Tax news | Contact Us page /contact-us on the site; editorial acceptance NOT VERIFIED | B |
| 4 | Taxmann | https://www.taxmann.com/ | Tax publisher | NOT VERIFIED (site not fetched) | A |
| 5 | Inc42 | https://inc42.com/ | Startup media | "Contribute On Inc42" links to https://inc42.com/contact/; no guidelines seen | C |
| 6 | YourStory | https://yourstory.com/ | Startup media | NOT VERIFIED (site blocked automated fetch) | C |
| 7 | Southern India Regional Council of ICAI | https://www.sirc-icai.org/ | CA professional body, Chennai | Contact page https://sirc-icai.org/contact-us.php; article route not stated (NOT VERIFIED). ICAI rules on member publicity apply | B |
| 8 | ICAI journal "The Chartered Accountant" | https://www.icai.org/ | Professional journal | NOT VERIFIED | B |
| 9 | ICAI overseas chapters | https://www.icai.org/ | CAs abroad serving NRIs | NOT VERIFIED | A, E |
| 10 | Madras Chamber of Commerce and Industry | https://madraschamber.in/ | Chennai business association | Site has a contact form (seen in search results); NOT VERIFIED further. Not mcci.org.in, which is a Manipur body | C |
| 11 | Tamil Nadu Chamber of Commerce and Industry (Madurai) | NOT VERIFIED (no official site found) | Tamil Nadu MSME | NOT VERIFIED | C |
| 12 | FICCI Tamil Nadu State Council | https://ficci.in/state/tamil-nadu-ficci | Industry body | Page exists (from search); contact route NOT VERIFIED | D |
| 13 | CII Tamil Nadu | https://www.cii.in/ | Industry body | NOT VERIFIED (page returned no content) | D |
| 14 | StartupTN | https://startuptn.in/ | Tamil Nadu startups | Site resolves; contact route NOT VERIFIED | C |
| 15 | TiE Chennai | https://chennai.tie.org/ | Startup community | NOT VERIFIED (site blocked automated fetch) | C |
| 16 | Commissionerate of Rehabilitation and Welfare of Non Resident Tamils | https://nrtamils.tn.gov.in/ | NRI Tamils | Help page https://nrtamils.tn.gov.in/en/help/ ; a government body, so linking is unlikely and it is information-only | A, E |
| 17 | Singapore Indian Chamber of Commerce and Industry | https://sicci.com/ | Indian business in Singapore | General enquiries https://sicci.com/general-enquiries/ | D |
| 18 | Reddit r/NRI | https://www.reddit.com/r/NRI/ | NRI questions | NOT VERIFIED (rules unreadable). Answer questions only where a link is plainly useful; ICAI solicitation risk, CA Rushil decides | A, E |
| 19 | India Briefing | https://www.india-briefing.com/ | Foreign investors in India | NOT VERIFIED | D |
| 20 | Federation of Tamil Sangams of North America | NOT VERIFIED | Tamil diaspora | NOT VERIFIED | A |

Do not use personal emails you cannot confirm. Where the route is a login (rows 1 and 2), CA Rushil creates and uses his own account.

## 3. Pitches (each under 150 words)

Before sending: CA Rushil checks every legal statement against the official source, and confirms the page's date is the date he reviewed it.

### Pitch A: NRI property-sale TDS

Subject: Estimator for TDS when an NRI sells property in India

Hello,

I am CA Rushil C S of C S Rushil & Co., Chartered Accountants, a one-office firm in Anna Nagar, Chennai. We have published an online estimator for TDS on the sale of property by a non-resident, with an explainer page. It shows default TDS on the sale price, the tax on the gain, and why the two differ, using the rates for transfers from 23 July 2024 and noting the Income-tax Act, 2025 from 1 April 2026. It states what it does not model, such as sections 54 and 54EC.

Your readers selling property from abroad may find it useful to see why buyers withhold on the whole price. Tool: https://www.csrushil.com/tools/nri-property-sale-tds-calculator and explainer: https://www.csrushil.com/nri-property-sale-tds-chennai. I would welcome corrections.

Regards,
CA Rushil C S

### Pitch B: GST appeals and GSTAT

Subject: GST appeal time limits and the GSTAT route, with a calculator

Hello,

I am CA Rushil C S of C S Rushil & Co., Chartered Accountants, Anna Nagar, Chennai. We have published an explainer on GST appeals and the Appellate Tribunal (GSTAT), with a calculator for the appeal due date and the pre-deposit at each stage. It counts from the date the order was communicated, not the date printed on it, and states the Act version it follows.

Readers who have received an adjudication order may find a dated, sourced reference useful, since a wrong date can cost the appeal. Explainer: https://www.csrushil.com/gst-litigation-chennai and calculator: https://www.csrushil.com/tools/gst-appeal-deadline-pre-deposit-calculator. It is an estimate, not legal advice, and I would welcome corrections.

Regards,
CA Rushil C S

Hold Pitch B until the section 112(8) pre-deposit check in section 1 is done, and until the explainer's date is confirmed (not read in this task).

## 4. Anchor-text guidance (benchmarks only)

Reference mix: branded 30 to 50%, URL 15 to 25%, generic 10 to 20%, partial match 5 to 15%, long-tail 5 to 15%, exact match 3 to 10%. These are benchmarks, not targets. The mix must not be engineered, and the current mix has not been assessed (no backlink data was pulled). Use whatever anchor the publisher chooses.

## 5. Backlink Health Score rule

Seven scoreable factors. If fewer than four are available, report INSUFFICIENT DATA and never a number. `links.csv` is header only; no score is reportable from it.

## Decisions for the owner

1. Which of the 20 outlets CA Rushil is willing to approach, given ICAI publicity rules (rows 7 to 9 and 18 especially).
2. Approval of both pitches after his own legal check.
3. The pre-deposit check for the GSTAT stage.
4. Dates and primary links to add to the calculators.
