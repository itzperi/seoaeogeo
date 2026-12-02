# Company-registration enquiry scoring (for the owner's tracker)

The site no longer stores enquiries: since commit 4151623 every enquiry is a WhatsApp message (`src/app/api/leads/route.ts` returns 410). So scoring happens in the owner's tracker, not in code. This replaces section 3 of `seo/COMPANY-REGISTRATION-LEADS-STRATEGY-2026-12.md`, which assumed a web form.

## What the site now does (step 6, 2 Dec 2026)

On every registration page (company, private limited, LLP, OPC, partnership, proprietorship, Section 8, the India subsidiary pages, the foreign set-up page and the 16 Tamil Nadu city pages), the WhatsApp button opens a message with five blank lines for the visitor to fill in:

```
Hi C S Rushil & Co., I'm interested in <service>.
City I will operate from:
What the business does:
Number of owners, and whether any live outside India:
GST needed from day one (yes/no/not sure):
When I want to start:

(Sent from csrushil.com/<page>)
```

Code: `isRegistrationService()` and `enquiryMessage()` in `src/components/WhatsAppEnquiry.tsx`. Other pages keep the short message.

## Tracker columns to add

Date, page (from the last line of the message), source (Google, ChatGPT, referral, other: ask), country, city, structure wanted, owners abroad (yes/no), foreign company shareholder (yes/no), turnover band (ask on the call), extra services wanted (GST, payroll, ROC, CFO), timing, score, first-reply time, outcome.

## Score (0 to 100)

| Signal | Points |
|---|---|
| A foreign company or foreign national will hold shares | 30 |
| One or more owners are NRI or OCI | 20 |
| Turnover or first-year budget ₹5 crore and above | 20 (₹50 lakh to 5 crore: 10) |
| Each extra service wanted beyond registration (GST, payroll, ROC, CFO) | 10, up to 20 |
| Private limited or LLP (versus proprietorship or partnership) | 10 |
| Wants to start this month | 10 |
| City in Chennai or elsewhere in Tamil Nadu | floor of 40 |
| Elsewhere in India, all owners in India, small turnover | cap at 30 |

## Reply rule

- Every enquiry: reply the same working day, in the sender's time zone.
- Score 60 and above: CA Rushil replies personally, within the hour in business hours, and offers a 20-minute call (evenings IST for the US and Canada).
- No reply after 2 working days: one reminder, then stop.
- Never message anyone who did not write first.

## Weekly count

Registration enquiries a week; how many from Chennai, the rest of Tamil Nadu, the rest of India and abroad; how many scored 60 or more; median first-reply time. These feed section 8 of the strategy file.
