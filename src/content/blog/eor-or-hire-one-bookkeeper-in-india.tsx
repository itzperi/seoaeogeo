import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "eor-or-hire-one-bookkeeper-in-india",
  title: "Is It Worth Using an EOR for One Bookkeeper in India, or Just Hire Direct?",
  description: "For one person, an EOR or an outsourced service is usually simpler than hiring direct, which in practice needs an Indian entity to run payroll.",
  date: "2026-12-31",
  excerpt: "For one person, an EOR or an outsourced service is usually simpler than hiring direct, which in practice needs an Indian entity to run payroll.",
  summary: "For a single bookkeeper, hiring direct is rarely worth it if you have no Indian company, because the employer needs to run Indian payroll, tax deduction and statutory contributions. Compare two options instead: an employer of record, or outsourcing the bookkeeping to a firm with no employment at all.",
  faqs: [
    { question: "Do you act as an employer of record?", answer: "Our service is bookkeeping and accounting outsourcing and India compliance. If you need a named employee on an EOR's payroll, use an EOR provider." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>The three options</h2>
      <table><thead><tr><th>Option</th><th>You control</th><th>Main duty on you</th><th>Suits</th></tr></thead><tbody><tr><td>Employer of record</td><td>The daily work</td><td>Service agreement with the EOR</td><td>One or a few named people</td></tr><tr><td>Outsourced bookkeeping</td><td>Scope and deadlines</td><td>Engagement with the firm</td><td>A defined set of books</td></tr><tr><td>Own subsidiary</td><td>Everything</td><td>Incorporation and yearly compliance</td><td>A growing India team</td></tr></tbody></table>
      <h2>Questions that decide it</h2>
      <ul><li>Do you need one named person, or the work done?</li><li>Who covers leave and who reviews the entries?</li><li>Will headcount grow within two years?</li><li>Could the person&apos;s work create a taxable presence for your company in India?</li></ul>
      <h2>Watch out for</h2>
      <p>Paying an individual as a &quot;contractor&quot; who works full time under your direction can be treated as employment. Put the arrangement in writing either way.</p>
      <p>See <Link href="/eor-vs-subsidiary-india">EOR or subsidiary in India</Link> and <Link href="/outsourced-bookkeeping-services">outsourced bookkeeping</Link>.</p>
    </>
  );
}
