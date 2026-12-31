import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "business-loan-tamil-nadu-startup-no-revenue",
  title: "Can I Get a Business Loan in Tamil Nadu for a Startup With No Revenue?",
  description: "It is possible but not assured. New units can apply under schemes such as PMMY Mudra or PMEGP, where the lender judges the project and the promoter.",
  date: "2026-12-31",
  excerpt: "It is possible but not assured. New units can apply under schemes such as PMMY Mudra or PMEGP, where the lender judges the project and the promoter.",
  summary: "Yes, it is possible, though never assured. With no revenue, a lender judges your project report, your experience, your own contribution and your credit record. New units can look at PMMY (Mudra) and PMEGP, and Tamil Nadu's own entrepreneur schemes. Each scheme sets its own eligibility and the lender decides.",
  faqs: [
    { question: "Can a CA guarantee that my loan is approved?", answer: "No. A CA can prepare the project report and financial statements and explain the figures. The lender alone decides." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>Mudra categories</h2>
      <table><thead><tr><th>Category</th><th>Loan size</th></tr></thead><tbody><tr><td>Shishu</td><td>Up to Rs 50,000</td></tr><tr><td>Kishore</td><td>Above Rs 50,000 to Rs 5 lakh</td></tr><tr><td>Tarun</td><td>Above Rs 5 lakh to Rs 10 lakh</td></tr><tr><td>Tarun Plus</td><td>Up to Rs 20 lakh, only for those who repaid an earlier Tarun loan</td></tr></tbody></table>
      <h2>What to prepare</h2>
      <ul><li>A project report with cost, income assumptions and repayment</li><li>PAN, identity and address proof</li><li>Udyam registration</li><li>Quotations for machinery or stock</li><li>Bank statements and proof of your own contribution</li><li>Any licence the activity needs</li></ul>
      <h2>Be careful of</h2>
      <p>Agents who promise approval for an advance payment. Apply to the bank or on the official portal yourself. Check current terms on the official scheme pages, as they change.</p>
      <p>See <Link href="/blog/government-loan-small-business-tamil-nadu">how to get a government business loan in Tamil Nadu</Link> and our <Link href="/msme-udyam-registration-chennai">Udyam registration</Link> service.</p>
    </>
  );
}
