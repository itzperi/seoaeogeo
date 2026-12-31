import type { BlogPostMeta } from "@/lib/blog";
import Link from "next/link";

export const meta: BlogPostMeta = {
  slug: "claim-india-uae-dtaa-benefits",
  title: "How Do I Claim India-UAE DTAA Benefits as a UAE Resident, and What Documents Does India Ask For?",
  description: "A UAE resident claims India-UAE treaty relief with a UAE Tax Residency Certificate, Form 41 filed online, PAN and proof of the income.",
  date: "2026-12-31",
  excerpt: "A UAE resident claims India-UAE treaty relief with a UAE Tax Residency Certificate, Form 41 filed online, PAN and proof of the income.",
  summary: "Get a Tax Residency Certificate from the UAE Federal Tax Authority, file Form 41 on the Indian e-filing portal (Form 10F for years under the 1961 Act), and give the payer these before payment. If tax was deducted at a higher rate, claim the difference in your Indian return.",
  faqs: [
    { question: "Do I need to file an Indian return if the treaty rate was applied?", answer: "It depends on the type and amount of income. A return is needed to claim a refund of excess deduction, and in other cases set by the Act. Check each year rather than assuming deduction at source ends the matter." },
  ],
};

export default function Body() {
  return (
    <>
      <h2>Documents</h2>
      <ul><li>UAE Tax Residency Certificate for the relevant period, applied for through the <a href="https://tax.gov.ae/en/services/tax.residency.certificate.aspx" target="_blank" rel="noopener noreferrer">Federal Tax Authority</a></li><li>Form 41, filed electronically in India</li><li>PAN</li><li>Passport, visa and Emirates ID</li><li>Proof of the income: interest certificate, dividend statement or agreement</li><li>A declaration to the payer where the payer asks for one</li></ul>
      <h2>Steps</h2>
      <ol><li>Confirm that you are non-resident in India for that year. See the <Link href="/tools/nri-residential-status-calculator">residential status calculator</Link>.</li><li>Identify the treaty article for each income.</li><li>Obtain the certificate and file Form 41.</li><li>Send both to the bank, company or tenant before the payment date.</li><li>File your Indian return and reconcile the tax deducted with your annual tax statement.</li></ol>
      <h2>Limits to know</h2>
      <p>The treaty does not remove Indian tax on everything. Rent from Indian property and gains on Indian property remain taxable in India. A certificate supports a claim but does not decide it: the facts of your residence still matter.</p>
      <p>See <Link href="/nri-tax-services-uae">tax services for NRIs in the UAE</Link>.</p>
    </>
  );
}
