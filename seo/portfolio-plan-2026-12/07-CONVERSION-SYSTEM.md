# 07. Conversion system: from a page view to a signed client (4 Dec 2026)

Part of `seo/portfolio-plan-2026-12/`. Answers Part B, section 8 of `seo/prompts/MASTER-PROMPT-PORTFOLIO-SEO-RECONCILED-2026-12.md`. The locked rules in `seo/CONTEXT-PROMPT.md` win over anything here.

**This file is in a public repository.** It holds rules, scripts and counts only. Fees, client names, phone numbers and deal values live in the owner's private tracker and private proposals. Where a proposal needs a fee, this file writes `[fee]`.

**It builds on, and does not repeat:**

| Existing file | What it already covers | What this file adds |
|---|---|---|
| `seo/growth-system-2026-12/02-WHATSAPP-CRM-SALES.md` | Funnel stages, eight service reply scripts, consultation script, follow-up texts, proposal templates, universal 0 to 100 score, pipeline, tracker columns | CTA plan by page type; the prefill gaps found in the code today; a day 0, 2, 7 cadence that settles decision O-FOLLOWUP; discovery questions for India entry, UK practices and walk-ins; objection handling; DPDP notes; the build list |
| `seo/company-registration/08-ENQUIRY-SCORING.md` | Registration score and reply rule | A definition of "qualified lead" for the weekly report (file 09) |
| `src/components/WhatsAppEnquiry.tsx`, `ContactBar.tsx`, `CTASection.tsx`, `EnquiryCard.tsx`, `PageHero.tsx`, `CrossBorderSteps.tsx`, `CalcWhatsApp.tsx`, `src/lib/service-for-path.ts` | What the site does today | Read on 4 Dec 2026; findings in sections 1 and 3 |

Status words used below: **exists** means I saw it in the code or on the live site on 4 Dec 2026. **Proposed** means it is not built and needs the owner's go-ahead (code changes also need push approval).

---

## 1. How enquiries reach the firm today (exists)

| Route | Where on the site | What happens | Tracked? |
|---|---|---|---|
| WhatsApp enquiry modal | Page hero, CTA section, enquiry card, homepage service groups, mobile bottom bar, desktop floating buttons | Opens a ready-typed message the visitor can edit, then opens WhatsApp. Never opens on its own | Code sends `enquiry_open` and `whatsapp_click` to GA4, but GA4 is not loaded on the live site (file 09, section 1) |
| Plain WhatsApp link | Homepage hero button (`app/page.tsx`, placement `home-hero`) | Opens WhatsApp with **no message at all** | Same as above |
| Short WhatsApp link | `CrossBorderSteps` on the six India-entry pages | Message: "Hi, I'd like a 15-minute scoping call about [service]." No page line, no questions | Same |
| Calculator result | 7 tools | Message carries the visitor's scenario and result ("Send this result to a CA") | Code sends `calculator_lead_click` |
| Phone | Hero, CTA section, card, bars, modal | `tel:` link | Code sends `call_click` |
| Booking | Hero, CTA section, card, bars, cross-border block; inline embed on `/contact` | Calendly `ceo-csrushil/30min`. Links carry `utm_source=website&utm_medium=cta&utm_campaign=<page slug>` (seen live on the homepage); the embed carries `utm_campaign=contact` | Code sends `consultation_booking_click`; Calendly keeps the UTM on the booking |
| Email | Footer and contact page | `mailto:` | Code sends `email_click` |
| Web form | Retired | `/api/leads` returns 410 | Nothing stored |

Every modal message ends with "(Sent from csrushil.com/<page>)", so the first responder can read the page from the chat. The plain homepage link and the cross-border link do not, so those chats arrive with no page.

---

## 2. CTA plan by page type

### 2.1 Rules for every CTA (ICAI and house rules)

- The visitor acts first. No pop-ups, no auto-opening chat, no exit-intent boxes, no timed overlays, no cold messages. The bars that exist are always visible and never open by themselves; keep it that way.
- Neutral labels only: "Enquire on WhatsApp", "Book a 15-minute consultation", "Call +91 72001 49711", "Send this result to a CA". Never "free", "limited slots", "guaranteed", "lowest fee", "No. 1", or a fee or "from" amount. "Free" stays out until decision O-FREE.
- No testimonials, client names or results beside a CTA. The Google reviews block that exists shows reviews clients posted themselves; add nothing to it.
- One office. Location CTAs say "Visit us at J-Block, Anna Nagar" or "served online"; never imply a branch.
- Languages: English and Tamil. A line such as "Talk to us in English or Tamil" is allowed next to a CTA.

### 2.2 Matrix

| Page type (examples) | Primary CTA | Secondary CTA | Placement | Exists today | Gap and proposed change |
|---|---|---|---|---|---|
| **Homepage** `/` | WhatsApp enquiry with topic picks | Booking, then call | Hero (picks card on the right, three buttons under the H1); after each service group; closing CTA band; bars | Hero card with 8 topic picks; three hero buttons; service-group buttons; closing band without the card; bars | The hero WhatsApp button is a plain link with no text and no page line. **Proposed:** make it open the enquiry modal like every other WhatsApp button (P1) |
| **Service page** (`/gst-notice-reply-chennai`, `/statutory-audit-chennai`, `/virtual-cfo-services`) | WhatsApp enquiry carrying the service name | Booking for complex work (notices, audit, CFO); call for Chennai visitors | Hero; after the "how it works" or process section; CTA section with the card; bars | Hero and CTA section pass the service; bars use `serviceForPath()` | Only registration services get qualifying questions; all others get a one-line message. **Proposed:** family prefills (section 3, P2) |
| **NRI page** (`/nri-tax-services-uk`, `/nri-property-sale-tds-chennai`, `/form-15ca-15cb-chennai`) | WhatsApp enquiry (works across time zones, the channel NRIs already use with family) | Booking with a time-zone line: "Pick a slot; Calendly shows your local time. Evening IST slots suit the US and Canada" | Hero; after the steps or documents table; CTA section; bars | Same components as service pages; one-line message | **Proposed:** NRI prefill (section 3) and the time-zone line under the booking button (P3) |
| **India-entry page** (`/india-subsidiary-for-uk-companies`, `/company-registration-india-for-foreigners`, `/eor-vs-subsidiary-india`, `/fema-rbi-compliance`) | Booking: a scoping call suits a company buyer who plans in a calendar | WhatsApp enquiry; email for corporate buyers who do not use WhatsApp at work | Hero; the cross-border steps block; CTA section; bars | Hero modal asks the five registration questions on the four subsidiary pages and the foreigners page; `CrossBorderSteps` sends a short message without them; EOR and FEMA pages get the one-line message (the regex excludes "eor vs" and "compliance") | **Proposed:** route `CrossBorderSteps` through `enquiryMessage()` (P4); India-entry prefill with parent-country line (section 3); show the email address beside the booking button on these pages only (P5) |
| **Guide** (`/blog/...`) | WhatsApp enquiry about the guide's topic | Link to the matching service page and the matching tool (internal links, not a hard sell) | One box after the direct answer or the main table; the closing CTA section; bars | Only the closing CTA section (topic picks) and the bars. `serviceForPath()` returns nothing for `/blog/...`, so the message is "I'd like to speak to a chartered accountant" plus the page line | **Proposed:** a quiet in-article box, "Have a question about this? Ask a CA on WhatsApp", passing the parent service so the family prefill applies (P6). Keep one box per guide; the guide must stay useful without it |
| **Tool** (`/tools/...`) | "Send this result to a CA on WhatsApp" under the result | Booking; link to the service page | Under the result; closing CTA band | Exists on all 7 tools; message carries the scenario | Working well. Add no more CTAs. See section 10 on trimming what goes to GA4 |
| **Area page** (`/chartered-accountant-<area>-chennai`, 20 pages) | Call or WhatsApp; nearby people often phone | "Get directions to our Anna Nagar office" (Google Maps link) | Hero; after the "how to reach us" section; CTA section; bars | Hero and CTA section pass "CA services in [area]", which gives the one-line message. No directions button on the page; the footer Maps link is untracked | **Proposed:** a directions button with the `directions_click` event (P7, file 09); local prefill (section 3) |

Tamil Nadu city pages (company registration) behave like service pages and already get the registration questions. GST litigation and income tax city pages get the one-line message today; the family prefills in section 3 cover them once P2 is built.

---

## 3. WhatsApp prefilled questions: only the gaps

### 3.1 What `enquiryMessage()` already does (exists)

- **Registration set (five lines):** city, what the business does, number of owners and whether any live abroad, GST from day one, when to start. Applies when the service name matches `company|llp|opc|partnership|proprietorship|incorporation|subsidiary` and not `bookkeeping|compliance|eor vs`. That covers the seven registration services, the four India subsidiary pages, the foreigners page, the 16 Tamil Nadu city pages, and the homepage picks "Company registration" and "Setting up an Indian company from abroad".
- **Everything else:** "Hi C S Rushil & Co., I'm interested in [service]. Please share the next steps." plus the page line.
- **No page at all** (homepage, guides, tools, contact) from the bars: "I'd like to speak to a chartered accountant." plus the page line.

### 3.2 Gaps found in the code

| # | Gap | Effect |
|---|---|---|
| G1 | Income tax, NRI, GST, audit, ROC, bookkeeping, CPA support and virtual CFO pages get the one-line message | Every qualifying question waits for the first reply; slower first reply and more drop-off |
| G2 | India-entry pages ask the registration questions but not the parent company's country or whether it will hold the shares | The biggest scoring signal (foreign company shareholder, 30 points in `08`) is not asked up front |
| G3 | `FEMA & RBI Compliance`, `India Subsidiary Compliance & CFO` and `EOR vs Subsidiary in India` are excluded by the regex | They get the one-line message although they are India-entry buyers |
| G4 | `CrossBorderSteps` and the homepage hero WhatsApp button bypass `enquiryMessage()` | No page line and no questions; the chat cannot be tied to a page |
| G5 | Guides and area pages produce general messages | The first responder must ask what the visitor needs |

### 3.3 Proposed lines (decision O-PREFILL; reuse `02` section 1.3 with these changes)

Keep each set to four lines or fewer, keep the page line, and never ask for PAN, Aadhaar, passport numbers, bank details, portal logins or OTPs.

| Family (how to match) | Lines to add after "I'm interested in [service]." | Change from `02` section 1.3 |
|---|---|---|
| Income tax, notices, HNI, TDS (`income tax|itr|tds|assessment|hni|tax consultant`) | "For me or for a business:" / "Incomes involved (salary, business, capital gains, rent, foreign):" / "Notice received (yes/no, reply date):" / "Tax year(s):" | Adds "for me or for a business", the first branch in the `02` script |
| NRI (`nri|15ca|15cb`) | "Country I live in, and my time zone:" / "What I need (return, property sale, sending money abroad, treaty claim, moving back):" / "Approximate timing:" | Adds time zone, so the reply can offer slots straight away |
| GST (`gst`) | "GSTIN held (yes/no), monthly or quarterly:" / "Notice received (yes/no, section and reply date):" / "Annual turnover band:" | Adds section and reply date, which set urgency points |
| Audit and ROC (`audit|roc|annual compliance`) | "Entity type (company, LLP, firm, trust):" / "Financial year:" / "Current auditor or filer (yes/no):" | Unchanged |
| Bookkeeping, CPA and UK practice support (`bookkeeping|outsourc|cpa|accounting`) | "Country and software (QuickBooks, Xero, other):" / "For my own business or for my firm's clients:" / "Monthly transactions, roughly:" / "Up to date, or months behind:" | Adds "own business or clients", which separates CPA support from small-business bookkeeping |
| Virtual CFO and subsidiary CFO (`cfo|management consultancy`) | "What the business does and turnover band:" / "Who keeps the books today:" / "What prompted this (raise, bank, cash, group reporting):" | Unchanged; also catches `India Subsidiary Compliance & CFO` (G3) |
| India entry (`subsidiary|foreign|fema|eor`) | The five registration lines, plus "Parent company country, and will it hold the shares (yes/no/not sure):" | New (G2, G3). EOR and FEMA pages use only the parent line and "What you need (set up, FDI reporting, compliance, not sure):" |
| Area pages and general picks | "What I need help with (GST, income tax, company, audit, other):" / "I prefer (WhatsApp, call, visit Anna Nagar), in (English/Tamil):" | New (G5) |
| Guides (once P6 passes the parent service) | The parent service's family set | New (G5) |

Measure the effect before and after (file 09, test C5): share of chats where the visitor filled at least two lines, first-reply time, and share scored 40 or more.

---

## 4. Lead scoring (reuse; do not create a third score)

- **Use the universal 0 to 100 score in `02` section 6.1**, with the floors and caps carried over from `08` (Chennai and Tamil Nadu floor of 40; small all-India registration capped at 30; services not offered score 0). The crosswalk in `02` section 6.2 keeps one score column.
- **Retire the old form score.** `scoreLead()` in `src/lib/leads.ts` (tiers at 60 and 35, built for the retired form) still sorts the old rows at `/admin`. Do not use it for new enquiries.
- **Qualified lead (definition for the weekly report):** score 40 or more (tiers A and B in `02` section 6.3), for a service the firm offers, with the decision-maker or the person who recommends reachable. Everything else is an enquiry but not a qualified lead.
- **Read the page line before scoring.** It tells you the service (Service factor) and often the market (`-uk`, `-usa`, `-uae`, `-singapore` in the slug). A calculator message tells you the scenario: a GST appeal date or a TDS default date within 15 days earns the full Urgency points.
- **Ask the source every time** ("How did you find us: Google, Google Maps, ChatGPT or another AI tool, a referral, other?"). Source is recorded for only 7 of 15 tracker rows to 24 Nov 2026 (`seo/progress/2026-11-30-daily-enquiries-plan.md`). Without it, file 09 cannot tell which channel pays.

---

## 5. Follow-up sequence: day 0, 2 and 7 (settles O-FOLLOWUP, subject to the owner's OK)

`02` offers day 0, 1, 3, 7; `08` says one reminder after two working days, then stop. **Day 0, 2, 7 meets both:** day 2 is the single reminder, day 7 is a closing note that asks nothing. Owner to confirm.

**Rules (unchanged from `02` section 4):** only people who wrote, called or booked first; only on channels they used or gave; office hours in their time zone; stop at once on "no" or "stop"; after day 7, mark "Closed: no reply" and start fresh only if they write again. Day counts are working days.

| Sequence | Day 0 | Day 2 | Day 7 (last) |
|---|---|---|---|
| **A. Questions not answered** | First reply: the service script in `02` section 2 | "Hello [first name], following up on your enquiry about [service]. If typing is a bother, we can talk it through on a short call: https://calendly.com/ceo-csrushil/30min, or tell me a time that suits you." | "Hello [first name], I will close this enquiry for now so we do not keep messaging you. If you need help with [service] later, just reply here. [If a date applies: please keep the date of [date] in mind.]" |
| **B. Consultation booked** | Booking confirmation (`02` section 2) | Reminder the day before the call (replaces day 2 if the call is sooner). If the call is missed: one message the same day with the booking link | After the call, if no proposal was asked for: "Thank you for the call. Shall I send the written proposal with the scope?" On day 7 with no reply, close as in A |
| **C. Proposal sent** | "I have sent the proposal for [scope]. It sets out what is included, what stays with you, the timeline and the fee. Happy to answer questions." | "Checking whether you had a chance to look at the proposal. If part of the scope does not fit, tell me and I will adjust it." | "I will close this proposal for now and not follow up further. If you decide to go ahead later, reply here." Record the lost reason if given |

**Email follow-up:** only if the enquirer gave an email address. Same days, same words, from admin@csrushil.com, signed with the sender's name, "C S Rushil & Co., Chartered Accountants, Anna Nagar, Chennai, +91 72001 49711". Subject lines: "Your enquiry about [service]", "Following up: [service]", "Closing your enquiry: [service]". No newsletters, no adding the address to any list, no tracking pixels.

**Never:** a WhatsApp broadcast, a status post, a group, a bought list, SMS through a bulk gateway, or a message to anyone who did not write first.

---

## 6. Discovery-call question set

### 6.1 Core questions for every first consultation (15 minutes; the site advertises 15 and the Calendly slot is 30, see O-CONSULT-LENGTH)

1. "In one or two lines, what do you need, and what made you look for help now?"
2. "Is this for you personally, a business in India, or a company abroad?"
3. "Where are you based, and which time zone suits for calls?"
4. "Is there a date driving this: a notice reply date, a filing date, a bank or investor date?"
5. "Who handles this today, and what has been done so far?"
6. "Which documents do you already have?" (Name them; do not ask for them to be sent before the engagement letter, except the notice itself if they offer it.)
7. "Who else decides on this?"
8. "Is this one-time, or do you also need monthly or yearly work (GST, TDS, books, ROC, CFO)?"
9. "Would you like to continue in English or Tamil?"
10. "How did you find us?"

Close with what applies, what stays with the client or their local adviser, and the next step: "I will send a written proposal with the scope and fee. Nothing starts until you approve it."

### 6.2 Service questions

Income tax, NRI, US bookkeeping, virtual CFO, company registration, GST, audit and ROC: use `02` section 3.2. Three families are missing there:

| Family | Add these |
|---|---|
| India entry (subsidiary, foreign company set-up, EOR versus subsidiary, FEMA) | Parent company country and legal form; who will hold the shares and in what split; will any director live in India (a resident director is required for a company); planned activity in India and first hires; how money will come in (share capital, loan) and when; who reports to the parent and on what calendar; transfer pricing between India and the parent; does the parent have Indian advisers already |
| UK accounting practices (outsourced bookkeeping and preparation) | Practice software (Xero, QuickBooks, IRIS, other) and how many client files; work types (bookkeeping, VAT workings, year-end accounts preparation); review and sign-off stays with the practice and its HMRC agent registration; data access method and named logins; peak months; a pilot of one or two files first |
| Walk-in or local caller (area pages) | Which area they are in; whether they want to visit J-Block, Anna Nagar or work online; the nearest landmark or Metro (Thirumangalam, Green Line) for directions; which service, then the family questions |

---

## 7. Proposal outline (private document; fees appear only here)

Use the templates in `02` section 5.1 (one-time) and 5.2 (retainer). The outline, with three additions:

1. Your situation, as you told us
2. What we will do (numbered scope)
3. What you will receive
4. What stays with you or your local adviser (overseas: the local CPA, EA, HMRC agent, BAS or tax agent, or FTA tax agent files the local return)
5. What is not included
6. Timeline (dates set by law or a notice; our target dates move if documents arrive late)
7. Fee: professional fee `[fee]`, GST on the fee as applicable, government fees and taxes at actuals, payment terms
8. Independence and conflicts (books or CFO work means another CA audits; previous-auditor letter for audits)
9. **Addition: documents and access.** How documents are shared (a folder the client controls, or email), named logins for software, no passwords or OTPs on WhatsApp
10. **Addition: personal data.** What personal data we hold for this engagement, why, who can see it, how long we keep it, and how to ask for a copy or correction (section 10)
11. **Addition: language and contact.** English or Tamil; the named person who replies; office hours IST
12. Acceptance and the engagement letter

**Fees never appear** on any page, schema, GBP post, WhatsApp status or broadcast, social post or public document. A private reply to someone who asked is fine (`02` section 3.3). Government fees may be stated on the site only with the official source.

---

## 8. Objection handling

Answer with facts and process. Never guarantee an outcome, never compare with a named firm, never offer a discount to close.

| What they say | Reply (in your own words) |
|---|---|
| "Another firm quoted less." | "I understand. Let me show you exactly what our scope includes and what it does not, so you can compare like with like." Never discuss the other firm |
| "Can you send the fee now, on WhatsApp?" | Give the basis first ("it depends on the number of incomes, years and whether a notice is involved"). Once the scope is clear, a private figure to the person who asked is fine; confirm it in the written proposal |
| "Is the first consultation free?" | Until O-FREE is decided: "The first consultation is to understand your case and tell you what applies. Any fee for work is agreed in writing before anything starts." Do not use the word "free" |
| "Can you guarantee the notice will be dropped or the refund will come?" | "No one can promise an officer's decision. What we can do is reply on time, reconcile the figures and cite the law. I will tell you the risks as I see them." |
| "Do you have reviews or clients like me?" | "Our Google profile shows reviews clients chose to post. We do not share other clients' details. I can walk you through how we would handle a case like yours, step by step." |
| "Your firm is new." | State facts only: founded in 2024, led by CA Rushil C S, a practising chartered accountant with the ICAI FAFD certificate. No team size, no client counts, no years of experience beyond the facts |
| "I am abroad. How does this work remotely?" | Engagement letter first; calls in their time zone; documents through a folder they control; named logins they can remove; their local adviser keeps the local return |
| "Can you file my US (or UK) return?" | "We do not file US returns for individuals or represent anyone before the IRS. For US CPA firms we prepare and support; the CPA reviews and files." Same pattern for the UK and other countries |
| "I need it done today." | No turnaround promise. "Send me the notice and I will tell you the earliest safe step once I have seen it." A notice with a reply date within 7 days reaches CA Rushil the same day (`02` section 8.2) |
| "I will do it myself with your guide or calculator." | "Please do; that is why they are there. If you want a CA to check the result before you file, send it here." |
| "Do you speak Tamil?" | "Yes. We work in English and Tamil." |
| "What happens to my details?" | Section 10 notice line |

---

## 9. CRM stages

Use the 11 stages in `02` section 7.1 (Lead, Replied, Qualified, Consult booked, Consult done, Proposal, Follow-up, Won, Onboarding, Retainer, Closed) and the tracker columns in `02` section 7.2. How they map to everything else:

| `02` stage | WhatsApp Business label | Weekly chain report row (file 09) | Old `/admin` status (historic rows only) |
|---|---|---|---|
| Lead | New | WhatsApp enquiries, calls, bookings | new |
| Replied | Replied | (none) | contacted |
| Qualified | Qualified A or Qualified B | Qualified leads | contacted |
| Consult booked | Call booked | Bookings | meeting_booked |
| Consult done | Call done | Consultations | meeting_booked |
| Proposal, Follow-up | Proposal sent | Proposals | meeting_booked |
| Won, Onboarding | Won | Clients | won |
| Retainer | Retainer | Recurring revenue (count and band; amounts private) | won |
| Closed | Closed | (none; record the lost reason) | lost |

Add a service label as well (Income tax, GST, Company, Audit, NRI, India entry, Virtual CFO, Bookkeeping), as `seo/KPI-DASHBOARD.md` already suggests, so the weekly count can be split by service.

---

## 10. Consent and data protection (DPDP Act 2023)

The Digital Personal Data Protection Act, 2023 applies to personal data the firm collects in digital form, including WhatsApp chats, call logs, Calendly bookings and the tracker. Its rules are being brought into force in phases; check the current commencement dates and duties on meity.gov.in before relying on any date. This section is practice guidance for the firm, not legal advice; CA Rushil signs it off.

### 10.1 Collect only what the purpose needs

| Stage | Collect | Do not collect |
|---|---|---|
| Enquiry (WhatsApp, call, booking) | Name, the contact channel they used, city or country, what they need, dates that matter, turnover band | PAN, Aadhaar, passport or bank numbers, portal logins, OTPs, documents beyond a notice they choose to send |
| Consultation | The facts needed to scope the work | Copies of identity documents |
| Engagement | What the work legally needs, after the engagement letter, through a channel the client controls | Anything in chat that belongs in the secure folder |
| Website | Nothing personal. The site stores no enquiry (`/api/leads` returns 410; `/api/track` discards click events) | Names, numbers or message text in any analytics event or URL |

### 10.2 Tell people why (notice)

- **First reply line on WhatsApp (proposed, add to the greeting or first reply):** "We use the details you share here only to reply to your enquiry and, if you engage us, to do the work. We do not share them for marketing. Tell us any time if you want us to stop messaging you or to delete your enquiry."
- **Privacy notice page (gap):** the site has no privacy page today (no `/privacy` route; `ANALYTICS-SETUP.md` refers to a notice that does not exist). Before GA4 is switched on, add a short page that says: what is collected (WhatsApp, calls, Calendly bookings, analytics if enabled), why, who processes it (Meta for WhatsApp, Calendly, Google if GA4 is enabled, Vercel hosting), how long it is kept, how to ask for access, correction or deletion, and whom to contact (admin@csrushil.com). New page, so the owner approves it (P8).

### 10.3 Keep, protect, delete

- **Tracker:** access only for the people who reply; no PAN, Aadhaar or bank numbers in it (as `02` section 7.2 says). The owner sets a period after which closed enquiries that never became clients are deleted or anonymised (counts can stay). Client records follow professional and statutory record-keeping duties; CA Rushil confirms those periods.
- **Old Supabase rows:** the `leads` table from the retired form (names, phone numbers, messages) is still readable at `/admin` by anyone with the admin login (the page is behind a username and password; checked 4 Dec 2026, nothing is exposed to the public), and `cta_clicks` holds old click rows. Nothing new is written to either. Decide now: move any live enquiry to the private tracker, then delete the rest, or keep them with a stated purpose and period (decision O-OLD-LEADS).
- **Calendly:** collects name and email for bookings; same retention rule; turn off any reminder or marketing setting the firm does not use.
- **Calls:** do not record a call without telling the caller first.
- **Breaches:** if a phone with WhatsApp, the tracker or a mailbox is lost or accessed by someone else, change access the same day and follow the breach-notice duties in force under the Act at the time.
- **Children:** if someone under 18 writes (for example a student asking about articleship), do not collect more than a reply needs; parental consent applies to processing a child's data.

### 10.4 Consent for messages

- Writing first is the basis for replying and for the day 2 and day 7 follow-ups about that enquiry. It is not consent for newsletters, offers or broadcasts. Any newsletter, if the owner ever runs one, needs a separate, clear opt-in.
- These rules also keep the firm inside ICAI's limits on solicitation: the firm replies; it does not reach out.

---

## 11. Build list and owner decisions

**Code changes (proposed; each needs the owner's go-ahead and push approval; the agent writing this file made none):**

| # | Change | File(s) | Why |
|---|---|---|---|
| P1 | Homepage hero WhatsApp button opens the enquiry modal | `src/app/page.tsx` | G4: chat arrives with no page line |
| P2 | Family prefill sets from section 3.3 | `src/components/WhatsAppEnquiry.tsx` | G1, G3 |
| P3 | Time-zone line under booking buttons on NRI and India-entry pages | `src/components/PageHero.tsx` or the pages | Fewer back-and-forth messages about slots |
| P4 | `CrossBorderSteps` builds its message with `enquiryMessage()` | `src/components/CrossBorderSteps.tsx` | G4 |
| P5 | Email beside the booking button on India-entry pages | `src/components/CrossBorderSteps.tsx` | Company buyers who do not use WhatsApp at work |
| P6 | One in-article CTA box on guides, passing the parent service | `src/components/BlogPostLayout.tsx` (parent service from the blog index) | G5 |
| P7 | Directions button with a tracked click on area pages | `src/components/AreaPageTemplate.tsx` | Local intent; measured in file 09 |
| P8 | Privacy notice page | New route, sitemap, `page-dates.ts`, `llms.txt` | Section 10.2 |

**Owner decisions:**

| Code | Decision |
|---|---|
| O-FOLLOWUP | Confirm day 0, 2, 7 (section 5) |
| O-PREFILL | Approve the prefill sets in section 3.3 |
| O-FREE | Consultation wording (still open; never "free" until decided) |
| O-CONSULT-LENGTH | 15 minutes on the site versus the 30-minute Calendly slot |
| O-DESK | Who is the first responder and who covers |
| O-OLD-LEADS (new) | Keep or delete the old Supabase `leads` and `cta_clicks` rows; set retention for the tracker |
| O-PRIVACY (new) | Approve the privacy notice page (P8) and the WhatsApp notice line |
| O-ADS | Unchanged: no ads and no ad tracking until the owner confirms in writing that ICAI permits them |
