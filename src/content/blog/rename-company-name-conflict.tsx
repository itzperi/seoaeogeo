import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "rename-company-name-conflict",
  title: "We Need to Rename Our Company Because of a Name Conflict. Who Handles This and How?",
  description: "Changing a company name takes a name reservation, a special resolution and Central Government approval. What a section 16 direction changes.",
  date: "2026-12-31",
  excerpt: "Changing a company name takes a name reservation, a special resolution and Central Government approval. What a section 16 direction changes.",
  summary: "A CA firm or company secretary handles the statutory change, and a trademark professional or branding agency helps choose the new name. In law you reserve the name, pass a special resolution and obtain approval under section 13 of the Companies Act, 2013. A fresh certificate of incorporation is then issued.",
  faqs: [
    { question: "Does a new name change the company's contracts or liabilities?", answer: "No. Under section 13 and the certificate issued, the company remains the same legal person. Its rights, obligations and pending proceedings continue in the new name." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>Voluntary change</h2>
      <ol><li>Search the MCA name database and the trade mark register.</li><li>Reserve the new name with the MCA.</li><li>Hold a board meeting and then a general meeting to pass a special resolution.</li><li>File MGT-14 for the resolution and INC-24 for approval.</li><li>Receive the new certificate of incorporation.</li><li>Update PAN, TAN, GST, bank, contracts, invoices and signboards.</li></ol>
      <h2>If someone has complained</h2>
      <p>Under section 16, the Regional Director can direct a company to change its name where it is identical to or too nearly resembles an existing company&apos;s name, or a registered trade mark. A trade mark owner&apos;s application has a three year limit. A company given a direction must change the name within the period stated, generally three months. Read any notice and reply within its date.</p>
      <h2>Naming agencies</h2>
      <p>We do not create brand names. We can check availability for company law purposes and run the filings. Ask a trademark professional to clear the name before you print it. See <Link href="/blog/company-name-rejection-reasons">why company names are rejected</Link> and <Link href="/trademark-registration-chennai">trademark registration</Link>.</p>
    </>
  );
}
