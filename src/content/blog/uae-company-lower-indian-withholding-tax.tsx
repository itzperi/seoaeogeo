import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "uae-company-lower-indian-withholding-tax",
  title: "Who Can Help a UAE Company Get Lower Indian Withholding Tax Under the India-UAE Treaty?",
  description: "An Indian chartered accountant can check the treaty article, assemble the residency documents and, where needed, apply for a lower deduction certificate.",
  date: "2026-12-31",
  excerpt: "An Indian chartered accountant can check the treaty article, assemble the residency documents and, where needed, apply for a lower deduction certificate.",
  summary: "A chartered accountant in India can help. The work is to confirm the UAE company qualifies under the India-UAE treaty, pick the article for each payment, collect the Tax Residency Certificate and Form 41, and, where needed, apply to the income tax department for a lower deduction certificate before payment.",
  faqs: [
    { question: "When should the paperwork reach the Indian payer?", answer: "Before the payment or credit. A payer deducts on what it holds on that date. Fixing it later usually means claiming a refund through an Indian return." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>Treaty rate ceilings usually relevant</h2>
      <table><thead><tr><th>Income</th><th>Ceiling under the treaty</th></tr></thead><tbody><tr><td>Dividends</td><td>10%</td></tr><tr><td>Interest on loans from a bank or similar financial institution</td><td>5%</td></tr><tr><td>Other interest</td><td>12.5%</td></tr><tr><td>Royalties</td><td>10%</td></tr></tbody></table>
      <p>The conditions in each article must be met, including beneficial ownership. The treaty has no separate article for fees for technical services, so the treatment of service fees turns on whether there is a permanent establishment in India and needs review on the facts.</p>
      <h2>What to prepare</h2>
      <ul><li>UAE Tax Residency Certificate</li><li>Form 41</li><li>Indian PAN</li><li>The contract and invoices</li><li>A note on who manages the company and from where</li><li>A declaration on permanent establishment in India</li></ul>
      <p>The treaty also has anti-abuse conditions. A UAE entity with no real management or activity should not assume it qualifies.</p>
      <p>We are based in Chennai and work with overseas businesses remotely. See <Link href="/india-subsidiary-for-uae-companies">India subsidiaries for UAE companies</Link>.</p>
    </>
  );
}
