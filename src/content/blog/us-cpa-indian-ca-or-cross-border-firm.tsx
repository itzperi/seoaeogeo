import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "us-cpa-indian-ca-or-cross-border-firm",
  title: "Should NRIs Use a US CPA, an Indian CA, or a Cross-Border Firm for US and India Taxes?",
  description: "Usually both: a US CPA or enrolled agent for the US return and an Indian CA for the Indian return, sharing figures. When one firm is enough.",
  date: "2026-12-31",
  excerpt: "Usually both: a US CPA or enrolled agent for the US return and an Indian CA for the Indian return, sharing figures. When one firm is enough.",
  summary: "Most people with income in both countries need two skills: a US CPA or enrolled agent for the US return and an Indian CA for the Indian side. A cross-border firm can do both if it has qualified people for each. What matters is that the two returns use the same figures and claim credit correctly.",
  faqs: [
    { question: "Does the India-US treaty stop me being taxed twice?", answer: "It allocates taxing rights and allows credit in many cases, but it does not remove filing duties in either country. A US citizen or green card holder generally remains taxable in the US on worldwide income." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>Who does what</h2>
      <table><thead><tr><th>Task</th><th>Usually handled by</th></tr></thead><tbody><tr><td>Form 1040, FBAR, Form 8938, US state return</td><td>US CPA or enrolled agent</td></tr><tr><td>Indian return, TDS refund, property sale, lower deduction</td><td>Indian CA</td></tr><tr><td>Foreign tax credit and treaty position</td><td>Both, agreeing one set of numbers</td></tr></tbody></table>
      <h2>Where mistakes happen</h2>
      <p>The Indian tax year runs April to March and the US year January to December. Indian mutual funds can have harsh US treatment. NRE interest is exempt in India for eligible account holders but is generally taxable in the US.</p>
      <h2>What we do and do not do</h2>
      <p>We handle the Indian side. We do not file US returns for individuals. We give your US preparer the Indian income and tax figures in the form they need.</p>
      <h2>Before hiring anyone</h2>
      <p>Ask who signs each return, how the calendar year split is done, and how FBAR is covered.</p>
      <p>See <Link href="/nri-tax-services-usa">NRI tax services for the USA</Link>.</p>
    </>
  );
}
