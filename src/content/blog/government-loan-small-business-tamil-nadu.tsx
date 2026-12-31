import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "government-loan-small-business-tamil-nadu",
  title: "How to Get a Government Loan for a Small Business in Tamil Nadu?",
  description: "Register on Udyam, pick the scheme that fits, prepare a project report and apply through a bank or the official portal. Main schemes and steps.",
  date: "2026-12-31",
  excerpt: "Register on Udyam, pick the scheme that fits, prepare a project report and apply through a bank or the official portal. Main schemes and steps.",
  summary: "Register the business on Udyam, choose a scheme that fits your size and purpose, such as PMMY (Mudra) or PMEGP, prepare a project report and apply to a bank or on the official portal. Government schemes support the loan, but the lender still appraises and decides.",
  faqs: [
    { question: "Are government business loans interest free?", answer: "Generally no. Schemes may give a subsidy or guarantee, but the loan carries the lender's interest and must be repaid." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>Main routes</h2>
      <table><thead><tr><th>Scheme</th><th>What it offers</th></tr></thead><tbody><tr><td>PMMY (Mudra)</td><td>Loans up to Rs 10 lakh, and up to Rs 20 lakh for those who repaid an earlier Tarun loan</td></tr><tr><td>PMEGP</td><td>Margin money subsidy with a bank loan for new micro enterprises</td></tr><tr><td>Credit guarantee (CGTMSE)</td><td>Guarantee cover that lets banks lend without collateral to eligible micro and small units</td></tr><tr><td>Tamil Nadu schemes</td><td>Entrepreneur schemes run through the District Industries Centre</td></tr></tbody></table>
      <h2>Steps</h2>
      <ol><li>Get Udyam registration.</li><li>Settle the amount and purpose: machinery, stock or working capital.</li><li>Prepare a project report and, for a running business, accounts and returns.</li><li>Apply through your bank, the official scheme portal or the District Industries Centre.</li><li>Answer queries and keep a copy of everything.</li></ol>
      <h2>Be careful</h2>
      <p>Do not pay anyone for a promised approval. Terms change, so read the current scheme page before applying.</p>
      <p>See <Link href="/msme-udyam-registration-chennai">Udyam registration</Link> and <Link href="/blog/business-loan-tamil-nadu-startup-no-revenue">loans for a startup with no revenue</Link>.</p>
    </>
  );
}
