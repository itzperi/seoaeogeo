import type { ComponentType } from "react";
import type { FAQItem } from "@/components/FAQSection";

export type BlogPostMeta = {
  slug: string;
  title: string;
  description: string;
  date: string; // ISO yyyy-mm-dd
  updated?: string; // ISO yyyy-mm-dd, last substantive revision (optional)
  excerpt: string;
  /** 40 to 60 word direct answer shown under the H1 as #lead-answer (AEO / voice). */
  summary?: string;
  faqs?: FAQItem[];
};

export type BlogPostModule = {
  meta: BlogPostMeta;
  default: ComponentType;
};

// Static registry, Next.js needs statically analyzable imports for the App
// Router, so each post is its own module rather than loaded from a CMS.
const modules = {
  "uk-company-employee-benefits-india-subsidiary": () =>
    import("@/content/blog/uk-company-employee-benefits-india-subsidiary"),
  "family-office-uae-indian-tax-issues": () =>
    import("@/content/blog/family-office-uae-indian-tax-issues"),
  "rbi-odi-form-fc-reporting-tools-for-startups": () =>
    import("@/content/blog/rbi-odi-form-fc-reporting-tools-for-startups"),
  "tax-on-7-lakh-freelance-video-editing": () =>
    import("@/content/blog/tax-on-7-lakh-freelance-video-editing"),
  "government-loan-small-business-tamil-nadu": () =>
    import("@/content/blog/government-loan-small-business-tamil-nadu"),
  "eor-or-hire-one-bookkeeper-in-india": () =>
    import("@/content/blog/eor-or-hire-one-bookkeeper-in-india"),
  "file-us-tax-returns-from-india": () =>
    import("@/content/blog/file-us-tax-returns-from-india"),
  "pay-tds-late-deduction-interest-398": () =>
    import("@/content/blog/pay-tds-late-deduction-interest-398"),
  "file-personal-and-business-taxes-together": () =>
    import("@/content/blog/file-personal-and-business-taxes-together"),
  "verify-documents-audited-by-ca": () =>
    import("@/content/blog/verify-documents-audited-by-ca"),
  "how-to-hire-an-accountant-in-chennai": () =>
    import("@/content/blog/how-to-hire-an-accountant-in-chennai"),
  "check-if-partnership-firm-is-registered": () =>
    import("@/content/blog/check-if-partnership-firm-is-registered"),
  "register-trust-or-section-8-non-profit": () =>
    import("@/content/blog/register-trust-or-section-8-non-profit"),
  "claim-india-uae-dtaa-benefits": () =>
    import("@/content/blog/claim-india-uae-dtaa-benefits"),
  "uae-company-lower-indian-withholding-tax": () =>
    import("@/content/blog/uae-company-lower-indian-withholding-tax"),
  "rename-company-name-conflict": () =>
    import("@/content/blog/rename-company-name-conflict"),
  "nri-in-singapore-invest-in-india": () =>
    import("@/content/blog/nri-in-singapore-invest-in-india"),
  "esop-records-auditors-expect": () =>
    import("@/content/blog/esop-records-auditors-expect"),
  "us-cpa-indian-ca-or-cross-border-firm": () =>
    import("@/content/blog/us-cpa-indian-ca-or-cross-border-firm"),
  "open-current-account-with-udyam-certificate": () =>
    import("@/content/blog/open-current-account-with-udyam-certificate"),
  "missing-fema-deadlines-with-us-accounting-firm": () =>
    import("@/content/blog/missing-fema-deadlines-with-us-accounting-firm"),
  "business-loan-tamil-nadu-startup-no-revenue": () =>
    import("@/content/blog/business-loan-tamil-nadu-startup-no-revenue"),
  "reverse-flip-singapore-to-india": () =>
    import("@/content/blog/reverse-flip-singapore-to-india"),
  "india-singapore-dtaa-for-businesses": () =>
    import("@/content/blog/india-singapore-dtaa-for-businesses"),
  "compliance-calendar-singapore-owned-indian-subsidiary": () =>
    import("@/content/blog/compliance-calendar-singapore-owned-indian-subsidiary"),
  "returning-to-india-from-singapore-tax-checklist": () =>
    import("@/content/blog/returning-to-india-from-singapore-tax-checklist"),
  "partnership-firm-registration-tamil-nadu-online": () =>
    import("@/content/blog/partnership-firm-registration-tamil-nadu-online"),
  "proprietorship-registration-tamil-nadu": () =>
    import("@/content/blog/proprietorship-registration-tamil-nadu"),
  "what-does-a-ca-firm-in-chennai-do": () =>
    import("@/content/blog/what-does-a-ca-firm-in-chennai-do"),
  "when-does-a-business-need-a-chartered-accountant": () =>
    import("@/content/blog/when-does-a-business-need-a-chartered-accountant"),
  "how-to-verify-a-chartered-accountant-in-india": () =>
    import("@/content/blog/how-to-verify-a-chartered-accountant-in-india"),
  "ca-engagement-letter-what-it-should-cover": () =>
    import("@/content/blog/ca-engagement-letter-what-it-should-cover"),
  "first-meeting-with-a-ca-firm-documents-checklist": () =>
    import("@/content/blog/first-meeting-with-a-ca-firm-documents-checklist"),
  "increase-authorised-capital-sh-7": () =>
    import("@/content/blog/increase-authorised-capital-sh-7"),
  "asmt-10-gst-scrutiny-notice-reply": () =>
    import("@/content/blog/asmt-10-gst-scrutiny-notice-reply"),
  "dir-3-kyc-due-date-late-fee": () =>
    import("@/content/blog/dir-3-kyc-due-date-late-fee"),
  "aoc-4-mgt-7-late-fee": () =>
    import("@/content/blog/aoc-4-mgt-7-late-fee"),
  "change-registered-office-company": () =>
    import("@/content/blog/change-registered-office-company"),
  "fc-gpr-filing-deadline": () =>
    import("@/content/blog/fc-gpr-filing-deadline"),
  "fla-return-due-date": () =>
    import("@/content/blog/fla-return-due-date"),
  "drc-01a-gst-intimation": () =>
    import("@/content/blog/drc-01a-gst-intimation"),
  "income-tax-act-2025-section-mapping": () =>
    import("@/content/blog/income-tax-act-2025-section-mapping"),
  "foreign-rsu-tax-schedule-fa-chennai": () =>
    import("@/content/blog/foreign-rsu-tax-schedule-fa-chennai"),
  "rnor-status-returning-nri": () =>
    import("@/content/blog/rnor-status-returning-nri"),
  "repatriate-money-from-india-nro": () =>
    import("@/content/blog/repatriate-money-from-india-nro"),
  "joint-development-agreement-tax-chennai": () =>
    import("@/content/blog/joint-development-agreement-tax-chennai"),
  "section-74a-gst-notice": () =>
    import("@/content/blog/section-74a-gst-notice"),
  "tiruppur-export-refund-rejection": () =>
    import("@/content/blog/tiruppur-export-refund-rejection"),
  "eway-bill-detention-section-129-appeal": () =>
    import("@/content/blog/eway-bill-detention-section-129-appeal"),
  "roc-chennai-vs-roc-coimbatore": () =>
    import("@/content/blog/roc-chennai-vs-roc-coimbatore"),
  "private-limited-company-registration-documents": () =>
    import("@/content/blog/private-limited-company-registration-documents"),
  "company-name-rejection-reasons": () =>
    import("@/content/blog/company-name-rejection-reasons"),
  "tamil-nadu-stamp-duty-company-incorporation": () =>
    import("@/content/blog/tamil-nadu-stamp-duty-company-incorporation"),
  "government-fees-company-registration": () =>
    import("@/content/blog/government-fees-company-registration"),
  "nri-director-private-limited-company": () =>
    import("@/content/blog/nri-director-private-limited-company"),
  "foreign-national-director-indian-company": () =>
    import("@/content/blog/foreign-national-director-indian-company"),
  "registered-office-at-home-company": () =>
    import("@/content/blog/registered-office-at-home-company"),
  "company-registration-timeline-day-by-day": () =>
    import("@/content/blog/company-registration-timeline-day-by-day"),
  "din-and-dsc-for-company-directors": () =>
    import("@/content/blog/din-and-dsc-for-company-directors"),
  "moa-objects-clause-drafting": () =>
    import("@/content/blog/moa-objects-clause-drafting"),
  "is-it-safe-to-outsource-bookkeeping-to-india": () =>
    import("@/content/blog/is-it-safe-to-outsource-bookkeeping-to-india"),
  "authorised-vs-paid-up-capital": () =>
    import("@/content/blog/authorised-vs-paid-up-capital"),
  "inc-20a-commencement-of-business": () =>
    import("@/content/blog/inc-20a-commencement-of-business"),
  "mtd-income-tax-records-sole-traders-2026": () =>
    import("@/content/blog/mtd-income-tax-records-sole-traders-2026"),
  "first-board-meeting-checklist": () =>
    import("@/content/blog/first-board-meeting-checklist"),
  "first-auditor-appointment-adt-1": () =>
    import("@/content/blog/first-auditor-appointment-adt-1"),
  "can-overseas-bookkeeper-do-bas-australia": () =>
    import("@/content/blog/can-overseas-bookkeeper-do-bas-australia"),
  "opening-current-account-new-company": () =>
    import("@/content/blog/opening-current-account-new-company"),
  "convert-proprietorship-to-private-limited": () =>
    import("@/content/blog/convert-proprietorship-to-private-limited"),
  "uae-e-invoicing-2027-bookkeeping-checklist": () =>
    import("@/content/blog/uae-e-invoicing-2027-bookkeeping-checklist"),
  "convert-partnership-firm-to-llp": () =>
    import("@/content/blog/convert-partnership-firm-to-llp"),
  "convert-llp-to-private-limited": () =>
    import("@/content/blog/convert-llp-to-private-limited"),
  "catch-up-bookkeeping-how-long-what-to-send": () =>
    import("@/content/blog/catch-up-bookkeeping-how-long-what-to-send"),
  "opc-to-private-limited-conversion": () =>
    import("@/content/blog/opc-to-private-limited-conversion"),
  "private-limited-company-for-ecommerce-sellers": () =>
    import("@/content/blog/private-limited-company-for-ecommerce-sellers"),
  "company-registration-for-it-startups-chennai": () =>
    import("@/content/blog/company-registration-for-it-startups-chennai"),
  "company-registration-for-manufacturers-tamil-nadu": () =>
    import("@/content/blog/company-registration-for-manufacturers-tamil-nadu"),
  "share-allotment-after-incorporation": () =>
    import("@/content/blog/share-allotment-after-incorporation"),
  "esop-ready-articles-for-startups": () =>
    import("@/content/blog/esop-ready-articles-for-startups"),
  "shareholders-agreement-founders": () =>
    import("@/content/blog/shareholders-agreement-founders"),
  "company-registration-mistakes-founders-make": () =>
    import("@/content/blog/company-registration-mistakes-founders-make"),
  "gst-registration-after-company-incorporation": () =>
    import("@/content/blog/gst-registration-after-company-incorporation"),
  "agile-pro-s-pan-tan-epfo-esic": () =>
    import("@/content/blog/agile-pro-s-pan-tan-epfo-esic"),
  "private-limited-company-penalties-non-compliance": () =>
    import("@/content/blog/private-limited-company-penalties-non-compliance"),
  "section-140-startup-tax-holiday": () =>
    import("@/content/blog/section-140-startup-tax-holiday"),
  "how-to-choose-a-chartered-accountant-in-chennai": () =>
    import("@/content/blog/how-to-choose-a-chartered-accountant-in-chennai"),
  "ca-firm-or-online-filing-platform": () =>
    import("@/content/blog/ca-firm-or-online-filing-platform"),
  "gst-show-cause-notice-first-48-hours": () =>
    import("@/content/blog/gst-show-cause-notice-first-48-hours"),
  "spice-plus-incorporation-explained": () =>
    import("@/content/blog/spice-plus-incorporation-explained"),
  "private-limited-vs-llp-chennai-startups": () =>
    import("@/content/blog/private-limited-vs-llp-chennai-startups"),
  "gst-appellate-tribunal-gstat-explained": () =>
    import("@/content/blog/gst-appellate-tribunal-gstat-explained"),
  "tds-return-filing-deadlines": () =>
    import("@/content/blog/tds-return-filing-deadlines"),
  "msme-udyam-registration-checklist": () =>
    import("@/content/blog/msme-udyam-registration-checklist"),
  "rera-compliance-calendar-tamil-nadu": () =>
    import("@/content/blog/rera-compliance-calendar-tamil-nadu"),
  "12a-80g-registration-guide-chennai-ngos": () =>
    import("@/content/blog/12a-80g-registration-guide-chennai-ngos"),
  "statutory-audit-checklist": () =>
    import("@/content/blog/statutory-audit-checklist"),
  "add-remove-director": () =>
    import("@/content/blog/add-remove-director"),
  "advance-tax-deadlines": () =>
    import("@/content/blog/advance-tax-deadlines"),
  "belated-and-revised-income-tax-return": () =>
    import("@/content/blog/belated-and-revised-income-tax-return"),
  "after-gst-show-cause-reply": () =>
    import("@/content/blog/after-gst-show-cause-reply"),
  "capital-gains-tax-property-sale": () =>
    import("@/content/blog/capital-gains-tax-property-sale"),
  "documents-checklist-before-auditor-visit": () =>
    import("@/content/blog/documents-checklist-before-auditor-visit"),
  "fcra-registration": () =>
    import("@/content/blog/fcra-registration"),
  "form-3ceb-due-date-applicability": () =>
    import("@/content/blog/form-3ceb-due-date-applicability"),
  "gst-freelancers-consultants": () =>
    import("@/content/blog/gst-freelancers-consultants"),
  "gstr9-annual-return-checklist": () =>
    import("@/content/blog/gstr9-annual-return-checklist"),
  "itc-mismatch-notices": () =>
    import("@/content/blog/itc-mismatch-notices"),
  "llp-annual-filing-form8-form11": () =>
    import("@/content/blog/llp-annual-filing-form8-form11"),
  "lut-for-exporters": () =>
    import("@/content/blog/lut-for-exporters"),
  "nri-itr-filing": () =>
    import("@/content/blog/nri-itr-filing"),
  "post-incorporation-compliance-checklist": () =>
    import("@/content/blog/post-incorporation-compliance-checklist"),
  "statutory-vs-tax-vs-internal-audit": () =>
    import("@/content/blog/statutory-vs-tax-vs-internal-audit"),
  "strike-off-vs-winding-up": () =>
    import("@/content/blog/strike-off-vs-winding-up"),
  "tds-on-rent": () =>
    import("@/content/blog/tds-on-rent"),
  "virtual-cfo-omr-startups": () =>
    import("@/content/blog/virtual-cfo-omr-startups"),
  "what-virtual-cfo-reviews-monthly": () =>
    import("@/content/blog/what-virtual-cfo-reviews-monthly"),
  "part-time-vs-shared-vs-virtual-cfo": () =>
    import("@/content/blog/part-time-vs-shared-vs-virtual-cfo"),
  "business-personal-expenses-separate": () =>
    import("@/content/blog/business-personal-expenses-separate"),
  "safe-cash-deposit-limit": () =>
    import("@/content/blog/safe-cash-deposit-limit"),
  "why-income-tax-notices-issued": () =>
    import("@/content/blog/why-income-tax-notices-issued"),
  "gst-threshold-is-a-trigger": () =>
    import("@/content/blog/gst-threshold-is-a-trigger"),
  "cost-of-diy-gst-filing": () =>
    import("@/content/blog/cost-of-diy-gst-filing"),
  "cash-flow-not-profit-business-failure": () =>
    import("@/content/blog/cash-flow-not-profit-business-failure"),
} as const;

export type BlogSlug = keyof typeof modules;

// Metadata for the index page, kept in sync with each post's own `meta`
// export by convention; duplicated here (rather than importing every module
// eagerly) so the /blog index stays a cheap static list.
export const BLOG_INDEX: BlogPostMeta[] = [
  {
    slug: "uk-company-employee-benefits-india-subsidiary",
    title: "How Should a UK Company Set Up Employee Benefits for Its India Subsidiary?",
    description:
      "Set up statutory benefits first: provident fund, ESI, gratuity, maternity and bonus where they apply. Then add health insurance and other benefits by policy.",
    date: "2026-12-31",
    excerpt:
      "Set up statutory benefits first: provident fund, ESI, gratuity, maternity and bonus where they apply. Then add health insurance and other benefits by policy.",
  },
  {
    slug: "family-office-uae-indian-tax-issues",
    title: "How Do Indian Business Families Set Up a Family Office in the UAE, and What Indian Tax Issues Arise?",
    description:
      "Families usually choose a DIFC or ADGM structure. For Indian residents, FEMA overseas investment rules and tax residence decide what is possible.",
    date: "2026-12-31",
    excerpt:
      "Families usually choose a DIFC or ADGM structure. For Indian residents, FEMA overseas investment rules and tax residence decide what is possible.",
  },
  {
    slug: "rbi-odi-form-fc-reporting-tools-for-startups",
    title: "What Automation Tools Help With RBI ODI Reporting and Form FC Compliance for Startups?",
    description:
      "No tool files RBI overseas investment reporting on its own: Form FC goes through an AD bank. Software can track events, dates and documents.",
    date: "2026-12-31",
    excerpt:
      "No tool files RBI overseas investment reporting on its own: Form FC goes through an AD bank. Software can track events, dates and documents.",
  },
  {
    slug: "tax-on-7-lakh-freelance-video-editing",
    title: "I Earned Rs 7 Lakh From Freelance Video Editing. Do I Have to Pay Tax?",
    description:
      "On Rs 7 lakh of freelance income, a resident under the new regime will usually owe no income tax after the rebate, but may still need to file a return.",
    date: "2026-12-31",
    excerpt:
      "On Rs 7 lakh of freelance income, a resident under the new regime will usually owe no income tax after the rebate, but may still need to file a return.",
  },
  {
    slug: "government-loan-small-business-tamil-nadu",
    title: "How to Get a Government Loan for a Small Business in Tamil Nadu?",
    description:
      "Register on Udyam, pick the scheme that fits, prepare a project report and apply through a bank or the official portal. Main schemes and steps.",
    date: "2026-12-31",
    excerpt:
      "Register on Udyam, pick the scheme that fits, prepare a project report and apply through a bank or the official portal. Main schemes and steps.",
  },
  {
    slug: "eor-or-hire-one-bookkeeper-in-india",
    title: "Is It Worth Using an EOR for One Bookkeeper in India, or Just Hire Direct?",
    description:
      "For one person, an EOR or an outsourced service is usually simpler than hiring direct, which in practice needs an Indian entity to run payroll.",
    date: "2026-12-31",
    excerpt:
      "For one person, an EOR or an outsourced service is usually simpler than hiring direct, which in practice needs an Indian entity to run payroll.",
  },
  {
    slug: "file-us-tax-returns-from-india",
    title: "How to File US Tax Returns From India?",
    description:
      "A US citizen or green card holder in India files Form 1040, can e-file or mail it, gets an automatic extension to 15 June and may also owe an FBAR.",
    date: "2026-12-31",
    excerpt:
      "A US citizen or green card holder in India files Form 1040, can e-file or mail it, gets an automatic extension to 15 June and may also owe an FBAR.",
  },
  {
    slug: "pay-tds-late-deduction-interest-398",
    title: "How to Pay Interest on Late Deduction of TDS Under Section 398(3)(a)(i)?",
    description:
      "Interest for late TDS deduction is 1% a month under section 398(3)(a)(i). How to work it out and pay it through e-Pay Tax with challan ITNS 281N.",
    date: "2026-12-31",
    excerpt:
      "Interest for late TDS deduction is 1% a month under section 398(3)(a)(i). How to work it out and pay it through e-Pay Tax with challan ITNS 281N.",
  },
  {
    slug: "file-personal-and-business-taxes-together",
    title: "Do I Have to File Personal and Business Taxes Together?",
    description:
      "In India a proprietor files one return for personal and business income. A partnership firm, LLP or company files its own return, separate from yours.",
    date: "2026-12-31",
    excerpt:
      "In India a proprietor files one return for personal and business income. A partnership firm, LLP or company files its own return, separate from yours.",
  },
  {
    slug: "verify-documents-audited-by-ca",
    title: "How to Verify Documents Audited by a CA?",
    description:
      "Check the UDIN on the audit report or certificate at udin.icai.org, then confirm the signing member on ICAI's Trace a Member search.",
    date: "2026-12-31",
    excerpt:
      "Check the UDIN on the audit report or certificate at udin.icai.org, then confirm the signing member on ICAI's Trace a Member search.",
  },
  {
    slug: "how-to-hire-an-accountant-in-chennai",
    title: "How Do I Hire an Accountant in Chennai?",
    description:
      "Decide whether you need a bookkeeper or a chartered accountant, list the work, check the credentials and agree the scope in writing before you start.",
    date: "2026-12-31",
    excerpt:
      "Decide whether you need a bookkeeper or a chartered accountant, list the work, check the credentials and agree the scope in writing before you start.",
  },
  {
    slug: "check-if-partnership-firm-is-registered",
    title: "How to Check Whether a Partnership Firm Is Registered?",
    description:
      "Ask for the registration certificate, then confirm it with the Registrar of Firms through inspection or a certified copy of the entry in the Register of Firms.",
    date: "2026-12-31",
    excerpt:
      "Ask for the registration certificate, then confirm it with the Registrar of Firms through inspection or a certified copy of the entry in the Register of Firms.",
  },
  {
    slug: "register-trust-or-section-8-non-profit",
    title: "How to Register a Trust or Section 8 Non-Profit in India, and Can a CA Help With Filings?",
    description:
      "A trust is created by a registered trust deed. A Section 8 company is incorporated with MCA under a licence. A CA can handle 12A, 80G, accounts and audit.",
    date: "2026-12-31",
    excerpt:
      "A trust is created by a registered trust deed. A Section 8 company is incorporated with MCA under a licence. A CA can handle 12A, 80G, accounts and audit.",
  },
  {
    slug: "claim-india-uae-dtaa-benefits",
    title: "How Do I Claim India-UAE DTAA Benefits as a UAE Resident, and What Documents Does India Ask For?",
    description:
      "A UAE resident claims India-UAE treaty relief with a UAE Tax Residency Certificate, Form 41 filed online, PAN and proof of the income.",
    date: "2026-12-31",
    excerpt:
      "A UAE resident claims India-UAE treaty relief with a UAE Tax Residency Certificate, Form 41 filed online, PAN and proof of the income.",
  },
  {
    slug: "uae-company-lower-indian-withholding-tax",
    title: "Who Can Help a UAE Company Get Lower Indian Withholding Tax Under the India-UAE Treaty?",
    description:
      "An Indian chartered accountant can check the treaty article, assemble the residency documents and, where needed, apply for a lower deduction certificate.",
    date: "2026-12-31",
    excerpt:
      "An Indian chartered accountant can check the treaty article, assemble the residency documents and, where needed, apply for a lower deduction certificate.",
  },
  {
    slug: "rename-company-name-conflict",
    title: "We Need to Rename Our Company Because of a Name Conflict. Who Handles This and How?",
    description:
      "Changing a company name takes a name reservation, a special resolution and Central Government approval. What a section 16 direction changes.",
    date: "2026-12-31",
    excerpt:
      "Changing a company name takes a name reservation, a special resolution and Central Government approval. What a section 16 direction changes.",
  },
  {
    slug: "nri-in-singapore-invest-in-india",
    title: "How Can an NRI in Singapore Invest in India?",
    description:
      "An NRI in Singapore can invest through NRE or NRO routes in deposits, mutual funds, shares, property other than agricultural land, and businesses.",
    date: "2026-12-31",
    excerpt:
      "An NRI in Singapore can invest through NRE or NRO routes in deposits, mutual funds, shares, property other than agricultural land, and businesses.",
  },
  {
    slug: "esop-records-auditors-expect",
    title: "What ESOP Records Do Auditors Expect a Startup to Maintain?",
    description:
      "The ESOP scheme, shareholder approval, grant letters, the register in Form SH-6, valuations, the expense working and the board report disclosures.",
    date: "2026-12-31",
    excerpt:
      "The ESOP scheme, shareholder approval, grant letters, the register in Form SH-6, valuations, the expense working and the board report disclosures.",
  },
  {
    slug: "us-cpa-indian-ca-or-cross-border-firm",
    title: "Should NRIs Use a US CPA, an Indian CA, or a Cross-Border Firm for US and India Taxes?",
    description:
      "Usually both: a US CPA or enrolled agent for the US return and an Indian CA for the Indian return, sharing figures. When one firm is enough.",
    date: "2026-12-31",
    excerpt:
      "Usually both: a US CPA or enrolled agent for the US return and an Indian CA for the Indian return, sharing figures. When one firm is enough.",
  },
  {
    slug: "open-current-account-with-udyam-certificate",
    title: "Can I Open a Current Account With a Udyam Certificate?",
    description:
      "A Udyam certificate is one of the business proofs banks accept for a proprietorship current account. You also need your own KYC and usually a second proof.",
    date: "2026-12-31",
    excerpt:
      "A Udyam certificate is one of the business proofs banks accept for a proprietorship current account. You also need your own KYC and usually a second proof.",
  },
  {
    slug: "missing-fema-deadlines-with-us-accounting-firm",
    title: "Why Am I Missing FEMA Deadlines Despite Having a US Accounting Firm?",
    description:
      "FEMA reporting is Indian regulatory work that a US accounting engagement often does not cover. Which forms get missed and how to fix ownership.",
    date: "2026-12-31",
    excerpt:
      "FEMA reporting is Indian regulatory work that a US accounting engagement often does not cover. Which forms get missed and how to fix ownership.",
  },
  {
    slug: "business-loan-tamil-nadu-startup-no-revenue",
    title: "Can I Get a Business Loan in Tamil Nadu for a Startup With No Revenue?",
    description:
      "It is possible but not assured. New units can apply under schemes such as PMMY Mudra or PMEGP, where the lender judges the project and the promoter.",
    date: "2026-12-31",
    excerpt:
      "It is possible but not assured. New units can apply under schemes such as PMMY Mudra or PMEGP, where the lender judges the project and the promoter.",
  },
  {
    slug: "repatriate-money-from-india-nro",
    title: "Repatriating Money from India: NRO to NRE and Abroad",
    description:
      "How NRIs send money out of an NRO account: the USD 1 million per financial year route, what qualifies, Forms 145 and 146 (15CA and 15CB) and bank paperwork.",
    date: "2026-12-23",
    excerpt:
      "Rent, interest, sale proceeds and inheritances usually leave India through your NRO account. Here is the RBI limit, what counts towards it and the paperwork your bank asks for.",
  },
  {
    slug: "reverse-flip-singapore-to-india",
    title: "Reverse Flip from Singapore to India: Tax, FEMA, MCA Steps",
    description:
      "A reverse flip from a Singapore holding company to India: the merger routes, tax neutrality under the 2025 Act, FEMA reporting, ESOPs and what lawyers still do.",
    date: "2026-12-15",
    excerpt:
      "Which routes move a Singapore holding company into India, when an amalgamation is not a taxable transfer, which FEMA reports follow, and where the Indian-side work ends and the lawyers' work begins.",
  },
  {
    slug: "india-singapore-dtaa-for-businesses",
    title: "India-Singapore DTAA for Businesses: Withholding Tax and LOB",
    description:
      "Treaty rates on dividends, interest, royalties and fees paid from India to Singapore, Form 41 and the IRAS COR, the LOB test, and the 2026 Tiger Global ruling.",
    date: "2026-12-01",
    excerpt:
      "What India withholds on payments to a Singapore company, the documents behind the treaty rate, how share gains are taxed after the 2016 protocol, and what two January 2026 rulings decided on the LOB clause and residence certificates.",
  },
  {
    slug: "compliance-calendar-singapore-owned-indian-subsidiary",
    title: "Compliance Calendar for a Singapore-Owned Indian Subsidiary",
    description:
      "Every Indian filing for a Singapore-owned subsidiary from April 2026 to March 2027, month by month, plus event-driven RBI, ROC and TDS filings and parent tasks.",
    date: "2026-12-01",
    excerpt:
      "A month-by-month Indian compliance calendar for April 2026 to March 2027, written for finance teams at a Singapore parent, with the event-driven filings and the points where the parent has to act.",
  },
  {
    slug: "returning-to-india-from-singapore-tax-checklist",
    title: "Moving Back to India from Singapore: A Tax Checklist",
    description:
      "Leaving Singapore for Chennai? A dated checklist covering IR21 tax clearance, CPF and SRS, RSUs, NRE and FCNR accounts, FEMA section 6(4) and Schedule FA.",
    date: "2026-12-29",
    excerpt:
      "A stage-by-stage checklist for Indians moving back from Singapore: what to settle with your Singapore employer before you go, and what to change in India from the day you land to your first year as an ordinary resident.",
  },
  {
    slug: "partnership-firm-registration-tamil-nadu-online",
    title: "Partnership Firm Registration in Tamil Nadu Online: Steps",
    description:
      "How to register a partnership firm in Tamil Nadu online on TNREGINET: who the Registrar of Firms is, the section 58 statement, stamp duty, fees and notices.",
    date: "2026-11-16",
    excerpt:
      "Partnership firms in Tamil Nadu are registered online on TNREGINET. Who the Registrar of Firms is, what the section 58 statement holds, the deed's stamp duty, the fees, and what Form C and later notices are for.",
  },
  {
    slug: "proprietorship-registration-tamil-nadu",
    title: "Proprietorship Registration in Tamil Nadu: What You Need",
    description:
      "How to register a sole proprietorship in Tamil Nadu: why there is no single certificate, and when you need GST, Udyam, Shops and Establishments, FSSAI or IEC.",
    date: "2026-11-16",
    excerpt:
      "A sole proprietorship in Tamil Nadu has no single registration. It is set up through GST, Udyam, Shops and Establishments and other registrations, each with its own trigger. Here is which ones you need, and in what order.",
  },
  {
    slug: "what-does-a-ca-firm-in-chennai-do",
    title: "What Does a CA Firm in Chennai Do? Services and Signatures",
    description:
      "What a CA firm in Chennai does, service by service, and which work only a practising chartered accountant may sign: statutory audit, tax audit and Form 146.",
    date: "2026-11-14",
    excerpt:
      "Company registration, GST, income tax, audit, ROC filings, bookkeeping, virtual CFO and NRI tax explained one by one, plus the reports that only a chartered accountant in practice can sign.",
  },
  {
    slug: "when-does-a-business-need-a-chartered-accountant",
    title: "When Does a Business Need a CA? 10 Triggers in Chennai",
    description:
      "Ten moments when a Chennai business should bring in a chartered accountant: incorporation, GST threshold, first notice, audit, payroll and foreign money.",
    date: "2026-11-14",
    excerpt:
      "Incorporation, crossing the GST threshold, a first tax notice, audit applicability, hiring staff, foreign money and property sales: ten points at which a chartered accountant stops being optional.",
  },
  {
    slug: "how-to-verify-a-chartered-accountant-in-india",
    // GSC 3 months to 14 Dec 2026: 5,616 impressions at #7.3, 1.9% CTR. Searchers type "ca membership
    // verification", "ca check", "ca membership check", "trace a member icai", "frn number check".
    title: "CA Membership Verification: ICAI Trace a Member, FRN and UDIN",
    description:
      "Step by step: verify a CA's membership number on ICAI Trace a Member, check the firm's FRN and certificate of practice, and match the UDIN on signed reports.",
    date: "2026-11-14",
    excerpt:
      "Five checks you can run yourself before hiring a chartered accountant: ICAI membership, certificate of practice, firm registration number, UDIN on signed documents and the engagement letter.",
  },
  {
    slug: "ca-engagement-letter-what-it-should-cover",
    title: "CA Engagement Letter: What It Should Cover Before You Sign",
    description:
      "What a CA firm's engagement letter should cover: scope, deliverables, timelines, responsibilities, confidentiality, itemised fees, scope changes and exit.",
    date: "2026-11-14",
    excerpt:
      "Scope, exclusions, deliverables, timelines, who does what, confidentiality, an itemised quote with government fees shown separately, scope changes and termination: the clauses to read before you sign.",
  },
  {
    slug: "first-meeting-with-a-ca-firm-documents-checklist",
    title: "First Meeting With a CA Firm: Documents Checklist by Need",
    description:
      "What to bring to a first meeting with a CA firm in Chennai: document lists for a new company, GST registration, a tax notice, an NRI property sale and books.",
    date: "2026-11-14",
    excerpt:
      "Document checklists for five common first meetings with a chartered accountant: starting a company, registering for GST, answering a tax notice, selling property as an NRI and handing over your books.",
  },
  {
    slug: "increase-authorised-capital-sh-7",
    title: "Increase in Authorised Capital: SH-7, MCA Fee and Stamp Duty",
    description:
      "How to increase authorised capital: Section 61, the resolution and MGT-14, SH-7 within 30 days, the MCA fee on the increase and Tamil Nadu stamp duty.",
    date: "2026-11-14",
    excerpt:
      "Raising authorised capital takes a members' resolution, an SH-7 filing within 30 days, an MCA fee worked out on the difference in capital and, in Tamil Nadu, stamp duty on the increase.",
  },
  {
    slug: "asmt-10-gst-scrutiny-notice-reply",
    title: "ASMT-10 GST Scrutiny Notice: Time Limit and How to Reply",
    description:
      "ASMT-10 under Section 61 and Rule 99: the 30-day reply in ASMT-11, extensions, closure in ASMT-12, what follows if not accepted, and a reply checklist.",
    date: "2026-11-14",
    excerpt:
      "An ASMT-10 is the first formal question in a GST scrutiny. Here is the time limit for the ASMT-11 reply, how a case is closed in ASMT-12, and what happens if the officer is not satisfied.",
  },
  {
    slug: "dir-3-kyc-due-date-late-fee",
    title: "DIR-3 KYC 2026: Due Date, ₹5,000 Late Fee, Deactivated DIN",
    description:
      "DIR-3 KYC is now filed once every three financial years, by 30 June. The new due dates, the ₹5,000 late and reactivation fee, and how to revive a DIN.",
    date: "2026-11-13",
    excerpt:
      "Directors no longer file KYC every year. From 31 March 2026, DIR-3 KYC Web is due once every third financial year by 30 June. Here is when yours falls due and what a missed filing costs.",
  },
  {
    slug: "aoc-4-mgt-7-late-fee",
    title: "AOC-4 and MGT-7 Late Fee 2026: How ₹100 a Day Adds Up",
    description:
      "AOC-4 is due 30 days and MGT-7 60 days after the AGM. How the ₹100-a-day additional fee works, the FY 2025-26 relaxation, MGT-7A and Sec 92/137 penalty.",
    date: "2026-11-13",
    excerpt:
      "Late AOC-4 and MGT-7 filings cost ₹100 a day per form, with no cap. Here is how the fee is counted, what the MCA's October 2026 relaxation changes, and the separate penalties.",
  },
  {
    slug: "change-registered-office-company",
    title: "Registered Office Change 2026: INC-22, INC-23 and MGT-14",
    description:
      "How a company changes its registered office in India: same city, same state under another ROC, or another state. INC-22, INC-23, MGT-14 and timelines.",
    date: "2026-11-13",
    excerpt:
      "A move across the road needs one form. A move to another state needs a special resolution, newspaper notices and Regional Director approval. Here is each route, step by step.",
  },
  {
    slug: "fc-gpr-filing-deadline",
    title: "FC-GPR Filing 2026: 30-Day Deadline, Documents, Late Fee",
    description:
      "FC-GPR is filed on the RBI FIRMS portal within 30 days of allotting shares to a foreign investor. Documents needed and how the late submission fee works.",
    date: "2026-11-13",
    updated: "2026-11-14",
    excerpt:
      "An Indian company that allots shares to a foreign investor has 30 days to report it in FC-GPR. Here is the timeline, the documents the form needs, and the late submission fee formula.",
  },
  {
    slug: "fla-return-due-date",
    title: "FLA Return Due 15 July 2027: Who Must File and How",
    description:
      "RBI's FLA return is due by 15 July each year from Indian entities with FDI or overseas investment: who files, provisional data, FLAIR portal, late fee.",
    date: "2026-11-13",
    excerpt:
      "Every Indian company or LLP with foreign direct investment or overseas investment files the RBI's FLA return by 15 July. Here is who must file, what goes into it and how the FLAIR portal works.",
  },
  {
    slug: "drc-01a-gst-intimation",
    // GSC 3 months to 14 Dec 2026: 414 impressions at #5.9, 3 clicks. The description now opens with
    // the two options a taxpayer has (pay through DRC-03 or reply in Part B).
    title: "DRC-01A GST Intimation 2026: What It Means, How to Reply",
    description:
      "Got a DRC-01A? It is the officer's pre-notice intimation under Rule 142(1A). Your options: pay through DRC-03, or reply in Part B with submissions or part payment.",
    date: "2026-11-13",
    excerpt:
      "A DRC-01A is not yet a show cause notice, but it usually comes just before one. Here is what Part A tells you, how to answer in Part B, and when paying through DRC-03 makes sense.",
  },
  {
    slug: "income-tax-act-2025-section-mapping",
    title: "Income-tax Act 2025: Old vs New Section and Form Numbers",
    description:
      "Section 44AB is now 63, 195 is 393(2), 54 is 82, Form 15CA is 145 and Form 3CEB is 48. A table of 1961 to 2025 section, form and rule numbers for each topic.",
    date: "2026-11-13",
    excerpt:
      "The Income-tax Act, 2025 renumbers most sections and forms from tax year 2026-27. A lookup table of old and new numbers for audit, TDS, capital gains, notices and transfer pricing.",
  },
  {
    slug: "foreign-rsu-tax-schedule-fa-chennai",
    title: "Foreign RSU and ESPP Tax and Schedule FA for Chennai Staff",
    description:
      "How RSUs and ESPP shares from a foreign parent are taxed for Chennai employees: perquisite at vest, capital gains on sale, foreign tax credit and Schedule FA.",
    date: "2026-10-12",
    excerpt:
      "RSUs and ESPP shares from a US or other foreign parent are taxed at vest and again on sale, and must be reported in Schedule FA every year. A walk-through for Chennai employees.",
  },
  {
    slug: "rnor-status-returning-nri",
    title: "RNOR Status for NRIs Returning to Chennai: Tax Guide",
    description:
      "Returning to Chennai from abroad? How RNOR status works under the Income-tax Act, 2025, what income is taxed, NRE and FCNR accounts, foreign retirement funds.",
    date: "2026-10-12",
    excerpt:
      "Most NRIs moving back to Chennai get a transition period as resident but not ordinarily resident (RNOR). Here is how the tests work and what to do in your first three years back.",
  },
  {
    slug: "joint-development-agreement-tax-chennai",
    title: "Joint Development Agreement Tax for Chennai Landowners",
    description:
      "JDA tax for Chennai landowners: when capital gains arise, GST on your flats, 10% TDS on cash, NRI co-owner TDS and repatriation, with a worked example.",
    date: "2026-10-12",
    updated: "2026-11-13",
    excerpt:
      "Bungalow-to-apartment redevelopment is common in R A Puram, Mylapore and Adyar. Here is how a landowner is taxed under a joint development agreement, step by step.",
  },
  {
    slug: "section-74a-gst-notice",
    // GSC 3 months to 14 Dec 2026: 776 impressions at #5.0, 21 clicks (2.7% CTR); unchanged since
    // 13 Oct. Searchers write "section 74a of cgst act time limit" and "section 74a(9)".
    title: "Section 74A CGST Act: Time Limits, Penalty and How to Reply",
    description:
      "Section 74A GST notices for FY 2024-25 onwards: how it replaces Sections 73 and 74, the 42-month and 12-month limits, fraud vs non-fraud penalty, and replies.",
    date: "2026-10-12",
    updated: "2026-11-13",
    excerpt:
      "From FY 2024-25, GST demands are raised under a single Section 74A. Here is how its time limits and penalties differ from Sections 73 and 74, and how to reply.",
  },
  {
    slug: "tiruppur-export-refund-rejection",
    title: "Export Refund Rejected? A Guide for Tiruppur Exporters",
    description:
      "Why IGST and LUT export refunds of Tiruppur knitwear exporters are held or rejected: shipping bill mismatches, ICEGATE errors, RFD-03 memos and appeal routes.",
    date: "2026-10-12",
    excerpt:
      "Shipping bill mismatches, ICEGATE error codes, inverted duty formula cuts and deficiency memos: the usual reasons Tiruppur export refunds stall, and how each is fixed.",
  },
  {
    slug: "eway-bill-detention-section-129-appeal",
    title: "E-Way Bill Detention Under Section 129: Release and Appeal",
    description:
      "Goods detained under Section 129 in Tamil Nadu: the MOV forms, current penalty amounts, paying for release vs contesting, and the appeal and 10% pre-deposit.",
    date: "2026-10-12",
    updated: "2026-11-14",
    excerpt:
      "A vehicle stopped for an e-way bill lapse: what each MOV form means, how the Section 129 penalty is worked out, whether to pay or contest, and how to appeal.",
  },
  {
    slug: "roc-chennai-vs-roc-coimbatore",
    // GSC 3 months to 14 Dec 2026: "roc coimbatore" #3.5 (173 impressions, 7 clicks), "registrar of
    // companies coimbatore" #8.3, "roc chennai" #6.3, "roc coimbatore address" #4.5.
    title: "ROC Coimbatore vs ROC Chennai: Districts, Address, Contacts",
    description:
      "Which ROC is yours? District-wise list for ROC Coimbatore and ROC Chennai, the office addresses the MCA lists, Puducherry, and the Regional Director's role.",
    date: "2026-10-12",
    updated: "2026-11-14",
    excerpt:
      "Tamil Nadu has two Registrars of Companies. A district-by-district table, what the ROC actually decides for your company, and where Puducherry fits.",
  },
  {
    slug: "private-limited-company-registration-documents",
    title: "Pvt Ltd Company Registration Documents Required: Checklist",
    description:
      "Documents needed to register a private limited company: resident and NRI directors, foreign subscribers, registered office proof, and common name mismatches.",
    date: "2026-10-08",
    excerpt:
      "A practical SPICe+ document checklist: director KYC, attestation for foreign subscribers, registered office proof, and the mismatches behind rejections.",
  },
  {
    slug: "company-name-rejection-reasons",
    // GSC 3 months to 14 Dec 2026: 1,327 impressions at #5.4, 11 clicks (0.8% CTR). Title unchanged
    // since 16 Nov; the snippet now names RUN and SPICe+ Part A, where the rejection actually happens.
    title: "Company Name Rejected? RUN and SPICe+ Part A Reasons, Next Steps",
    description:
      "Why the MCA rejects company names in RUN or SPICe+ Part A, how to check name availability and IP India trademarks first, and how to resubmit after a rejection.",
    date: "2026-10-13",
    updated: "2026-11-13",
    excerpt:
      "Identical names, trademark clashes, restricted words and generic descriptive names: why SPICe+ Part A name applications fail, and how to avoid it.",
  },
  {
    slug: "tamil-nadu-stamp-duty-company-incorporation",
    title: "Stamp Duty on Company Incorporation in Tamil Nadu (2026)",
    description:
      "Stamp duty on MoA and AoA in Tamil Nadu, how SPICe+ collects it, and the duty on increasing authorised capital (SH-7) and on share transfers (SH-4) explained.",
    date: "2026-10-16",
    updated: "2026-11-13",
    excerpt:
      "Stamp duty on the MoA and AoA is a state levy. Here is how it works for a Tamil Nadu company, how SPICe+ collects it, and why authorised capital matters.",
  },
  {
    slug: "government-fees-company-registration",
    title: "Company Registration Govt Fees in India 2026: MCA and Stamp Duty",
    description:
      "MCA fee is nil for SPICe+ companies up to Rs. 15 lakh authorised capital; PAN Rs. 66, TAN Rs. 65, state stamp duty and DSC are extra. Government costs only.",
    date: "2026-10-20",
    updated: "2026-11-13",
    excerpt:
      "A breakdown of the statutory, government-side costs of incorporating a company: MCA filing fee, name reservation, PAN, TAN, stamp duty and DSC.",
  },
  {
    slug: "nri-director-private-limited-company",
    title: "NRI as Director of an Indian Private Limited Company",
    description:
      "How NRIs can be directors and shareholders of an Indian private limited company: DIN, attested documents, the 182-day resident director rule, FDI reporting.",
    date: "2026-10-23",
    excerpt:
      "NRIs can be directors and shareholders of an Indian company. Here is how DIN, document attestation, the resident director rule and FDI reporting work.",
  },
  {
    slug: "foreign-national-director-indian-company",
    title: "Foreign Nationals as Directors of an Indian Company",
    description:
      "How foreign nationals can be directors of an Indian company: apostille vs consular attestation, business visa, DIN, FDI routes and land-border country rules.",
    date: "2026-10-27",
    excerpt:
      "Foreign nationals can be directors and shareholders of Indian companies. Here is how attestation, business visas, FDI routes and Press Note 3 rules apply.",
  },
  {
    slug: "registered-office-at-home-company",
    title: "Can Your Home Be a Company's Registered Office in India?",
    description:
      "Using a home, rented flat or co-working space as a company's registered office: the NOC, utility bill and rent agreement MCA expects, and when INC-22 applies.",
    date: "2026-10-30",
    excerpt:
      "A home, rented flat or co-working desk can serve as a registered office. Here is the proof MCA expects, when INC-22 applies, and the mistakes to avoid.",
  },
  {
    slug: "company-registration-timeline-day-by-day",
    title: "Company Registration Timeline in India: A Day-by-Day Guide",
    description:
      "A realistic 7 to 12 working day timeline for registering a private limited company through SPICe+, step by step, and the common issues that cause delays.",
    date: "2026-11-03",
    excerpt:
      "How long does company registration really take? A step-by-step 7 to 12 working day timeline for SPICe+, plus the delays founders can control.",
  },
  {
    slug: "din-and-dsc-for-company-directors",
    title: "DIN and DSC for Company Directors: A Practical Guide",
    description:
      "What a Director Identification Number and a Class 3 Digital Signature Certificate are, how to get them, validity, and the new three-yearly DIR-3 KYC cycle.",
    date: "2026-11-06",
    excerpt:
      "Every director needs a DIN and a DSC. Here is how each works, how long they last, and how the revised DIR-3 KYC cycle affects directors from 2026.",
  },
  {
    slug: "moa-objects-clause-drafting",
    title: "Drafting the MoA Objects Clause: A Founder's Guide",
    description:
      "How to write the main objects in a company's MoA, why vague objects cause trouble with banks, GST and licences, and how to alter the objects clause later.",
    date: "2026-11-10",
    excerpt:
      "The objects clause decides what your company can do. Here is how to draft main objects that satisfy the MCA, banks, GST and licensing authorities.",
  },
  {
    slug: "is-it-safe-to-outsource-bookkeeping-to-india",
    title: "Is It Safe to Outsource Bookkeeping to India? A Checklist",
    description:
      "What to check before a firm in India keeps your books: access, the data-transfer rule in the US, UK, Singapore, Australia and UAE, who files and how to exit.",
    date: "2026-11-12",
    excerpt:
      "It can be, if you control the access and the paperwork. A country-by-country checklist covering access, data-transfer rules, who files and what happens when you leave.",
  },
  {
    slug: "authorised-vs-paid-up-capital",
    title: "Authorised vs Paid-Up Capital: What Founders Should Know",
    description:
      "Authorised vs paid-up capital explained: why there is no minimum capital, how capital affects MCA fees and stamp duty, and how to increase it using form SH-7.",
    date: "2026-11-13",
    excerpt:
      "Authorised capital is the ceiling; paid-up capital is what shareholders have actually paid. Here is how to set both, and how to increase capital later.",
  },
  {
    slug: "inc-20a-commencement-of-business",
    title: "INC-20A Filing: Declaration for Commencement of Business",
    description:
      "INC-20A explained: the 180-day deadline under section 10A, documents and photos needed, who certifies it, penalties for missing it and the strike-off risk.",
    date: "2026-11-14",
    excerpt:
      "A new company cannot start business or borrow until it files INC-20A. Here is the 180-day deadline, what the form needs, and what happens if you miss it.",
  },
  {
    slug: "mtd-income-tax-records-sole-traders-2026",
    title: "MTD for Income Tax: What Records Sole Traders Need From 2026",
    description:
      "MTD for Income Tax starts 6 April 2026 above £50,000 of qualifying income. What digital records sole traders and landlords keep, and who sends the updates.",
    date: "2026-11-14",
    excerpt:
      "From 6 April 2026, sole traders and landlords over £50,000 of qualifying income keep digital records and send quarterly updates. What that means for your books.",
  },
  {
    slug: "first-board-meeting-checklist",
    title: "First Board Meeting Checklist for a New Company in India",
    description:
      "What to cover at a new company's first board meeting: the 30-day deadline, agenda items, director disclosures, statutory registers and share certificates.",
    date: "2026-11-14",
    excerpt:
      "A new company must hold its first board meeting within 30 days of incorporation. Here is a practical agenda, the registers to open, and what to file next.",
  },
  {
    slug: "first-auditor-appointment-adt-1",
    title: "Appointing a Company's First Auditor: Rules and ADT-1",
    description:
      "How the first auditor of a company is appointed under section 139(6), the 30-day board deadline, whether ADT-1 must be filed, and what to do if it is missed.",
    date: "2026-11-14",
    excerpt:
      "The board must appoint the first auditor within 30 days of incorporation. How the rule works, the ADT-1 position, and the fix if the deadline is missed.",
  },
  {
    slug: "can-overseas-bookkeeper-do-bas-australia",
    title: "Can an Overseas Bookkeeper Do My BAS? What the Law Allows",
    description:
      "Under the Tax Agent Services Act, BAS work for a fee needs a registered agent. What an offshore bookkeeper can do, what needs supervision, and Payday Super.",
    date: "2026-11-14",
    excerpt:
      "An offshore bookkeeper can keep and reconcile your books, but BAS services for a fee need a registered BAS or tax agent who supervises, lodges and stays responsible.",
  },
  {
    slug: "opening-current-account-new-company",
    title: "Opening a Current Account for a New Company: KYC and Steps",
    description:
      "How a new company opens its current account: the AGILE-PRO-S request in SPICe+, the KYC documents banks must collect under RBI rules, and how to avoid delays.",
    date: "2026-11-14",
    excerpt:
      "Every new company applies for a bank account through AGILE-PRO-S. Here is how that works, which KYC documents banks ask for, and how to avoid delays.",
  },
  {
    slug: "convert-proprietorship-to-private-limited",
    title: "Convert a Proprietorship to a Private Limited Company",
    description:
      "How a sole proprietorship moves into a private limited company: incorporation, business transfer, GST and licence changes, bank accounts and tax conditions.",
    date: "2026-11-14",
    excerpt:
      "There is no one-click conversion. You incorporate a company, transfer the business into it and re-register GST, licences and bank accounts. Here is how.",
  },
  {
    slug: "uae-e-invoicing-2027-bookkeeping-checklist",
    title: "UAE E-Invoicing 2027: What to Fix in Your Books Now",
    description:
      "UAE B2B e-invoicing starts in 2027 through an Accredited Service Provider. The go-live dates, plus the TRN, customer, item and credit-note data to fix first.",
    date: "2026-11-14",
    excerpt:
      "B2B e-invoicing in the UAE goes live from 1 January 2027 for the largest businesses and 1 July 2027 for the rest. A practical checklist of what to clean up in your books first.",
  },
  {
    slug: "convert-partnership-firm-to-llp",
    title: "Convert a Partnership Firm to an LLP: Form 17 Guide",
    description:
      "How a partnership firm converts into an LLP under the Second Schedule of the LLP Act: Form 17, eligibility, Form 14 and what happens to contracts, licences.",
    date: "2026-11-14",
    excerpt:
      "A firm can convert into an LLP if every partner becomes a partner of the LLP. Here is how Form 17 works and what carries over automatically.",
  },
  {
    slug: "convert-llp-to-private-limited",
    title: "Convert an LLP to a Private Limited Company (URC-1)",
    description:
      "How an LLP becomes a private limited company under section 366 of the Companies Act: URC-1, newspaper notice, creditor consent, tax conditions and next steps.",
    date: "2026-11-14",
    excerpt:
      "LLPs that want equity investors or ESOPs often move to a company. Here is how the section 366 route, URC-2 notice and URC-1 filing work in practice.",
  },
  {
    slug: "catch-up-bookkeeping-how-long-what-to-send",
    title: "Catch-Up Bookkeeping: How Long It Takes and What to Send",
    description:
      "What catch-up bookkeeping involves, what decides how long it takes, the documents to send, the order of the work, and how filing deadlines are handled.",
    date: "2026-11-14",
    excerpt:
      "Books months behind? What decides how long a catch-up takes, the documents to send, and the order the work is done in, from bank reconciliations to tax figures.",
  },
  {
    slug: "opc-to-private-limited-conversion",
    title: "OPC to Private Limited Company Conversion: INC-6 Process",
    description:
      "How a One Person Company converts into a private limited company using Form INC-6, why conversion is now voluntary, and what changes in compliance afterwards.",
    date: "2026-11-14",
    excerpt:
      "Since 2021 an OPC no longer has to convert when it crosses capital or turnover limits. When you choose to convert, here is how INC-6 works.",
  },
  {
    slug: "private-limited-company-for-ecommerce-sellers",
    title: "Private Limited Company for E-commerce Sellers in India",
    description:
      "When online sellers should incorporate, how GST registration works for marketplace sales, the enrolment option for small sellers, and TCS at 0.5% explained.",
    date: "2026-11-14",
    excerpt:
      "Selling on Amazon, Flipkart or your own site? When to move to a private limited company, and how GST, enrolment numbers and marketplace TCS work.",
  },
  {
    slug: "company-registration-for-it-startups-chennai",
    title: "Company Registration for IT and SaaS Startups in Chennai",
    description:
      "Structure choices for Chennai software and SaaS founders: private limited vs LLP, ESOPs, foreign client billing with LUT and inward remittances, and DPIIT.",
    date: "2026-11-14",
    excerpt:
      "Software and SaaS founders face specific questions: which structure investors expect, how ESOPs work, and how to bill foreign clients without paying IGST.",
  },
  {
    slug: "company-registration-for-manufacturers-tamil-nadu",
    title: "Company Registration for Manufacturers in Tamil Nadu",
    description:
      "Why manufacturers in Tamil Nadu choose a private limited company, and the registrations that follow: Udyam, GST, pollution consent and factory licensing.",
    date: "2026-11-14",
    excerpt:
      "Setting up a manufacturing unit in Tamil Nadu? Why a private limited company helps with bank finance, and the registrations to plan alongside it.",
  },
  {
    slug: "share-allotment-after-incorporation",
    title: "Share Allotment After Incorporation: A Founder's Guide",
    description:
      "What founders must do with shares after incorporation: subscription money, INC-20A, share certificates within 60 days, PAS-3 for new issues and FC-GPR.",
    date: "2026-11-14",
    excerpt:
      "Subscriber shares, share certificates, INC-20A, PAS-3 and FC-GPR: the share-related steps a new private limited company must get right in year one.",
  },
  {
    slug: "esop-ready-articles-for-startups",
    title: "ESOP-Ready Articles of Association for Indian Startups",
    description:
      "How to draft startup articles that support ESOPs: Rule 12 eligibility, capital headroom, transfer and leaver clauses, ESOP trusts and DPIIT flexibilities.",
    date: "2026-11-14",
    excerpt:
      "An ESOP plan is only as good as the articles behind it. What to build into your AoA so options can be granted, exercised and bought back cleanly.",
  },
  {
    slug: "shareholders-agreement-founders",
    title: "Shareholders' Agreement for Founders: What to Cover",
    description:
      "Why co-founders need a shareholders' or founders' agreement: vesting, transfer restrictions, deadlock, exits, and how it must align with the articles.",
    date: "2026-11-14",
    excerpt:
      "Co-founders agree on everything at the start. A founders' agreement records what happens when they don't: vesting, exits, transfers and deadlock.",
  },
  {
    slug: "company-registration-mistakes-founders-make",
    title: "10 Company Registration Mistakes Founders Make in India",
    description:
      "Ten practical mistakes founders make when registering a private limited company, from vague objects and wrong capital to missed INC-20A and mixed funds.",
    date: "2026-11-14",
    excerpt:
      "Vague objects, inflated capital, a missed INC-20A, personal money mixed with company money: ten avoidable mistakes in a company's first year.",
  },
  {
    slug: "gst-registration-after-company-incorporation",
    title: "GST Registration After Company Incorporation: When and How",
    description:
      "When a new company needs GST registration, the AGILE-PRO-S option at incorporation, Tamil Nadu thresholds, compulsory cases, documents and the process.",
    date: "2026-11-14",
    excerpt:
      "Your company is incorporated. Does it need GST now, later or never? Thresholds, compulsory cases, the AGILE-PRO-S option and the documents to keep ready.",
  },
  {
    slug: "agile-pro-s-pan-tan-epfo-esic",
    title: "AGILE-PRO-S Explained: EPFO, ESIC, GSTIN and Bank Account",
    description:
      "What the AGILE-PRO-S form filed with SPICe+ covers: mandatory EPFO, ESIC and bank account, optional GSTIN, and why Tamil Nadu profession tax stays separate.",
    date: "2026-11-14",
    excerpt:
      "AGILE-PRO-S rides along with every SPICe+ incorporation. What it registers automatically, what is optional, and what Chennai companies still do separately.",
  },
  {
    slug: "private-limited-company-penalties-non-compliance",
    title: "Private Limited Company Penalties for Non-Compliance",
    description:
      "What a private limited company risks when filings slip: ₹100 per day late fees on AOC-4 and MGT-7, penalties, director disqualification and strike-off.",
    date: "2026-11-14",
    excerpt:
      "Missed annual filings cost more than late fees. How additional fees, penalties, section 164(2) disqualification and strike-off build up, and how to fix it.",
  },
  {
    slug: "section-140-startup-tax-holiday",
    title: "Section 140 Startup Tax Holiday: Eligibility Guide",
    description:
      "The startup tax holiday under section 140 of the Income-tax Act, 2025 (formerly 80-IAC): eligibility, IMB certificate, ₹100 crore turnover cap, 3 of 10 years.",
    date: "2026-11-14",
    excerpt:
      "Section 140 of the Income-tax Act, 2025 carries forward the 80-IAC startup tax holiday. Who qualifies, what changed, and how to claim it properly.",
  },
  {
    slug: "how-to-choose-a-chartered-accountant-in-chennai",
    title: "How to Choose a CA Firm in Chennai: 9 Checks Before You Hire",
    description:
      "Nine checks before hiring a CA firm in Chennai: ICAI membership, peer review, fee clarity, response times, specialisation, data security and red flags.",
    date: "2026-09-16",
    updated: "2026-12-03",
    excerpt:
      "Credentials, service breadth, responsiveness and red flags: a practical checklist for picking a chartered accountant in Chennai.",
  },
  {
    slug: "ca-firm-or-online-filing-platform",
    title: "CA Firm or Online Tax Filing Platform: How to Choose",
    description:
      "How to choose between a chartered accountant firm and an online filing platform: who signs, ICAI checks, confidentiality, fees and which work suits each.",
    date: "2026-11-08",
    updated: "2026-11-14",
    excerpt:
      "Who signs your filings, how to verify a chartered accountant, how fees are split and which kinds of work suit each option, set out without naming any provider.",
  },
  {
    slug: "gst-show-cause-notice-first-48-hours",
    title: "GST Show-Cause Notice: What to Do in the First 48 Hours",
    description:
      "Received a GST show cause notice? What to check, which documents to gather and what to do in the first 48 hours, well before your reply deadline arrives.",
    date: "2026-09-19",
    excerpt:
      "The first 48 hours after a GST show-cause notice decide whether this becomes a quick reply or a years-long appeal. Here's the checklist.",
  },
  {
    slug: "spice-plus-incorporation-explained",
    title: "SPICe+ Step by Step (2026): Part A, Part B and AGILE-PRO-S",
    description:
      "SPICe+ step by step for 2026: Part A, Part B, e-MoA, e-AoA, AGILE-PRO-S, DSC and DIN, how to resubmit a form, and the errors the MCA flags most often.",
    date: "2026-09-19",
    updated: "2026-11-13",
    excerpt:
      "How a Tamil Nadu company is incorporated on MCA V3 today: Part A, Part B, the linked forms, what AGILE-PRO-S makes mandatory, and why filings come back.",
  },
  {
    slug: "private-limited-vs-llp-chennai-startups",
    title: "Pvt Ltd vs LLP for Chennai Founders Raising Funds or Hiring",
    description:
      "Planning to raise funding or hire in Chennai? How a private limited company and an LLP differ on equity, ESOPs, foreign investment, payroll and compliance.",
    date: "2026-09-19",
    updated: "2026-10-12",
    excerpt:
      "For Chennai founders who expect investors or employees soon: why share capital, ESOPs and investor paperwork usually point to a private limited company.",
  },
  {
    slug: "gst-appellate-tribunal-gstat-explained",
    title: "GST Appellate Tribunal (GSTAT) Chennai: How to Appeal",
    description:
      "How to file a GST Appellate Tribunal appeal in Tamil Nadu: eligibility, the 3-month limit, the further 10% pre-deposit, Form APL-05, documents and TN benches.",
    date: "2026-09-19",
    updated: "2026-12-03",
    excerpt:
      "A step-by-step guide to a GSTAT second appeal from Tamil Nadu: who can file, time limits, pre-deposit, APL-05 on the e-filing portal, documents, benches and what follows.",
  },
  {
    slug: "tds-return-filing-deadlines",
    title: "TDS Return Filing Deadlines for FY 2026-27: 24Q, 26Q, 27Q",
    description:
      "Quarterly TDS return due dates for FY 2026-27, the Section 234E late fee and Section 271H penalty, and a practical checklist for filing each quarter on time.",
    date: "2026-09-19",
    updated: "2026-11-14",
    excerpt:
      "Every quarterly TDS deadline for FY 2026-27, plus the penalty math for missing one. Bookmark this one.",
  },
  {
    slug: "msme-udyam-registration-checklist",
    title: "Udyam Registration for New Companies: Dates and Checklist",
    description:
      "Udyam registration for new companies: which date of incorporation and commencement to enter, the 2025 MSME limits, documents, Section 43B(h) and MSME-1.",
    date: "2026-09-19",
    updated: "2026-12-04",
    excerpt:
      "Udyam registration unlocks delayed-payment protection, priority lending, and tender eligibility. Here's whether you qualify and how to apply.",
  },
  {
    slug: "rera-compliance-calendar-tamil-nadu",
    title: "RERA Compliance Calendar for Tamil Nadu Developers",
    description:
      "Every recurring RERA filing deadline Tamil Nadu developers need to track, from quarterly progress reports and annual audits to project extension requests.",
    date: "2026-09-19",
    updated: "2026-11-14",
    excerpt:
      "Quarterly Progress Reports, escrow certifications and extension filings: the full TNRERA compliance calendar in one place.",
  },
  {
    slug: "12a-80g-registration-guide-chennai-ngos",
    title: "12A and 80G Registration: Step-by-Step for Chennai NGOs",
    description:
      "How Chennai trusts, societies and Section 8 companies register under 12A and 80G for tax exemption and donor deductions, and how provisional approval works.",
    date: "2026-09-19",
    updated: "2026-11-14",
    excerpt:
      "12A exempts your NGO's income; 80G lets your donors claim a deduction. Most Chennai NGOs need both, and here's the process.",
  },
  {
    slug: "statutory-audit-checklist",
    title: "Statutory Audit Checklist: What Auditors Actually Ask For",
    description:
      "The documents and records a statutory auditor will ask your company for, and how to prepare them in advance so the audit is faster and the queries fewer.",
    date: "2026-09-19",
    updated: "2026-11-14",
    excerpt:
      "Most audit delays come from documents nobody prepared in advance. Here's exactly what your auditor is going to ask for.",
  },
  {
    slug: "add-remove-director",
    title: "How to Add or Remove a Director from Your Company in India",
    description:
      "Founders in Chennai often need to add a co founder, an investor's nominee, or remove a director who is exiting, each has a specific procedure to follow.",
    date: "2026-09-19",
    updated: "2026-11-14",
    excerpt:
      "Founders in Chennai often need to add a co founder as a director, bring on an investor's nominee, or remove a director who is exiting the...",
  },
  {
    slug: "belated-and-revised-income-tax-return",
    title: "Belated and Revised ITR for FY 2025-26: Last Date and Fee",
    description:
      "Missed the ITR due date or made a mistake? The last date for belated and revised returns for FY 2025-26, the late fee, interest and what to do next.",
    date: "2026-12-04",
    excerpt:
      "A belated return for FY 2025-26 can be filed until 31 December 2026 and a revised return until 31 March 2027. The fees, the interest, and what you lose by filing late.",
  },
  {
    slug: "advance-tax-deadlines",
    title: "Advance Tax Due Dates 2026-27: 15 December Instalment",
    description:
      "The next advance tax instalment is due 15 December 2026: 75% of the year's estimated tax in total. All four 2026-27 dates, who must pay and how interest works.",
    date: "2026-09-19",
    updated: "2026-12-03",
    excerpt:
      "Advance tax for tax year 2026-27 is paid in four instalments: 15%, 45%, 75% and 100% by 15 June, 15 September, 15 December and 15 March. Who must pay, and how interest is avoided.",
  },
  {
    slug: "after-gst-show-cause-reply",
    title: "What Happens After You Reply to a GST Show Cause Notice",
    description:
      "After a GST show cause notice reply: the Section 75 personal hearing, time limits for the order, the DRC-07 order, rectification and appeal deadlines.",
    date: "2026-09-19",
    updated: "2026-11-13",
    excerpt:
      "Your DRC-06 reply is filed. What comes next: the personal hearing, the officer's time limit, the DRC-07 order, rectification and the appeal clock.",
  },
  {
    slug: "capital-gains-tax-property-sale",
    // GSC 3 months to 14 Dec 2026: 707 impressions at #4.2, 18 clicks (2.5% CTR); unchanged since
    // 13 Oct. The 12.5% vs 20% choice, the question most sellers have, now leads the title.
    title: "Capital Gains Tax on Property Sale 2026: 12.5% or 20%? (Chennai)",
    description:
      "How capital gains on a Chennai flat, house or plot are taxed in 2026: 12.5% vs 20% indexed, guideline value, reinvestment exemptions, TDS and joint owners.",
    date: "2026-09-19",
    updated: "2026-10-12",
    excerpt:
      "A worked guide to capital gains on selling a Chennai house, flat or plot: the 12.5% or 20% indexed choice, guideline value, reinvestment exemptions, TDS and co-owners.",
  },
  {
    slug: "documents-checklist-before-auditor-visit",
    title: "Documents Checklist Before Your Statutory Auditor's Visit",
    description:
      "Most audit delay in Chennai businesses has nothing to do with book complexity and everything to do with documents not being ready when the auditor arrives.",
    date: "2026-09-19",
    updated: "2026-11-14",
    excerpt:
      "A surprising amount of audit delay in Chennai businesses has nothing to do with the complexity of the books and everything to do with...",
  },
  {
    slug: "fcra-registration",
    title: "FCRA Registration for Chennai NGOs Accepting Foreign Funds",
    description:
      "Any Chennai trust, society, or Section 8 company accepting foreign donations needs FCRA registration first, and the rules have tightened considerably.",
    date: "2026-09-19",
    updated: "2026-11-14",
    excerpt:
      "Any trust, society, or Section 8 company in Chennai that wants to receive donations or grants from a foreign source needs FCRA registration...",
  },
  {
    slug: "form-3ceb-due-date-applicability",
    // GSC 3 months to 14 Dec 2026: 2,751 impressions at #8.9, 13 clicks. "3ceb due date" #8.9 and
    // "3ceb applicability" #8.3 had 0 clicks; the date and "applicability" now lead the snippet.
    title: "Form 3CEB Due Date (31 Oct 2026), Applicability and Form 48",
    description:
      "Form 3CEB for FY 2025-26 was due 31 October 2026. Who must file it (applicability), the late-filing penalty, the ₹20 crore domestic rule and Form 48 from 2026-27.",
    date: "2026-09-25",
    updated: "2026-11-13",
    excerpt:
      "Form 3CEB for FY 2025-26 was due on 31 October 2026. Who must file it, what happens if it is late, and how Form 48 replaces it from tax year 2026-27.",
  },
  {
    slug: "gst-freelancers-consultants",
    // GSC 3 months to 14 Dec 2026: 1,161 impressions at #7.2, 8 clicks; 227 impressions and 0 clicks
    // in the last 7 days. The threshold and foreign-client answer now lead the snippet.
    title: "GST for Freelancers: ₹20 Lakh Limit, Foreign Clients and LUT",
    description:
      "Do freelancers and consultants need GST? The ₹20 lakh limit, whether foreign client income counts, exporting services under LUT, invoice rates and returns.",
    date: "2026-09-19",
    updated: "2026-11-14",
    excerpt:
      "When freelance designers, consultants and developers in Chennai need GST registration, how export of services under LUT works, and what returns follow.",
  },
  {
    slug: "gstr9-annual-return-checklist",
    title: "GSTR-9 for FY 2025-26: Due 31 December 2026, Checklist",
    description:
      "GSTR-9 for FY 2025-26 is due by 31 December 2026 under Section 44 of the CGST Act. Who must file, the small-taxpayer relief, GSTR-9C, late fees and a checklist.",
    date: "2026-09-19",
    updated: "2026-12-03",
    excerpt:
      "GSTR 9 is the annual return every regular GST registered business needs to file, summarizing an entire financial year of GSTR 1 and GSTR 3B...",
  },
  {
    slug: "itc-mismatch-notices",
    title: "ITC Mismatch Notices: Why They Happen and How to Respond",
    description:
      "An ITC mismatch notice is one of the most common GST notices Chennai businesses receive, usually because GSTR-3B and a supplier's GSTR-1 don't match.",
    date: "2026-09-19",
    updated: "2026-11-14",
    excerpt:
      "An Input Tax Credit (ITC) mismatch notice is one of the most common GST notices Chennai businesses receive, and it usually comes down to...",
  },
  {
    slug: "llp-annual-filing-form8-form11",
    title: "LLP Annual Filing: Form 8 and Form 11 Due Dates Explained",
    description:
      "Every LLP must file Form 11 and Form 8 each year, whatever its turnover or activity. What each form covers, the due dates and the late fee for missing them.",
    date: "2026-09-25",
    updated: "2026-11-14",
    excerpt:
      "Every LLP must file Form 11 and Form 8 annually regardless of turnover or activity. Here's exactly what each form covers and when they're due.",
  },
  {
    slug: "lut-for-exporters",
    title: "LUT for Exporters Under GST: How to File and Why It Matters",
    description:
      "If your Chennai business exports services or goods, a Letter of Undertaking (LUT) is one of the most valuable and most overlooked GST filings you can make.",
    date: "2026-09-19",
    updated: "2026-11-14",
    excerpt:
      "If your Chennai business sells services or goods to clients outside India, a Letter of Undertaking (LUT) is one of the most valuable and...",
  },
  {
    slug: "nri-itr-filing",
    title: "NRI Income Tax Return Filing: A Guide for Chennai NRIs",
    description:
      "When NRIs with family, property or investments in India must file an Indian income tax return, which income is taxable here and how DTAA relief applies.",
    date: "2026-09-19",
    updated: "2026-11-14",
    excerpt:
      "Non resident Indians with family, property, or investments back in Chennai often have a genuine Indian tax filing obligation that gets...",
  },
  {
    slug: "post-incorporation-compliance-checklist",
    title: "First-Year Compliance Calendar for New Companies (2026-27)",
    description:
      "A dated first-year compliance calendar for a company incorporated in 2026-27: first auditor, board meeting, share certificates, INC-20A, AGM, AOC-4 and MGT-7.",
    date: "2026-09-19",
    updated: "2026-10-12",
    excerpt:
      "Month by month, what a newly incorporated Tamil Nadu company must do in its first year, worked through for a company incorporated on 15 June 2026.",
  },
  {
    slug: "statutory-vs-tax-vs-internal-audit",
    title: "Statutory Audit vs Tax Audit vs Internal Audit Explained",
    description:
      "Chennai business owners often treat \"audit\" as one thing, but statutory, tax, and internal audit are three separate exercises with different triggers.",
    date: "2026-09-19",
    updated: "2026-11-14",
    excerpt:
      "Business owners in Chennai often use the word audit as if it means one single thing, but statutory audit, tax audit, and internal audit are...",
  },
  {
    slug: "strike-off-vs-winding-up",
    title: "Company Strike Off vs Winding Up: What Is the Difference",
    description:
      "Closing a company that never took off? How strike-off differs from formal winding up, which route fits your company and what each process really involves.",
    date: "2026-09-19",
    updated: "2026-11-14",
    excerpt:
      "When a Chennai business owner decides to shut down a company that never took off or has stopped operating, one of the first questions is...",
  },
  {
    slug: "tds-on-rent",
    title: "TDS on Rent: What Chennai Landlords and Tenants Should Know",
    description:
      "TDS on rent trips up both sides in Chennai, tenants who don't realize they must deduct it, and landlords who forget to check it against their return.",
    date: "2026-09-19",
    updated: "2026-11-14",
    excerpt:
      "Tax deducted at source on rent payments trips up both sides of the transaction in Chennai, tenants who don't realize they need to deduct it...",
  },
  {
    slug: "virtual-cfo-omr-startups",
    title: "Virtual CFO Support for OMR's Growth-Stage Startups",
    description:
      "IT and startup businesses along Chennai's OMR corridor tend to need a Virtual CFO for a specific reason: getting fundraise-ready, not just filing taxes.",
    date: "2026-09-26",
    updated: "2026-11-14",
    excerpt:
      "IT and startup businesses along OMR tend to need a Virtual CFO for one specific reason: getting fundraise-ready, not just filing taxes on time.",
  },
  {
    slug: "what-virtual-cfo-reviews-monthly",
    title: "What a Virtual CFO Actually Reviews Every Month: A Checklist",
    description:
      "Business owners considering Virtual CFO support often aren't sure what it actually involves month to month. Here's what a genuine monthly review covers.",
    date: "2026-09-19",
    updated: "2026-11-14",
    excerpt:
      "Business owners considering virtual CFO support often aren't sure what the service actually involves month to month, beyond a vague sense...",
  },
  {
    slug: "part-time-vs-shared-vs-virtual-cfo",
    title: "Part-Time, Shared or Virtual CFO: Which One Should You Hire?",
    description:
      "Part-time, shared, fractional or virtual CFO? What each means, which companies must have a whole-time CFO, how the options compare and what to ask first.",
    date: "2026-12-05",
    excerpt:
      "Four labels, one question: how much senior finance help does your company need, and in what form? A plain comparison, the Companies Act rule on whole-time CFOs, and a checklist for hiring.",
  },
  {
    slug: "business-personal-expenses-separate",
    title: "Mixing Business and Personal Expenses Costs You at Tax Time",
    description:
      "Paying a personal bill from the business account feels harmless in the moment. It's the single habit that creates the most avoidable tax and audit pain.",
    date: "2026-09-26",
    updated: "2026-11-14",
    excerpt:
      "Paying a personal bill from the business account feels harmless. It's the single habit that creates the most avoidable tax and audit pain.",
  },
  {
    slug: "safe-cash-deposit-limit",
    title: "How Much Cash Can You Deposit in Your Bank Account?",
    description:
      "There's no single legal cash deposit limit, but specific thresholds trigger automatic reporting to the Income Tax Department. Here's what those actually are.",
    date: "2026-09-26",
    updated: "2026-11-14",
    excerpt:
      "There's no single legal cash deposit limit, but specific thresholds trigger automatic reporting to the Income Tax Department.",
  },
  {
    slug: "why-income-tax-notices-issued",
    title: "Why Income Tax Notices Get Issued: The Actual Triggers",
    description:
      "An income tax notice usually means one specific, fixable data mismatch, not that you're in trouble. Here are the actual triggers behind most notices.",
    date: "2026-09-26",
    updated: "2026-11-14",
    excerpt:
      "An income tax notice usually means one specific, fixable data mismatch, not that you're in trouble. Here are the actual triggers.",
  },
  {
    slug: "gst-threshold-is-a-trigger",
    title: "The GST Threshold Isn't a Safe Zone: It's a Trigger",
    description:
      "Staying just under the GST registration threshold feels safe, but crossing it is a trigger to register, not an exemption. How to watch the limit and act.",
    date: "2026-09-26",
    updated: "2026-11-14",
    excerpt:
      "Staying just under the GST registration threshold feels safe, but crossing it is a trigger to register, not an exemption. How to watch the limit and act.",
  },
  {
    slug: "cost-of-diy-gst-filing",
    title: "What Goes Wrong When You File GST Returns Yourself",
    description:
      "Filing monthly GST returns yourself looks like an easy saving. The real cost of errors, missed credit and late fees usually shows up months later in notices.",
    date: "2026-09-26",
    updated: "2026-11-14",
    excerpt:
      "Handling monthly GST filings yourself looks like an easy saving. The real cost usually shows up months later, and it's rarely small.",
  },
  {
    slug: "cash-flow-not-profit-business-failure",
    title: "Businesses Fail From a Lack of Cash, Not a Lack of Profit",
    description:
      "A business that is profitable on paper can still run out of cash to pay its bills. Why the gap between profit and cash opens up, and the steps that close it.",
    date: "2026-09-26",
    updated: "2026-11-14",
    excerpt:
      "A business that is profitable on paper can still run out of cash to pay its bills. Why the gap between profit and cash opens up, and the steps that close it.",
  },
];

export function getPostLoader(slug: string) {
  return (modules as Record<string, (() => Promise<BlogPostModule>) | undefined>)[slug];
}

export function getPostMeta(slug: string) {
  return BLOG_INDEX.find((p) => p.slug === slug);
}

// BLOG_INDEX doubles as a content calendar; most dates are intentionally in
// the future (see CONTENT-CALENDAR.md's "steady drip, not a burst" guidance).
// Since this is a statically-built site, every post would otherwise go live
// simultaneously on deploy with a false past-tense "published" date. This
// gates both the listing and the post route itself so a post genuinely
// isn't reachable, and doesn't claim a datePublished, before its date.
export function isPublished(date: string) {
  const today = new Date().toISOString().slice(0, 10);
  return date <= today;
}

export function getPublishedPosts() {
  return BLOG_INDEX.filter((p) => isPublished(p.date));
}
