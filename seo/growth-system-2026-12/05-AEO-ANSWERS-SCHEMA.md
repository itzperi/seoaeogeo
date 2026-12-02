# 05. AEO answers and schema plan (2 Dec 2026)

Part of the all-services growth system for C S Rushil & Co. (one office, Anna Nagar, Chennai; led by CA Rushil C S). Follows `_RULES-FOR-AGENTS.md`. Nothing here is live copy until CA Rushil C S reviews it (`seo/CA-SIGNOFF.md`).

**How the law was checked.** Every tax, FEMA and company-law statement below was checked against an official domain (incometaxindia.gov.in, incometax.gov.in, rbi.org.in, mca.gov.in, irs.gov). Direct downloads from incometaxindia.gov.in returned HTTP 403 to this agent on 2 Dec 2026, so several checks rest on the official page's indexed text, retrieved through a search restricted to official domains. The CA must open each source URL once before publishing. Anything not confirmed carries [VERIFY]. Section and form numbers for tax year 2026-27 follow `src/content/blog/income-tax-act-2025-section-mapping.tsx`, plus numbers confirmed on official pages (section 197, section 202, section 263, section 6(13), section 159(8) and Form 41).

**Adaptations made in this file (one line each):**
- "Pricing philosophy" in the brief becomes "How fees are set": scope drivers and the quote process, no amounts (rule 4).
- "Lead form" becomes WhatsApp prefilled message, call and booking link (rule 8; the web form is retired).
- "Review" schema from the brief is excluded, with `AggregateRating` (rule 3).
- "What is the best structure for a US company entering India?" is published as "Which structure suits a US company entering India?" (rule 5 bans "best" in public copy).
- "How much does a Virtual CFO cost in India?" is answered with fee drivers and the scoping call, no numbers (rule 4).
- "Virtual CFO vs in-house CFO" is answered on scope and stage, with no salary or cost comparison (locked rule 3 in `seo/CONTEXT-PROMPT.md`).
- US bookkeeping answers state that US returns are prepared for, reviewed and filed by the client's CPA or EA (rule 10).

---

## Part 1. The AEO page standard

### 1.1 The standard (every money page, in this order)

| # | Block | What it must contain | Where it lives in the code today |
|---|---|---|---|
| 1 | Direct answer | 40 to 80 words that answer the page's main question, inside the first 100 words of visible text after the H1. Plain statement first, then the one condition that matters. | `lead` prop on `ServicePageTemplate` / `PageHero` (renders `#lead-answer`, speakable). The `intro` (`#direct-answer`) renders **after** the Key facts table, so on pages with `keyFacts` it usually falls outside the first 100 words. Rule: every money page gets a `lead`. |
| 2 | Who it is for | 3 to 6 buyer rows: who, their need, what the firm does. Each row opens a prefilled WhatsApp message. | `HighTicketSections audiences` |
| 3 | What is included | Named scope items. Packages are named scopes with inclusions only (rule 4). | `subServices` |
| 4 | Documents | A checklist the visitor can act on before the first call. | page `children` H2 "What documents do you need...?" |
| 5 | Timeline | Statutory due dates and the order of steps. No promised turnaround (locked rule 1); "we give a timetable once documents are ready". | `keyFacts`, page `children` |
| 6 | How fees are set | The drivers of scope (entities, volume, filings, urgency, backlog), the written itemised quote, government fees shown separately, approval before work. No amounts, ranges, "from" or discounts. | `QuoteProcess` (on every template page) and `HighTicketSections` objections |
| 7 | Risks and common mistakes | 4 to 6 specific mistakes with the consequence (interest, fee section, notice trigger) cited to the law. | page `children`; no shared component yet |
| 8 | Steps | 4 to 7 numbered steps that match the HowTo schema exactly. | `howTo` |
| 9 | Comparison table | One table that answers a real choice (old vs new regime, NRI vs RNOR vs resident, subsidiary vs branch vs liaison, virtual CFO vs bookkeeper vs full-time CFO). | `DataTable`, `Table`, `ComparisonTable` |
| 10 | FAQs | 6 to 10 answer-first questions, 40 to 80 words each, taken from Part 2 where they exist. The same array feeds `FAQSection` and FAQPage schema. | `faqs` |
| 11 | WhatsApp and call CTA | WhatsApp prefilled for the service, `tel:+917200149711`, booking link. | `CTASection`, `EnquireButton` |

WhatsApp qualifying questions (replace "lead form fields", rule 8). Each prefilled message ends with these, so the first reply already carries what is needed to scope:

| Family | Prefilled message and qualifying questions |
|---|---|
| Income tax | "Hello, I need help with my income tax. 1) Which tax year? 2) Salary, business, capital gains, foreign income, or several? 3) Any notice received (section and reply date)? 4) Resident or NRI?" |
| NRI tax | "Hello, I am an NRI. 1) Country of residence? 2) Indian income: rent, NRO interest, shares, property sale? 3) Selling property soon (expected registration month)? 4) Need to send money abroad?" |
| US bookkeeping | "Hello, I run a US business. 1) QuickBooks Online, Xero or other? 2) How many bank, card and payment accounts? 3) Are books current, or how many months behind? 4) Who is your CPA?" |
| Virtual CFO | "Hello, I am looking for virtual CFO support. 1) Company type and city or country? 2) Who keeps the books today? 3) Raising funds or reporting to investors? 4) Which reports do you need, how often?" |
| India company registration | "Hello, I want to register a company in India. 1) Founders' residence and citizenship? 2) Foreign parent company, and its country? 3) Planned business activity? 4) Who will be the director resident in India?" |

### 1.2 Sample of 10 existing money pages against the standard

Method: read each `src/app/<slug>/page.tsx` and the shared components it renders (`ServicePageTemplate`, `HighTicketSections`, `QuoteProcess`, `CTASection`, `FAQSection`). Y = present, P = partial, N = missing. Not checked in a rendered browser.

| Page | 1 Direct answer in first 100 words | 2 Who for | 3 Included | 4 Documents | 5 Timeline | 6 How fees set | 7 Risks and mistakes | 8 Steps | 9 Comparison table | 10 FAQs | 11 WhatsApp and call |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `/income-tax-return-filing-chennai` | P (no `lead`; intro sits below Key facts) | N | Y | Y | Y (due dates) | Y | Y ("missed the due date or made a mistake") | Y | Y | Y | Y |
| `/direct-tax` | Y (`lead`) | P (NRI section only) | Y | P | Y (key dates) | Y | N | Y | P (Act table only) | Y | Y |
| `/income-tax-notice-reply-chennai` | P (no `lead`) | Y | Y | Y | P | Y (+ objections) | P (penalty section, no mistakes block) | Y | Y | Y | Y |
| `/nri-tax-services` | P (no `lead`) | Y | Y | P | P | Y | N | Y | Y (NRI, RNOR, resident) | Y | Y |
| `/nri-property-sale-tds-chennai` | P (no `lead`; page is only 71 lines) | N | Y | P (inside steps) | P (certificate timing FAQ) | Y | N | Y | N | Y | Y |
| `/virtual-cfo-services` | Y (`lead`) | Y | Y | N | Y (first 90 days) | Y | P ("questions to ask before you sign") | Y | Y (vs bookkeeper, full-time CFO) | Y | Y |
| `/outsourced-bookkeeping-usa` | P (no `lead`) | N | Y | P | P (catch-up FAQ) | Y (+ fee-driver FAQ) | N | Y | N | Y | Y |
| `/outsourced-accounting-for-cpa-firms` | P (no `lead`) | P (no audiences block) | Y | Y ("what a CPA firm sends") | Y (30-60-90 days) | Y | P (data protection section) | Y | Y | Y | Y |
| `/company-registration-india-for-foreigners` | P (no `lead`) | N | Y | Y | Y | Y | N | Y | Y | Y | Y |
| `/company-registration-chennai` | Y (`lead`) | N | Y | Y | Y | Y | P | Y | P | Y | Y |

**Result: none of the 10 meets the full standard.** Closest: `/virtual-cfo-services` (missing documents) and `/income-tax-notice-reply-chennai` (missing `lead` and a mistakes block).

**What is missing, in priority order:**
1. `lead` (direct answer in the hero) on 7 of 10 pages. One prop per page; take the text from Part 2.
2. "Who it is for" (`HighTicketSections audiences`) on 6 of 10.
3. "Risks and common mistakes" block on 9 of 10. Suggest a shared `CommonMistakes` component: 4 to 6 rows, each with the consequence and a cited section.
4. Comparison table on `/nri-property-sale-tds-chennai` (with and without a lower deduction certificate, using an Illustration) and `/outsourced-bookkeeping-usa` (in-house bookkeeper vs outsourced vs CPA firm: scope only, no cost column).
5. Documents checklist on `/virtual-cfo-services`, `/nri-tax-services` and `/outsourced-bookkeeping-usa`.

**Sitewide compliance faults found while sampling (fix before adding AEO blocks):**
- `src/components/QuoteProcess.tsx`: step "Free 15-minute consultation" and button "Book the free 15-minute consultation". "Free" is a banned word (rule 5). It renders on all 95 `ServicePageTemplate` pages and on `/virtual-cfo-services`. Suggest "15-minute introductory call".
- `src/components/HighTicketSections.tsx` objection heading "Why not a cheaper adviser?" uses the banned "cheap" family. Suggest "How should we compare advisers?"
- `/india-subsidiary-for-us-companies` FAQ: "usually incorporated in 7 to 12 working days". This is a turnaround claim (locked rule 1), even though it is labelled an estimate. Replace it with the CR-5 answer below.
- Law conflicts on live pages: see section 2.6.

---

## Part 2. Answer-first drafts (47 questions)

The questions are exactly those in `_OWNER-BRIEF-LISTS.md`, section "AEO questions (47)". Format of each entry: draft text (40 to 80 words), the official source it was checked against, the page that should carry it, and notes. Four questions appear in both the income-tax and NRI lists: filing by NRIs, NRI TDS refunds, Form 15CA and 15CB, and RNOR status. Each is answered once, in section 2.2 (NRI-1, NRI-4, NRI-8, NRI-10), and IT-9 to IT-12 cross-reference those answers, so the same paragraph never sits in full on two URLs. IT-8 ("Can I claim DTAA benefits as an NRI?") is a different question from NRI-5 ("What is DTAA?"), so it has its own answer. Result: 47 questions, 43 written answers.

Real search demand (GSC, 3 months to 30 Nov 2026; impressions, average position) is shown where a matching query exists.

### 2.1 Income tax (12)

**IT-1. Who needs to file an income-tax return in India?**
> You must file if your total income before deductions is above the basic exemption limit. Even below that limit, you must file if in the tax year you deposited more than ₹1 crore in current accounts, spent more than ₹2 lakh on foreign travel or more than ₹1 lakh on electricity, had TDS or TCS of ₹25,000 or more (₹50,000 for resident senior citizens), or, as a resident, held any asset or signing authority outside India.

- Source: https://wm.incometaxindia.gov.in/w/return-of-income-2 (filing triggers); returns sit in section 263 of the Income-tax Act, 2025.
- Carry on: `/income-tax-return-filing-chennai` (replace the `intro`; also use it as `lead`).
- Notes: the page's current intro also lists "₹50 lakh in savings accounts". That condition was not confirmed in this session [VERIFY], so it is left out of the draft.

**IT-2. When is the ITR due date?**
> For tax year 2026-27 (April 2026 to March 2027), section 263 of the Income-tax Act, 2025 sets these dates: 31 July 2027 for individuals without business income; 31 August 2027 for business or professional income not under audit; 31 October 2027 for companies and audited taxpayers; and 30 November 2027 where a transfer pricing report in Form 48 is required. The CBDT can extend these dates. Returns for FY 2025-26 follow the 1961 Act's dates.

- Source: https://wm.incometaxindia.gov.in/w/section-263-72 (table substituted by Act No. 4 of 2026, w.e.f. 1 April 2026); Budget 2026 FAQ, which states the 31 August date applies from tax year 2026-27: https://www.incometaxindia.gov.in/documents/20117/15766092/FAQs-Budget-2026.pdf
- Carry on: `/income-tax-return-filing-chennai` FAQ, `/direct-tax` FAQ, `/faq`.
- Notes: conflicts with three live pages; see section 2.6 (C1, C2).

**IT-3. What is the difference between old and new tax regimes?**
> The new regime under section 202 of the Income-tax Act, 2025 is the default for individuals and HUFs. Its slab rates are lower, but it allows few of the deductions and exemptions the old regime offers, such as HRA and investment-linked deductions. You can opt out into the old regime. Without business income you choose each year when filing. With business income, switching back and forth is restricted, so decide carefully. We compute your tax both ways before filing.

- Source: https://www.incometax.gov.in/iec/foportal/help/new-tax-vs-old-tax-regime-faqs and the transition FAQ https://www.incometaxindia.gov.in/documents/20117/43120/Updated-FQAs-on-Interplay&Transitions.pdf (section 202; elections under the 1961 Act carry over).
- Carry on: `/income-tax-return-filing-chennai` (H2 "Should you choose the old or the new tax regime?").
- Notes: the form number for a business taxpayer's opt-out under the Income-tax Rules, 2026 (earlier Form 10-IEA) is not confirmed [VERIFY]. Slab figures are left out of the draft on purpose.

**IT-4. When is advance tax due?**
> For tax year 2026-27, advance tax is paid in cumulative instalments: 15% of the year's estimated tax by 15 June 2026, 45% by 15 September 2026, 75% by 15 December 2026 and 100% by 15 March 2027. It applies when your tax after TDS and TCS is ₹10,000 or more. Presumptive-tax businesses may pay it all by 15 March. Shortfalls attract interest of 1% a month under sections 424 and 425 (earlier 234B and 234C).

- Source: https://wm.incometaxindia.gov.in/w/what-are-the-due-dates-for-payment-of-advance-tax- and the transition FAQ (dates and ₹10,000 threshold unchanged under the 2025 Act).
- Carry on: `/blog/advance-tax-deadlines` (consistent with its current text); short version on `/direct-tax`.

**IT-5. What is TDS and who must deduct it?**
> TDS, tax deducted at source, means the payer deducts tax when making certain payments and deposits it against the payee's PAN. It covers salary, rent, contractor and professional fees, interest and payments to non-residents. Employers, companies, firms and businesses deduct on most of these. Other individuals and HUFs deduct on a narrower list, including property purchases of ₹50 lakh or more and rent above ₹50,000 a month. From tax year 2026-27 the rules sit in sections 392 and 393.

- Source: https://wm.incometaxindia.gov.in/w/tds-from-sum-paid-to-buy-an-immovable-property (property TDS); section numbers from `/direct-tax` and the mapping file.
- Carry on: `/tds-return-filing-chennai` (as `lead` and FAQ).
- Notes: the ₹50 lakh and ₹50,000 thresholds match the site and the 1961 Act, but were not reconfirmed in the 2025 Act text this session [VERIFY].

**IT-6. What should I do after receiving an income-tax notice?**
> First confirm it is genuine: check its DIN with the "Authenticate Notice/Order issued by ITD" service on the e-filing portal. Note the section, the year it covers and the reply date. Notices for FY 2025-26 and earlier cite 1961 Act sections. Later years cite the 2025 Act, so a scrutiny notice is now section 270(8). Reconcile the figures with AIS and Form 26AS, then reply online with documents before the deadline, or ask for more time.

- Source: https://www.incometax.gov.in/iec/foportal/help/authenticate-notice-faq; 143(2) to 270(8) from the mapping file.
- Carry on: `/income-tax-notice-reply-chennai` (as `lead`; the current intro already says this, so align the wording).

**IT-7. How is capital gain on property taxed?**
> Property held for more than 24 months gives a long-term gain taxed at 12.5% without indexation under section 197 of the Income-tax Act, 2025, plus surcharge and cess. Resident individuals and HUFs selling land or buildings acquired before 23 July 2024 pay the lower of that and 20% on the indexed gain. Holdings of 24 months or less are taxed at slab rates. Reinvesting can exempt the gain under sections 82, 85 or 86 (earlier 54, 54EC and 54F).

- Source: https://www.incometaxindia.gov.in/w/tax-on-long-term-capital-gains%E2%80%8B and https://wm.incometaxindia.gov.in/w/section-197-78
- Carry on: `/blog/capital-gains-tax-property-sale` (consistent with it); also `/income-tax-consultant-for-hni-chennai`.

**IT-8. Can I claim DTAA benefits as an NRI?** (hub version)
> Yes, if India has a tax treaty with your country of residence and you meet its conditions. You need a Tax Residency Certificate from that country, and Form 41 (earlier Form 10F) filed on the e-filing portal under section 159(8) of the Income-tax Act, 2025. The treaty may lower Indian tax on interest, dividends or fees, or let you claim credit abroad for Indian tax. Our NRI tax services page explains each step.

- Source: https://www.incometaxindia.gov.in/documents/d/guest/form-41-faqs
- Carry on: `/direct-tax` FAQ, linking to `/nri-tax-services`.

**IT-9. Do NRIs need to file Indian income-tax returns?** Same question as NRI-1: use the NRI-1 answer, written once in section 2.2. On `/direct-tax`, show the question with NRI-1's first two sentences and a link to `/nri-tax-services`. This replaces the current `/direct-tax` NRI FAQ (see C5).

**IT-10. How can NRIs claim a TDS refund?** Same question as NRI-4: use the NRI-4 answer in section 2.2. On `/direct-tax`, show the question with a one-line link to `/nri-tax-services`.

**IT-11. What is Form 15CA and 15CB?** Same question as NRI-8: use the NRI-8 answer in section 2.2. On `/direct-tax`, show the question with a one-line link to `/form-15ca-15cb-chennai`. GSC: "form 15ca cb", 3 impressions, position 9.67.

**IT-12. What is RNOR status?** Same question as NRI-10: use the NRI-10 answer in section 2.2. On `/direct-tax`, show the question with a one-line link to `/blog/rnor-status-returning-nri`.

### 2.2 NRI tax (10)

**NRI-1. Do NRIs need to file Indian income-tax returns?**
> An NRI must file an Indian return when taxable Indian income, such as rent from Indian property, NRO interest, dividends or capital gains, exceeds the basic exemption limit. Filing below the limit is often worth it to claim back TDS deducted at non-resident rates, report a property sale or carry forward a capital loss. NRE and FCNR interest is exempt while you are non-resident. NRIs file ITR-2 or ITR-3, not ITR-1.

- Source: https://wm.incometaxindia.gov.in/web/guest/w/do-nris-have-to-file-income-tax-returns-in-india-
- Carry on: `/nri-tax-services` (as `lead`).
- GSC: "do nri need to file tax in india", 2 impressions, position 52.

**NRI-2. How is rental income taxed for NRIs?**
> Rent from Indian property is taxable in India wherever you live. Tax is charged on the annual value less municipal taxes paid, after a standard deduction of 30% and interest on a loan taken for the property. Your tenant must deduct TDS at non-resident rates under section 393(2), with no ₹50,000 monthly threshold, and this often exceeds your real tax, so filing a return recovers the excess. Tax treaties generally let India tax rent from Indian property.

- Source: https://wm.incometaxindia.gov.in/w/double-taxation-relief (treaty principle); TDS section from the mapping file.
- Carry on: `/nri-tax-services` FAQ.
- Notes: the 30% standard deduction and the absence of a threshold for non-resident landlords match the site (`/blog/tds-on-rent`). Neither was reconfirmed in the 2025 Act text [VERIFY].

**NRI-3. What TDS applies when an NRI sells property in India?**
> The buyer deducts TDS under section 393(2) of the Income-tax Act, 2025 on the capital gain. Without proof of your cost, the deduction is usually on the full price: 12.5% plus surcharge and cess for property held over 24 months, and slab rates for shorter holdings. A lower deduction certificate obtained before registration limits this. From 1 October 2026, a resident individual or HUF buyer can deposit this TDS using their PAN through Form 141 Schedule E, without a TAN.

- Source: https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/form%20141%20schedule%20e%20challan-cum-statement%20of%20deduction%20of%20tax%20under%20section%20393-%20um (TAN not mandatory from 1 October 2026); Budget 2026 FAQ.
- Carry on: `/nri-property-sale-tds-chennai` (as `lead`).
- Notes: the form number of the lower deduction certificate application under the Rules, 2026 (earlier Form 13) is not confirmed [VERIFY]. Conflicts with two live pages (C3).

**NRI-4. How can an NRI claim a TDS refund?**
> File the Indian return for the tax year in which the TDS was deducted: ITR-2, or ITR-3 if you have business income. Declare the actual income or gain, claim the TDS shown in Form 26AS and AIS, and e-verify. After processing, the excess is refunded with interest for any delay to your pre-validated bank account. Keep the TDS certificate in Form 131 (earlier Form 16A) and, for a property sale, evidence of purchase and improvement cost.

- Source: https://www.incometax.gov.in/iec/foportal/help/individual/return-applicable-0
- Carry on: `/nri-tax-services` FAQ.
- Notes: Form 131 is taken from `/tds-return-filing-chennai` and is not in the mapping file [VERIFY].

**NRI-5. What is DTAA?**
> A DTAA, or double taxation avoidance agreement, is a tax treaty between India and another country. It decides which country may tax each type of income and how double tax is relieved. For an NRI it can lower Indian tax on interest, dividends, royalties or fees, exempt some income, or give credit in the country of residence. Relief is claimed under section 159 of the Income-tax Act, 2025, with a Tax Residency Certificate and Form 41.

- Source: https://wm.incometaxindia.gov.in/w/double-taxation-relief and https://www.incometaxindia.gov.in/documents/d/guest/form-41-faqs
- Carry on: `/nri-tax-services` (H2 "How does DTAA relief work...?"; update "Form 10F" there to "Form 41 (earlier Form 10F)").

**NRI-6. What is a Tax Residency Certificate?**
> A Tax Residency Certificate (TRC) is issued by the tax authority of the country where you live. It confirms that you are a tax resident there for a stated period. India requires it, with Form 41 (earlier Form 10F), before allowing a treaty rate or exemption. A US resident usually obtains IRS Form 6166, and other countries issue their own certificates. A resident of India who needs an Indian TRC applies in Form 42 and receives Form 43.

- Source: https://www.incometaxindia.gov.in/documents/d/guest/form-41-faqs; https://www.incometaxindia.gov.in/documents/d/guest/form-42-faqs; IRS: https://www.irs.gov/individuals/international-taxpayers/form-6166-certification-of-us-tax-residency [VERIFY: link not opened this session].
- Carry on: `/nri-tax-services` FAQ; country pages (`/nri-tax-services-usa`, `-uk`, `-uae`, `-singapore`, `-gulf`) name their own certificate.

**NRI-7. What is Form 10F?**
> Form 10F was the self-declaration a non-resident filed to claim tax treaty benefits. Under the Income-tax Rules, 2026 it is Form 41 (Rule 75), furnished under section 159(8) of the Income-tax Act, 2025. It gives details the TRC may lack, such as status, nationality, foreign tax identification number, period of residence and address, and is filed electronically on the e-filing portal. Without a valid TRC and Form 41, the treaty benefit is not available.

- Source: https://www.incometaxindia.gov.in/documents/d/guest/form-41-faqs and https://www.incometax.gov.in/iec/foportal/newformpage/forms/form41-UM
- Carry on: `/nri-tax-services` FAQ.
- Notes: official FAQs differ on whether Form 41 must be filed every tax year [VERIFY]; the draft avoids stating a frequency.

**NRI-8. What is Form 15CA and 15CB?**
> For remittances from 1 April 2026, Form 145 (earlier 15CA) is the remitter's online declaration and Form 146 (earlier 15CB) is a chartered accountant's certificate on the tax treatment, including any treaty rate. Form 146 is needed when the payment is taxable in India and payments to non-residents in the year exceed ₹5 lakh, unless the Assessing Officer has issued a certificate. Payments on the specified exempt list need neither form.

- Source: forms navigator https://www.incometaxindia.gov.in/documents/20117/15818071/navigator-Income-tax-Forms-2026.pdf; mapping file.
- Carry on: `/form-15ca-15cb-chennai` (as `lead`; consistent with its FAQs).
- Notes: the ₹5 lakh limit matches the site and was not reconfirmed this session [VERIFY].

**NRI-9. Can NRIs repatriate money from India?**
> Yes. Balances in NRE and FCNR accounts are fully repatriable. From an NRO account, an NRI or PIO can remit up to USD 1 million per financial year. This covers balances and the sale proceeds of Indian assets, including inherited ones, once Indian tax is paid. The bank asks for Form 145 and, where required, a CA certificate in Form 146, plus the sale deed or source-of-funds documents.

- Source: https://www.rbi.org.in/commonman/english/scripts/Notification.aspx?Id=843 (RBI master circular on remittance facilities for NRIs and PIOs).
- Carry on: `/form-15ca-15cb-chennai` and `/nri-tax-services` FAQ.
- Notes: the RBI page found is an older consolidation; confirm against the current Master Direction on remittance of assets [VERIFY].

**NRI-10. What is RNOR status?**
> RNOR, resident but not ordinarily resident, is a transition status for returning NRIs. You are RNOR in a tax year if you are resident under the day-count tests but were non-resident in nine of the ten preceding tax years, or in India for 729 days or less over the seven preceding years. Certain visitors with Indian income above ₹15 lakh, and deemed residents, are also treated as RNOR. While you are RNOR, foreign income earned and received abroad generally stays outside Indian tax.

- Source: https://www.incometaxindia.gov.in/w/section-6-24 and https://wm.incometaxindia.gov.in/web/guest/w/how-to-determine-the-residential-status-of-an-individual-
- Carry on: `/blog/rnor-status-returning-nri` (consistent with it).
- Notes: the ₹15 lakh visitor and deemed-resident clauses of section 6(13) were seen only in snippets [VERIFY].
- GSC: "rnor status calculator", 7 impressions, position 27.14.

### 2.3 US bookkeeping (8)

Rule 10 applies to every answer: the firm keeps US books and prepares figures, returns and workpapers; the client's US CPA or EA reviews, signs and files. The firm does not file US individual returns.

**US-1. Can Indian accountants handle US bookkeeping?**
> Yes, for the bookkeeping itself. Our team in Chennai, supervised by a member of the Institute of Chartered Accountants of India, works in your QuickBooks Online or Xero file. We categorise transactions, reconcile bank, card, PayPal and Stripe accounts and prepare monthly statements. Tax stays in the US: your CPA or Enrolled Agent prepares, signs and files federal and state returns, and we give them closed books and year-end schedules.

- Source: not a law question; scope as stated on `/outsourced-bookkeeping-usa` (FAQs "Do you file my US taxes or 1099s?" and "Who will actually keep my books?").
- Carry on: `/outsourced-bookkeeping-usa` (as `lead`).

**US-2. Can you work with my US CPA?**
> Yes. We prepare, and your CPA reviews and files. With your permission, your CPA gets access to the same books. At year end they receive an adjusted trial balance, reconciliations and supporting schedules, and we post the adjusting entries they propose. For CPA firms that outsource, we prepare returns and workpapers in the firm's own software; the CPA or EA reviews, signs and e-files. We do not sign as paid preparers.

- Source: not a law question; consistent with `/outsourced-accounting-for-cpa-firms` FAQ "Who signs the tax return?".
- Carry on: `/outsourced-bookkeeping-usa` FAQ (replaces "How do you work with my CPA?") and `/outsourced-accounting-for-cpa-firms`.

**US-3. What accounting software do you support?**
> For bookkeeping we work in QuickBooks Online and Xero, under your own subscription through accountant or advisor invites, so the file stays yours. For CPA firms we also prepare returns in Drake, Lacerte, UltraTax CS, CCH Axcess Tax and ProConnect, using the firm's licences. We do not claim vendor certifications. If you are on spreadsheets or QuickBooks Desktop, we help you move to a cloud file before monthly work starts.

- Source: not a law question; consistent with `/outsourced-accounting-for-cpa-firms` FAQ "Which software do you work in?" and `/outsourced-bookkeeping-usa`.
- Carry on: `/outsourced-bookkeeping-usa` FAQ.

**US-4. How do you ensure data security?**
> Work happens inside your own QuickBooks Online or Xero subscription, under named logins you can remove at any time, and bank data comes through read-only feeds. We sign a confidentiality agreement and never ask for online banking passwords. For US CPA firms, the firm's taxpayer consent process under Section 7216 of the Internal Revenue Code comes before any return data is shared offshore. Access rights are reviewed during onboarding.

- Source: site pages `/outsourced-bookkeeping-usa` and `/outsourced-accounting-for-cpa-firms`; IRC section 7216 consent for disclosure to preparers outside the US: https://www.irs.gov/tax-professionals/section-7216-information-center [VERIFY: link and wording not opened this session].
- Carry on: `/outsourced-bookkeeping-usa` FAQ (extends "Is it safe...?"); `/blog/is-it-safe-to-outsource-bookkeeping-to-india`.
- Notes: claim no certifications (ISO, SOC) the firm has not confirmed.

**US-5. Do you provide month-end close?**
> Yes. Each month we categorise transactions, reconcile every bank, card and payment account, post the adjusting entries agreed with you, and review the balance sheet for unexplained balances. You then receive a profit and loss account, a balance sheet and a list of open questions. The close date is fixed in the engagement letter, based on when your statements and documents reach us.

- Source: not a law question; consistent with the `/outsourced-bookkeeping-usa` intro.
- Carry on: `/outsourced-bookkeeping-usa` FAQ.

**US-6. Can you handle catch-up bookkeeping?**
> Yes. Catch-up work is scoped and quoted separately from monthly bookkeeping. We work month by month through bank and card statements, reconcile each account, correct duplicate or miscategorised entries and list the items that need your input. A few months with complete statements moves faster than a year or more with missing records, so we give you a timeline after reviewing the file. Your CPA then starts from reconciled books.

- Source: not a law question; consistent with `/outsourced-bookkeeping-usa` FAQ and `/blog/catch-up-bookkeeping-how-long-what-to-send`.
- Carry on: `/outsourced-bookkeeping-usa` FAQ.

**US-7. Do you provide Virtual CFO services for US companies?**
> Yes, as an extra layer over the books, and for the Indian subsidiaries of US groups. That means monthly management accounts, budget against actual, cash-flow forecasts and reporting packs for founders or investors, prepared from the closed books. US tax positions and filings stay with your CPA. For a US company with an Indian subsidiary, we also handle the Indian side: statutory audit coordination, GST, TDS, payroll, FEMA reporting and transfer pricing.

- Source: not a law question; `/virtual-cfo-services` (foreign-owned subsidiaries section), `/india-subsidiary-compliance-cfo`, and the `/outsourced-bookkeeping-usa` related question "Do you also need a part-time finance lead?".
- Carry on: `/outsourced-bookkeeping-usa` FAQ, linking to `/virtual-cfo-services`.
- Notes: OWNER TO CONFIRM that CFO reporting for a US entity with no Indian subsidiary is offered. The site implies it but does not describe it in detail.

**US-8. Can you help a US company register a company in India?**
> Yes. A US company usually sets up an Indian private limited company as a wholly owned subsidiary, where its sector allows 100% foreign investment under the automatic route. We handle name approval and incorporation through SPICe+, the directors' DINs and digital signatures, and the FC-GPR report to the RBI within 30 days of share allotment. You appoint a director who stays in India at least 182 days in the financial year, and a nominee for the second share.

- Source: MCA SPICe+ FAQ https://www.mca.gov.in/content/mca/global/hi/help-faq/faqs/company-services/incorporation/spiceplus-linked-filings.html; resident director, Companies Act, 2013, section 149(3) (as cited on the site) [VERIFY: open the section on indiacode.nic.in]; FC-GPR timing, RBI Master Direction on Foreign Investment [VERIFY: confirm current URL on rbi.org.in].
- Carry on: `/india-subsidiary-for-us-companies` (as `lead`).

### 2.4 Virtual CFO (8)

All carried on `/virtual-cfo-services` unless stated. These are not law questions except VC-8, so the "source" is the site's own scope.

**VC-1. What does a Virtual CFO do?**
> A virtual CFO gives a business senior finance leadership part-time, without a full-time hire. The work covers monthly management accounts and MIS, budgets and cash-flow forecasts, margin and cost reviews, oversight of GST, TDS, payroll and statutory compliance, and board and investor reports. Our virtual CFO work is led by a chartered accountant, works from your accounting system and includes a monthly review of the numbers and decisions with you.

- Source: scope on `/virtual-cfo-services` and `/blog/what-virtual-cfo-reviews-monthly`.
- Carry on: `/virtual-cfo-services` (compare with the current `lead`; keep whichever is shorter and answer-first).

**VC-2. How much does a Virtual CFO cost in India?**
> There is no standard fee, and we do not publish one. The fee depends on scope: the number of entities, transaction volume, whether we keep the books or only review them, how often you need MIS and board packs, compliance coverage such as GST, TDS and payroll, and any fundraising or investor reporting. After a scoping call we send a written quote, and nothing starts until you approve it.

- Source: rule 4; `QuoteProcess` and `HighTicketSections` objection "Is this expensive?".
- Notes: no numbers, ranges, salary comparisons or "from" amounts here, on the page or in schema.

**VC-3. What is included in Virtual CFO services?**
> A typical scope includes a monthly closing review; MIS with profit and loss, balance sheet and cash flow; budget against actual; a rolling cash-flow forecast; a compliance calendar for GST, TDS, payroll, ROC and income tax; audit coordination; and board or investor reporting. Fundraising support, transfer pricing and FEMA reporting for foreign-owned companies are added where needed. The written scope lists exactly what is in and what is out.

- Source: `/virtual-cfo-services` H2 "What does our virtual CFO service cover?".

**VC-4. Virtual CFO vs in-house CFO: which is better?**
> It depends on your stage. A virtual CFO suits businesses that need CFO-level reporting, planning and compliance oversight a few days a month, with a chartered accountant reviewing the numbers. An in-house CFO suits companies that need someone on site every day to manage a finance team and lead negotiations full time. Many companies use a virtual CFO until the workload justifies a full-time hire.

- Source: `/virtual-cfo-services` H2 "How is a virtual CFO different from a bookkeeper or full-time CFO?" and `/blog/part-time-vs-shared-vs-virtual-cfo`.
- Notes: adaptation: no salary or cost comparison (locked rule 3).

**VC-5. Do startups need a Virtual CFO?**
> Not on day one, but usually once money and obligations multiply. That happens when you raise external funding, report to investors, run a monthly burn that needs a cash runway view, put staff on payroll, or start GST, TDS and ROC filings that must reconcile. A virtual CFO sets up the reporting rhythm and compliance calendar early, so due diligence and audits find clean records.

- Source: `/virtual-cfo-services` H2 "What CFO support does a small business or startup get each month?"; `/blog/virtual-cfo-omr-startups`.

**VC-6. What financial reports should a startup send investors?**
> Most investors expect a monthly or quarterly update. It usually has the profit and loss account, balance sheet and cash-flow statement, cash balance, burn rate and runway, budget against actual with reasons for variances, key business metrics, and hiring and fundraising news. Each year they also receive audited financial statements and confirmation of statutory filings. Your shareholders' agreement may fix the exact reports and deadlines, so check its information rights clause.

- Source: not a law question; ties to `/blog/shareholders-agreement-founders`.
- Carry on: `/virtual-cfo-services` FAQ (investor-backed startups section).

**VC-7. Can a Virtual CFO handle GST, TDS, payroll, and accounting?**
> Yes. The virtual CFO oversees the full compliance calendar: GST returns and input tax credit reconciliation; TDS deduction, deposits and quarterly statements; payroll with PF, ESI and professional tax; and the accounting behind all of them. Our team can do the filings or review the work of your existing accountant. Either way, the monthly review checks that the GST, TDS and payroll figures agree with the books.

- Source: services described on the site (`/gst-return-filing-chennai`, `/tds-return-filing-chennai`, `/payroll-services-chennai`).

**VC-8. How does a Virtual CFO help with fundraising?**
> A virtual CFO prepares the business for investor scrutiny. That means a financial model with assumptions investors can test, historical accounts closed and reconciled, and a data room with statutory filings, tax returns and key contracts, plus answers to due diligence questions. For foreign investment, we coordinate the valuation and the FEMA reporting, such as Form FC-GPR within 30 days of allotment. We do not raise money or negotiate terms for you.

- Source: FC-GPR 30 days: RBI Master Direction on Foreign Investment [VERIFY: confirm current URL on rbi.org.in]; consistent with `/fema-rbi-compliance`.
- Notes: the last sentence is a scope limit. Keep it, because a CA firm acting as a fundraising intermediary for a fee raises ICAI issues.

### 2.5 India company registration (9)

**CR-1. Can a foreign company register a subsidiary in India?**
> Yes. A foreign company can incorporate a wholly owned Indian private limited company, holding up to 100% where the sector allows it under the automatic route, which needs no prior government approval. Some sectors need approval or cap foreign holding, and investors from countries sharing a land border with India need government approval in every sector. The company needs at least two shareholders, so a nominee usually holds one share, plus one director resident in India.

- Source: RBI Master Direction on Foreign Investment (automatic and government routes) [VERIFY: confirm current URL on rbi.org.in]; FDI Policy on dpiit.gov.in [VERIFY: link]; Companies Act, 2013, section 149(3) [VERIFY: open on indiacode.nic.in].
- Carry on: `/company-registration-india-for-foreigners` (as `lead`).
- GSC: "how to register a foreign company in india", 10 impressions, position 51.8.

**CR-2. Can an NRI start a company in India?**
> Yes. An NRI can be a director and shareholder of an Indian private limited company, getting a DIN and digital signature through SPICe+ with a passport and overseas address proof. The company still needs one director who stays in India at least 182 days in the financial year, which an NRI living abroad usually does not meet. Investment from abroad or from an NRE account on a repatriable basis is reported as foreign investment.

- Source: MCA SPICe+ FAQ (DIN through SPICe+); section 149(3) [VERIFY as CR-1].
- Carry on: `/blog/nri-director-private-limited-company`, linked from `/company-registration-chennai`.
- Notes: the treatment of NRI investment on a non-repatriation basis (Schedule IV of the FEMA non-debt rules) is left out of the draft and needs the CA's wording [VERIFY].

**CR-3. Which structure suits a US company entering India?** (brief: "What is the best structure...")
> For a long-term team, Indian contracts or owned assets, most US companies choose a wholly owned private limited subsidiary. A liaison office suits pure representation with no income, and a branch office suits a limited list of activities with RBI approval; both are extensions of the parent. An employer of record can suit a small or trial team, with permanent establishment risk to weigh. The choice also drives transfer pricing and India-US treaty planning.

- Source: RBI FAQ on liaison, branch and project offices https://www.rbi.org.in/commonperson/English/Scripts/FAQs.aspx?Id=1303
- Carry on: `/india-subsidiary-for-us-companies` and `/eor-vs-subsidiary-india`.

**CR-4. What is the difference between a subsidiary, branch office, and liaison office?**
> A subsidiary is a separate Indian company, owned by the foreign parent, that can carry on any business open to foreign investment. A branch office is part of the foreign company and may carry on only the activities the RBI permits. A liaison office only represents the parent and cannot earn income in India. Branch and liaison offices need approval through an authorised dealer bank under FEMA, with track-record conditions. An automatic-route subsidiary does not.

- Source: https://www.rbi.org.in/commonperson/English/Scripts/FAQs.aspx?Id=1303 (approval through AD Category-I bank, Form FNC, profit track record: five years for a branch, three for a liaison office).
- Carry on: `/company-registration-india-for-foreigners` (FAQ already says this; add a comparison table: activities, income, approval, tax rate basis, closure).
- Notes: the RBI documents found are older consolidations; confirm the track-record figures against the current Master Direction before adding them to the table [VERIFY].

**CR-5. How long does company incorporation take in India?**
> There is no fixed period. The Ministry of Corporate Affairs processes the SPICe+ form after name approval, but the total time depends on digital signatures, how quickly foreign documents are notarised and apostilled or consularised, and any resubmission the Registrar asks for. Opening the bank account and receiving capital add time before the company can operate. We give you a timetable once your documents are ready, not a promise in advance.

- Source: MCA SPICe+ FAQ (process).
- Carry on: `/company-registration-india-for-foreigners` FAQ and `/india-subsidiary-for-us-companies` (replace the "7 to 12 working days" answer); `/blog/company-registration-timeline-day-by-day`.

**CR-6. What documents does a foreign director need?**
> A foreign director needs a passport as identity proof, a recent address proof such as a bank statement, utility bill or residence card, and a photograph. These are used to obtain a digital signature and DIN through SPICe+. Documents signed abroad are notarised and apostilled, or consularised where the country is not part of the Apostille Convention. A foreign corporate shareholder adds its certificate of incorporation, constitutional documents and a board resolution.

- Source: MCA SPICe+ FAQ https://www.mca.gov.in/content/dam/mca/pdf/SPICEplus-and-linked-filings-FAQs-V3-20230122.pdf
- Carry on: `/blog/foreign-national-director-indian-company` and `/company-registration-india-for-foreigners`.
- Notes: the MCA rule on how recent the address proof must be was not confirmed [VERIFY]; the draft says "recent" only.
- GSC: "documents required for company registration", 11 impressions, position 73.18.

**CR-7. Do foreign shareholders need RBI approval?**
> Not under the automatic route, which covers most sectors. The company receives the money through banking channels, issues shares within 60 days and reports the allotment to the RBI in Form FC-GPR on the FIRMS portal within 30 days. Prior government approval is needed only in government-route sectors and for investors from countries sharing a land border with India. Branch and liaison offices are different: they need approval through an authorised dealer bank.

- Source: RBI Master Direction on Foreign Investment [VERIFY: confirm current URL on rbi.org.in]; consistent with `/fema-rbi-compliance`.
- Carry on: `/fema-rbi-compliance` and `/company-registration-india-for-foreigners`.

**CR-8. What is FDI compliance in India?**
> FDI compliance means following FEMA rules on foreign investment: the sector's entry route and cap, pricing shares at or above fair value, receiving funds through banking channels, issuing shares within 60 days, and reporting on time. The key reports are FC-GPR within 30 days of allotment, FC-TRS within 60 days for transfers between residents and non-residents, and the annual FLA return by 15 July. Late reports attract a late submission fee or compounding.

- Source: RBI Master Direction on Foreign Investment and the FLA return instructions on rbi.org.in [VERIFY: confirm current URLs]; consistent with `/fema-rbi-compliance` and `/blog/fla-return-due-date`.
- Carry on: `/fema-rbi-compliance` (as `lead`).

**CR-9. What is SPICe+?**
> SPICe+ (form INC-32) is the Ministry of Corporate Affairs' integrated web form for incorporating a company. Part A reserves the name. Part B covers incorporation, DIN allotment, PAN and TAN, and EPFO and ESIC registration. The linked AGILE-PRO-S form covers the company bank account and an optional GSTIN. A name approved under Part A alone is held for 20 days. The memorandum and articles are filed as linked e-forms.

- Source: https://www.mca.gov.in/content/mca/global/hi/help-faq/faqs/company-services/incorporation/spiceplus-linked-filings.html and https://www.mca.gov.in/Ministry/pdf/SPICe+_help.pdf
- Carry on: `/blog/spice-plus-incorporation-explained`, linked from `/company-registration-chennai`.
- Notes: the MCA pages found are several years old; confirm the 20-day period on the current portal [VERIFY].
- GSC: "spice form fees", 9 impressions, position 62.67. Statutory MCA fees may be stated with the official source (locked rule 3); firm fees may not.

### 2.6 Conflicts with live pages (fix or flag for CA Rushil C S)

| # | Page and text | Conflict | Action |
|---|---|---|---|
| C1 | `/income-tax-return-filing-chennai` FAQ: "For FY 2025-26, it was 31 July 2026 for individuals without business income and 31 August 2026 for business or professional income without an audit. Audit cases now have until 21 November 2026 after a CBDT extension." | The Budget 2026 FAQ says the 31 August date applies from tax year 2026-27, under section 263 of the 2025 Act. FY 2025-26 non-audit business returns appear to have been due 31 July 2026 under the 1961 Act. The "21 November 2026" extension was not found [VERIFY]. `/direct-tax` states the 31 August rule without the year and is consistent with IT-2. | CA to confirm; then use IT-2. |
| C2 | `/faq`: "31 July of the assessment year; for businesses requiring a tax audit, typically 31 October." | Uses "assessment year", which the 2025 Act drops. Omits the 31 August (non-audit business) and 30 November (Form 48) dates for tax year 2026-27. | Replace with IT-2. |
| C3 | `/nri-property-sale-tds-chennai` FAQ "Does the buyer need a TAN...? Yes ... Form 27Q ... Form 16A"; `/tds-return-filing-chennai` FAQ "If the seller is an NRI ... you need a TAN and must file Form 144." | From 1 October 2026, a resident individual or HUF buyer need not obtain a TAN and reports through Form 141 Schedule E (incometax.gov.in Form 141 Schedule E help page). Forms 27Q and 16A are 1961-Act numbers. The Budget FAQ cites section 397 for the TAN point, while the Budget speech and the Form 141 page cite 393(2) [VERIFY]. | Update both FAQs to the NRI-3 wording. Keep the TAN route for buyers that are companies or firms. |
| C4 | `/nri-tax-services` FAQ "How do I claim DTAA relief?" says "Form 10F". The FAQ on property TDS cites "section 195 of the Income-tax Act, 1961" only. | Correct for older years but inconsistent with tax year 2026-27 numbering (Form 41; section 393(2)). | Add the new numbers, as NRI-5 and NRI-3 do. |
| C5 | `/direct-tax` FAQ: "NRIs do not get the rebate that makes income up to ₹12 lakh tax-free for residents." | The rebate figure and its section under the 2025 Act were not confirmed for tax year 2026-27 [VERIFY]. "Tax-free" also sits close to the banned word "free". | Use the NRI-1 answer (cross-referenced as IT-9), which needs no number. |
| C6 | `/india-subsidiary-for-us-companies` FAQ: "7 to 12 working days". | Turnaround claim (locked rule 1). | Use CR-5. |
| C7 | `/blog/rnor-status-returning-nri` states "section 6(13)". | Confirmed by the official section 6 page; no conflict. Listed so nobody "fixes" it. | None. |

---

## Part 3. Schema plan

### 3.1 What the code emits today

| Source | Nodes | Used by | Notes |
|---|---|---|---|
| `siteGraph()` in `src/lib/schema.tsx`, root layout | `ProfessionalService` + `AccountingService` (`#firm`), `Person` (`#ca-rushil`), `WebSite` | every page | `ProfessionalService` is a `LocalBusiness` subtype, so the brief's LocalBusiness request is already met. No `priceRange`, `Offer`, rating or registration numbers (the `identifier` fields appear only if the `site.ts` constants are filled; all are `null`). |
| `moneyPageGraph()` | one `@graph`: `WebPage` → `Service` (`#service`), `FAQPage` (`#faq`), `BreadcrumbList` (`#breadcrumb`), optional `HowTo` | 5 pages: `/`, `/gst-litigation-chennai`, `/gst-notice-reply-chennai`, `/private-limited-company-incorporation-chennai`, `/virtual-cfo-services` | **Bug:** `Service.areaServed` is hard-coded to Chennai and ignores `INTERNATIONAL_AREAS`, so `/virtual-cfo-services` (which addresses foreign-owned subsidiaries) declares Chennai only. The function accepts an `offers` option that it never emits; remove it so nobody wires up `Offer` later (locked rule 3). |
| `ServicePageTemplate` | standalone `Service` (countries from `INTERNATIONAL_AREAS`, or the city via `placeServed`), `HowTo`, speakable `WebPage` (`#direct-answer`); `PageHero` adds `WebPage` and speakable (`#lead-answer`); `Breadcrumbs` adds `BreadcrumbList`; `FAQSection` adds `FAQPage` | 95 pages | The nodes are not linked by `@id` (the `Service` has none). The `areaServed` handling is correct here. |
| `FAQSection` | `FAQPage` built from the same `items` array it renders | all pages with FAQs | Visible text and schema text come from one array, so they cannot drift. Keep it that way. |
| `BlogPostLayout` | `Article` with `author` and `reviewedBy` → `#ca-rushil`, `publisher` → `#firm`, speakable `#lead-answer` | 94 posts | `mainEntityOfPage.@id` is `/blog/<slug>`, while the `WebPage` convention elsewhere is `<url>#webpage`. Align it so the nodes merge. |
| `AreaPageTemplate` | `Service` (locality), `HowTo`, speakable | 20 area pages | Fine. |
| Reviews | none | none | `src/lib/reviews.ts` forbids `Review` and `AggregateRating`; `SHOW_GOOGLE_REVIEWS = false`. |

### 3.2 Types by page family

| Family | Example URLs | Types | Rules |
|---|---|---|---|
| Sitewide | all | `ProfessionalService`/`AccountingService`, `Person`, `WebSite` | Unchanged. One office address only. Do not add a separate `LocalBusiness` node per city (it would read as a branch; rule 7). |
| Chennai money pages | `/income-tax-return-filing-chennai`, `/gst-registration-chennai`, `/company-registration-chennai` | `WebPage`, `Service`, `FAQPage`, `BreadcrumbList`, `HowTo` | Move them to `moneyPageGraph` over time so the nodes link by `@id`. `Service.description` = the visible subhead. |
| International and NRI service pages | `/nri-tax-services`, `/nri-tax-services-usa`, `/outsourced-bookkeeping-usa`, `/outsourced-accounting-for-cpa-firms`, `/company-registration-india-for-foreigners`, `/india-subsidiary-for-*` | as above | `areaServed` = `Country` list from `INTERNATIONAL_AREAS`. Fix `moneyPageGraph` to read it before migrating these pages. `provider` is always `#firm` (Anna Nagar). |
| City service pages (online) | `/income-tax-consultant-mumbai`, `/company-registration-coimbatore` | `WebPage`, `Service` (`areaServed` = that city), `FAQPage`, `BreadcrumbList` | No address other than Anna Nagar. The page text must say the city is served online. |
| Area pages | `/chartered-accountant-*-chennai` | as today | Unchanged. |
| Blog | `/blog/*` | `Article` (or `BlogPosting`), `FAQPage` only when FAQs are visible, `BreadcrumbList` | Author = `#ca-rushil`. `dateModified` = the index's `updated`. |
| About | `/about-us` | `AboutPage` with `mainEntity` → `#ca-rushil` | Person facts as in 3.4 only. |
| Contact | `/contact` | `ContactPage` | Same NAP as `site.ts`. |
| FAQ hub | `/faq` | `FAQPage` | Only the questions rendered on the page. |
| Case studies | `/case-studies/*` | none beyond `Article` | No `Review`. CA to confirm these pages contain no client names or outcomes (rule 3). Not reviewed in this file. |

`HowTo` and `FAQPage`: Google stopped showing HowTo rich results in 2023 and limits FAQ rich results to a small set of authoritative government and health sites. Keep both because answer engines parse them, but expect no extra SERP feature from them.

### 3.3 The matching rule (structured data = visible content)

1. Every `FAQPage` question and answer is the same string the visitor sees (already enforced by the shared `faqs` array). Never put a question in schema that is not on the page.
2. `HowTo` steps = the visible numbered steps, same order and wording.
3. `Service.areaServed` names only places the visible copy says the firm serves, online from Anna Nagar.
4. `speakable` selectors (`#lead-answer`, `#direct-answer`) must exist on the page. Adding the `lead` prop (Part 1) creates `#lead-answer`.
5. No `Offer`, `priceRange`, `price`, `Review`, `AggregateRating`, `award`, `numberOfEmployees` or `identifier` unless the owner supplies the fact and it is also shown on the page.
6. `dateModified` comes from `src/lib/page-dates.ts` or the blog index, never from build time.
7. Statutory figures in FAQ answers (dates, rates, thresholds) must carry the same [VERIFY] clearance as the page text before publishing.

### 3.4 Why Review and AggregateRating are excluded

- Rule 3 of `_RULES-FOR-AGENTS.md` and locked rule 5 of `seo/CONTEXT-PROMPT.md`: no testimonials, ratings, review counts or review schema.
- ICAI: the Code of Ethics 2026 (Vol I, cl. 3.1.3(E)) says a member's write-up should not contain testimonials or endorsements, and ICAI's website advisory of 14 Oct 2020 lists "testimonial with client name" as not permitted (as recorded in `src/lib/reviews.ts`). CA to confirm the clause text when deciding O-ADS.
- Google treats review markup that a business places about itself on its own site as self-serving and does not show stars for `LocalBusiness` or `Organization`. The markup carries risk and no benefit.
- Google reviews stay on the Business Profile. The site may link to the profile ("Review us on Google") without quoting or marking up reviews.

### 3.5 Person schema: CA Rushil C S, locked facts only

Keep `personSchema()` as it is, limited to these facts:

| Property | Value | Source |
|---|---|---|
| `name` | Rushil C S | `src/lib/site.ts` |
| `honorificPrefix` | CA | `site.ts` |
| `jobTitle` | Chartered Accountant | `site.ts` |
| `worksFor` | `#firm` (C S Rushil & Co.) | `site.ts` |
| `memberOf` | The Institute of Chartered Accountants of India | `site.ts` |
| `hasCredential` | Chartered Accountant (ICAI); Certified in Forensic Accounting and Fraud Detection (FAFD), recognised by ICAI | `FOUNDER_CREDENTIALS` = "Certified FAFD, Start-up Mentor" |
| `description` | Certified FAFD, Start-up Mentor | `FOUNDER_CREDENTIALS` |
| `url` | https://www.csrushil.com/about-us | `site.ts` |
| `knowsAbout` | GST litigation, company incorporation, virtual CFO services, forensic accounting, start-up mentoring | `schema.tsx` |

Never add: ICAI membership number, year qualified, `alumniOf`, awards, years of experience, team size, client counts or `aggregateRating`. These stay out until the owner supplies them (`ICAI_MEMBERSHIP_NO`, `YEAR_QUALIFIED` and `FIRM_REGISTRATION_NO` are `null`).

One fix to propose: both `personSchema().sameAs` and `organizationSchema().founder.sameAs` list the firm's LinkedIn company page. `sameAs` should identify the same entity, and a company page is not the person. Remove it from the Person nodes, and add CA Rushil C S's personal LinkedIn through `FOUNDER_PROFILES` once he confirms the URL. Owner decision; not changed here.

---

## Counts

- Questions covered: 47 (income tax 12, NRI tax 10, US bookkeeping 8, Virtual CFO 8, India company registration 9), exactly as listed in `_OWNER-BRIEF-LISTS.md`. Written answers: 43; IT-9 to IT-12 cross-reference NRI-1, NRI-4, NRI-8 and NRI-10.
- [VERIFY] tags on the answers in Part 2 (sections 2.1 to 2.5): 25. Plus 3 in the conflicts table (2.6).
- Money pages sampled for the AEO standard: 10; meeting it in full: 0.
- Live-page conflicts flagged: 7 rows (C1 to C7, of which C7 is a confirmation).
