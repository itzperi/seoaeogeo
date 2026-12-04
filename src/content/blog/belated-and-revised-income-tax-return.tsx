import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

// Dates and fees checked on 4 Dec 2026 against the Income Tax Department's
// e-filing help (ITR-1 page and Income Tax Returns FAQ): belated return under
// s.139(4) up to 31 Dec 2026; revised return under s.139(5) up to 31 Mar 2027,
// with the s.234-I fee for a revision filed after 31 Dec 2026. FY 2025-26 returns
// fall under the Income-tax Act, 1961 even though the 2025 Act applies from 1 April
// 2026. Recheck every date and fee before each refresh.
export const meta: BlogPostMeta = {
  slug: "belated-and-revised-income-tax-return",
  title: "Belated and Revised ITR for FY 2025-26: Last Date and Fee",
  description:
    "Missed the ITR due date or made a mistake? The last date for belated and revised returns for FY 2025-26, the late fee, interest and what to do next.",
  date: "2026-12-04",
  excerpt:
    "A belated return for FY 2025-26 can be filed until 31 December 2026 and a revised return until 31 March 2027. The fees, the interest, and what you lose by filing late.",
  summary:
    "For FY 2025-26, a belated income tax return can be filed until 31 December 2026 with a late fee of ₹1,000 (income up to ₹5 lakh) or ₹5,000. A filed return can be revised until 31 March 2027, but a revision after 31 December 2026 carries a fee under Section 234-I. Both dates end earlier if the assessment is completed first.",
  faqs: [
    {
      question: "What is the last date to file a belated return for FY 2025-26?",
      answer:
        "31 December 2026, or before the assessment is completed if that happens earlier. A belated return is filed under Section 139(4) of the Income-tax Act, 1961, which still governs returns for FY 2025-26 (assessment year 2026-27).",
    },
    {
      question: "What is the late fee for a belated return?",
      answer:
        "Under Section 234F, ₹1,000 if total income is up to ₹5 lakh and ₹5,000 otherwise. Interest under Section 234A at 1% a month also applies on any tax still unpaid after the original due date, and the fee and interest are paid before the return is filed.",
    },
    {
      question: "Until when can I revise my return for FY 2025-26?",
      answer:
        "Until 31 March 2027, or before the assessment is completed if that is earlier. A revision filed after 31 December 2026 carries a fee under Section 234-I: ₹1,000 if total income is up to ₹5 lakh and ₹5,000 otherwise. A revision filed by 31 December 2026 has no such fee.",
    },
    {
      question: "Can a belated return be revised?",
      answer:
        "Yes. A belated return can itself be revised within the same window as any other return, and a return can be revised more than once. Each revision replaces the previous return, so it must be complete, not just the correction.",
    },
    {
      question: "What if I miss 31 December 2026 and still have not filed?",
      answer:
        "The belated window closes. An updated return under Section 139(8A) can then be filed to declare income, within the time the law allows after the end of the assessment year, with additional tax on top of the tax and interest. It cannot be used to claim or increase a refund or to report a loss.",
    },
  ],
};

export default function Body() {
  return (
    <>
      <h2>What is the last date for a belated or revised return for FY 2025-26?</h2>
      <table>
        <thead>
          <tr>
            <th>Return</th>
            <th>Law (1961 Act)</th>
            <th>Last date for FY 2025-26</th>
            <th>Fee</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>Belated return (original return filed after the due date)</td>
            <td>Section 139(4)</td>
            <td>31 December 2026, or before the assessment is completed if earlier</td>
            <td>Section 234F: ₹1,000 if total income is up to ₹5 lakh, otherwise ₹5,000</td>
          </tr>
          <tr>
            <td>Revised return, filed by 31 December 2026</td>
            <td>Section 139(5)</td>
            <td>31 December 2026</td>
            <td>No revision fee</td>
          </tr>
          <tr>
            <td>Revised return, filed from 1 January to 31 March 2027</td>
            <td>Section 139(5) with Section 234-I</td>
            <td>31 March 2027, or before the assessment is completed if earlier</td>
            <td>Section 234-I: ₹1,000 if total income is up to ₹5 lakh, otherwise ₹5,000</td>
          </tr>
        </tbody>
      </table>
      <p>
        These dates and fees are from the Income Tax Department&apos;s e-filing help, checked on 4 December 2026 (sources
        at the end). If the department announces an extension, the portal and its notice take priority over this table.
      </p>

      <h2>Which Act applies to this return: the 1961 Act or the 2025 Act?</h2>
      <p>
        The Income-tax Act, 2025 applies from 1 April 2026, to tax year 2026-27 onwards. Income earned in FY 2025-26
        (assessment year 2026-27) is still assessed under the Income-tax Act, 1961, so the belated and revised return
        for that year are filed under its sections: 139(4), 139(5), 234A, 234F and 234-I. Our{" "}
        <Link href="/blog/income-tax-act-2025-section-mapping">old-to-new section map</Link> shows where these
        provisions sit in the 2025 Act for later years.
      </p>

      <h2>How much late fee and interest applies to a belated return?</h2>
      <ul>
        <li>
          <strong>Late fee (Section 234F):</strong> ₹1,000 if total income is up to ₹5 lakh, otherwise ₹5,000. It is
          paid before the return can be submitted.
        </li>
        <li>
          <strong>Interest for late filing (Section 234A):</strong> 1% a month, or part of a month, on the tax still
          unpaid after the original due date.
        </li>
        <li>
          <strong>Interest on advance tax shortfalls (Sections 234B and 234C):</strong> charged as for any return if
          advance tax was due and not paid in full. Our{" "}
          <Link href="/blog/advance-tax-deadlines">advance tax guide</Link> explains how.
        </li>
      </ul>
      <p>
        The e-filing utility computes the fee and interest. Pay them through e-Pay Tax as self-assessment tax, then enter
        the challan details in the return.
      </p>

      <h2>How do you file a revised return, and how many times can you revise?</h2>
      <ol>
        <li>Log in to the e-filing portal and start a return for assessment year 2026-27.</li>
        <li>Choose the filing section for a revised return, and enter the acknowledgement number and date of the return being revised.</li>
        <li>Prepare the whole return again with the corrected figures: a revised return replaces the earlier one entirely.</li>
        <li>Pay any extra tax and interest first, plus the Section 234-I fee if you revise after 31 December 2026.</li>
        <li>Submit and e-verify within the time allowed; an unverified return is treated as not filed.</li>
      </ol>
      <p>
        A return can be revised more than once within the window, and a belated return can be revised too. Revise only
        to correct a genuine omission or wrong statement, and keep the working papers that show why.
      </p>

      <h2>What can you do if you miss the December date?</h2>
      <p>
        If no return was filed by 31 December 2026, the belated window has closed. The route left is an{" "}
        <strong>updated return under Section 139(8A)</strong> (Form ITR-U), which lets you declare income later, within
        the time the law allows after the end of the assessment year, with additional tax on top of the tax and
        interest. An updated return cannot be used to claim or increase a refund, to report a loss, or to reduce tax
        already assessed, so it is a way to come into compliance, not a substitute for a return on time.
      </p>

      <h2>Which losses and deductions do you lose by filing late?</h2>
      <ul>
        <li>
          <strong>Losses carried forward:</strong> business losses and capital losses can be carried forward only if
          the return was filed by the original due date. A belated return keeps the house property loss but loses the
          others.
        </li>
        <li>
          <strong>Choice of tax regime:</strong> the new regime is the default. An individual without business income
          could choose the old regime only in a return filed by the original due date, so a belated return is assessed
          under the new regime.
        </li>
        <li>
          <strong>Refund timing:</strong> a refund is still paid on a belated return, but later, and interest on it may
          be lower.
        </li>
      </ul>
      <p>
        If you are unsure which applies, check before filing: once a belated return is in, these choices cannot be made
        again for that year.
      </p>

      <h2>Official sources</h2>
      <ul>
        <li>
          <a href="https://www.incometax.gov.in/iec/foportal/help/all-topics/e-filing-services/file-itr-1-sahaj-online" target="_blank" rel="noopener noreferrer">
            Income Tax Department e-filing help: File ITR-1 (Sahaj) online
          </a>{" "}
          (belated and revised return dates and the Section 234-I fee), checked 4 December 2026
        </li>
        <li>
          <a href="https://www.incometax.gov.in/" target="_blank" rel="noopener noreferrer">
            Income tax e-filing portal
          </a>{" "}
          (filing, e-Pay Tax and e-verification)
        </li>
        <li>
          <a href="https://www.incometaxindia.gov.in/" target="_blank" rel="noopener noreferrer">
            Income Tax Department
          </a>{" "}
          (text of the Income-tax Act, 1961, Sections 139, 234A, 234F and 234-I)
        </li>
      </ul>
      <p>
        Need a belated or revised return filed before the deadline? Our{" "}
        <Link href="/income-tax-return-filing-chennai">income tax return filing</Link> team in Anna Nagar, Chennai works
        out the fee and interest, prepares the return and e-verifies it with you, in person or online. If the return was
        late because of a notice, see{" "}
        <Link href="/blog/why-income-tax-notices-issued">why income tax notices are issued</Link>.
      </p>
    </>
  );
}
