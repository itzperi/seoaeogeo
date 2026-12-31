import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "esop-records-auditors-expect",
  title: "What ESOP Records Do Auditors Expect a Startup to Maintain?",
  description: "The ESOP scheme, shareholder approval, grant letters, the register in Form SH-6, valuations, the expense working and the board report disclosures.",
  date: "2026-12-31",
  excerpt: "The ESOP scheme, shareholder approval, grant letters, the register in Form SH-6, valuations, the expense working and the board report disclosures.",
  summary: "Expect to show the approved scheme, the board and shareholder resolutions, signed grant letters, the register of employee stock options in Form SH-6, a vesting and exercise tracker, valuation reports, the accounting expense working, allotment filings and the disclosures in the board's report.",
  faqs: [
    { question: "Where is the SH-6 register kept?", answer: "At the registered office or another place the Board decides, under rule 12(10) of the Companies (Share Capital and Debentures) Rules, 2014." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>Checklist</h2>
      <table><thead><tr><th>Record</th><th>What the auditor checks</th></tr></thead><tbody><tr><td>ESOP scheme and resolutions</td><td>Grants were authorised and within the pool</td></tr><tr><td>Grant letters and acceptances</td><td>Dates, numbers, price, vesting terms</td></tr><tr><td>Register in Form SH-6</td><td>It agrees with the letters and cap table</td></tr><tr><td>Vesting, lapse and exercise tracker</td><td>Closing options reconcile</td></tr><tr><td>Valuation reports</td><td>Support for value at grant and at exercise</td></tr><tr><td>Expense working</td><td>Charge spread over the vesting period</td></tr><tr><td>PAS-3, share certificates, register of members</td><td>Exercised shares were actually allotted</td></tr><tr><td>Payroll and TDS records</td><td>Perquisite on exercise was taxed</td></tr><tr><td>Board report</td><td>Disclosures under rule 12(9)</td></tr></tbody></table>
      <h2>Common gaps</h2>
      <p>Options promised in offer letters but never granted by the board. A cap table that differs from the register. No valuation at the exercise date. Leavers whose options were never lapsed.</p>
      <p>For preparing the articles before you grant, see <Link href="/blog/esop-ready-articles-for-startups">ESOP-ready articles</Link>. Our <Link href="/virtual-cfo-services">virtual CFO</Link> service keeps these schedules current.</p>
    </>
  );
}
