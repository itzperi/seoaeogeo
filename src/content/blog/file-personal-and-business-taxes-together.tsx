import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "file-personal-and-business-taxes-together",
  title: "Do I Have to File Personal and Business Taxes Together?",
  description: "In India a proprietor files one return for personal and business income. A partnership firm, LLP or company files its own return, separate from yours.",
  date: "2026-12-31",
  excerpt: "In India a proprietor files one return for personal and business income. A partnership firm, LLP or company files its own return, separate from yours.",
  summary: "It depends on how the business is set up. A sole proprietorship is not a separate taxpayer, so you report business and personal income in one return under your own PAN. A partnership firm, LLP or company has its own PAN and files its own return, and you file yours separately.",
  faqs: [
    { question: "Can a proprietor use the presumptive scheme and still report salary?", answer: "Presumptive taxation applies only to eligible business or professional income. Salary and other income are reported in the same return. Eligibility and the correct form depend on your full set of income, so check before choosing ITR-4." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>By business type</h2>
      <table><thead><tr><th>Business</th><th>Who files</th><th>Returns</th></tr></thead><tbody><tr><td>Sole proprietorship or freelance work</td><td>You</td><td>One return, usually ITR-3 or ITR-4</td></tr><tr><td>Partnership firm or LLP</td><td>The firm and each partner</td><td>Firm files ITR-5, partners file their own</td></tr><tr><td>Company</td><td>The company and each director or shareholder</td><td>Company files ITR-6 (ITR-7 in certain cases), individuals file their own</td></tr></tbody></table>
      <h2>What this means in practice</h2>
      <p>A proprietor adds business profit to salary, rent, interest and capital gains, and pays tax at individual slab rates. GST returns, if you are registered, are separate from the income tax return in every case.</p>
      <p>Partners and directors report what they draw from the business, such as remuneration, interest or dividend, in their own return under the relevant head.</p>
      <h2>Keep the money separate even when the return is one</h2>
      <p>Use a separate bank account for the business. It makes the profit figure defensible if the department asks. See <Link href="/blog/business-personal-expenses-separate">mixing business and personal expenses</Link>.</p>
      <p>We prepare both sides together through our <Link href="/income-tax-return-filing-chennai">income tax return filing</Link> service.</p>
    </>
  );
}
