import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "how-to-hire-an-accountant-in-chennai",
  title: "How Do I Hire an Accountant in Chennai?",
  description: "Decide whether you need a bookkeeper or a chartered accountant, list the work, check the credentials and agree the scope in writing before you start.",
  date: "2026-12-31",
  excerpt: "Decide whether you need a bookkeeper or a chartered accountant, list the work, check the credentials and agree the scope in writing before you start.",
  summary: "First decide what you need. A bookkeeper or accountant records transactions and runs routine filings. A chartered accountant is needed to sign a statutory audit, tax audit or CA certificate. List the work, check credentials, and agree a written scope before handing over your records.",
  faqs: [
    { question: "Should a new company hire an in-house accountant or outsource?", answer: "Outsourcing usually suits low transaction volumes and periodic filings. In-house help suits daily billing, stock and collections. A company still needs an independent statutory auditor in either case." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>Which kind of help</h2>
      <table><thead><tr><th>Need</th><th>Who fits</th></tr></thead><tbody><tr><td>Daily entries, invoices, bank matching</td><td>Bookkeeper or outsourced accounting team</td></tr><tr><td>GST and TDS returns, payroll</td><td>Accountant or CA firm</td></tr><tr><td>Statutory audit, tax audit, CA certificates</td><td>Chartered accountant in practice</td></tr></tbody></table>
      <h2>Steps</h2>
      <ol><li>Write down your entity type, monthly invoice volume, software and pending filings.</li><li>Shortlist two or three and meet them.</li><li>For a CA, check the membership number on ICAI&apos;s Trace a Member search.</li><li>Ask who will actually do the work and who reviews it.</li><li>Put scope, due dates and document handling in writing.</li><li>Keep the logins, data and books in your own name, so you can change accountants later.</li></ol>
      <h2>Questions worth asking</h2>
      <ul><li>Which returns and deadlines are yours, and which stay with me?</li><li>How will I see the books each month?</li><li>How are notices handled?</li><li>What do you hand over if we stop working together?</li></ul>
      <p>Related: <Link href="/blog/how-to-choose-a-chartered-accountant-in-chennai">how to choose a CA firm in Chennai</Link>, our <Link href="/accounting-outsourcing-chennai">accounting outsourcing</Link> service and <Link href="/bookkeeping-services-chennai">bookkeeping in Chennai</Link>.</p>
    </>
  );
}
