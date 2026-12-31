import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "pay-tds-late-deduction-interest-398",
  title: "How to Pay Interest on Late Deduction of TDS Under Section 398(3)(a)(i)?",
  description: "Interest for late TDS deduction is 1% a month under section 398(3)(a)(i). How to work it out and pay it through e-Pay Tax with challan ITNS 281N.",
  date: "2026-12-31",
  excerpt: "Interest for late TDS deduction is 1% a month under section 398(3)(a)(i). How to work it out and pay it through e-Pay Tax with challan ITNS 281N.",
  summary: "Work out interest at 1% for every month or part of a month from the date tax was deductible to the date you deducted it. Pay it through e-Pay Tax on the income tax e-filing portal, using challan ITNS 281N for tax year 2026-27 onwards, before filing the quarterly TDS statement.",
  faqs: [
    { question: "Which section of the 1961 Act does section 398 replace for TDS interest?", answer: "Section 398(3)(a) of the Income-tax Act, 2025 carries the interest that section 201(1A) of the 1961 Act carried. The rates of 1% and 1.5% a month are unchanged." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>Steps to pay</h2>
      <ol><li>Note two dates for each payment: when the tax should have been deducted and when it actually was.</li><li>Count the months. Any part of a month counts as a full month.</li><li>Multiply the TDS amount by 1% and by the number of months.</li><li>Log in to the <a href="https://www.incometax.gov.in" target="_blank" rel="noopener noreferrer">income tax e-filing portal</a>, open e-Pay Tax and choose the Act that applies.</li><li>Select the TDS challan: ITNS 281N for tax year 2026-27 onwards, ITNS 281 for amounts under the 1961 Act.</li><li>Enter the amount under interest in the tax break-up, pay, and keep the challan.</li><li>Quote the challan in the quarterly statement so the demand can be matched.</li></ol>
      <h2>The second interest you may also owe</h2>
      <p>If the tax was deducted but deposited late, a separate 1.5% a month applies from the date of deduction to the date of payment, under section 398(3)(a)(ii). Payments or credits up to 31 March 2026 stay under section 201(1A) of the 1961 Act.</p>
      <h2>An example</h2>
      <p>TDS of Rs 10,000 should have been deducted on 10 May but was deducted on 5 July. The period touches May, June and July, so interest is 10,000 x 1% x 3 = Rs 300.</p>
      <p>Check your figures with our <Link href="/tools/tds-interest-late-fee-calculator">TDS interest and late fee calculator</Link>, or see our <Link href="/tds-return-filing-chennai">TDS return filing</Link> service.</p>
    </>
  );
}
