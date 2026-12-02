# 02. WhatsApp funnel, scripts, CRM and sales workflow (2 Dec 2026)

For C S Rushil & Co., Chartered Accountants (one office: Anna Nagar, Chennai; led by CA Rushil C S). Part of `seo/growth-system-2026-12/`. Follows `_RULES-FOR-AGENTS.md`. Scope names come from `01-SEGMENTS-ICP-OFFERS.md`, section 3.

**This file is in a public repository.** Scripts and templates only. Fees, client names and deal values live in the private tracker and the private proposals. Fee fields here are written `[fee]`; other fill-ins are in square brackets for the person sending, and none of this is site copy.

**Reads:** `src/components/WhatsAppEnquiry.tsx`, `seo/company-registration/08-ENQUIRY-SCORING.md`, `seo/COMPANY-REGISTRATION-LEADS-STRATEGY-2026-12.md` (section 5), `seo/progress/2026-11-30-daily-enquiries-plan.md`, `seo/CONTEXT-PROMPT.md`, `src/lib/site.ts` (phone, hours, booking link).

## Adaptations made in this file

| Brief asked for | What this file does instead | Rule |
|---|---|---|
| Lead form fields | WhatsApp qualifying questions; the web form is retired (`src/app/api/leads/route.ts` returns 410) | 8 |
| Follow-up sequences | For people who wrote first only. Day 0, 1, 3, 7, then stop. Day 1 is sent only when the enquirer asked for something or gave a second channel, so an enquirer who goes quiet receives at most two unanswered chasers (day 3 and day 7). This keeps to the "one reminder, then stop" spirit of `08-ENQUIRY-SCORING.md` while giving the brief's cadence; the owner picks one (decision O-FOLLOWUP in section 9) | 6 |
| Explaining fees in the consultation | Fees are explained privately, by basis, and confirmed only in a written proposal sent to someone who asked. Never in a broadcast, status, group or post | 4 |
| "Free consultation" wording | Called "first consultation" everywhere; never "free" (O-FREE is open) | 5 |
| Proof in sales conversations | No client names, results, review counts or "we did this for X". Proof is a worked explanation of the law and the steps, with "Illustration" numbers | 3 |
| Lead sources such as bought lists, scraped numbers, cold WhatsApp | None. The pipeline starts only when someone writes, calls or books | 6 |
| Foreign filing in scripts | Every overseas script says who files locally: the US CPA or EA, the UK HMRC agent, the registered BAS or tax agent (Australia), the FTA-registered tax agent (UAE) | 10 |

---

## 1. The WhatsApp-first funnel (inbound only)

### 1.1 Stages

| Stage | What happens | Who | Standard |
|---|---|---|---|
| 1. Prefilled message | Visitor taps "Enquire on WhatsApp" on a page. The message names the service and the page | Visitor | Never opens on its own (ICAI: no unsolicited pop-ups) |
| 2. First reply | Thank them, answer what they already gave, ask the missing qualifying questions (section 2) | First responder (O-DESK) or CA Rushil | Same working day; within the hour for score 60+ in business hours |
| 3. Qualification | Score the answers (section 6), add the row to the tracker, choose the branch: high fit, standard fit, poor fit | First responder | Score recorded before the second reply |
| 4. Booking | Offer the first consultation by call or WhatsApp video, or at Anna Nagar. Booking link: https://calendly.com/ceo-csrushil/30min | First responder | Two slot options in the sender's time zone |
| 5. Consultation | 20 to 30 minutes (section 3). A 15-minute version matches the "15-minute consultation" the site advertises | CA Rushil for 60+; CA Rushil or a named team member otherwise | Notes in the tracker the same day |
| 6. Proposal | Written proposal by email or WhatsApp PDF (section 5). The only place a fee appears | CA Rushil | Within 1 working day of the consultation (internal target, not promised to the client) |
| 7. Follow-up | Day 0, 1, 3, 7, then stop (section 4) | First responder | Stop after day 7 with no reply |
| 8. Onboarding | Engagement letter signed, checklist sent, access set up, previous-auditor communication for audits | First responder, CA signs | Checklist sent the day the proposal is accepted |
| 9. Retainer upsell | At the first deliverable, propose the recurring scope it leads to (`01`, section 3) | CA Rushil | Raised once at the first deliverable and again at the year-end review, never pushed in between |

### 1.2 What the prefilled message carries today

From `enquiryMessage()` in `src/components/WhatsAppEnquiry.tsx`:

**Registration pages** (company, private limited, LLP, OPC, partnership, proprietorship, Section 8, India subsidiary, foreigners page, 16 Tamil Nadu city pages):
```
Hi C S Rushil & Co., I'm interested in <service>.
City I will operate from:
What the business does:
Number of owners, and whether any live outside India:
GST needed from day one (yes/no/not sure):
When I want to start:

(Sent from csrushil.com/<page>)
```

**All other pages:**
```
Hi C S Rushil & Co., I'm interested in <service>. Please share the next steps.

(Sent from csrushil.com/<page>)
```

So for the seven non-registration services, every qualifying question is asked in the first reply. The last line always tells you the page: record it in the tracker's "page" column.

### 1.3 Proposed prefilled questions for the other services (not built; code change needs push approval)

If the owner approves (decision O-PREFILL), extend `enquiryMessage()` with these sets. Each keeps the "(Sent from ...)" line. None asks for PAN, Aadhaar, passport, bank or portal login details.

| Service family (page match) | Three blank lines added |
|---|---|
| Income tax, notices, HNI | "Type of income (salary, business, capital gains, rent, foreign):" / "Any notice received (yes/no, response date):" / "Tax year(s) concerned:" |
| NRI pages, property TDS, 15CA/15CB | "Country you live in:" / "What you need (return, property sale, sending money abroad, treaty claim, moving back):" / "Approximate timing:" |
| Bookkeeping and CPA pages | "Country and software (QuickBooks, Xero, other):" / "Monthly transactions, roughly:" / "Up to date, or months behind:" |
| Virtual CFO, subsidiary CFO | "What the business does and annual turnover band:" / "Who keeps the books today:" / "What prompted this (raise, bank, cash, group reporting):" |
| GST pages | "GSTIN held (yes/no) and filing frequency:" / "Any notice received (yes/no):" / "Annual turnover band:" |
| Audit and ROC pages | "Entity type (company, LLP, firm, trust):" / "Financial year to be audited or filed:" / "Current auditor or filer (yes/no):" |

### 1.4 WhatsApp handling rules

- Use the WhatsApp Business app on +91 72001 49711. If the firm later moves to the WhatsApp Business Platform (API), replies after 24 hours of the customer's last message need a pre-approved template; the follow-up texts in section 4 are short enough to register as templates [VERIFY current Meta policy before moving].
- Business profile: hours Monday to Saturday, 9:30 AM to 6:30 PM IST; away message outside hours (text below). No broadcast lists, no status posts with fees, no groups.
- **Away message (outside hours):** "Thank you for writing to C S Rushil & Co. Our office hours are Monday to Saturday, 9:30 AM to 6:30 PM India time. We will reply on the next working day. If a notice or filing date is close, please mention the date so we can look at it first."
- **Greeting message (first contact in hours):** "Thank you for writing to C S Rushil & Co., Chartered Accountants, Anna Nagar, Chennai. A chartered accountant or a team member will reply shortly."
- Never ask anyone to send portal passwords, OTPs, bank logins or card numbers on WhatsApp. Documents go to a shared folder the client controls, or by email, after the engagement letter.
- Labels in the app mirror the pipeline stages in section 7.

---

## 2. WhatsApp qualification scripts (8 services)

Each script: first reply, qualifying questions, branch replies, booking message, polite close for poor fit. Replace [first name]. Keep each message short; send questions as one numbered message.

**Fit definitions (from the score in section 6):** high fit = 60 and above; standard fit = 30 to 59; poor fit = below 30 or a service the firm does not provide. Chennai and Tamil Nadu enquiries are always worked (floor of 40): for them "poor fit" applies only to services the firm does not offer.

### 2.1 Income tax (ITR with Review, Business Tax, Capital-Gains Advisory, Notice Defence, TDS, Tax Audit)

**First reply:**
> Hello [first name], thank you for writing to C S Rushil & Co. To point you to the right help, could you answer a few quick questions?
> 1. Is this for you personally or for a business (proprietorship, firm, LLP, company)?
> 2. Which incomes are involved: salary, business or profession, capital gains, rent, foreign income or shares?
> 3. Which tax year or years does this concern?
> 4. Have you received a notice? If yes, what is the response date on it?
> 5. Did you file last year yourself, through someone else, or not at all?
> 6. Roughly, what is the annual income or business turnover band (below ₹50 lakh, ₹50 lakh to ₹5 crore, above ₹5 crore)?
> 7. Which city are you in, and do you prefer a call, WhatsApp video or a visit to our Anna Nagar office?

**High fit (notice with a date, capital gains on a property, business above ₹5 crore, HNI with several income types):**
> Thank you, [first name]. Because [there is a notice with a response date of [date] / the sale involves a large capital gain / the business needs a tax audit], it is worth CA Rushil looking at it directly before anything is filed. Could we speak for 20 to 30 minutes? Please send a photo or PDF of [the notice / the sale agreement / last year's return] if you are comfortable, and choose a slot here: https://calendly.com/ceo-csrushil/30min. If none suits, tell me two times that work for you.

**Standard fit (salaried with one extra income, small business return):**
> Thank you, [first name]. This is a return we prepare regularly. The next step is a short call to go through your documents list and the old versus new regime question. Would [slot 1] or [slot 2] suit? After the call we send a written note of scope and the fee for your approval before any work starts.

**Booking confirmation:**
> Confirmed: [day, date], [time] IST ([time] your time) with [CA Rushil C S / name]. We will call you on this number. Please keep ready, if available: [last year's return, AIS download, Form 16, capital gains statements, the notice]. To reschedule, reply here.

**Poor fit (outside India with a non-Indian return, or a service not offered):**
> Thank you for writing, [first name]. This needs [a return in another country / a service we do not provide], which we are not the right firm for. [For US individual returns, a US CPA or Enrolled Agent is the right person.] If you later need help with Indian tax, we are happy to help. Good luck with it.

### 2.2 NRI tax (NRI ITR Essential, Investment Income, Property Sale, Repatriation, DTAA, RNOR, Business Setup)

**First reply:**
> Hello [first name], thank you for writing to C S Rushil & Co. A few questions so we can suggest the right steps:
> 1. Which country do you live in, and since when?
> 2. What do you need: Indian return, property sale, sending money abroad (Forms 145 and 146, earlier 15CA and 15CB), a treaty claim, planning a move back to India, or starting a business in India?
> 3. What Indian income do you have: rent, NRO interest, shares or mutual funds, capital gains, RSUs?
> 4. If a property sale: city, approximate timing, and has a buyer been found?
> 5. Which tax year does this concern, and was last year's Indian return filed?
> 6. Does an accountant in your country prepare your local return?
> 7. Which time suits a call in your time zone? Our hours are 9:30 AM to 6:30 PM IST, Monday to Saturday; evening IST slots are possible for the US and Canada.

**High fit (property sale, repatriation of sale money, RSUs plus treaty claim, returning within a year, NRI founder):**
> Thank you, [first name]. A [property sale with repatriation / move back with foreign assets] has several steps in a fixed order: [the capital gains computation, the lower-deduction certificate before the sale, TDS by the buyer, the return, then Forms 145 and 146 for the bank]. Starting early usually avoids tax being held at the full rate. Could you speak with CA Rushil for 20 to 30 minutes? Slots: https://calendly.com/ceo-csrushil/30min, or tell me two times in [country] time. Your local accountant keeps your [country] return; we give them the Indian figures.

**Standard fit (one rental or NRO interest only):**
> Thank you, [first name]. This is a standard NRI return: we check your residence status for the year, reconcile the tax already deducted and file, and you receive a short summary of Indian tax paid for your local accountant. A 15-minute call is enough to confirm the documents. Would [slot 1 your time] or [slot 2 your time] suit?

**Booking confirmation:**
> Confirmed: [day, date] at [time] [country time] / [time] IST with [CA Rushil C S / name], by WhatsApp call on this number. Useful to have: [passport entry and exit dates for the year, NRO statements, sale agreement, last Indian return]. Please do not send passwords or OTPs. To reschedule, reply here.

**Poor fit (wants the home-country return filed; Bahrain resident asking for a treaty rate):**
> Thank you, [first name]. [Your [country] return needs a local adviser there, so we are not the right firm for that part. / India has only a tax information exchange agreement with Bahrain, not a full tax treaty, so a treaty rate cannot be claimed.] If you need the Indian return or a property or repatriation step, we can help with that. Thank you again.

### 2.3 US bookkeeping (Bookkeeping Lite or Growth, Catch-Up Books, CPA Support)

**First reply:**
> Hello [first name], thanks for reaching out to C S Rushil & Co. in Chennai, India. A few questions so we can scope this properly:
> 1. Is this for your own business or for clients of your CPA or EA firm?
> 2. Which software: QuickBooks Online, Xero, other?
> 3. Roughly how many bank, card and payment transactions a month, and how many accounts?
> 4. Are the books up to date, or how many months behind?
> 5. What else is involved: payroll (which provider), 1099 contractors, sales tax in which states, inventory?
> 6. Who files your taxes (your CPA or EA)? We prepare the books; we do not file US returns.
> 7. Which US time zone, and what is a good time for a call?

**High fit (CPA firm, more than one entity, catch-up plus ongoing, payroll and multi-state sales tax):**
> Thanks, [first name]. With [a catch-up period followed by monthly work / several entities / preparation support for your firm's returns], a short scoping call is the right next step. We work inside your own [QuickBooks/Xero] file through an accountant invite under named logins you can remove at any time, and your CPA keeps the review, signature and filing. India is 9.5 to 10.5 hours ahead of US Eastern time, so we can meet in your morning or late afternoon. Pick a slot here: https://calendly.com/ceo-csrushil/30min (it shows your local time).

**Standard fit (single small business, under a few hundred transactions, up to date):**
> Thanks, [first name]. That fits our monthly bookkeeping scope: categorisation, reconciliation of every account and a quarterly profit and loss and balance sheet. A 15-minute call confirms the volume band, then we send a written scope and fee for your approval. Would [slot 1 your time] or [slot 2 your time] work?

**Booking confirmation:**
> You're booked: [day, date], [time] [US time zone] / [time] IST with [CA Rushil C S / name], by [WhatsApp call / Zoom link]. Helpful but optional: a screenshot of your chart of accounts and the last reconciled month. Please don't share passwords; access is set up by accountant invite after you sign.

**Poor fit (wants a US individual or business return filed and signed by us; IRS representation):**
> Thanks for writing, [first name]. We don't file or sign US tax returns or represent taxpayers before the IRS, so for that part you'll need a US CPA or Enrolled Agent. If they need clean books or preparation support from us, we're glad to help. Thank you again.

### 2.4 Virtual CFO (Lite, Growth, Enterprise)

**First reply:**
> Hello [first name], thank you for writing to C S Rushil & Co. To understand what kind of CFO support fits, could you share:
> 1. What the business does, where it operates, and the annual turnover band?
> 2. Who keeps the books today (in-house, an outside accountant, nobody yet) and on which software?
> 3. What prompted this: a fundraise, a bank facility, cash pressure, investor or board reporting, group reporting to a parent abroad?
> 4. How many entities (India and abroad)?
> 5. Who would we report to (founder, board, parent CFO)?
> 6. When would you like this to start?

**High fit (funded or raising, foreign parent, turnover above ₹5 crore, more than one entity):**
> Thank you, [first name]. With [a raise in the next few months / a parent company reporting calendar / more than one entity], the first 90 days matter most: cleaning the books, a first reporting cycle, then a monthly cadence with a 13-week cash forecast. CA Rushil would like to understand the numbers before suggesting a scope. Could we speak for 20 to 30 minutes? https://calendly.com/ceo-csrushil/30min. One point to know now: if we act as your CFO, your statutory audit must be done by a different, independent CA.

**Standard fit (owner-run SME, books kept by own accountant):**
> Thank you, [first name]. Many owner-run businesses start with monthly MIS from the books their accountant already keeps, a quarterly cash forecast and a review call, and add more later. A short call will show whether that fits. Would [slot 1] or [slot 2] suit? We send a written scope and fee after the call.

**Booking confirmation:**
> Confirmed: [day, date], [time] IST ([time] your time) with CA Rushil C S. If convenient, please share last year's financial statements and the latest month's trial balance beforehand; we treat them as confidential. To reschedule, reply here.

**Poor fit (wants a full-time employee, or very early with no books or revenue yet):**
> Thank you, [first name]. At this stage [the business may not need CFO support yet / a full-time hire is what you are looking for], so we would not be the right fit today. Setting up clean books and the GST and ROC basics first will make CFO work useful later; if that would help, let us know. Thank you again.

### 2.5 India company registration

The prefilled message already asks the five questions. Read the answers first; ask only what is missing.

**First reply (answers given):**
> Hello [first name], thank you for the details. Based on [city], [what the business does] and [number] owners [with / without] owners abroad, a [private limited company / LLP / OPC / partnership] looks like the natural starting point, for these reasons: [one line]. A few more questions:
> 1. Will any owner or shareholder be a foreign company or a foreign national, or an NRI or OCI?
> 2. Do you plan to raise outside investment in the next two years?
> 3. Expected first-year turnover band (below ₹50 lakh, ₹50 lakh to ₹5 crore, above ₹5 crore)?
> 4. Besides registration, do you need GST, payroll, accounting, ROC filings or CFO support?
> 5. Do all directors have a DSC and a PAN (or passport for foreign directors)?

**First reply (blank prefilled lines):**
> Hello [first name], thank you for writing to C S Rushil & Co. To suggest the right structure (private limited, LLP, OPC or another), could you share: 1. the city you will operate from, 2. what the business does, 3. how many owners there will be and whether any live outside India, 4. whether you need GST from day one, 5. when you want to start. CA Rushil C S or a team member will reply with the documents, steps and timeline.

**High fit (foreign shareholder, NRI or OCI owner, funding planned, several services):**
> Thank you. Because [one owner lives abroad / a foreign company will hold shares / you plan to raise funds], the set-up has extra steps: [FDI reporting through FC-GPR within 30 days of allotment / share capital and ESOP planning / GST, TDS and payroll registrations]. Would a 20-minute call with CA Rushil this week help? Evenings IST work for US and Canada time zones. https://calendly.com/ceo-csrushil/30min

**Standard fit (Chennai or Tamil Nadu founder, all owners in India):**
> Thank you, [first name]. Here is the document list for a [structure]: [list]. The steps are name approval, the incorporation filing (SPICe+ for companies), then PAN, TAN and bank account. We can do it online or you can visit us at Anna Nagar. Shall I send a written scope and fee, or would you like a short call first?

**Booking confirmation:**
> Confirmed: [day, date], [time] IST with [CA Rushil C S / name]. Please keep ready: PAN and Aadhaar (Indian directors) or passport and address proof (foreign directors), a proposed name or two, and the registered office address proof. To reschedule, reply here.

**Poor fit (outside Tamil Nadu, single founder, small turnover, all owners in India; score capped at 30):**
> Thank you, [first name]. For a straightforward [private limited / LLP] in [city], our step-by-step guide covers the documents and process: csrushil.com/company-registration-chennai. If you would still like us to handle it online, reply here and we will send a scope. Good luck with the new business.

### 2.6 GST (registration, returns, notices)

**First reply:**
> Hello [first name], thank you for writing to C S Rushil & Co. A few questions:
> 1. Do you already have a GSTIN? If yes, monthly or quarterly filing?
> 2. What does the business do, and the annual turnover band?
> 3. Have you received a notice (which section, and the response date)?
> 4. Who files your returns today, and are they up to date?
> 5. Do you sell on marketplaces, export, or have branches in other states?
> 6. Which city are you in?

**High fit (notice under section 73 or 74A with a date, refund stuck, turnover above ₹5 crore, multi-state):**
> Thank you, [first name]. With [a notice under section [73/74A] due on [date] / a refund held], the reply needs to reconcile your returns with the department's figures and cite the law. Please send the notice and the last year's GSTR-3B and GSTR-1 summaries if you are comfortable, and let us speak for 20 to 30 minutes: https://calendly.com/ceo-csrushil/30min. If the date is very close, tell me and CA Rushil will look at it first.

**Standard fit (new registration, small business monthly returns):**
> Thank you, [first name]. That fits our [GST registration / monthly returns] scope. For returns we prepare GSTR-1 and GSTR-3B from your sales and purchase data and reconcile input tax credit with GSTR-2B each period. Shall I send the document list and a written scope and fee, or would you prefer a short call?

**Booking confirmation:**
> Confirmed: [day, date], [time] IST with [CA Rushil C S / name]. Please keep ready: GSTIN, the notice (if any), and recent return summaries. To reschedule, reply here.

**Poor fit (below threshold with no reason to register, wants a backdated or improper filing):**
> Thank you, [first name]. [From what you describe, GST registration may not be required yet; our guide explains the threshold: csrushil.com/blog/gst-threshold-is-a-trigger. / We are not able to help with that request.] If your situation changes, we are glad to help.

### 2.7 Audit (statutory, tax, internal)

**First reply:**
> Hello [first name], thank you for writing to C S Rushil & Co. To understand the audit:
> 1. Entity type: company, LLP, partnership, proprietorship, trust or society?
> 2. Which audit: statutory audit, tax audit, internal audit, or not sure?
> 3. Financial year, and turnover band?
> 4. Are the books closed and on which software? Who keeps them?
> 5. Is there a current or previous auditor? (For a change of auditor we write to the previous auditor before accepting, as ICAI requires.)
> 6. Any deadline driving this (bank, investor, filing date)?

**High fit (company with a foreign parent, turnover above ₹5 crore, group, internal audit for a growing SME):**
> Thank you, [first name]. For [a statutory audit of a subsidiary with a foreign parent / a group], planning early makes the year-end smoother: the audit calendar, related-party and transfer pricing data, and the parent's reporting dates. Could we speak for 20 to 30 minutes with CA Rushil? https://calendly.com/ceo-csrushil/30min. One point to note: if we keep your books or act as your CFO, we cannot also be your statutory auditor.

**Standard fit (tax audit for a proprietor or firm, small company statutory audit):**
> Thank you, [first name]. We can take this up. The first step is an applicability check and a list of what the audit will need (books, bank statements, fixed assets, statutory payment challans). Shall I send that list with a written scope and fee, or would you prefer a short call?

**Booking confirmation:**
> Confirmed: [day, date], [time] IST with CA Rushil C S. Please keep ready: last audited financial statements, the current trial balance and the previous auditor's contact details if changing auditors. To reschedule, reply here.

**Poor fit (independence conflict, or asked to sign without examining records):**
> Thank you, [first name]. [Because we already keep your books, we cannot act as your auditor; an independent CA should do it.] / [We can only sign a report after examining the records.] If we can help in another way, please let us know.

### 2.8 ROC compliance (companies and LLPs)

**First reply:**
> Hello [first name], thank you for writing to C S Rushil & Co. A few questions:
> 1. Company or LLP? Date of incorporation?
> 2. Which financial years are pending, if any (financial statements, annual return, director KYC, auditor appointment, LLP Form 8 or Form 11)?
> 3. Have you received any ROC notice or seen a status like "Active non-compliant"?
> 4. Who is your statutory auditor, and are the accounts audited for the pending years?
> 5. Any changes coming up: new director, share allotment, registered office move, closure?
> 6. Do you also need GST, TDS or income tax filings handled?

**High fit (several years pending, foreign shareholding, share allotments, strike-off risk, bundled services):**
> Thank you, [first name]. With [several years pending / a foreign shareholder / a planned allotment], the order of filings matters, and additional fees on the MCA portal grow with delay. CA Rushil can map the catch-up and the yearly calendar on a 20 to 30-minute call: https://calendly.com/ceo-csrushil/30min.

**Standard fit (one year's annual filing, small private company):**
> Thank you, [first name]. That fits our annual ROC compliance scope: board and AGM calendar, financial statements filing (AOC-4), annual return (MGT-7 or MGT-7A) and director KYC. Shall I send a written scope and fee with the document list?

**Booking confirmation:**
> Confirmed: [day, date], [time] IST with [CA Rushil C S / name]. Please keep ready: the company's CIN or LLPIN, audited financial statements for the pending years, and director DSC status. To reschedule, reply here.

**Poor fit (wants filings without audited accounts, or a strike-off already ordered and needs litigation counsel):**
> Thank you, [first name]. [Annual filings need audited accounts first; once your auditor signs, we can file.] / [This now needs a tribunal application, where a company law advocate should lead.] We are glad to help with the compliance steps around it.

---

## 3. Sales consultation script (20 to 30 minutes)

Run by CA Rushil for score 60+, otherwise by CA Rushil or a named team member. It is a professional consultation, not a pitch: diagnose, explain, scope. Never promise a result, a refund amount, a turnaround or an outcome before an officer.

### 3.1 Structure

| Minute | Step | What to say or do |
|---|---|---|
| 0 to 2 | Open | "Thank you for your time. I have read your message. I will ask a few questions, explain what applies to you, and at the end tell you what we would do and what it involves. Is that all right?" Confirm the time zone and language (English or Tamil) |
| 2 to 12 | Discovery | Service questions from 3.2. Listen; repeat the facts back in one sentence |
| 12 to 20 | Explain | The law and the steps in plain words; what stays with them or their local adviser; risks of waiting. Use an "Illustration" number if helpful, never a past client |
| 20 to 25 | Scope | Name the scope from `01` section 3. Say what is included and what is not. Mention independence if relevant |
| 25 to 28 | Fees (privately) | See 3.3 |
| 28 to 30 | Next step | "I will send a written proposal with the scope and fee by [day]. Nothing starts until you approve it." Agree how they want to receive it |

### 3.2 Discovery questions by service

| Service | Ask |
|---|---|
| Income tax | Income sources this year and last; any large sale or purchase; regime chosen last year; who filed before; any notice and its date; advance tax paid; foreign assets or accounts |
| NRI tax | Days in India each year for the last few years; country and residence certificate availability; Indian accounts (NRO, NRE, FCNR); property details and buyer status; money to be repatriated and when; local adviser's name and what they need from India |
| US bookkeeping | Software and subscription; accounts and monthly transactions; months behind; payroll provider; 1099 contractors; sales tax states; what the CPA has asked for and by when; who will approve our work |
| Virtual CFO | Revenue, margin and cash position (roughly); who closes the books and when; the decision the owner struggles with; bank facilities; investors and reporting obligations; entities; the parent's calendar |
| Company registration | Business model; owners and residence; shareholding split; funding plans; GST, payroll, IEC needs; registered office; timeline and why |
| GST | Registration type; filing history; ITC reconciliation practice; marketplace or export; notices and sections; who prepares the data |
| Audit | Entity, year, turnover; state of books; previous auditor and reason for change; deadlines; related parties and foreign transactions |
| ROC | Pending years; auditor status; DSCs; upcoming changes; MCA portal status; any notices |

### 3.3 How to explain fees privately

1. **Explain the basis, not a number, until the scope is clear.** "Our fee depends on [transaction volume / number of incomes / entities / the stage of the notice / number of pending years]. From what you have told me, this is a [scope name] engagement."
2. **If asked for a figure on the call:** it is a private conversation with someone who asked, so the CA may give it, then confirm it in the written proposal. Do not put fees in WhatsApp broadcasts, statuses, groups or public posts.
3. **Separate the firm's fee from government fees and tax.** "Separately, there are [government fees on the MCA portal / tax payable / late fees], which go to the government and are not our fee."
4. **Never discount to close, and never compare with another firm's fee.** If the enquirer says another firm charges less: "I understand. What I can do is show exactly what is included so you can compare like with like."
5. **State GST on the fee** ("GST is charged on our fee as applicable") and payment terms as they will appear in the proposal.
6. Check fees against the ICAI recommended minimum scale of fees for the class of city before setting them [VERIFY current ICAI scale].

### 3.4 How to propose a retainer

- Tie it to the trigger: "Most of this year's work came from [missed advance tax / books not reconciled / a late filing]. A [monthly/quarterly] scope prevents that."
- Offer the next scope from `01` section 3 ("Retainer it leads to"), never more than one step up at a time.
- Show the year as a calendar: what happens each month or quarter, who does it, what the client sends.
- Offer a review point: "We review the scope after [three months / the first year end] and adjust."
- If the client prefers one-time work: accept it, deliver it, and raise the retainer once more at delivery.

---

## 4. Follow-up sequences (enquirers only; day 0, 1, 3, 7, then stop)

**Rules:**
- Only for someone who wrote, called or booked first. Never to a number or email the person did not give.
- Use only channels the enquirer used or offered. Email only if they gave an email. SMS only as a fallback when they called from a number without WhatsApp, sent person-to-person from the firm's phone, never through a bulk SMS gateway (commercial bulk SMS in India needs TRAI DLT registration [VERIFY]). Phone call only if they called first or asked to be called.
- **Day 1 is conditional:** send it only if the enquirer asked for something (a document list, a guide) or gave a second channel. Otherwise skip to day 3.
- Stop after day 7. Mark the tracker row "Closed: no reply". If they write again later, start fresh.
- Stop at once if they say no, ask to stop, or go with another firm. Reply once: "Understood, thank you for letting us know. Thank you again."
- Send within office hours in the enquirer's time zone where possible.

### 4.1 Sequence A: enquirer has not answered the qualifying questions

**Day 0 (first reply).** The service script in section 2.

**Day 1 (conditional)**
- WhatsApp: "Hello [first name], as promised, here is [the document list / our guide on [topic]: csrushil.com/[page]]. When you have a moment, the questions in my earlier message will help us suggest the right steps."
- Email. Subject: "Your enquiry about [service]: documents list". Body: "Dear [first name], thank you for contacting C S Rushil & Co. As requested, please find [the document list / a link to our guide on [topic]]. If you can reply with the answers to the questions below, we can suggest the right next step. [questions]. Regards, [name], C S Rushil & Co., Chartered Accountants, Anna Nagar, Chennai. +91 72001 49711."
- SMS: "C S Rushil & Co.: thank you for calling about [service]. Document list sent to [WhatsApp/email]. Reply or call +91 72001 49711 when convenient."
- Phone (only if they asked for a call): "Hello [first name], this is [name] from C S Rushil & Co. You asked us to call about [service]. Is this a good time for five minutes?" If no answer, no voicemail beyond: "This is [name] from C S Rushil & Co., returning your call about [service]. Our number is +91 72001 49711."

**Day 3**
- WhatsApp: "Hello [first name], following up on your enquiry about [service]. If it would help, we can talk it through on a short call instead of typing: [slot 1] or [slot 2] (your time), or book here: https://calendly.com/ceo-csrushil/30min."
- Email. Subject: "Following up: [service]". Body: "Dear [first name], following up on your enquiry about [service]. If it is easier, we can discuss it on a short call; you can choose a time here: https://calendly.com/ceo-csrushil/30min. Regards, [name], C S Rushil & Co."
- SMS: "C S Rushil & Co.: following up on your [service] enquiry. Call +91 72001 49711 or reply to book a short call."
- Phone (only if they called first): one call attempt; same opening as day 1.

**Day 7 (last message)**
- WhatsApp: "Hello [first name], I will close this enquiry for now so we do not keep messaging you. If you would like help with [service] later, just reply here. [If a date applies: Please keep the [notice response / filing] date of [date] in mind.] Thank you, C S Rushil & Co."
- Email. Subject: "Closing your enquiry: [service]". Body: "Dear [first name], we have not heard back, so we will close this enquiry and not follow up further. You are welcome to write to us any time. Regards, [name], C S Rushil & Co."
- SMS: "C S Rushil & Co.: closing your [service] enquiry for now. Reply any time if you need us."
- Phone: none.

Then stop.

### 4.2 Sequence B: consultation booked or held

**Day 0 (booking day):** booking confirmation from section 2.

**Day 1 (the day before the call, or the day after if the call is tomorrow)**
- WhatsApp: "Hello [first name], a reminder of our call on [day] at [time] [your time] / [time] IST. If you can, please keep [documents] ready. Reply here to reschedule."
- Email. Subject: "Reminder: call on [day] at [time]". Body: the same text with the booking details.
- SMS: "C S Rushil & Co.: reminder of our call [day] [time] IST. Reply to reschedule."
- Phone: none.

**If they miss the call (same day):** WhatsApp: "Hello [first name], we missed each other today. Would you like to pick another time? https://calendly.com/ceo-csrushil/30min." Then continue at day 3 below only if they do not reply.

**Day 3 (after the consultation, if the proposal was not yet requested or sent)**
- WhatsApp: "Hello [first name], thank you for the call. As discussed, [summary in one line]. Shall I send the written proposal with the scope and fee?"
- Email. Subject: "Summary of our call: [service]". Body: "Dear [first name], thank you for your time on [day]. Summary: [facts], [what applies], [scope we suggested]. If you would like the written proposal, reply and we will send it. Regards, CA Rushil C S."
- SMS: "C S Rushil & Co.: thank you for the call. Reply YES and we will send the written proposal." (Plain request; not an automated keyword system.)
- Phone: none.

**Day 7 (last message):** as day 7 in Sequence A, with "after our call" added. Then stop.

### 4.3 Sequence C: proposal sent, no decision

**Day 0 (proposal sent)**
- WhatsApp: "Hello [first name], I have sent the proposal for [scope] to [email/this chat]. It sets out what is included, what you keep, the timeline and the fee. Happy to answer any questions."
- Email. Subject: "Proposal: [scope] for [client]". Body: "Dear [first name], please find attached our proposal for [scope]. Work starts once you confirm and the engagement letter is signed. Regards, CA Rushil C S, C S Rushil & Co."
- SMS: "C S Rushil & Co.: proposal for [scope] sent to your [email/WhatsApp]."
- Phone: none.

**Day 1 (conditional: only if they asked a question or asked for a call)**
- WhatsApp: "Hello [first name], on your question about [topic]: [answer]. Let me know if anything else in the proposal needs explaining."
- Email: the same answer, subject "Re: Proposal: [scope]".
- SMS: none.
- Phone (if requested): "Hello [first name], this is CA Rushil. You asked to discuss the proposal. Is now a good time?"

**Day 3**
- WhatsApp: "Hello [first name], checking whether you had a chance to look at the proposal for [scope]. If a part of the scope does not fit, tell me and I will adjust it. [If a date applies: the [notice / filing] date is [date], so starting by [date] would give enough time.]"
- Email. Subject: "Re: Proposal: [scope]". Body: same text.
- SMS: "C S Rushil & Co.: checking on the [scope] proposal. Reply or call +91 72001 49711 with any questions."
- Phone (only if they called before): one call attempt.

**Day 7 (last message)**
- WhatsApp: "Hello [first name], I will close this proposal for now and not follow up further. If you decide to go ahead later, reply here and we will pick it up. Thank you for considering C S Rushil & Co."
- Email. Subject: "Closing: proposal for [scope]". Body: same text.
- SMS: "C S Rushil & Co.: closing the [scope] proposal for now. Reply any time."
- Phone: none.

Then stop. Record the reason if they gave one (tracker column "lost reason").

---

## 5. Private proposal templates

Private documents for someone who asked. Never published. Fee fields stay `[fee]` in this file. Send as PDF by email or WhatsApp, with the engagement letter.

### 5.1 One-time engagement proposal

```
C S Rushil & Co., Chartered Accountants
Old Door No. AP-890, New No. 18, J-Block, 1st Street, 13th Main Rd, Anna Nagar, Chennai 600040
+91 72001 49711

Proposal: [scope name, e.g. NRI Property Sale]
Prepared for: [client name]          Date: [date]          Valid until: [date]
Prepared by: CA Rushil C S

1. Your situation (as you told us)
   [Three to five lines: facts, dates, what prompted the enquiry.]

2. What we will do
   [Numbered inclusions from 01-SEGMENTS-ICP-OFFERS.md, section 3, adapted to the facts.]

3. What you will receive
   [Deliverables: computation, filed return and acknowledgement, certificate, reply, report.]

4. What stays with you (or your local adviser)
   [Client responsibilities: documents, approvals, payments, signatures, e-verification.
    Overseas: "Your [CPA / HMRC agent / BAS or tax agent / FTA tax agent / local
    accountant] prepares and files your [country] return; we provide the Indian figures."]

5. What is not included
   [For example: appeals, representation beyond the first reply, returns for other years,
    legal drafting, home-country filings. Any of these can be added by a separate proposal.]

6. Timeline
   Work starts when we receive the signed engagement letter and the documents listed in
   annexure A. Target dates: [step: date]. Dates set by law or by a notice: [date].
   Delays in documents move our target dates; we will tell you as soon as we see one.

7. Fee
   Professional fee: [fee]
   GST on the fee: as applicable
   Government fees, tax, interest or late fees (paid to the government, not to us): at actuals
   Out-of-pocket costs (courier, notarisation, if any): at actuals, with your approval first
   Payment terms: [terms, e.g. [x]% on acceptance and the balance on delivery]

8. Independence and conflicts
   [Where relevant: "Because we will [keep your books / act as your CFO], we cannot act as
    your statutory auditor. Your audit should be done by an independent CA."]
   [For audits: "Before accepting, we will write to your previous auditor, as the ICAI
    Code of Ethics requires."]

9. Confidentiality and data
   We keep your information confidential and use it only for this engagement. Please do not
   send passwords or OTPs; we will agree a secure way to share documents and access.

10. Acceptance
   To proceed, reply "I accept" by email or WhatsApp and sign the engagement letter.

Annexure A: documents we need
Annexure B: engagement letter (terms of engagement)
```

### 5.2 Monthly retainer proposal

```
C S Rushil & Co., Chartered Accountants
[address and phone as above]

Proposal: [retainer scope, e.g. Virtual CFO Growth / Bookkeeping Growth / GST Returns and TDS]
Prepared for: [client name]          Date: [date]          Valid until: [date]
Prepared by: CA Rushil C S

1. Why a retainer
   [Two lines tying it to the trigger: what went wrong or what is coming.]

2. Monthly scope
   [Inclusions from 01, section 3, as a numbered list.]

3. Quarterly and annual scope
   [Advance tax, TDS statements, annual return, year-end package, board pack, audit
    coordination, as applicable.]

4. Your monthly calendar
   | When              | You send                    | We deliver                        |
   | By day [x]        | [bank statements, invoices] | [reconciled books / returns]      |
   | By day [y]        | [approvals]                 | [MIS / filed returns]             |
   | Quarterly         | [ ]                         | [ ]                               |
   | Year end          | [ ]                         | [ ]                               |

5. What stays with you (or your local adviser)
   [As in 5.1, section 4.]

6. Not included (can be added later)
   [For example: notices, audits by us where independence prevents it, new registrations,
    catch-up periods before [date].]

7. Volume band and changes
   This scope assumes [volume band: transactions, entities, employees]. If volume moves
   outside the band for two months in a row, we will propose a revised scope before any
   change in fee.

8. Fee
   Monthly fee: [fee]
   One-time onboarding or catch-up (if any): [fee]
   GST on the fee: as applicable
   Government fees and taxes: at actuals
   Billing: [monthly in advance / in arrears], payment within [days] of invoice

9. Term, review and exit
   Starts on [date]. We review the scope with you after [three months] and at each year end.
   Either side can end the retainer with [notice period] written notice; we hand over all
   records and working files on exit.

10. Independence, confidentiality and data
   [As in 5.1, sections 8 and 9. For overseas clients: "We work inside your own
    [software] under named logins you can remove at any time."]

11. Acceptance
   Reply "I accept" and sign the engagement letter. Onboarding checklist follows the same day.

Annexure A: onboarding checklist
Annexure B: engagement letter (terms of engagement)
```

---

## 6. CRM lead scoring (0 to 100)

One score for every service, recorded in the tracker when the second reply is sent. It sets the order and the person who replies, not whether someone gets a reply. The registration score in `08-ENQUIRY-SCORING.md` maps into it (crosswalk below), so the tracker keeps one score column.

### 6.1 Factors and points

| Factor | Max | Points |
|---|---|---|
| Service | 15 | Virtual CFO, India Entry, CPA Support, Bookkeeping Growth, foreign or NRI company registration: 15. Notice Defence, GST notice, Tax Audit, Statutory Audit, NRI Property Sale, Capital-Gains Advisory, ROC catch-up: 12. Business Tax, GST Returns, TDS, Bookkeeping Lite, Catch-Up Books, NRI Investment Income, Returning NRI, Chennai company registration: 9. ITR with Review, NRI ITR Essential, NRI Repatriation, NRI DTAA: 6. Single registrations (DSC, Udyam, FSSAI, IEC): 3. Not offered: 0 |
| Geography | 10 | US, UK, Singapore, UAE, Australia, Canada, Europe or Gulf company: 10. Chennai: 8. Rest of Tamil Nadu: 7. NRI individual anywhere: 6. Rest of India: 4 |
| Business type | 10 | Foreign-owned company or group: 10. Funded startup or company above ₹5 crore turnover: 8. CPA or accounting practice: 8. Company or LLP below ₹5 crore: 6. Firm, proprietor or professional: 4. Individual (HNI or several income types): 4. Individual (simple): 2 |
| Urgency | 10 | Notice, statutory or bank date within 15 days: 10. Within 16 to 45 days: 6. Planned, no date: 2 |
| Budget band (stated or implied by turnover or volume) | 10 | Turnover above ₹5 crore or overseas business: 10. ₹50 lakh to ₹5 crore: 6. Below ₹50 lakh: 3. Price-only questions in the first message: 0 |
| Deal value band (private bands V1 to V4 set by the owner in the sheet, no amounts here) | 10 | V4: 10. V3: 7. V2: 4. V1: 2 |
| Retainer potential | 15 | Monthly work likely: 15. Quarterly: 10. Annual: 6. One-off: 2 |
| Decision-maker | 8 | Owner, founder, director, partner or the individual taxpayer: 8. Finance head who recommends: 5. Assistant or relative gathering information: 2 |
| Timeline to decide | 6 | This week: 6. This month: 4. This quarter: 2. Later or unknown: 0 |
| Source | 6 | Referral from an existing client or a professional contact: 6. AI assistant (ChatGPT, Perplexity, Gemini, Copilot): 5. Google organic or Maps: 4. Returning client: 6. Other or unknown: 2 |

**Floors and caps (carried over from `08-ENQUIRY-SCORING.md`):**
- Chennai or Tamil Nadu enquiry: floor of 40.
- Registration enquiry from elsewhere in India, all owners in India, turnover below ₹50 lakh: cap of 30.
- Service not offered (US individual return, home-country filing, IRS representation): score 0, tag "not-offered", polite close.

### 6.2 Crosswalk from the registration score

| `08` signal | Universal factor |
|---|---|
| Foreign company or foreign national shareholder (30) | Service 15, geography 10, business type 10 |
| NRI or OCI owner (20) | Service 15, geography 6 |
| Turnover band (20 or 10) | Budget band 10 or 6 |
| Extra services (10 each, up to 20) | Retainer potential 15 or 10 |
| Private limited or LLP (10) | Business type 6 |
| Start this month (10) | Timeline 4 to 6 |

### 6.3 Tiers and reply rules

| Tier | Score | Who replies | Reply time (business hours, Monday to Saturday, 9:30 AM to 6:30 PM IST) | Next step |
|---|---|---|---|---|
| A | 60 to 100 | CA Rushil personally | Within the hour | Offer the 20 to 30-minute consultation the same day |
| B | 40 to 59 | First responder, CA reviews | Same working day | Offer a call or send scope |
| C | 20 to 39 | First responder | Same working day | Document list or guide link; call if they ask |
| D | 0 to 19 | First responder | Same working day | Polite close or pointer to a guide |

Messages arriving outside hours get the away message, then the reply standard applies from 9:30 AM IST on the next working day, A tier first.

### 6.4 Tags

Service: `itr`, `business-tax`, `capital-gains`, `it-notice`, `tds`, `tax-audit`, `stat-audit`, `gst-returns`, `gst-notice`, `roc`, `vcfo`, `bookkeeping`, `catch-up`, `cpa-support`, `india-entry`, `co-reg`, `nri-itr`, `nri-property`, `nri-repatriation`, `nri-dtaa`, `rnor`, `nri-business`.
Market: `chennai`, `tn`, `india`, `us`, `uk`, `uae`, `sg`, `au`, `ca`, `eu`, `gcc`.
Status and handling: `notice-dated`, `foreign-shareholder`, `nri-owner`, `funded`, `multi-entity`, `independence-check`, `not-offered`, `returning-client`, `referral`, `ai-source`, `evening-ist`, `tamil`.

---

## 7. Pipeline and the owner's tracker

### 7.1 Pipeline stages

| Stage | Enters when | Leaves when |
|---|---|---|
| Lead | A WhatsApp message, call or booking arrives | First reply sent |
| Replied | First reply sent | Enquirer answers the qualifying questions, or day 7 passes |
| Qualified | Answers recorded and scored | Consultation booked, or scope sent directly (standard fit) |
| Consult booked | Slot confirmed | Call held or missed |
| Consult done | Call held, notes recorded | Proposal sent |
| Proposal | Proposal sent | Accepted, declined, or follow-up starts |
| Follow-up | Day 1, 3 or 7 of a sequence | Reply received, or day 7 closes it |
| Won | Proposal accepted | Engagement letter signed and checklist sent |
| Onboarding | Engagement letter signed | First deliverable sent |
| Retainer | Recurring scope accepted | Retainer ends (record exit reason) |
| Closed | No reply after day 7, declined, not offered, or poor fit | Only reopens if they write again |

### 7.2 Google Sheet columns (the site stores nothing)

One row per enquiry. Private sheet, shared only with the people who reply. Never copied into this repository.

| # | Column | Notes |
|---|---|---|
| 1 | Enquiry ID | Date plus a running number |
| 2 | Date and time received (IST) | |
| 3 | Channel | WhatsApp, call, booking link, email, walk-in |
| 4 | Page | From the "(Sent from csrushil.com/...)" line |
| 5 | Source | Ask every time: Google, ChatGPT or other AI, referral, returning, other |
| 6 | What they searched or asked | Their words |
| 7 | Name | |
| 8 | Contact | WhatsApp number; email only if given |
| 9 | Country and city | |
| 10 | Time zone | |
| 11 | Language | English or Tamil |
| 12 | Service (primary) | Scope name from `01` section 3 |
| 13 | Other services wanted | |
| 14 | Client type | Individual, NRI, proprietor, firm, LLP, company, foreign company, CPA firm |
| 15 | Turnover or volume band | |
| 16 | Urgency date | Notice or filing date if any |
| 17 | Decision-maker | Yes, recommends, gathering information |
| 18 | Score factors (10 columns) | One column per factor in 6.1 |
| 19 | Score | Sum, with floor or cap applied |
| 20 | Tier | A, B, C, D |
| 21 | Tags | From 6.4 |
| 22 | Stage | From 7.1 |
| 23 | First reply time (minutes) | Within business hours |
| 24 | Replied by | |
| 25 | Consult date | |
| 26 | Proposal date | |
| 27 | Deal value band | V1 to V4 (amounts only in the owner's private key) |
| 28 | Retainer proposed | Yes or no, which scope |
| 29 | Outcome | Won, lost, closed no reply, not offered |
| 30 | Lost reason | Their words where given |
| 31 | Next action and date | |
| 32 | Independence check done | For audit, bookkeeping and CFO |
| 33 | Notes | No passwords, PAN, Aadhaar or bank numbers in the sheet |

**Personal data:** collect only what the enquiry needs, keep the sheet access-restricted, and delete or anonymise closed rows after a period the owner sets. Check the Digital Personal Data Protection Act, 2023 and its rules for notice and retention duties as they come into force [VERIFY].

---

## 8. Sales workflow

### 8.1 Who does what

Team size is not a published fact, so roles are named, not people. "First responder" is whoever the owner names under O-DESK (open in `COMPANY-REGISTRATION-LEADS-STRATEGY-2026-12.md`).

| Role | Does |
|---|---|
| First responder | Watches WhatsApp in business hours; sends first replies and booking messages; adds and scores the tracker row; runs follow-up sequences; sends onboarding checklists |
| CA Rushil C S | Replies personally to tier A; runs consultations for tier A and complex tier B; sets every fee; signs proposals and engagement letters; makes independence and acceptance decisions; signs all certificates and reports |
| Whoever does the work | Records first deliverable date; flags retainer moments to CA Rushil |

### 8.2 Response-time standards

| Situation | Standard |
|---|---|
| Any enquiry in business hours | Reply the same working day |
| Score 60+ in business hours | CA Rushil replies within the hour |
| Enquiry outside hours | Away message; reply from 9:30 AM IST next working day, tier A first |
| Notice with a response date within 7 days | CA Rushil sees it the same day, whatever the score |
| US and Canada enquirers | Offer evening IST slots (US morning) |
| Proposal after a consultation | Internal target of 1 working day; not promised to the client |

These are internal service standards for replying, not turnaround promises for the work, and are not to be published as guarantees.

### 8.3 Weekly review (every Monday, 15 minutes, alongside the scoreboard in `seo/progress/2026-11-30-daily-enquiries-plan.md`)

| Check | Today's baseline | Source |
|---|---|---|
| Enquiries last week, by service and market | 0.30 a day (about 2 a week) across all services | Tracker |
| Share with source recorded | 7 of 15 so far | Tracker column 5 |
| Tier A enquiries and median first-reply time | Not recorded yet | Tracker columns 20 and 23 |
| Enquiry to consult, consult to proposal, proposal to won | 9 of 15 enquiries won (60%) to 24 Nov; stage rates not recorded yet | Tracker column 22 |
| Retainers proposed and accepted | Not recorded yet | Tracker column 28 |
| Sequences that reached day 7 without reply | Not recorded yet | Tracker |
| Lost reasons this week | 3 "not interested", reasons not recorded | Tracker column 30 |
| AI-sourced enquiries | 2 of 7 attributed deals | Tracker column 5 |

Actions from the review: fix the script step where most enquiries stall; ask the next AI-sourced client what they asked and add it to `seo/AI-VISIBILITY-LOG.md`; check that no follow-up went past day 7.

Targets, if the owner sets any, sit next to these baselines and are targets, not forecasts.

---

## 9. Owner decisions from this file

| Code | Decision |
|---|---|
| O-DESK (open) | Who is the first responder, and who covers when CA Rushil is in meetings |
| O-FOLLOWUP (new) | Keep the day 0, 1, 3, 7 cadence with day 1 conditional, or the stricter "one reminder after 2 working days, then stop" in `08-ENQUIRY-SCORING.md` |
| O-PREFILL (new) | Approve the prefilled question sets in 1.3 (code change to `src/components/WhatsAppEnquiry.tsx`, push approval needed) |
| O-FREE (open) | Consultation wording; this file never uses "free" |
| O-VALUE-BANDS (new) | Define deal value bands V1 to V4 in the private sheet |
| O-CONSULT-LENGTH (new) | The site advertises a 15-minute consultation and the Calendly event is a 30-minute slot; confirm the 20 to 30-minute consultation for tier A and keep 15 minutes as the standard first call |
| O-INDEPENDENCE (new, shared with `01`) | Confirm the wording on bookkeeping or CFO work and audit for the same client |
