import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "missing-fema-deadlines-with-us-accounting-firm",
  title: "Why Am I Missing FEMA Deadlines Despite Having a US Accounting Firm?",
  description: "FEMA reporting is Indian regulatory work that a US accounting engagement often does not cover. Which forms get missed and how to fix ownership.",
  date: "2026-12-31",
  excerpt: "FEMA reporting is Indian regulatory work that a US accounting engagement often does not cover. Which forms get missed and how to fix ownership.",
  summary: "Usually because nobody has been assigned the Indian filings. A US accounting firm's scope normally covers US books and tax, not reporting to RBI under FEMA. Those forms are triggered by events such as a share allotment or transfer, so they slip unless someone in India watches for the event.",
  faqs: [
    { question: "Can a late FC-GPR still be filed?", answer: "Generally yes, on payment of a late submission fee, within the limits RBI sets. Older or other breaches may need compounding. Check the position before the next round." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>Filings commonly missed</h2>
      <table><thead><tr><th>Filing</th><th>Trigger or date</th></tr></thead><tbody><tr><td>FC-GPR</td><td>Within 30 days of issuing shares to a foreign investor</td></tr><tr><td>FC-TRS</td><td>Within 60 days of a share transfer or payment between resident and non-resident</td></tr><tr><td>FLA return</td><td>15 July each year, where applicable</td></tr><tr><td>Annual Performance Report (ODI)</td><td>By 31 December, for Indian investors in foreign entities</td></tr></tbody></table>
      <h2>Fix it in four steps</h2>
      <ol><li>List every share issue, transfer, foreign loan and overseas investment since the start.</li><li>Match each to its acknowledgement.</li><li>Regularise gaps: late submission fee or compounding, depending on the breach.</li><li>Name one person for FEMA and give them a calendar tied to board meetings and remittances.</li></ol>
      <p>Ask your US firm to tell that person before any funding round or intercompany transfer. See <Link href="/blog/fc-gpr-filing-deadline">FC-GPR deadlines</Link>, <Link href="/blog/fla-return-due-date">FLA return</Link> and <Link href="/fema-rbi-compliance">FEMA and RBI compliance</Link>.</p>
    </>
  );
}
