import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "rbi-odi-form-fc-reporting-tools-for-startups",
  title: "What Automation Tools Help With RBI ODI Reporting and Form FC Compliance for Startups?",
  description: "No tool files RBI overseas investment reporting on its own: Form FC goes through an AD bank. Software can track events, dates and documents.",
  date: "2026-12-31",
  excerpt: "No tool files RBI overseas investment reporting on its own: Form FC goes through an AD bank. Software can track events, dates and documents.",
  summary: "No software replaces the filing route: overseas direct investment is reported in Form FC through your authorised dealer bank. What tools can do is track triggering events, hold documents and remind the right person. A shared compliance calendar, a cap table tool and a document folder cover most early startups.",
  faqs: [
    { question: "Can a startup file Form FC on the RBI portal by itself?", answer: "The reporting is routed through the authorised dealer bank that handles the remittance. Ask your bank what it needs and how it confirms submission." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>What to track</h2>
      <table><thead><tr><th>Event</th><th>Reporting</th></tr></thead><tbody><tr><td>Making an overseas investment or further commitment</td><td>Form FC through the AD bank, before or at the time of remittance</td></tr><tr><td>Each year the investment is held</td><td>Annual Performance Report by 31 December</td></tr><tr><td>Foreign liabilities or assets at year end</td><td>FLA return by 15 July, where applicable</td></tr><tr><td>Disinvestment or restructuring</td><td>Report through the AD bank within the period allowed</td></tr></tbody></table>
      <h2>A simple setup</h2>
      <ol><li>One register of foreign entities with their identification numbers.</li><li>Calendar reminders for the dates above, with a named owner and a backup.</li><li>A folder per remittance with the valuation, board resolution, bank advice and acknowledgement.</li><li>A check before every outward payment to a foreign group company.</li></ol>
      <h2>Choosing software</h2>
      <p>Ask a vendor whether it only reminds you or also prepares forms, who updates it when RBI changes a rule, and whether you can export your records. We do not recommend or resell a particular product.</p>
      <p>See <Link href="/fema-rbi-compliance">FEMA and RBI compliance</Link>.</p>
    </>
  );
}
