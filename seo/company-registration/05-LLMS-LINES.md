# Proposed `public/llms.txt` lines for registration pages (2 Dec 2026)

Status: PROPOSAL ONLY. `public/llms.txt` has not been edited. The agent who applies these lines must edit only the named lines, byte-preserving (see `seo/CONTEXT-PROMPT.md` section 4), and run the em and en dash check afterwards.

Read on 2 Dec 2026: `public/llms.txt` (sections "Core services", "Company & LLP registration", "India entry (foreign companies)", "Company registration across Tamil Nadu", "Guides", "Free tools", "Other sections"). Facts below are taken from the live page source of each URL; nothing new is claimed.

Format used by the file: `- [Link text](https://www.csrushil.com/<slug>): one sentence, ending with a full stop.`

---

## 1. Corrections to existing lines

### 1.1 `/company-registration-chennai` (section "Company & LLP registration", line 43)

Current:
```
- [Company Registration](https://www.csrushil.com/company-registration-chennai): Private Limited, LLP, OPC, Section 8, partnership and proprietorship registration in Chennai, from name approval to certificate of incorporation.
```
Proposed (link text matches the page H1; adds the hub role from strategy item 1 and the ROC point the page already carries):
```
- [Company Registration in Chennai](https://www.csrushil.com/company-registration-chennai): Choosing between a private limited company, LLP, OPC, Section 8 company, partnership firm and proprietorship in Chennai, then registration from name approval to certificate of incorporation; links to the Tamil Nadu city pages, all served online from Anna Nagar.
```
Apply only once the hub and spoke split (strategy item 1, decision O-MONEY) is live, so the line matches the page.

### 1.2 `/private-limited-company-incorporation-chennai` (section "Core services", line 20)

Current:
```
- [Private Limited Company Registration in Chennai](https://www.csrushil.com/private-limited-company-incorporation-chennai): SPICe+ incorporation with ROC Chennai (Shastri Bhavan, Haddows Road) in 7 to 12 working days once documents are ready; DSC, DIN, e-MoA/e-AoA, PAN/TAN, Tamil Nadu stamp duty and first-year compliance.
```
Proposed:
```
- [Private Limited Company Registration in Chennai](https://www.csrushil.com/private-limited-company-incorporation-chennai): SPICe+ incorporation of a private limited company with ROC Chennai (Shastri Bhavan, Haddows Road): DSC and DIN, name reservation, e-MoA and e-AoA, Tamil Nadu stamp duty, PAN and TAN, and the first-year calendar (first auditor, share certificates, INC-20A).
```
Why: the current line states a turnaround ("7 to 12 working days"). It is copy already on the site, but house rule 1 lists turnaround times among things never to invent, and an AI assistant quoting it reads as a promise. Owner decides whether to keep it; the proposed line drops it. It also replaces slashes with words so the line reads cleanly when quoted.

### 1.3 `/company-registration-india-for-foreigners` (section "India entry (foreign companies)", line 51)

Current:
```
- [Company Setup in India for Foreign Businesses](https://www.csrushil.com/company-registration-india-for-foreigners): Subsidiary, LLP or branch set-up for foreign companies and founders, with FDI reporting and Tamil Nadu location support.
```
Proposed (matches the page title and states the statutory sequence the page already explains):
```
- [Company Formation in India for Foreign Businesses](https://www.csrushil.com/company-registration-india-for-foreigners): Subsidiary, LLP or branch office for foreign companies: FDI route and land-border check, apostille or consular legalisation by country, SPICe+ incorporation, share allotment within 60 days of receiving the money, FC-GPR within 30 days of allotment, INC-20A and the annual FLA return; served online from Anna Nagar, Chennai.
```
The 60-day and 30-day periods are copied from the live page and were not re-checked on rbi.org.in in this pass [VERIFY: RBI Master Direction on Foreign Investment in India; FEMA reporting regulations, regulation 4(1)]. Apply the line only after that check.

Note: the page does not mention NRI or OCI founders. Do not add "NRI" to this line unless segment page (a) in `01-SEGMENT-PAGE-OUTLINES.md` is approved and built, or the hub itself gains an NRI section.

### 1.4 `/partnership-firm-registration-chennai` (section "Company & LLP registration", line 46)

Current:
```
- [Partnership Firm Registration](https://www.csrushil.com/partnership-firm-registration-chennai): Partnership deed drafting and stamping, registration with the Tamil Nadu Registrar of Firms on tnreginet, firm PAN, GST and deed changes.
```
Proposed (link text matches the page title, which ranks for Tamil Nadu queries; the page already says a firm can later convert into an LLP by filing Form 17):
```
- [Partnership Firm Registration in Chennai and Tamil Nadu](https://www.csrushil.com/partnership-firm-registration-chennai): Partnership deed drafting and stamping, registration with the Tamil Nadu Registrar of Firms on TNREGINET, firm PAN, GST, deed changes and the later conversion of the firm into an LLP through Form 17.
```
If strategy item 4 (the "when a partnership should become an LLP or a private limited company" section) goes live, extend the end to: "...and when the firm should convert into an LLP (Form 17) or register as a company."

### 1.5 Tamil Nadu city pages (section "Company registration across Tamil Nadu", lines 125 to 134)

The first ten lines are generic ("Private limited, LLP and OPC registration for X businesses, handled online"), identical except for the city name, and lack a closing full stop. Lines 135 to 140 (Kanchipuram to Nagercoil) already carry each page's own angle. Proposed replacements use each page's own subhead and its stated Registrar of Companies (checked in each page's source on 2 Dec 2026; ROC Coimbatore covers Coimbatore, Dharmapuri, Dindigul, Erode, Krishnagiri, Namakkal, the Nilgiris, Salem and Tiruppur districts per `/blog/roc-chennai-vs-roc-coimbatore`).

```
- [Company Registration in Coimbatore](https://www.csrushil.com/company-registration-coimbatore): Private limited, LLP and OPC registration for Coimbatore manufacturers, engineering firms and founders, filed with ROC Coimbatore and handled online from Anna Nagar, Chennai.
- [Company Registration in Madurai](https://www.csrushil.com/company-registration-madurai): Private limited, LLP and OPC registration for Madurai food processors, hosiery and garment makers, rubber and plastic units and service start-ups (ROC Chennai), handled online.
- [Company Registration in Trichy (Tiruchirappalli)](https://www.csrushil.com/company-registration-tiruchirappalli): Private limited, LLP and OPC registration for Trichy fabrication and engineering units, public-sector vendors and new start-ups (ROC Chennai), handled online.
- [Company Registration in Salem](https://www.csrushil.com/company-registration-salem): Private limited, LLP and OPC registration for Salem sago and starch units, weavers and textile traders and fabricators (ROC Coimbatore), handled online.
- [Company Registration in Tiruppur](https://www.csrushil.com/company-registration-tiruppur): Private limited, LLP and OPC registration for Tiruppur garment exporters, knitting and dyeing units and merchant exporters, set up to export from day one (ROC Coimbatore).
- [Company Registration in Hosur](https://www.csrushil.com/company-registration-hosur): Private limited, LLP and OPC registration for Hosur auto-component, electronics and engineering suppliers, including founders living in Bengaluru (Krishnagiri district, ROC Coimbatore).
- [Company Registration in Vellore](https://www.csrushil.com/company-registration-vellore): Private limited, LLP and OPC registration for Vellore leather and footwear exporters, healthcare and diagnostic businesses and service start-ups (ROC Chennai), handled online.
- [Company Registration in Erode](https://www.csrushil.com/company-registration-erode): Private limited, LLP and OPC registration for Erode turmeric and agri-commodity traders, handloom and textile units and dairy and food businesses (ROC Coimbatore), handled online.
- [Company Registration in Tirunelveli](https://www.csrushil.com/company-registration-tirunelveli): Private limited, LLP and OPC registration for Tirunelveli renewable-energy contractors, agro processors, traders and first-time founders (ROC Chennai), handled online.
- [Company Registration in Thoothukudi](https://www.csrushil.com/company-registration-thoothukudi): Private limited, LLP and OPC registration for Thoothukudi (Tuticorin) freight, shipping and logistics firms, salt producers, importers and exporters (ROC Chennai), handled online.
```

Lines 135 to 140: keep as they are, with two small corrections:
- **Karur** (line 138): add the Registrar, because Karur is the district most often assumed to be under Coimbatore. Proposed: `...Karur home textile exporters, bus body builders and finance businesses (ROC Chennai, not ROC Coimbatore), handled online.`
- **Thanjavur** (line 137): leave unchanged until the owner decides O-CITY (improve or merge). If merged, delete the line in the same commit as the redirect.

Also add one sentence under the section heading, so assistants do not infer branches:
```
All sixteen cities are served online from the one office in J-Block, Anna Nagar, Chennai; the firm has no office in any of them.
```

---

## 2. Additions (guides that exist on the site but are missing from `llms.txt`)

Checked on 2 Dec 2026: none of these slugs appears in `public/llms.txt`. Descriptions are copied from `src/lib/blog.ts` (keep them identical to the site). Add to the "Guides" section after the Tamil Nadu stamp duty guide.

```
- [Company Name Rejected by MCA? 8 Reasons and How to Fix It](https://www.csrushil.com/blog/company-name-rejection-reasons): Company name rejected by MCA? The 8 common reasons, how to check name availability and trademarks before you file, and what to do after a rejection.
- [Share Allotment After Incorporation: A Founder's Guide](https://www.csrushil.com/blog/share-allotment-after-incorporation): What founders must do with shares after incorporation: subscription money, INC-20A, share certificates within 60 days, PAS-3 for new issues and FC-GPR.
- [Convert a Partnership Firm to an LLP: Form 17 Guide](https://www.csrushil.com/blog/convert-partnership-firm-to-llp): How a partnership firm converts into an LLP under the Second Schedule of the LLP Act: Form 17, eligibility, Form 14 and what happens to contracts, licences.
- [Convert an LLP to a Private Limited Company (URC-1)](https://www.csrushil.com/blog/convert-llp-to-private-limited): How an LLP becomes a private limited company under section 366 of the Companies Act: URC-1, newspaper notice, creditor consent, tax conditions and next steps.
- [NRI as Director of an Indian Private Limited Company](https://www.csrushil.com/blog/nri-director-private-limited-company): How NRIs can be directors and shareholders of an Indian private limited company: DIN, attested documents, the 182-day resident director rule, FDI reporting.
- [FC-GPR Filing 2026: 30-Day Deadline, Documents, Late Fee](https://www.csrushil.com/blog/fc-gpr-filing-deadline): FC-GPR is filed on the RBI FIRMS portal within 30 days of allotting shares to a foreign investor. Documents needed and how the late submission fee works.
```

Note on the share allotment description: it says "share certificates within 60 days"; the law says "within two months" (section 56(4)). The two are close but not identical. Flag to the content owner; if the blog description is corrected, copy the corrected text here.

If segment pages (a), (b) or (c) are approved and built, add one line each under "For foreign parents, investor-backed companies and larger engagements", written from the finished page, not from the outline.

---

## 3. Rule conflicts found in the current `llms.txt` (outside the registration lines; owner or content agent to decide)

| Line | Current text | Conflict | Proposed fix |
|---|---|---|---|
| 201 | `## Free tools` | ICAI word list: no "free" | `## Tools` |
| 61 | "...unlocking collateral-free loans and government scheme benefits." | Same word, though it describes a loan scheme, not the firm's service | Optional: end the line at "Udyam registration for micro, small and medium enterprises in Chennai." (or keep: it is not a claim about the firm's fees) |
| 211 | "About Us: Firm background, founder credentials, team" | House rule: no team size or team claims | "Firm background and founder credentials" |
| 20 | "in 7 to 12 working days once documents are ready" | Turnaround time (see 1.2) | Drop the phrase |

The UAE line's "free-zone parents" (line 55) and the UK line's "FreeAgent" (line 116) are proper terms, not claims, and need no change.
