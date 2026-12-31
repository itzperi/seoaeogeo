import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "register-trust-or-section-8-non-profit",
  title: "How to Register a Trust or Section 8 Non-Profit in India, and Can a CA Help With Filings?",
  description: "A trust is created by a registered trust deed. A Section 8 company is incorporated with MCA under a licence. A CA can handle 12A, 80G, accounts and audit.",
  date: "2026-12-31",
  excerpt: "A trust is created by a registered trust deed. A Section 8 company is incorporated with MCA under a licence. A CA can handle 12A, 80G, accounts and audit.",
  summary: "A trust is set up by a trust deed, stamped and registered with the Sub-Registrar. A Section 8 non-profit is a company incorporated through MCA with a licence under section 8 of the Companies Act, 2013. A CA firm can handle incorporation filings, tax registration, accounts, audit and annual returns.",
  faqs: [
    { question: "Which is better, a trust or a Section 8 company?", answer: "Neither is better for everyone. A trust has fewer ongoing formalities. A Section 8 company has a board, public filings and a clearer governance record. Choose by who will control it, how it will be funded and how long it should last." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>Trust or Section 8 company</h2>
      <table><thead><tr><th>Point</th><th>Trust</th><th>Section 8 company</th></tr></thead><tbody><tr><td>Created by</td><td>Trust deed</td><td>Incorporation with a section 8 licence</td></tr><tr><td>Run by</td><td>Trustees</td><td>Board of directors</td></tr><tr><td>Annual company filings</td><td>Not applicable</td><td>Required with the Registrar of Companies</td></tr><tr><td>Suits</td><td>Family or founder-led charitable work</td><td>Institutions that want formal governance and outside funding</td></tr></tbody></table>
      <h2>Trust steps</h2>
      <ol><li>Settle the name, objects, trustees and initial property.</li><li>Draft the deed and pay stamp duty.</li><li>Register it with the Sub-Registrar.</li><li>Apply for PAN, open a bank account, then apply for income tax registration.</li></ol>
      <h2>Section 8 company steps</h2>
      <ol><li>Get digital signatures for the directors.</li><li>Apply for the name and file SPICe+ with the memorandum, articles and declarations.</li><li>Receive the certificate of incorporation with PAN and TAN.</li><li>File INC-20A where applicable and appoint the first auditor.</li></ol>
      <h2>Tax registration comes after</h2>
      <p>Registration of the entity does not by itself exempt its income. A separate income tax registration, and an approval for donors&apos; deductions, must be applied for. Foreign donations need FCRA registration or prior permission.</p>
      <p>See <Link href="/trust">trust registration</Link>, <Link href="/section-8-company-registration-chennai">Section 8 company registration</Link> and <Link href="/blog/12a-80g-registration-guide-chennai-ngos">12A and 80G registration</Link>.</p>
    </>
  );
}
